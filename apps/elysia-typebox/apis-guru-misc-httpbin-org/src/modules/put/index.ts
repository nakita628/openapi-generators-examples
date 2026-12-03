import { Elysia, t } from 'elysia'
import { PutModel } from './model'

export const put = new Elysia().put('/put', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['HTTP Methods'],
    summary: "The request's PUT parameters.",
    operationId: 'putPut',
  },
})
