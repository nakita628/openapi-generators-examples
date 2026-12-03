import { initTRPC, TRPCError } from '@trpc/server'
import { OBReadParty2Schema } from '../components'

const t = initTRPC.create()

export const partyRouter = t.router({
  getParty: t.procedure.output(OBReadParty2Schema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
