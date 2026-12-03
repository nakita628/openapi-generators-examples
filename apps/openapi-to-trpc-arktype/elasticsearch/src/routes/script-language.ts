import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GlobalGetScriptLanguagesLanguageContextSchema } from '../components'

const t = initTRPC.create()

export const scriptLanguageRouter = t.router({
  getScriptLanguage: t.procedure
    .output(
      type({
        language_contexts: type(GlobalGetScriptLanguagesLanguageContextSchema).array(),
        types_allowed: 'string[]',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
