import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputTextToSpeechSchema } from '../components'

export const textToSpeechHandler = new Hono().post(
  '/TextToSpeech',
  sValidator('json', Schema.toStandardSchemaV1(InputTextToSpeechSchema)),
  (c) => { throw new Error('Not implemented') },
)
