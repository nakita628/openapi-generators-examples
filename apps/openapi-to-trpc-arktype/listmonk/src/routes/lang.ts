import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LanguagePackSchema } from '../components'

const t = initTRPC.create()

export const langRouter = t.router({
  getLangLang: t.procedure
    .input(type({ lang: 'string' }))
    .output(type({ 'data?': LanguagePackSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
