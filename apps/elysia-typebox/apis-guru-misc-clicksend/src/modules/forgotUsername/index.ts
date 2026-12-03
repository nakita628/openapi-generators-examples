import { Elysia, t } from 'elysia'
import { ForgotUsernameModel } from './model'

export const forgotUsername = new Elysia().put('/forgot-username', ({ body }) => { throw new Error('Not implemented') }, {
  body: ForgotUsernameModel.ForgotUsernameBody,
  response: { 200: t.Void() },
  detail: { tags: ['Forgot Account'], summary: 'Forgot Username', operationId: 'Forgot Username' },
})
