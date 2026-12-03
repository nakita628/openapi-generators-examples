import { Elysia } from 'elysia'
import { AdminModel } from './model'

export const admin = new Elysia().post('/admin/reload', () => { throw new Error('Not implemented') }, {
  response: { 200: AdminModel.reloadAppResponse200 },
  detail: { tags: ['Admin'], description: 'restarts the app', operationId: 'reloadApp' },
})
