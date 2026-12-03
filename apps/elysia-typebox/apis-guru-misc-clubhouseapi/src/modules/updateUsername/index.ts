import { Elysia, t } from 'elysia'
import { UpdateUsernameModel } from './model'

export const updateUsername = new Elysia().post('/update_username', ({ body }) => { throw new Error('Not implemented') }, {
  body: UpdateUsernameModel.postUpdate_usernameBody,
  response: { 200: t.Void(), 400: t.Void() },
  detail: { tags: [], summary: 'edits username.', operationId: 'postUpdate_username' },
})
