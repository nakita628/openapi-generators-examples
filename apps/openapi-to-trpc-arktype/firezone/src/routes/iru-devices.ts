import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IruDeviceListResponseSchema, IruDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const iruDevicesRouter = t.router({
  getIruDevicesId: t.procedure
    .input(type({ id: 'string' }))
    .output(IruDeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIruDevices: t.procedure
    .input(
      type({ 'limit?': 'number.integer >= 1 & number.integer <= 100', 'page_cursor?': 'string' }),
    )
    .output(IruDeviceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
