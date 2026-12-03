import { Hono } from 'hono'
import {
  getIndexesHandler,
  postIndexesHandler,
  getIndexesIndexUidHandler,
  deleteIndexesIndexUidHandler,
  patchIndexesIndexUidHandler,
  postIndexesIndexUidDeleteBatchHandler,
  getIndexesIndexUidDocumentsHandler,
  putIndexesIndexUidDocumentsHandler,
  postIndexesIndexUidDocumentsHandler,
  deleteIndexesIndexUidDocumentsHandler,
  postIndexesIndexUidDocumentsDeleteHandler,
  postIndexesIndexUidDocumentsEditHandler,
  postIndexesIndexUidDocumentsFetchHandler,
  getIndexesIndexUidDocumentsDocumentIdHandler,
  deleteIndexesIndexUidDocumentsDocumentIdHandler,
  postIndexesIndexUidFacetSearchHandler,
  getIndexesIndexUidSearchHandler,
  postIndexesIndexUidSearchHandler,
  getIndexesIndexUidSettingsHandler,
  deleteIndexesIndexUidSettingsHandler,
  patchIndexesIndexUidSettingsHandler,
  getIndexesIndexUidSettingsChatHandler,
  putIndexesIndexUidSettingsChatHandler,
  deleteIndexesIndexUidSettingsChatHandler,
  getIndexesIndexUidSettingsDictionaryHandler,
  putIndexesIndexUidSettingsDictionaryHandler,
  deleteIndexesIndexUidSettingsDictionaryHandler,
  getIndexesIndexUidSettingsDisplayedAttributesHandler,
  putIndexesIndexUidSettingsDisplayedAttributesHandler,
  deleteIndexesIndexUidSettingsDisplayedAttributesHandler,
  getIndexesIndexUidSettingsDistinctAttributeHandler,
  putIndexesIndexUidSettingsDistinctAttributeHandler,
  deleteIndexesIndexUidSettingsDistinctAttributeHandler,
  getIndexesIndexUidSettingsEmbeddersHandler,
  deleteIndexesIndexUidSettingsEmbeddersHandler,
  patchIndexesIndexUidSettingsEmbeddersHandler,
  getIndexesIndexUidSettingsFacetSearchHandler,
  putIndexesIndexUidSettingsFacetSearchHandler,
  deleteIndexesIndexUidSettingsFacetSearchHandler,
  getIndexesIndexUidSettingsFacetingHandler,
  deleteIndexesIndexUidSettingsFacetingHandler,
  patchIndexesIndexUidSettingsFacetingHandler,
  getIndexesIndexUidSettingsFilterableAttributesHandler,
  putIndexesIndexUidSettingsFilterableAttributesHandler,
  deleteIndexesIndexUidSettingsFilterableAttributesHandler,
  getIndexesIndexUidSettingsLocalizedAttributesHandler,
  putIndexesIndexUidSettingsLocalizedAttributesHandler,
  deleteIndexesIndexUidSettingsLocalizedAttributesHandler,
  getIndexesIndexUidSettingsNonSeparatorTokensHandler,
  putIndexesIndexUidSettingsNonSeparatorTokensHandler,
  deleteIndexesIndexUidSettingsNonSeparatorTokensHandler,
  getIndexesIndexUidSettingsPaginationHandler,
  deleteIndexesIndexUidSettingsPaginationHandler,
  patchIndexesIndexUidSettingsPaginationHandler,
  getIndexesIndexUidSettingsPrefixSearchHandler,
  putIndexesIndexUidSettingsPrefixSearchHandler,
  deleteIndexesIndexUidSettingsPrefixSearchHandler,
  getIndexesIndexUidSettingsProximityPrecisionHandler,
  putIndexesIndexUidSettingsProximityPrecisionHandler,
  deleteIndexesIndexUidSettingsProximityPrecisionHandler,
  getIndexesIndexUidSettingsRankingRulesHandler,
  putIndexesIndexUidSettingsRankingRulesHandler,
  deleteIndexesIndexUidSettingsRankingRulesHandler,
  getIndexesIndexUidSettingsSearchCutoffMsHandler,
  putIndexesIndexUidSettingsSearchCutoffMsHandler,
  deleteIndexesIndexUidSettingsSearchCutoffMsHandler,
  getIndexesIndexUidSettingsSearchableAttributesHandler,
  putIndexesIndexUidSettingsSearchableAttributesHandler,
  deleteIndexesIndexUidSettingsSearchableAttributesHandler,
  getIndexesIndexUidSettingsSeparatorTokensHandler,
  putIndexesIndexUidSettingsSeparatorTokensHandler,
  deleteIndexesIndexUidSettingsSeparatorTokensHandler,
  getIndexesIndexUidSettingsSortableAttributesHandler,
  putIndexesIndexUidSettingsSortableAttributesHandler,
  deleteIndexesIndexUidSettingsSortableAttributesHandler,
  getIndexesIndexUidSettingsStopWordsHandler,
  putIndexesIndexUidSettingsStopWordsHandler,
  deleteIndexesIndexUidSettingsStopWordsHandler,
  getIndexesIndexUidSettingsSynonymsHandler,
  putIndexesIndexUidSettingsSynonymsHandler,
  deleteIndexesIndexUidSettingsSynonymsHandler,
  getIndexesIndexUidSettingsTypoToleranceHandler,
  deleteIndexesIndexUidSettingsTypoToleranceHandler,
  patchIndexesIndexUidSettingsTypoToleranceHandler,
  getIndexesIndexUidSimilarHandler,
  postIndexesIndexUidSimilarHandler,
  getIndexesIndexUidStatsHandler,
} from '../routes'

export const indexesHandler = new Hono()
  .get(
    '/indexes',
    getIndexesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/indexes',
    postIndexesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/:indexUid',
    getIndexesIndexUidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/:indexUid',
    deleteIndexesIndexUidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/indexes/:indexUid',
    patchIndexesIndexUidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/indexes/:indexUid/delete-batch',
    postIndexesIndexUidDeleteBatchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/:indexUid/documents',
    getIndexesIndexUidDocumentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/indexes/:indexUid/documents',
    putIndexesIndexUidDocumentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/indexes/:indexUid/documents',
    postIndexesIndexUidDocumentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/:indexUid/documents',
    deleteIndexesIndexUidDocumentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/indexes/:indexUid/documents/delete',
    postIndexesIndexUidDocumentsDeleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/indexes/:indexUid/documents/edit',
    postIndexesIndexUidDocumentsEditHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/indexes/:indexUid/documents/fetch',
    postIndexesIndexUidDocumentsFetchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/:indexUid/documents/:documentId',
    getIndexesIndexUidDocumentsDocumentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/:indexUid/documents/:documentId',
    deleteIndexesIndexUidDocumentsDocumentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/indexes/:indexUid/facet-search',
    postIndexesIndexUidFacetSearchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/:indexUid/search',
    getIndexesIndexUidSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/indexes/:indexUid/search',
    postIndexesIndexUidSearchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/:indexUid/settings',
    getIndexesIndexUidSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/:indexUid/settings',
    deleteIndexesIndexUidSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/indexes/:indexUid/settings',
    patchIndexesIndexUidSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/:indexUid/settings/chat',
    getIndexesIndexUidSettingsChatHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/indexes/:indexUid/settings/chat',
    putIndexesIndexUidSettingsChatHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/:indexUid/settings/chat',
    deleteIndexesIndexUidSettingsChatHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/:indexUid/settings/dictionary',
    getIndexesIndexUidSettingsDictionaryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/indexes/:indexUid/settings/dictionary',
    putIndexesIndexUidSettingsDictionaryHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/:indexUid/settings/dictionary',
    deleteIndexesIndexUidSettingsDictionaryHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/:indexUid/settings/displayed-attributes',
    getIndexesIndexUidSettingsDisplayedAttributesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/indexes/:indexUid/settings/displayed-attributes',
    putIndexesIndexUidSettingsDisplayedAttributesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/:indexUid/settings/displayed-attributes',
    deleteIndexesIndexUidSettingsDisplayedAttributesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/:indexUid/settings/distinct-attribute',
    getIndexesIndexUidSettingsDistinctAttributeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/indexes/:indexUid/settings/distinct-attribute',
    putIndexesIndexUidSettingsDistinctAttributeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/:indexUid/settings/distinct-attribute',
    deleteIndexesIndexUidSettingsDistinctAttributeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/:indexUid/settings/embedders',
    getIndexesIndexUidSettingsEmbeddersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/:indexUid/settings/embedders',
    deleteIndexesIndexUidSettingsEmbeddersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/indexes/:indexUid/settings/embedders',
    patchIndexesIndexUidSettingsEmbeddersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/:indexUid/settings/facet-search',
    getIndexesIndexUidSettingsFacetSearchHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/indexes/:indexUid/settings/facet-search',
    putIndexesIndexUidSettingsFacetSearchHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/:indexUid/settings/facet-search',
    deleteIndexesIndexUidSettingsFacetSearchHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/:indexUid/settings/faceting',
    getIndexesIndexUidSettingsFacetingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/:indexUid/settings/faceting',
    deleteIndexesIndexUidSettingsFacetingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/indexes/:indexUid/settings/faceting',
    patchIndexesIndexUidSettingsFacetingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/:indexUid/settings/filterable-attributes',
    getIndexesIndexUidSettingsFilterableAttributesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/indexes/:indexUid/settings/filterable-attributes',
    putIndexesIndexUidSettingsFilterableAttributesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/:indexUid/settings/filterable-attributes',
    deleteIndexesIndexUidSettingsFilterableAttributesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/:indexUid/settings/localized-attributes',
    getIndexesIndexUidSettingsLocalizedAttributesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/indexes/:indexUid/settings/localized-attributes',
    putIndexesIndexUidSettingsLocalizedAttributesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/:indexUid/settings/localized-attributes',
    deleteIndexesIndexUidSettingsLocalizedAttributesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/:indexUid/settings/non-separator-tokens',
    getIndexesIndexUidSettingsNonSeparatorTokensHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/indexes/:indexUid/settings/non-separator-tokens',
    putIndexesIndexUidSettingsNonSeparatorTokensHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/:indexUid/settings/non-separator-tokens',
    deleteIndexesIndexUidSettingsNonSeparatorTokensHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/:indexUid/settings/pagination',
    getIndexesIndexUidSettingsPaginationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/:indexUid/settings/pagination',
    deleteIndexesIndexUidSettingsPaginationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/indexes/:indexUid/settings/pagination',
    patchIndexesIndexUidSettingsPaginationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/:indexUid/settings/prefix-search',
    getIndexesIndexUidSettingsPrefixSearchHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/indexes/:indexUid/settings/prefix-search',
    putIndexesIndexUidSettingsPrefixSearchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/:indexUid/settings/prefix-search',
    deleteIndexesIndexUidSettingsPrefixSearchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/:indexUid/settings/proximity-precision',
    getIndexesIndexUidSettingsProximityPrecisionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/indexes/:indexUid/settings/proximity-precision',
    putIndexesIndexUidSettingsProximityPrecisionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/:indexUid/settings/proximity-precision',
    deleteIndexesIndexUidSettingsProximityPrecisionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/:indexUid/settings/ranking-rules',
    getIndexesIndexUidSettingsRankingRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/indexes/:indexUid/settings/ranking-rules',
    putIndexesIndexUidSettingsRankingRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/:indexUid/settings/ranking-rules',
    deleteIndexesIndexUidSettingsRankingRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/:indexUid/settings/search-cutoff-ms',
    getIndexesIndexUidSettingsSearchCutoffMsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/indexes/:indexUid/settings/search-cutoff-ms',
    putIndexesIndexUidSettingsSearchCutoffMsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/:indexUid/settings/search-cutoff-ms',
    deleteIndexesIndexUidSettingsSearchCutoffMsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/:indexUid/settings/searchable-attributes',
    getIndexesIndexUidSettingsSearchableAttributesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/indexes/:indexUid/settings/searchable-attributes',
    putIndexesIndexUidSettingsSearchableAttributesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/:indexUid/settings/searchable-attributes',
    deleteIndexesIndexUidSettingsSearchableAttributesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/:indexUid/settings/separator-tokens',
    getIndexesIndexUidSettingsSeparatorTokensHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/indexes/:indexUid/settings/separator-tokens',
    putIndexesIndexUidSettingsSeparatorTokensHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/:indexUid/settings/separator-tokens',
    deleteIndexesIndexUidSettingsSeparatorTokensHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/:indexUid/settings/sortable-attributes',
    getIndexesIndexUidSettingsSortableAttributesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/indexes/:indexUid/settings/sortable-attributes',
    putIndexesIndexUidSettingsSortableAttributesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/:indexUid/settings/sortable-attributes',
    deleteIndexesIndexUidSettingsSortableAttributesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/:indexUid/settings/stop-words',
    getIndexesIndexUidSettingsStopWordsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/indexes/:indexUid/settings/stop-words',
    putIndexesIndexUidSettingsStopWordsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/:indexUid/settings/stop-words',
    deleteIndexesIndexUidSettingsStopWordsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/:indexUid/settings/synonyms',
    getIndexesIndexUidSettingsSynonymsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/indexes/:indexUid/settings/synonyms',
    putIndexesIndexUidSettingsSynonymsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/:indexUid/settings/synonyms',
    deleteIndexesIndexUidSettingsSynonymsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/:indexUid/settings/typo-tolerance',
    getIndexesIndexUidSettingsTypoToleranceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/:indexUid/settings/typo-tolerance',
    deleteIndexesIndexUidSettingsTypoToleranceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/indexes/:indexUid/settings/typo-tolerance',
    patchIndexesIndexUidSettingsTypoToleranceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/:indexUid/similar',
    getIndexesIndexUidSimilarHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/indexes/:indexUid/similar',
    postIndexesIndexUidSimilarHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/:indexUid/stats',
    getIndexesIndexUidStatsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
