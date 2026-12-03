import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const orderShipmentDeleteJsonRouter = t.router({
  deleteOrderShipmentDeleteJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shipment_id: Schema.String,
          order_id: Schema.String,
          store_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({ status: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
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
