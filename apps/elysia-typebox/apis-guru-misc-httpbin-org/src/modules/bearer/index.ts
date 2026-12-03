import { Elysia, t } from 'elysia'
import { BearerModel } from './model'

export const bearer = new Elysia().get('/bearer', ({ headers }) => { throw new Error('Not implemented') }, {
  headers: BearerModel.getBearerHeaders,
  response: { 200: t.Void(), 401: t.Void() },
  detail: {
    tags: ['Auth'],
    summary: 'Prompts the user for authorization using bearer authentication.',
    operationId: 'getBearer',
  },
})
