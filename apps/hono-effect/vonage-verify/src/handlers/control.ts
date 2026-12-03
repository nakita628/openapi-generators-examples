import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ControlRequestSchema } from '../components'

export const controlHandler = new Hono().post(
  '/control/:format',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'xml']) })),
  ),
  sValidator('form', Schema.toStandardSchemaV1(ControlRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
