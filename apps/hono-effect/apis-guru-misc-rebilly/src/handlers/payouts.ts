import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PayoutRequestSchema, ResourceIdSchema } from '../components'

export const payoutsHandler = new Hono().post(
  '/payouts',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(PayoutRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
