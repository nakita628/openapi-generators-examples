import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const unpackHandler = new Hono().post(
  '/unpack',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({ file: Schema.instanceOf(File).annotate({ description: 'file' }) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
