import { Elysia, t } from 'elysia'
import { CheckWaitlistStatusModel } from './model'

export const checkWaitlistStatus = new Elysia().post('/check_waitlist_status', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void(), 401: t.Void() },
  detail: {
    tags: [],
    summary: 'checks waitlist status.',
    operationId: 'postCheck_waitlist_status',
  },
})
