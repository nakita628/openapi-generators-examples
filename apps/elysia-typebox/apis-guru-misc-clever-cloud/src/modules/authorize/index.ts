import { Elysia, t } from 'elysia'
import { AuthorizeModel } from './model'

export const authorize = new Elysia().post('/authorize', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: ['all'], description: 'Handled by our API.', operationId: 'postAuthorize' },
})
