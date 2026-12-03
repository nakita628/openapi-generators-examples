import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TablebaseJsonSchema } from '../components'

const t = initTRPC.create()

export const antichessRouter = t.router({
  getAntichess: t.procedure
    .input(type({ fen: 'string' }))
    .output(TablebaseJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
