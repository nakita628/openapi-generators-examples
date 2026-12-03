import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LemmatronSchema } from '../components'

const t = initTRPC.create()

export const inflectionsRouter = t.router({
  getInflectionsSourceLangWordIdFilters: t.procedure
    .input(
      type({
        source_lang: "'en' | 'es' | 'hi' | 'nso' | 'tn' | 'zu' | 'de' | 'pt'",
        filters: 'string',
        word_id: 'string',
      }),
    )
    .output(LemmatronSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
