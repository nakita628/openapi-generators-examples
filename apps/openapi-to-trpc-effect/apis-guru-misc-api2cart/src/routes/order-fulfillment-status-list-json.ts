import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const orderFulfillmentStatusListJsonRouter = t.router({
  getOrderFulfillmentStatusListJson: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              order_fulfillment_statuses: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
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
