import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ModelResponseOrderListSchema } from '../components'

const t = initTRPC.create()

export const orderListJsonRouter = t.router({
  getOrderListJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer_id: Schema.optionalKey(Schema.String),
          customer_email: Schema.optionalKey(Schema.String),
          phone: Schema.optionalKey(Schema.String),
          order_status: Schema.optionalKey(Schema.String),
          order_status_ids: Schema.optionalKey(Schema.Array(Schema.String)),
          start: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          count: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          page_cursor: Schema.optionalKey(Schema.String),
          sort_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('order_id'))),
          sort_direction: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('asc'))),
          params: Schema.String.pipe(
            Schema.withDecodingDefault(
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
          since_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          is_deleted: Schema.optionalKey(Schema.Boolean),
          shipping_country_iso3: Schema.optionalKey(Schema.String),
          enable_cache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          delivery_method: Schema.optionalKey(Schema.String),
          ship_node_type: Schema.optionalKey(Schema.String),
          currency_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModelResponseOrderListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
