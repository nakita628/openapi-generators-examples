import { Elysia, t } from 'elysia'
import { InviteFromWaitlistModel } from './model'

export const inviteFromWaitlist = new Elysia().post('/invite_from_waitlist', ({ body }) => { throw new Error('Not implemented') }, {
  body: InviteFromWaitlistModel.postInvite_from_waitlistBody,
  response: { 400: t.Void() },
  detail: {
    tags: [],
    summary: 'wave to another user on the waitlist to give them access',
    operationId: 'postInvite_from_waitlist',
  },
})
