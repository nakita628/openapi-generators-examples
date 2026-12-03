import { Hono } from 'hono'
import { postCallsParticipantsRemoveHandler } from '../routes'

export const callsParticipantsRemoveHandler = new Hono().post(
  '/calls.participants.remove',
  postCallsParticipantsRemoveHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
