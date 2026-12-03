import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UtilityLabelsSchema } from '../components'

const t = initTRPC.create()

export const domainsRouter = t.router({
  getDomainsSourceDomainsLanguageTargetDomainsLanguage: t.procedure
    .input(
      type({
        source_domains_language: "'en' | 'es' | 'nso' | 'zu' | 'ur' | 'de' | 'pt'",
        target_domains_language: "'es' | 'nso' | 'zu' | 'ms' | 'id' | 'tn' | 'ro' | 'de' | 'pt'",
      }),
    )
    .output(UtilityLabelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsSourceLanguage: t.procedure
    .input(
      type({
        source_language:
          "'en' | 'es' | 'nso' | 'zu' | 'hi' | 'sw' | 'ur' | 'de' | 'pt' | 'ta' | 'gu'",
      }),
    )
    .output(UtilityLabelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
