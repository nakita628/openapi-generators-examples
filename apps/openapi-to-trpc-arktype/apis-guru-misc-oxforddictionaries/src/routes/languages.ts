import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LanguagesSchema } from '../components'

const t = initTRPC.create()

export const languagesRouter = t.router({
  getLanguages: t.procedure
    .input(
      type({
        'sourceLanguage?':
          "'es' | 'en' | 'lv' | 'nso' | 'zu' | 'ms' | 'id' | 'tn' | 'ur' | 'hi' | 'sw' | 'ro' | 'de' | 'pt' | 'ta' | 'gu'",
        'targetLanguage?':
          "'es' | 'en' | 'lv' | 'nso' | 'zu' | 'ms' | 'id' | 'tn' | 'ur' | 'hi' | 'sw' | 'ro'",
      }),
    )
    .output(LanguagesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
