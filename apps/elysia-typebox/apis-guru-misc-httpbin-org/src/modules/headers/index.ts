import { Elysia, t } from 'elysia'
import { HeadersModel } from './model'

export const headers = new Elysia().get('/headers', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Request inspection'],
    summary: "Return the incoming request's HTTP headers.",
    operationId: 'getHeaders',
  },
})
