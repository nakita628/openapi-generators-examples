import { Hono } from 'hono'
import { postTextToSpeechHandler } from '../routes'

export const textToSpeechHandler = new Hono().post(
  '/TextToSpeech',
  postTextToSpeechHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
