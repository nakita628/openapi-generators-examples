import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const postDumpsHandler = defineHandler({})

export const getHealthHandler = defineHandler({})

export const getIndexesHandler = defineHandler({
  query: { '~standard': type({ 'offset?': 'string', 'limit?': 'string' })['~standard'] },
})

export const postIndexesHandler = defineHandler({
  json: { '~standard': type({ 'primaryKey?': 'string', 'uid?': 'string' })['~standard'] },
})

export const getIndexesBooksHandler = defineHandler({})

export const deleteIndexesBooksHandler = defineHandler({})

export const patchIndexesBooksHandler = defineHandler({
  json: { '~standard': type({ 'primaryKey?': 'string' })['~standard'] },
})

export const getIndexesBooksDocumentsHandler = defineHandler({
  query: {
    '~standard': type({ 'limit?': 'string', 'offset?': 'string', 'fields?': 'string' })[
      '~standard'
    ],
  },
})

export const putIndexesBooksDocumentsHandler = defineHandler({
  query: { '~standard': type({ 'primaryKey?': 'string' })['~standard'] },
  json: {
    '~standard': type(type({ 'author?': 'string', 'date?': 'string', 'id?': 'number' })).array()[
      '~standard'
    ],
  },
})

export const postIndexesBooksDocumentsHandler = defineHandler({
  query: { '~standard': type({ 'primaryKey?': 'string' })['~standard'] },
  json: {
    '~standard': type(
      type({
        'author?': 'string',
        'genre?': 'string',
        'id?': 'number',
        'price?': 'number',
        'title?': 'string',
      }),
    ).array()['~standard'],
  },
})

export const deleteIndexesBooksDocumentsHandler = defineHandler({})

export const deleteIndexesBooksDocuments1Handler = defineHandler({})

export const getIndexesBooksDocuments2Handler = defineHandler({
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
})

export const postIndexesBooksDocumentsDeleteBatchHandler = defineHandler({
  json: { '~standard': type('number[]')['~standard'] },
})

export const getIndexesBooksSearchHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postIndexesBooksSearchHandler = defineHandler({
  json: {
    '~standard': type({ 'attributesToHighlight?': 'string[]', 'q?': 'string' })['~standard'],
  },
})

export const getIndexesBooksSettingsHandler = defineHandler({})

export const deleteIndexesBooksSettingsHandler = defineHandler({})

export const patchIndexesBooksSettingsHandler = defineHandler({
  json: {
    '~standard': type({
      'displayedAttributes?': 'string[]',
      'filterableAttributes?': 'string[]',
      'searchableAttributes?': 'string[]',
      'sortableAttributes?': 'string[]',
      'stopWords?': 'string[]',
    })['~standard'],
  },
})

export const getIndexesBooksSettingsDisplayedAttributesHandler = defineHandler({})

export const putIndexesBooksSettingsDisplayedAttributesHandler = defineHandler({
  json: { '~standard': type('string[]')['~standard'] },
})

export const deleteIndexesBooksSettingsDisplayedAttributesHandler = defineHandler({})

export const getIndexesBooksSettingsDistinctAttributeHandler = defineHandler({})

export const putIndexesBooksSettingsDistinctAttributeHandler = defineHandler({})

export const deleteIndexesBooksSettingsDistinctAttributeHandler = defineHandler({})

export const getIndexesBooksSettingsFacetingHandler = defineHandler({})

export const deleteIndexesBooksSettingsFacetingHandler = defineHandler({})

export const patchIndexesBooksSettingsFacetingHandler = defineHandler({
  json: { '~standard': type({ 'maxValuesPerFacet?': 'number' })['~standard'] },
})

export const getIndexesBooksSettingsFilterableAttributesHandler = defineHandler({})

export const putIndexesBooksSettingsFilterableAttributesHandler = defineHandler({
  json: { '~standard': type('string[]')['~standard'] },
})

export const deleteIndexesBooksSettingsFilterableAttributesHandler = defineHandler({})

export const getIndexesBooksSettingsPaginationHandler = defineHandler({})

export const deleteIndexesBooksSettingsPaginationHandler = defineHandler({})

export const patchIndexesBooksSettingsPaginationHandler = defineHandler({
  json: { '~standard': type({ 'maxTotalHits?': 'number' })['~standard'] },
})

export const getIndexesBooksSettingsRankingRulesHandler = defineHandler({})

export const putIndexesBooksSettingsRankingRulesHandler = defineHandler({
  json: { '~standard': type('string[]')['~standard'] },
})

export const deleteIndexesBooksSettingsRankingRulesHandler = defineHandler({})

export const getIndexesBooksSettingsSearchableAttributesHandler = defineHandler({})

export const putIndexesBooksSettingsSearchableAttributesHandler = defineHandler({
  json: { '~standard': type('string[]')['~standard'] },
})

export const deleteIndexesBooksSettingsSearchableAttributesHandler = defineHandler({})

export const getIndexesBooksSettingsSortableAttributesHandler = defineHandler({})

export const putIndexesBooksSettingsSortableAttributesHandler = defineHandler({
  json: { '~standard': type('string[]')['~standard'] },
})

export const deleteIndexesBooksSettingsSortableAttributesHandler = defineHandler({})

export const getIndexesBooksSettingsStopWordsHandler = defineHandler({
  json: { '~standard': type('string[]')['~standard'] },
})

export const putIndexesBooksSettingsStopWordsHandler = defineHandler({
  json: { '~standard': type('string[]')['~standard'] },
})

export const deleteIndexesBooksSettingsStopWordsHandler = defineHandler({})

export const getIndexesBooksSettingsSynonymsHandler = defineHandler({})

export const putIndexesBooksSettingsSynonymsHandler = defineHandler({
  json: { '~standard': type({ 'harry potter?': 'string[]', 'hp?': 'string[]' })['~standard'] },
})

export const deleteIndexesBooksSettingsSynonymsHandler = defineHandler({})

export const getIndexesBooksSettingsTypoToleranceHandler = defineHandler({})

export const deleteIndexesBooksSettingsTypoToleranceHandler = defineHandler({})

export const patchIndexesBooksSettingsTypoToleranceHandler = defineHandler({
  json: {
    '~standard': type({
      'disableOnAttributes?': 'string[]',
      'disableOnWords?': 'string[]',
      'minWordSizeForTypos?': type({ 'oneTypo?': 'number', 'twoTypos?': 'number' }),
    })['~standard'],
  },
})

export const getIndexesBooksStatsHandler = defineHandler({})

export const postIndexesSwapIndexesHandler = defineHandler({
  json: { '~standard': type(type({ 'indexes?': 'string[]' })).array()['~standard'] },
})

export const getKeysHandler = defineHandler({
  query: { '~standard': type({ 'offset?': 'string', 'limit?': 'string' })['~standard'] },
})

export const postKeysHandler = defineHandler({
  json: {
    '~standard': type({
      'actions?': 'string[]',
      'description?': 'string',
      'expiresAt?': 'unknown | null',
      'indexes?': 'string[]',
      'name?': 'string',
    })['~standard'],
  },
})

export const getKeysL8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705Handler =
  defineHandler({})

export const deleteKeysKN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5bHandler =
  defineHandler({})

export const patchKeysWYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2ddHandler =
  defineHandler({ json: { '~standard': type({ 'description?': 'string' })['~standard'] } })

export const getStatsHandler = defineHandler({})

export const getTasksHandler = defineHandler({
  query: {
    '~standard': type({
      'uids?': 'string',
      'indexUids?': 'string',
      'types?': 'string',
      'statuses?': 'string',
      'beforeEnqueuedAt?': 'string',
      'afterEnqueuedAt?': 'string',
      'beforeStartedAt?': 'string',
      'afterStartedAt?': 'string',
      'beforeFinishedAt?': 'string',
      'afterFinishedAt?': 'string',
      'canceledBy?': 'string',
      'limit?': 'string',
      'from?': 'string',
    })['~standard'],
  },
})

export const deleteTasksHandler = defineHandler({
  query: {
    '~standard': type({
      'uids?': 'string',
      'indexUids?': 'string',
      'types?': 'string',
      'statuses?': 'string',
      'beforeEnqueuedAt?': 'string',
      'afterEnqueuedAt?': 'string',
      'beforeStartedAt?': 'string',
      'afterStartedAt?': 'string',
      'beforeFinishedAt?': 'string',
      'afterFinishedAt?': 'string',
      'canceledBy?': 'string',
      'limit?': 'string',
      'from?': 'string',
    })['~standard'],
  },
})

export const getTasks0Handler = defineHandler({})

export const postTasksCancelHandler = defineHandler({
  query: {
    '~standard': type({
      'uids?': 'string',
      'indexUids?': 'string',
      'types?': 'string',
      'statuses?': 'string',
      'beforeEnqueuedAt?': 'string',
      'afterEnqueuedAt?': 'string',
      'beforeStartedAt?': 'string',
      'afterStartedAt?': 'string',
      'beforeFinishedAt?': 'string',
      'afterFinishedAt?': 'string',
      'canceledBy?': 'string',
      'limit?': 'string',
      'from?': 'string',
    })['~standard'],
  },
})

export const getVersionHandler = defineHandler({})
