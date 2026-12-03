import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AccountNameSchema } from '../components'

export const caHandler = new Hono().post(
  '/ca/:account/:service_id/sign',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        account: AccountNameSchema,
        service_id: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ jsonSchemaExamples: ['ca-service'] }),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-request-id': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
        ),
        accept: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['application/x-pem-file'] }),
        ),
      }),
    ),
  ),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(Schema.Struct({ csr: Schema.String, ttl: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
