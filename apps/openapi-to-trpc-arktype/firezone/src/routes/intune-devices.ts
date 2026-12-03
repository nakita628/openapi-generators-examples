import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IntuneDeviceListResponseSchema, IntuneDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const intuneDevicesRouter = t.router({
  getIntuneDevicesId: t.procedure
    .input(type({ id: 'string' }))
    .output(IntuneDeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntuneDevices: t.procedure
    .input(
      type({ 'limit?': 'number.integer >= 1 & number.integer <= 100', 'page_cursor?': 'string' }),
    )
    .output(IntuneDeviceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
