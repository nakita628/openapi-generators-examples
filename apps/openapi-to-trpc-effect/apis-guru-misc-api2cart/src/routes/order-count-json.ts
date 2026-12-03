import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const orderCountJsonRouter = t.router({
  getOrderCountJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer_id: Schema.optionalKey(Schema.String),
          customer_email: Schema.optionalKey(Schema.String),
          order_status: Schema.optionalKey(Schema.String),
          order_status_ids: Schema.optionalKey(Schema.Array(Schema.String)),
          created_to: Schema.optionalKey(Schema.String),
          created_from: Schema.optionalKey(Schema.String),
          modified_to: Schema.optionalKey(Schema.String),
          modified_from: Schema.optionalKey(Schema.String),
          store_id: Schema.optionalKey(Schema.String),
          ids: Schema.optionalKey(Schema.String),
          order_ids: Schema.optionalKey(Schema.String),
          ebay_order_status: Schema.optionalKey(Schema.String),
          financial_status: Schema.optionalKey(Schema.String),
          fulfillment_status: Schema.optionalKey(Schema.String),
          shipping_method: Schema.optionalKey(Schema.String),
          delivery_method: Schema.optionalKey(Schema.String),
          ship_node_type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              orders_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
          return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          return_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
