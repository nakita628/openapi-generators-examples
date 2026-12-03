import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const basketLiveShippingServiceCreateJsonRouter = t.router({
  postBasketLiveShippingServiceCreateJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          store_id: Schema.optionalKey(Schema.String),
          name: Schema.String,
          callback: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({ id: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
          ),
          return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          return_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
