import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  SynonymItemDeleteSchemaSchema,
  SynonymItemSchemaSchema,
  SynonymSetDeleteSchemaSchema,
  SynonymSetSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const synonymSetsRouter = t.router({
  getSynonymSets: t.procedure.output(type(SynonymSetSchemaSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSynonymSetsSynonymSetName: t.procedure
    .input(type({ synonymSetName: 'string' }))
    .output(SynonymSetSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSynonymSetsSynonymSetName: t.procedure
    .input(
      type({
        synonymSetName: 'string',
        items: type(SynonymItemSchemaSchema).array().describe('Array of synonym items'),
      }),
    )
    .output(SynonymSetSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSynonymSetsSynonymSetName: t.procedure
    .input(type({ synonymSetName: 'string' }))
    .output(SynonymSetDeleteSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSynonymSetsSynonymSetNameItems: t.procedure
    .input(type({ synonymSetName: 'string' }))
    .output(type(SynonymItemSchemaSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSynonymSetsSynonymSetNameItemsItemId: t.procedure
    .input(type({ synonymSetName: 'string', itemId: 'string' }))
    .output(SynonymItemSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSynonymSetsSynonymSetNameItemsItemId: t.procedure
    .input(
      type({
        synonymSetName: 'string',
        itemId: 'string',
        synonyms: type('string[]').describe('Array of words that should be considered as synonyms'),
        'root?': type('string').describe(
          'For 1-way synonyms, indicates the root word that words in the synonyms parameter map to',
        ),
        'locale?': type('string').describe(
          'Locale for the synonym, leave blank to use the standard tokenizer',
        ),
        'symbols_to_index?': type('string[]').describe(
          'By default, special characters are dropped from synonyms. Use this attribute to specify which special characters should be indexed as is',
        ),
      }),
    )
    .output(SynonymItemSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSynonymSetsSynonymSetNameItemsItemId: t.procedure
    .input(type({ synonymSetName: 'string', itemId: 'string' }))
    .output(SynonymItemDeleteSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
