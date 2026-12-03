import { Elysia, t } from 'elysia'
import { UnpackModel } from './model'

export const unpack = new Elysia().post('/unpack', ({ body }) => { throw new Error('Not implemented') }, {
  body: UnpackModel.unpackBody,
  response: { 200: t.Void(), 400: t.Void(), 500: t.Void() },
  detail: { tags: [], description: 'try to unpack the given file', operationId: 'unpack' },
})
