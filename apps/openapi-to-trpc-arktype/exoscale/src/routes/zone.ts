import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ZoneSchema } from '../components'

const t = initTRPC.create()

export const zoneRouter = t.router({
  getZone: t.procedure.output(type({ 'zones?': type(ZoneSchema).array() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
