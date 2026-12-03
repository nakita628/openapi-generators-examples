import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputTextToSpeechSchema } from '../components'

export const textToSpeechHandler = new Hono().post(
  '/TextToSpeech',
  sValidator('json', InputTextToSpeechSchema),
  (c) => { throw new Error('Not implemented') },
)
