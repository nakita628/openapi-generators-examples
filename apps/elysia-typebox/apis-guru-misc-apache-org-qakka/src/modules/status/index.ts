import { Elysia } from 'elysia'
import { StatusModel } from './model'

export const status = new Elysia().get('/status', () => { throw new Error('Not implemented') }, {
  response: { 200: StatusModel.statusResponse200 },
  detail: { tags: ['status'], summary: 'Status of webapp.', operationId: 'status' },
})
