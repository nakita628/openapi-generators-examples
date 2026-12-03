import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AudioTranscriptionBodySchema } from '../components'

export const audioHandler = new Hono().put(
  '/audio/transcribe',
  sValidator('json', Schema.toStandardSchemaV1(AudioTranscriptionBodySchema)),
  (c) => { throw new Error('Not implemented') },
)
