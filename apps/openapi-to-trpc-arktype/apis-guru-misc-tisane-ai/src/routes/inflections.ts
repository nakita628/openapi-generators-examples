import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const inflectionsRouter = t.router({
  getInflections: t.procedure
    .input(type({ 'language?': 'string', 'lexeme?': 'string', 'family?': 'string' }))
    .output(
      type(
        type({
          'features?': type(type({ 'index?': 'number', 'value?': 'string' })).array(),
          'isLemma?': 'boolean',
          'text?': 'string',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
