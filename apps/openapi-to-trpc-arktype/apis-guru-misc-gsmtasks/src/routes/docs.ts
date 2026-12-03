import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const docsRouter = t.router({
  getDocsSchema: t.procedure
    .input(
      type({
        'format?': "'json' | 'yaml'",
        'lang?':
          "'de' | 'en' | 'es' | 'et' | 'fi' | 'fr' | 'it' | 'lt' | 'lv' | 'pl' | 'ru' | 'sv'",
      }),
    )
    .output(type({ '[string]': 'unknown' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
