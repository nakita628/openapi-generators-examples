import { Hono } from 'hono'
import { postCallsParticipantsAddHandler } from '../routes'

export const callsParticipantsAddHandler = new Hono().post(
  '/calls.participants.add',
  postCallsParticipantsAddHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
