import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const chamberofcommerceHandler = new Hono().get(
  '/chamberofcommerce/:chamberOfCommerceNumber/companyinformation',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ chamberOfCommerceNumber: Schema.String })),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
