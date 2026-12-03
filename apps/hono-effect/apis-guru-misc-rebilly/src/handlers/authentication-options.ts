import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AuthenticationOptionsSchema, ResourceIdSchema } from '../components'

export const authenticationOptionsHandler = new Hono()
  .get(
    '/authentication-options',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/authentication-options',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AuthenticationOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
