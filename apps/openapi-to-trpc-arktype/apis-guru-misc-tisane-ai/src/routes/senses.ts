import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const sensesRouter = t.router({
  getSenses: t.procedure
    .input(type({ 'language?': 'string', 'word?': 'string' }))
    .output(
      type(
        type({
          'families?': type(
            type({ 'Key?': 'number', 'Value?': type({}), 'definition?': 'string' }),
          ).array(),
          'features?': type(
            type({ 'index?': 'number', 'type?': 'string', 'value?': 'string' }),
          ).array(),
          'frequency?': 'number',
          'isLemma?': 'boolean',
          'legacyMapId?': 'number',
          'lemma?': 'string',
          'lexemeId?': 'number',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
