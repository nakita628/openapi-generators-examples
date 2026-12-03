import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LanguageSchema } from '../components'

const t = initTRPC.create()

export const languagesRouter = t.router({
  getLanguages: t.procedure
    .input(type({ 'filter?': "'texttracks'" }))
    .output(type(LanguageSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
