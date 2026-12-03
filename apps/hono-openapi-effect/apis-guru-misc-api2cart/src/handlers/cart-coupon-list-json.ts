import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ModelResponseCartCouponListSchema } from '../components'

export const cartCouponListJsonHandler = new Hono().get(
  '/cart.coupon.list.json',
  describeRoute({
    description: 'Get cart coupon discounts.',
    operationId: 'CartCouponList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ModelResponseCartCouponListSchema)),
          },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['cart'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        page_cursor: Schema.optionalKey(Schema.String),
        start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        coupons_ids: Schema.optionalKey(Schema.String),
        store_id: Schema.optionalKey(Schema.String),
        date_start_from: Schema.optionalKey(Schema.String),
        date_start_to: Schema.optionalKey(Schema.String),
        date_end_from: Schema.optionalKey(Schema.String),
        date_end_to: Schema.optionalKey(Schema.String),
        avail: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        lang_id: Schema.optionalKey(Schema.String),
        params: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('id,code,name,description')),
        ),
        response_fields: Schema.optionalKey(Schema.String),
        exclude: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
