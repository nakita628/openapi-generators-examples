import { Elysia, t } from 'elysia'
import { UuidModel } from './model'

export const uuid = new Elysia().get('/uuid', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: ['Dynamic data'], summary: 'Return a UUID4.', operationId: 'getUuid' },
})
