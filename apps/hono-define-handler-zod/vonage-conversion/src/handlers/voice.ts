import { Hono } from 'hono'
import { postVoiceHandler } from '../routes'

export const voiceHandler = new Hono().post(
  '/voice',
  postVoiceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
