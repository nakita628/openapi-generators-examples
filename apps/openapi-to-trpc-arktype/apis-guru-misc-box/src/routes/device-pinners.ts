import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DevicePinnerSchema } from '../components'

const t = initTRPC.create()

export const devicePinnersRouter = t.router({
  getDevicePinnersDevicePinnerId: t.procedure
    .input(type({ device_pinner_id: 'string' }))
    .output(DevicePinnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevicePinnersDevicePinnerId: t.procedure
    .input(type({ device_pinner_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
