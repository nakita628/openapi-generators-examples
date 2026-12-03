import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const questionRouter = t.router({
  getQuestionPageNameMediaTypeExtension: t.procedure
    .input(type({ mediaTypeExtension: "'.json'", pageName: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
