import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SpellCheckResponseSchema } from '../components'

const t = initTRPC.create()

export const spellcheckRouter = t.router({
  getSpellcheck: t.procedure
    .input(type({ q: 'string' }))
    .output(SpellCheckResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
