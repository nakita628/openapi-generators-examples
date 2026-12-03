import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { QueryInsightsRequestBodySchema } from '../components'

export const queryInsightsHandler = new Hono().post(
  '/query_insights',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  ),
  sValidator('json', Schema.toStandardSchemaV1(QueryInsightsRequestBodySchema)),
  (c) => { throw new Error('Not implemented') },
)
