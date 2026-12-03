import { Elysia } from 'elysia'
import { ReadyzModel } from './model'

export const readyz = new Elysia().get('/readyz', () => { throw new Error('Not implemented') }, {
  response: { 200: ReadyzModel.check_readyz_readyz_getResponse200 },
  detail: { tags: [], summary: 'Check Readyz', operationId: 'check_readyz_readyz_get' },
})
