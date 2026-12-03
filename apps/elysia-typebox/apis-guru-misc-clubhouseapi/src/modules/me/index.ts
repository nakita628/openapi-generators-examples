import { Elysia, t } from 'elysia'
import { MeModel } from './model'

export const me = new Elysia().post('/me', ({ body }) => { throw new Error('Not implemented') }, {
  body: MeModel.postMeBody,
  response: { 200: t.Void(), 403: t.Void() },
  detail: { tags: [], summary: 'gets user', operationId: 'postMe' },
})
