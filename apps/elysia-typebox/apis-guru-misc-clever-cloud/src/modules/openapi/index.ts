import { Elysia, t } from 'elysia'
import { OpenapiModel } from './model'

export const openapi = new Elysia().get('/openapi', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: ['all'], operationId: 'getOpenapi' },
})
