import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SendWhisperBodySchema } from '../components'

export const whispersHandler = new Hono().post(
  '/whispers',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ from_user_id: Schema.String, to_user_id: Schema.String }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(SendWhisperBodySchema)),
  (c) => { throw new Error('Not implemented') },
)
