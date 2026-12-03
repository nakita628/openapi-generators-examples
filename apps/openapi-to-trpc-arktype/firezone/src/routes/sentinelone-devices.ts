import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SentinelOneDeviceListResponseSchema, SentinelOneDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const sentineloneDevicesRouter = t.router({
  getSentineloneDevices: t.procedure
    .input(
      type({ 'limit?': 'number.integer >= 1 & number.integer <= 100', 'page_cursor?': 'string' }),
    )
    .output(SentinelOneDeviceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSentineloneDevicesSentineloneAgent: t.procedure
    .input(type({ sentinelone_agent: 'string' }))
    .output(SentinelOneDeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
