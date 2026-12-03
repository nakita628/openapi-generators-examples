import { Hono } from 'hono'
import { postValidateForVoiceHandler } from '../routes'

export const validateForVoiceHandler = new Hono().post(
  '/validate_for_voice',
  postValidateForVoiceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
