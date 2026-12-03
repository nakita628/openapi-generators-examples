import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ParseQueryOutputBodySchema } from '../components'

const t = initTRPC.create()

export const parseQueryRouter = t.router({
  getParseQuery: t.procedure
    .input(type({ query: 'string' }))
    .output(ParseQueryOutputBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postParseQuery: t.procedure.output(ParseQueryOutputBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
