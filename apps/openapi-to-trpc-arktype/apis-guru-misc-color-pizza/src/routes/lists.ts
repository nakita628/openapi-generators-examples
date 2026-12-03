import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListDescriptionSchema } from '../components'

const t = initTRPC.create()

export const listsRouter = t.router({
  getLists: t.procedure
    .output(
      type({
        'listDescriptions?': type({
          'basic?': ListDescriptionSchema,
          'bestOf?': ListDescriptionSchema,
          'chineseTraditional?': ListDescriptionSchema,
          'default?': ListDescriptionSchema,
          'french?': ListDescriptionSchema,
          'html?': ListDescriptionSchema,
          'japaneseTraditional?': ListDescriptionSchema,
          'leCorbusier?': ListDescriptionSchema,
          'nbsIscc?': ListDescriptionSchema,
          'ntc?': ListDescriptionSchema,
          'osxcrayons?': ListDescriptionSchema,
          'ral?': ListDescriptionSchema,
          'ridgway?': ListDescriptionSchema,
          'risograph?': ListDescriptionSchema,
          'sanzoWadaI?': ListDescriptionSchema,
          'thesaurus?': ListDescriptionSchema,
          'werner?': ListDescriptionSchema,
          'wikipedia?': ListDescriptionSchema,
          'windows?': ListDescriptionSchema,
          'x11?': ListDescriptionSchema,
          'xkcd?': ListDescriptionSchema,
        }),
        'localAvailableColorNameLists?': 'string[]',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
