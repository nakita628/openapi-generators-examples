import { Hono } from 'hono'
import { postSendVoiceHandler } from '../routes'

export const sendVoiceHandler = new Hono().post(
  '/sendVoice',
  postSendVoiceHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
