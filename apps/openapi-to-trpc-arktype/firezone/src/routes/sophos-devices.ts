import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SophosDeviceListResponseSchema, SophosDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const sophosDevicesRouter = t.router({
  getSophosDevicesId: t.procedure
    .input(type({ id: 'string' }))
    .output(SophosDeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSophosDevices: t.procedure
    .input(
      type({ 'limit?': 'number.integer >= 1 & number.integer <= 100', 'page_cursor?': 'string' }),
    )
    .output(SophosDeviceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
