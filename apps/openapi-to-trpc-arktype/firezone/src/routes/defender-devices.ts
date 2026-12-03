import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefenderDeviceListResponseSchema, DefenderDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const defenderDevicesRouter = t.router({
  getDefenderDevices: t.procedure
    .input(
      type({ 'limit?': 'number.integer >= 1 & number.integer <= 100', 'page_cursor?': 'string' }),
    )
    .output(DefenderDeviceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDefenderDevicesDefenderDevice: t.procedure
    .input(type({ defender_device: 'string' }))
    .output(DefenderDeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
