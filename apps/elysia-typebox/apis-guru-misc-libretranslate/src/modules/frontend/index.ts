import { Elysia, t } from 'elysia'
import { FrontendModel } from './model'

export const frontend = new Elysia().get('/frontend/settings', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['frontend'],
    summary: 'Retrieve frontend specific settings',
    operationId: 'getFrontendSettings',
  },
})
