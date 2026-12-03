import { Elysia, t } from 'elysia'
import { JsonModel } from './model'

export const json = new Elysia().get('/json', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Response formats'],
    summary: 'Returns a simple JSON document.',
    operationId: 'getJson',
  },
})
