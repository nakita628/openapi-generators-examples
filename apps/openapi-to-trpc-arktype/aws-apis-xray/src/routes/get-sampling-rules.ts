import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetSamplingRulesResultSchema } from '../components'

const t = initTRPC.create()

export const GetSamplingRulesRouter = t.router({
  postGetSamplingRules: t.procedure
    .input(type({ 'NextToken?': 'string' }))
    .output(GetSamplingRulesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
