import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CheckRequestSchema } from '../components'

export const checkHandler = new Hono().post(
  '/check/:format',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'xml']) })),
  ),
  sValidator('form', Schema.toStandardSchemaV1(CheckRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
