import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const seerRouter = t.router({
  getSeerModels: t.procedure
    .output(
      type({ models: type('string[]').describe('Names of the LLM models Seer uses') }).describe(
        'Response containing list of actively used LLM model names from Seer.',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
