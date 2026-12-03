import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AudioTranscriptionBodySchema } from '../components'

export const audioHandler = new Hono().put(
  '/audio/transcribe',
  sValidator('json', AudioTranscriptionBodySchema),
  (c) => { throw new Error('Not implemented') },
)
