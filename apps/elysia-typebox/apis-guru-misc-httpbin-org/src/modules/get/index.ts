import { Elysia, t } from 'elysia'
import { GetModel } from './model'

export const get = new Elysia().get('/get', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['HTTP Methods'],
    summary: "The request's query parameters.",
    operationId: 'getGet',
  },
})
