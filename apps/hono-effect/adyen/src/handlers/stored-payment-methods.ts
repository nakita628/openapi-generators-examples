import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { StoredPaymentMethodRequestSchema } from '../components'

export const storedPaymentMethodsHandler = new Hono()
  .get(
    '/storedPaymentMethods',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shopperReference: Schema.optionalKey(Schema.String),
          merchantAccount: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/storedPaymentMethods',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StoredPaymentMethodRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/storedPaymentMethods/:storedPaymentMethodId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ storedPaymentMethodId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ shopperReference: Schema.String, merchantAccount: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
