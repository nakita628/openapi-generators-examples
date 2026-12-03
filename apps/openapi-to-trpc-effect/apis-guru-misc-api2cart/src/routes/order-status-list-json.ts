import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const orderStatusListJsonRouter = t.router({
  getOrderStatusListJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ store_id: Schema.optionalKey(Schema.String) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              cart_order_statuses: Schema.optionalKey(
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
