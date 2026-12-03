import { Hono } from 'hono'
import {
  getIndexesHandler,
  postIndexesHandler,
  getIndexesBooksHandler,
  deleteIndexesBooksHandler,
  patchIndexesBooksHandler,
  getIndexesBooksDocumentsHandler,
  putIndexesBooksDocumentsHandler,
  postIndexesBooksDocumentsHandler,
  deleteIndexesBooksDocumentsHandler,
  deleteIndexesBooksDocuments1Handler,
  getIndexesBooksDocuments2Handler,
  postIndexesBooksDocumentsDeleteBatchHandler,
  getIndexesBooksSearchHandler,
  postIndexesBooksSearchHandler,
  getIndexesBooksSettingsHandler,
  deleteIndexesBooksSettingsHandler,
  patchIndexesBooksSettingsHandler,
  getIndexesBooksSettingsDisplayedAttributesHandler,
  putIndexesBooksSettingsDisplayedAttributesHandler,
  deleteIndexesBooksSettingsDisplayedAttributesHandler,
  getIndexesBooksSettingsDistinctAttributeHandler,
  putIndexesBooksSettingsDistinctAttributeHandler,
  deleteIndexesBooksSettingsDistinctAttributeHandler,
  getIndexesBooksSettingsFacetingHandler,
  deleteIndexesBooksSettingsFacetingHandler,
  patchIndexesBooksSettingsFacetingHandler,
  getIndexesBooksSettingsFilterableAttributesHandler,
  putIndexesBooksSettingsFilterableAttributesHandler,
  deleteIndexesBooksSettingsFilterableAttributesHandler,
  getIndexesBooksSettingsPaginationHandler,
  deleteIndexesBooksSettingsPaginationHandler,
  patchIndexesBooksSettingsPaginationHandler,
  getIndexesBooksSettingsRankingRulesHandler,
  putIndexesBooksSettingsRankingRulesHandler,
  deleteIndexesBooksSettingsRankingRulesHandler,
  getIndexesBooksSettingsSearchableAttributesHandler,
  putIndexesBooksSettingsSearchableAttributesHandler,
  deleteIndexesBooksSettingsSearchableAttributesHandler,
  getIndexesBooksSettingsSortableAttributesHandler,
  putIndexesBooksSettingsSortableAttributesHandler,
  deleteIndexesBooksSettingsSortableAttributesHandler,
  getIndexesBooksSettingsStopWordsHandler,
  putIndexesBooksSettingsStopWordsHandler,
  deleteIndexesBooksSettingsStopWordsHandler,
  getIndexesBooksSettingsSynonymsHandler,
  putIndexesBooksSettingsSynonymsHandler,
  deleteIndexesBooksSettingsSynonymsHandler,
  getIndexesBooksSettingsTypoToleranceHandler,
  deleteIndexesBooksSettingsTypoToleranceHandler,
  patchIndexesBooksSettingsTypoToleranceHandler,
  getIndexesBooksStatsHandler,
  postIndexesSwapIndexesHandler,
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
    '/indexes/books',
    getIndexesBooksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/books',
    deleteIndexesBooksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/indexes/books',
    patchIndexesBooksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/books/documents',
    getIndexesBooksDocumentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/indexes/books/documents',
    putIndexesBooksDocumentsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/indexes/books/documents',
    postIndexesBooksDocumentsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/books/documents',
    deleteIndexesBooksDocumentsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/books/documents/1',
    deleteIndexesBooksDocuments1Handler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/books/documents/2',
    getIndexesBooksDocuments2Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/indexes/books/documents/delete-batch',
    postIndexesBooksDocumentsDeleteBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/books/search',
    getIndexesBooksSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/indexes/books/search',
    postIndexesBooksSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/books/settings',
    getIndexesBooksSettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/books/settings',
    deleteIndexesBooksSettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/indexes/books/settings',
    patchIndexesBooksSettingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/books/settings/displayed-attributes',
    getIndexesBooksSettingsDisplayedAttributesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/indexes/books/settings/displayed-attributes',
    putIndexesBooksSettingsDisplayedAttributesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/books/settings/displayed-attributes',
    deleteIndexesBooksSettingsDisplayedAttributesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/books/settings/distinct-attribute',
    getIndexesBooksSettingsDistinctAttributeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/indexes/books/settings/distinct-attribute',
    putIndexesBooksSettingsDistinctAttributeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/books/settings/distinct-attribute',
    deleteIndexesBooksSettingsDistinctAttributeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/books/settings/faceting',
    getIndexesBooksSettingsFacetingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/books/settings/faceting',
    deleteIndexesBooksSettingsFacetingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/indexes/books/settings/faceting',
    patchIndexesBooksSettingsFacetingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/books/settings/filterable-attributes',
    getIndexesBooksSettingsFilterableAttributesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/indexes/books/settings/filterable-attributes',
    putIndexesBooksSettingsFilterableAttributesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/books/settings/filterable-attributes',
    deleteIndexesBooksSettingsFilterableAttributesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/books/settings/pagination',
    getIndexesBooksSettingsPaginationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/books/settings/pagination',
    deleteIndexesBooksSettingsPaginationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/indexes/books/settings/pagination',
    patchIndexesBooksSettingsPaginationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/books/settings/ranking-rules',
    getIndexesBooksSettingsRankingRulesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/indexes/books/settings/ranking-rules',
    putIndexesBooksSettingsRankingRulesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/books/settings/ranking-rules',
    deleteIndexesBooksSettingsRankingRulesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/books/settings/searchable-attributes',
    getIndexesBooksSettingsSearchableAttributesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/indexes/books/settings/searchable-attributes',
    putIndexesBooksSettingsSearchableAttributesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/books/settings/searchable-attributes',
    deleteIndexesBooksSettingsSearchableAttributesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/books/settings/sortable-attributes',
    getIndexesBooksSettingsSortableAttributesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/indexes/books/settings/sortable-attributes',
    putIndexesBooksSettingsSortableAttributesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/books/settings/sortable-attributes',
    deleteIndexesBooksSettingsSortableAttributesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/books/settings/stop-words',
    getIndexesBooksSettingsStopWordsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/indexes/books/settings/stop-words',
    putIndexesBooksSettingsStopWordsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/books/settings/stop-words',
    deleteIndexesBooksSettingsStopWordsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/books/settings/synonyms',
    getIndexesBooksSettingsSynonymsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/indexes/books/settings/synonyms',
    putIndexesBooksSettingsSynonymsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/books/settings/synonyms',
    deleteIndexesBooksSettingsSynonymsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/books/settings/typo-tolerance',
    getIndexesBooksSettingsTypoToleranceHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/books/settings/typo-tolerance',
    deleteIndexesBooksSettingsTypoToleranceHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/indexes/books/settings/typo-tolerance',
    patchIndexesBooksSettingsTypoToleranceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/books/stats',
    getIndexesBooksStatsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/indexes/swap-indexes',
    postIndexesSwapIndexesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
