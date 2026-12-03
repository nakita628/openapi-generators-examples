import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ModelResponseOrderListSchema } from '../components'

export const orderListJsonHandler = new Hono().get(
  '/order.list.json',
  describeRoute({
    description: 'Get list of orders from store.',
    operationId: 'OrderList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ModelResponseOrderListSchema)),
          },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['order'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        customer_id: Schema.optionalKey(Schema.String),
        customer_email: Schema.optionalKey(Schema.String),
        phone: Schema.optionalKey(Schema.String),
        order_status: Schema.optionalKey(Schema.String),
        order_status_ids: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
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
        page_cursor: Schema.optionalKey(Schema.String),
        sort_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('order_id'))),
        sort_direction: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('asc'))),
        params: Schema.String.pipe(
          Schema.withDecodingDefaultType(
            Effect.succeed('order_id,customer,totals,address,items,bundles,status'),
          ),
        ),
        response_fields: Schema.optionalKey(Schema.String),
        exclude: Schema.optionalKey(Schema.String),
        created_to: Schema.optionalKey(Schema.String),
        created_from: Schema.optionalKey(Schema.String),
        modified_to: Schema.optionalKey(Schema.String),
        modified_from: Schema.optionalKey(Schema.String),
        store_id: Schema.optionalKey(Schema.String),
        ids: Schema.optionalKey(Schema.String),
        order_ids: Schema.optionalKey(Schema.String),
        ebay_order_status: Schema.optionalKey(Schema.String),
        basket_id: Schema.optionalKey(Schema.String),
        financial_status: Schema.optionalKey(Schema.String),
        fulfillment_status: Schema.optionalKey(Schema.String),
        shipping_method: Schema.optionalKey(Schema.String),
        skip_order_ids: Schema.optionalKey(Schema.String),
        since_id: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        is_deleted: Schema.optionalKey(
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
        shipping_country_iso3: Schema.optionalKey(Schema.String),
        enable_cache: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        delivery_method: Schema.optionalKey(Schema.String),
        ship_node_type: Schema.optionalKey(Schema.String),
        currency_id: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
