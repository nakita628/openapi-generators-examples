import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RelatedTermsSchema, TermsSuggestedResponseSchema } from '../components'

const t = initTRPC.create()

export const termsRouter = t.router({
  getTermsRelated: t.procedure
    .input(type({ terms: 'string[]' }))
    .output(RelatedTermsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTermsSuggested: t.procedure
    .input(type({ term: 'string', 'limit?': 'number.integer >= 1 & number.integer <= 10' }))
    .output(TermsSuggestedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
