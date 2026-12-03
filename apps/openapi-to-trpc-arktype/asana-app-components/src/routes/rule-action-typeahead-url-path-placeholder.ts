import { initTRPC, TRPCError } from '@trpc/server'
import { TypeaheadListRequestSchema, TypeaheadListResponseSchema } from '../components'

const t = initTRPC.create()

export const ruleActionTypeaheadUrlPathPlaceholderRouter = t.router({
  getRuleActionTypeaheadUrlPathPlaceholder: t.procedure
    .input(TypeaheadListRequestSchema)
    .output(TypeaheadListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
