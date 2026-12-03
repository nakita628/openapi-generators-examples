import { Hono } from 'hono'
import { postSpeechToTextHandler } from '../routes'

export const speechToTextHandler = new Hono().post(
  '/SpeechToText',
  postSpeechToTextHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
