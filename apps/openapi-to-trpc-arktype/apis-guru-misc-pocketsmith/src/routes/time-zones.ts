import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TimeZoneSchema } from '../components'

const t = initTRPC.create()

export const timeZonesRouter = t.router({
  getTimeZones: t.procedure.output(type(TimeZoneSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
