import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErgoPayResponseSchema } from '../components'

export const createbabelHandler = new Hono().get(
  '/createbabel/:address',
  describeRoute({
    operationId: 'ergoPayCreateBabelBox',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErgoPayResponseSchema)) } },
        description: 'OK',
      },
      '400': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        description: 'Bad Request',
      },
      '401': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        description: 'Unauthorized',
      },
      '404': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        description: 'Not Found',
      },
      '409': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        description: 'Conflict',
      },
    },
    tags: ['babel-fee-new-offer-controller'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        tokenId: Schema.String,
        ergAmount: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        tokenAmount: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
