import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DevicePinnerSchema } from '../components'

const t = initTRPC.create()

export const devicePinnersRouter = t.router({
  getDevicePinnersDevicePinnerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ device_pinner_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DevicePinnerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevicePinnersDevicePinnerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ device_pinner_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
