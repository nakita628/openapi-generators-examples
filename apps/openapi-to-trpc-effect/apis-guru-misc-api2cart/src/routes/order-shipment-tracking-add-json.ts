import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OrderShipmentTrackingAddSchema } from '../components'

const t = initTRPC.create()

export const orderShipmentTrackingAddJsonRouter = t.router({
  postOrderShipmentTrackingAddJson: t.procedure
    .input(Schema.toStandardSchemaV1(OrderShipmentTrackingAddSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({ tracking_id: Schema.optionalKey(Schema.String) }),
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
