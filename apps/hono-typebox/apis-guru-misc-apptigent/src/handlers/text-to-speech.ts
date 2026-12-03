import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputTextToSpeechSchema } from '../components'

export const textToSpeechHandler = new Hono().post(
  '/TextToSpeech',
  tbValidator('json', InputTextToSpeechSchema),
  (c) => { throw new Error('Not implemented') },
)
