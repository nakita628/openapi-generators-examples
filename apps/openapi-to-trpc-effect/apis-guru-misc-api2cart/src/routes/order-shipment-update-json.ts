import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OrderShipmentUpdateSchema } from '../components'

const t = initTRPC.create()

export const orderShipmentUpdateJsonRouter = t.router({
  putOrderShipmentUpdateJson: t.procedure
    .input(Schema.toStandardSchemaV1(OrderShipmentUpdateSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              updated_items: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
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
