import { initTRPC, TRPCError } from '@trpc/server'
import { EpisodeSimpleSchema } from '../components'

const t = initTRPC.create()

export const justListenRouter = t.router({
  getJustListen: t.procedure.output(EpisodeSimpleSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
