import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { QuoteResponseSchema } from '../components'

const t = initTRPC.create()

export const qodRouter = t.router({
  getQod: t.procedure
    .input(type({ 'category?': 'string', 'language?': 'string' }))
    .output(QuoteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQodCategories: t.procedure
    .input(type({ 'language?': 'string', 'detailed?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQodLanguages: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
