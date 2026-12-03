import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CoreReadyToPaySchema, ResourceIdSchema } from '../components'

export const readyToPayHandler = new Hono().post(
  '/ready-to-pay',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(CoreReadyToPaySchema)),
  (c) => { throw new Error('Not implemented') },
)
