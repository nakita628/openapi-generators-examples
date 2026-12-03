import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeviceListingSchema, DeviceReadSchema } from '../components'

const t = initTRPC.create()

export const deviceRouter = t.router({
  getDeviceItemId: t.procedure
    .input(type({ itemId: 'number.integer' }))
    .output(DeviceReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevice: t.procedure.output(type(DeviceListingSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
