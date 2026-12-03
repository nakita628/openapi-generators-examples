import { initTRPC, TRPCError } from '@trpc/server'
import { Example12Schema } from '../components'

const t = initTRPC.create()

export const offerRouter = t.router({
  getOffer: t.procedure.output(Example12Schema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
