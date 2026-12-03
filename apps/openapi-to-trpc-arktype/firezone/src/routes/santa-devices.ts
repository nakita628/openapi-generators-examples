import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SantaDeviceListResponseSchema, SantaDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const santaDevicesRouter = t.router({
  getSantaDevices: t.procedure
    .input(
      type({ 'limit?': 'number.integer >= 1 & number.integer <= 100', 'page_cursor?': 'string' }),
    )
    .output(SantaDeviceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSantaDevicesId: t.procedure
    .input(type({ id: 'string' }))
    .output(SantaDeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
