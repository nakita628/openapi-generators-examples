import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AccountNameSchema, ResourceIDSchema } from '../components'

export const policiesHandler = new Hono()
  .put(
    '/policies/:account/policy/:identifier',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account: AccountNameSchema, identifier: ResourceIDSchema }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/policies/:account/policy/:identifier',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account: AccountNameSchema, identifier: ResourceIDSchema }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/:account/policy/:identifier',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account: AccountNameSchema, identifier: ResourceIDSchema }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
