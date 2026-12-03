import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const cqactionsHtmlRouter = t.router({
  postCqactionsHtml: t.procedure
    .input(type({ authorizableId: 'string', changelog: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
