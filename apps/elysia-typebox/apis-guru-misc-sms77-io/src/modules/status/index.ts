import { Elysia, t } from 'elysia'
import { StatusModel } from './model'

export const status = new Elysia().get('/status', ({ query }) => { throw new Error('Not implemented') }, {
  query: StatusModel.StatusQuery,
  response: { 200: t.Void() },
  detail: { tags: ['status'], operationId: 'Status' },
})
