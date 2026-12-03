import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const svgconvertHandler = new Hono().post(
  '/svgconvert',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
