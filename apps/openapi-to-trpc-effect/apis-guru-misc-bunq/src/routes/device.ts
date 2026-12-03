import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeviceListingSchema, DeviceReadSchema } from '../components'

const t = initTRPC.create()

export const deviceRouter = t.router({
  getDevice: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(DeviceListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(DeviceReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
