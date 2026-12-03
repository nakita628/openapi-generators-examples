import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AccountNameSchema, KindSchema, ResourceIDSchema } from '../components'

export const publicKeysHandler = new Hono().get(
  '/public_keys/:account/:kind/:identifier',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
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
