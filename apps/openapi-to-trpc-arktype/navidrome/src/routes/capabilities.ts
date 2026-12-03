import { initTRPC, TRPCError } from '@trpc/server'
import { CapabilitiesSchema } from '../components'

const t = initTRPC.create()

export const capabilitiesRouter = t.router({
  getCapabilities: t.procedure.output(CapabilitiesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
