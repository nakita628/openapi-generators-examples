import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AudioTranscriptionBodySchema } from '../components'

export const audioHandler = new Hono().put(
  '/audio/transcribe',
  tbValidator('json', AudioTranscriptionBodySchema),
  (c) => { throw new Error('Not implemented') },
)
