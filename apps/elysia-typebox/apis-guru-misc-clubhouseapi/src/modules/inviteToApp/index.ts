import { Elysia, t } from 'elysia'
import { InviteToAppModel } from './model'

export const inviteToApp = new Elysia().post('/invite_to_app', ({ body }) => { throw new Error('Not implemented') }, {
  body: InviteToAppModel.postInvite_to_appBody,
  response: { 400: t.Void() },
  detail: {
    tags: [],
    summary: 'invite a user to the app, using one of your invites',
    operationId: 'postInvite_to_app',
  },
})
