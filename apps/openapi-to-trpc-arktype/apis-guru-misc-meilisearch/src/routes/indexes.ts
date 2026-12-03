import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const indexesRouter = t.router({
  getIndexes: t.procedure.input(type({ 'offset?': 'string', 'limit?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIndexes: t.procedure
    .input(type({ 'primaryKey?': 'string', 'uid?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesBooks: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteIndexesBooks: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIndexesBooks: t.procedure.input(type({ 'primaryKey?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexesBooksDocuments: t.procedure
    .input(type({ 'limit?': 'string', 'offset?': 'string', 'fields?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesBooksDocuments: t.procedure
    .input(
      type({
        'primaryKey?': 'string',
        body: type(type({ 'author?': 'string', 'date?': 'string', 'id?': 'number' })).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesBooksDocuments: t.procedure
    .input(
      type({
        'primaryKey?': 'string',
        body: type(
          type({
            'author?': 'string',
            'genre?': 'string',
            'id?': 'number',
            'price?': 'number',
            'title?': 'string',
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesBooksDocuments: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteIndexesBooksDocuments1: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexesBooksDocuments2: t.procedure.input(type({ 'fields?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIndexesBooksDocumentsDeleteBatch: t.procedure.input(type('number[]')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexesBooksSearch: t.procedure
    .input(
      type({
        'q?': 'string',
        'offset?': 'string',
        'limit?': 'string',
        'attributesToRetrieve?': 'string',
        'attributesToCrop?': 'string',
        'attributesToHighlight?': 'string',
        'cropLength?': 'string',
        'cropMarker?': 'string',
        'filter?': 'string',
        'showMatchesPosition?': 'string',
        'facets?': 'string',
        'sort?': 'string',
        'highlightPreTag?': 'string',
        'highlightPostTag?': 'string',
        'matchingStrategy?': 'string',
        'page?': 'string',
        'hitsPerPage?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesBooksSearch: t.procedure
    .input(type({ 'attributesToHighlight?': 'string[]', 'q?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesBooksSettings: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteIndexesBooksSettings: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIndexesBooksSettings: t.procedure
    .input(
      type({
        'displayedAttributes?': 'string[]',
        'filterableAttributes?': 'string[]',
        'searchableAttributes?': 'string[]',
        'sortableAttributes?': 'string[]',
        'stopWords?': 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesBooksSettingsDisplayedAttributes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putIndexesBooksSettingsDisplayedAttributes: t.procedure.input(type('string[]')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteIndexesBooksSettingsDisplayedAttributes: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexesBooksSettingsDistinctAttribute: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putIndexesBooksSettingsDistinctAttribute: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteIndexesBooksSettingsDistinctAttribute: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexesBooksSettingsFaceting: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteIndexesBooksSettingsFaceting: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIndexesBooksSettingsFaceting: t.procedure
    .input(type({ 'maxValuesPerFacet?': 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesBooksSettingsFilterableAttributes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putIndexesBooksSettingsFilterableAttributes: t.procedure.input(type('string[]')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteIndexesBooksSettingsFilterableAttributes: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexesBooksSettingsPagination: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteIndexesBooksSettingsPagination: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIndexesBooksSettingsPagination: t.procedure
    .input(type({ 'maxTotalHits?': 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesBooksSettingsRankingRules: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putIndexesBooksSettingsRankingRules: t.procedure.input(type('string[]')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteIndexesBooksSettingsRankingRules: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexesBooksSettingsSearchableAttributes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putIndexesBooksSettingsSearchableAttributes: t.procedure.input(type('string[]')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteIndexesBooksSettingsSearchableAttributes: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexesBooksSettingsSortableAttributes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putIndexesBooksSettingsSortableAttributes: t.procedure.input(type('string[]')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteIndexesBooksSettingsSortableAttributes: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexesBooksSettingsStopWords: t.procedure.input(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putIndexesBooksSettingsStopWords: t.procedure.input(type('string[]')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteIndexesBooksSettingsStopWords: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexesBooksSettingsSynonyms: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putIndexesBooksSettingsSynonyms: t.procedure
    .input(type({ 'harry potter?': 'string[]', 'hp?': 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesBooksSettingsSynonyms: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexesBooksSettingsTypoTolerance: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteIndexesBooksSettingsTypoTolerance: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIndexesBooksSettingsTypoTolerance: t.procedure
    .input(
      type({
        'disableOnAttributes?': 'string[]',
        'disableOnWords?': 'string[]',
        'minWordSizeForTypos?': type({ 'oneTypo?': 'number', 'twoTypos?': 'number' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesBooksStats: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIndexesSwapIndexes: t.procedure
    .input(type(type({ 'indexes?': 'string[]' })).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
