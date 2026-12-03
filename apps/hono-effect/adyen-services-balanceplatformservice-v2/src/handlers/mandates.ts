import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { MandateUpdateSchema } from '../components'

export const mandatesHandler = new Hono()
  .get(
    '/mandates',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balanceAccountId: Schema.optionalKey(Schema.String),
          paymentInstrumentId: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mandates/:mandateId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ mandateId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/mandates/:mandateId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ mandateId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(MandateUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mandates/:mandateId/cancel',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ mandateId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
