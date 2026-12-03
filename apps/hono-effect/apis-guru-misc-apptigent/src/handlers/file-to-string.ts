import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const fileToStringHandler = new Hono().post(
  '/FileToString',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        file: Schema.instanceOf(File).annotate({ description: 'Source file (10MB limit)' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
