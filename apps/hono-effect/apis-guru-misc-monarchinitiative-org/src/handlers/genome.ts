import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const genomeHandler = new Hono().get(
  '/genome/features/within/:build/:reference/:begin/:end',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        build: Schema.String,
        reference: Schema.String,
        begin: Schema.String,
        end: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
