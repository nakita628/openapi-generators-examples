import { Elysia, t } from 'elysia'
import { IndexesModel } from './model'

export const indexes = new Elysia()
  .get('/indexes', ({ query }) => { throw new Error('Not implemented') }, {
    query: IndexesModel.getIndexesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Indexes'],
      summary: 'Get indexes',
      description: 'Get indexes',
      operationId: 'getIndexes',
    },
  })
  .post('/indexes', ({ body }) => { throw new Error('Not implemented') }, {
    body: IndexesModel.createIndexWithPrimaryKeyBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Indexes'],
      summary: 'Create index with primary key',
      description: 'Create index with primary key',
      operationId: 'createIndexWithPrimaryKey',
    },
  })
  .get('/indexes/books', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Indexes'],
      summary: 'Show index',
      description: 'Show index',
      operationId: 'showIndex',
    },
  })
  .delete('/indexes/books', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Indexes'],
      summary: 'Delete an index',
      description: 'Delete an index',
      operationId: 'deleteAnIndex',
    },
  })
  .patch('/indexes/books', ({ body }) => { throw new Error('Not implemented') }, {
    body: IndexesModel.udpateIndexBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Indexes'],
      summary: 'Udpate index ',
      description:
        'Can only change the document identifier if it has not already been added before.',
      operationId: 'udpateIndex',
    },
  })
  .get('/indexes/books/documents', ({ query }) => { throw new Error('Not implemented') }, {
    query: IndexesModel.getDocumentsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Documents'],
      summary: 'Get documents',
      description: 'Get documents',
      operationId: 'getDocuments',
    },
  })
  .put('/indexes/books/documents', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: IndexesModel.addOrUpdateDocumentsQuery,
    body: IndexesModel.addOrUpdateDocumentsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Documents'],
      summary: 'Add or update documents',
      description: 'Add or update documents',
      operationId: 'addOrUpdateDocuments',
    },
  })
  .post('/indexes/books/documents', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: IndexesModel.addOrReplaceDocumentsQuery,
    body: IndexesModel.addOrReplaceDocumentsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Documents'],
      summary: 'Add or replace documents',
      description: 'Add or replace documents',
      operationId: 'addOrReplaceDocuments',
    },
  })
  .delete('/indexes/books/documents', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Documents'],
      summary: 'Delete all documents',
      description: 'Delete all documents',
      operationId: 'deleteAllDocuments',
    },
  })
  .delete('/indexes/books/documents/1', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Documents'],
      summary: 'Delete one document',
      description: 'Delete one document',
      operationId: 'deleteOneDocument',
    },
  })
  .get('/indexes/books/documents/2', ({ query }) => { throw new Error('Not implemented') }, {
    query: IndexesModel.getOneDocumentQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Documents'],
      summary: 'Get one document',
      description: 'Get one document',
      operationId: 'getOneDocument',
    },
  })
  .post('/indexes/books/documents/delete-batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: IndexesModel.deleteDocumentsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Documents'],
      summary: 'Delete documents',
      description: 'Delete documents',
      operationId: 'deleteDocuments',
    },
  })
  .get('/indexes/books/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: IndexesModel.searchInIndexQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Search'],
      summary: 'Search in index',
      description: 'Search in index',
      operationId: 'searchInIndex',
    },
  })
  .post('/indexes/books/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: IndexesModel.searchInIndex1Body,
    response: { 200: t.Void() },
    detail: {
      tags: ['Search'],
      summary: 'Search in index',
      description: 'Search in index',
      operationId: 'searchInIndex1',
    },
  })
  .get('/indexes/books/settings', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings'],
      summary: 'Get all settings',
      description: 'Get all settings',
      operationId: 'getAllSettings',
    },
  })
  .delete('/indexes/books/settings', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings'],
      summary: 'Reset all settings',
      description: 'Reset all settings',
      operationId: 'resetAllSettings',
    },
  })
  .patch('/indexes/books/settings', ({ body }) => { throw new Error('Not implemented') }, {
    body: IndexesModel.updateSettingsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings'],
      summary: 'Update settings',
      description: 'Update settings',
      operationId: 'updateSettings',
    },
  })
  .get('/indexes/books/settings/displayed-attributes', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Get displayed attributes',
      description: 'Get displayed attributes',
      operationId: 'getDisplayedAttributes',
    },
  })
  .put('/indexes/books/settings/displayed-attributes', ({ body }) => { throw new Error('Not implemented') }, {
    body: IndexesModel.updateDisplayedAttributesBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Update displayed attributes',
      description: 'Update displayed attributes',
      operationId: 'updateDisplayedAttributes',
    },
  })
  .delete('/indexes/books/settings/displayed-attributes', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Reset displayed attributes',
      description: 'Reset displayed attributes',
      operationId: 'resetDisplayedAttributes',
    },
  })
  .get('/indexes/books/settings/distinct-attribute', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Get distinct attribute',
      description: 'Get distinct attribute',
      operationId: 'getDistinctAttribute',
    },
  })
  .put('/indexes/books/settings/distinct-attribute', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Update distinct attribute',
      description: 'Update distinct attribute',
      operationId: 'updateDistinctAttribute',
    },
  })
  .delete('/indexes/books/settings/distinct-attribute', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Reset distinct attribute',
      description: 'Reset distinct attribute',
      operationId: 'resetDistinctAttribute',
    },
  })
  .get('/indexes/books/settings/faceting', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Get faceting',
      description: 'Get faceting',
      operationId: 'getFaceting',
    },
  })
  .delete('/indexes/books/settings/faceting', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Reset faceting',
      description: 'Reset faceting',
      operationId: 'resetFaceting',
    },
  })
  .patch('/indexes/books/settings/faceting', ({ body }) => { throw new Error('Not implemented') }, {
    body: IndexesModel.updateFacetingBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Update faceting',
      description: 'Update faceting',
      operationId: 'updateFaceting',
    },
  })
  .get('/indexes/books/settings/filterable-attributes', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Get filterable attributes',
      description: 'Get filterable attributes',
      operationId: 'getFilterableAttributes',
    },
  })
  .put('/indexes/books/settings/filterable-attributes', ({ body }) => { throw new Error('Not implemented') }, {
    body: IndexesModel.updateFilterableAttributesBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Update filterable attributes',
      description: 'Update filterable attributes',
      operationId: 'updateFilterableAttributes',
    },
  })
  .delete('/indexes/books/settings/filterable-attributes', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Reset filterable attributes',
      description: 'Reset filterable attributes',
      operationId: 'resetFilterableAttributes',
    },
  })
  .get('/indexes/books/settings/pagination', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Get pagination',
      description: 'Get pagination',
      operationId: 'getPagination',
    },
  })
  .delete('/indexes/books/settings/pagination', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Reset pagination',
      description: 'Reset pagination',
      operationId: 'resetPagination',
    },
  })
  .patch('/indexes/books/settings/pagination', ({ body }) => { throw new Error('Not implemented') }, {
    body: IndexesModel.updatePaginationBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Update pagination',
      description: 'Update pagination',
      operationId: 'updatePagination',
    },
  })
  .get('/indexes/books/settings/ranking-rules', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Get ranking rules',
      description: 'Get ranking rules',
      operationId: 'getRankingRules',
    },
  })
  .put('/indexes/books/settings/ranking-rules', ({ body }) => { throw new Error('Not implemented') }, {
    body: IndexesModel.updateRankingRulesBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Update ranking rules',
      description: 'Update ranking rules',
      operationId: 'updateRankingRules',
    },
  })
  .delete('/indexes/books/settings/ranking-rules', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Reset ranking rules',
      description: 'Reset ranking rules',
      operationId: 'resetRankingRules',
    },
  })
  .get('/indexes/books/settings/searchable-attributes', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Get searchable attributes',
      description: 'Get searchable attributes',
      operationId: 'getSearchableAttributes',
    },
  })
  .put('/indexes/books/settings/searchable-attributes', ({ body }) => { throw new Error('Not implemented') }, {
    body: IndexesModel.updateSearchableAttributesBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Update searchable attributes',
      description: 'Update searchable attributes',
      operationId: 'updateSearchableAttributes',
    },
  })
  .delete('/indexes/books/settings/searchable-attributes', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Reset searchable attributes',
      description: 'Reset searchable attributes',
      operationId: 'resetSearchableAttributes',
    },
  })
  .get('/indexes/books/settings/sortable-attributes', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Get sortable attributes',
      description: 'Get sortable attributes',
      operationId: 'getSortableAttributes',
    },
  })
  .put('/indexes/books/settings/sortable-attributes', ({ body }) => { throw new Error('Not implemented') }, {
    body: IndexesModel.updateSortableAttributesBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Update sortable attributes',
      description: 'Update sortable attributes',
      operationId: 'updateSortableAttributes',
    },
  })
  .delete('/indexes/books/settings/sortable-attributes', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Reset sortable attributes',
      description: 'Reset sortable attributes',
      operationId: 'resetSortableAttributes',
    },
  })
  .get('/indexes/books/settings/stop-words', ({ body }) => { throw new Error('Not implemented') }, {
    body: IndexesModel.getStopWordsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Get stop-words',
      description: 'Get stop-words',
      operationId: 'getStopWords',
    },
  })
  .put('/indexes/books/settings/stop-words', ({ body }) => { throw new Error('Not implemented') }, {
    body: IndexesModel.updateStopWordsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Update stop-words',
      description: 'Update stop-words',
      operationId: 'updateStopWords',
    },
  })
  .delete('/indexes/books/settings/stop-words', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Reset stop-words',
      description: 'Reset stop-words',
      operationId: 'resetStopWords',
    },
  })
  .get('/indexes/books/settings/synonyms', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Get synonyms',
      description: 'Get synonyms',
      operationId: 'getSynonyms',
    },
  })
  .put('/indexes/books/settings/synonyms', ({ body }) => { throw new Error('Not implemented') }, {
    body: IndexesModel.updateSynonymsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Update synonyms',
      description: 'Update synonyms',
      operationId: 'updateSynonyms',
    },
  })
  .delete('/indexes/books/settings/synonyms', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Reset synonyms',
      description: 'Reset synonyms',
      operationId: 'resetSynonyms',
    },
  })
  .get('/indexes/books/settings/typo-tolerance', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Get typo-tolerance',
      description: 'Get typo-tolerance',
      operationId: 'getTypoTolerance',
    },
  })
  .delete('/indexes/books/settings/typo-tolerance', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Reset typo-tolerance',
      description: 'Reset typo-tolerance',
      operationId: 'resetTypoTolerance',
    },
  })
  .patch('/indexes/books/settings/typo-tolerance', ({ body }) => { throw new Error('Not implemented') }, {
    body: IndexesModel.updateTypoToleranceBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Settings', 'Sub-routes'],
      summary: 'Update typo-tolerance',
      description: 'Update typo-tolerance',
      operationId: 'updateTypoTolerance',
    },
  })
  .get('/indexes/books/stats', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Stats'],
      summary: 'Stats of an index',
      description: 'Stats of an index',
      operationId: 'statsOfAnIndex',
    },
  })
  .post('/indexes/swap-indexes', ({ body }) => { throw new Error('Not implemented') }, {
    body: IndexesModel.swapIndexesBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Indexes'],
      summary: 'Swap indexes',
      description: 'Swap indexes',
      operationId: 'swapIndexes',
    },
  })
