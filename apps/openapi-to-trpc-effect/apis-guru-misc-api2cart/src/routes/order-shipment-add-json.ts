import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OrderShipmentAddSchema } from '../components'

const t = initTRPC.create()

export const orderShipmentAddJsonRouter = t.router({
  postOrderShipmentAddJson: t.procedure
    .input(Schema.toStandardSchemaV1(OrderShipmentAddSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({ shipment_id: Schema.optionalKey(Schema.String) }),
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
