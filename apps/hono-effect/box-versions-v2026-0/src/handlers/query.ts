import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { QueryRequestBodySchema } from '../components'

export const queryHandler = new Hono().post(
  '/query',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  ),
  sValidator('json', Schema.toStandardSchemaV1(QueryRequestBodySchema)),
  (c) => { throw new Error('Not implemented') },
)
