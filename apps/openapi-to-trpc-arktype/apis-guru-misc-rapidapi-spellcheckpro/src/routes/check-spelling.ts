import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const checkSpellingRouter = t.router({
  postCheckSpelling: t.procedure
    .input(type({ 'lang_code?': 'string', 'text?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
