import { Elysia } from 'elysia'
import {
  AttributePatternsSchema,
  BTreeMapSchema,
  BrowseQuerySchema,
  ChatSearchParamsSchema,
  ChatSettingsSchema,
  CodeSchema,
  DistributionShiftSchema,
  DocumentDeletionByFilterSchema,
  DocumentEditionByFunctionSchema,
  EmbedderSourceSchema,
  ErrorTypeSchema,
  FacetSearchQuerySchema,
  FacetStatsSchema,
  FacetValuesSortSchema,
  FacetingSettingsSchema,
  FilterFeaturesSchema,
  FilterableAttributesFeaturesSchema,
  FilterableAttributesPatternsSchema,
  FilterableAttributesRuleSchema,
  HitsInfoSchema,
  HybridQuerySchema,
  IndexCreateRequestSchema,
  IndexStatsSchema,
  IndexUidSchema,
  IndexViewSchema,
  KindSchema,
  LocaleSchema,
  LocalizedAttributesRuleViewSchema,
  MatchingStrategySchema,
  MinWordSizeTyposSettingSchema,
  OverridePoolingSchema,
  PaginationSettingsSchema,
  PaginationViewIndexViewSchema,
  PaginationViewValueSchema,
  PrefixSearchSettingsSchema,
  ProximityPrecisionViewSchema,
  RankingRuleViewSchema,
  RankingScoreThresholdSchema,
  ResponseErrorSchema,
  SearchHitSchema,
  SearchQuerySchema,
  SearchResultSchema,
  SettingEmbeddingSettingsSchema,
  SettingsUncheckedSchema,
  SimilarQuerySchema,
  SimilarResultSchema,
  StatusSchema,
  SubEmbeddingSettingsSchema,
  SummarizedTaskViewSchema,
  TypoSettingsSchema,
  UpdateIndexRequestSchema,
} from '../../components/schemas'
import { IndexesModel } from './model'

export const indexes = new Elysia()
  .model({
    AttributePatterns: AttributePatternsSchema,
    BTreeMap: BTreeMapSchema,
    BrowseQuery: BrowseQuerySchema,
    ChatSearchParams: ChatSearchParamsSchema,
    ChatSettings: ChatSettingsSchema,
    Code: CodeSchema,
    DistributionShift: DistributionShiftSchema,
    DocumentDeletionByFilter: DocumentDeletionByFilterSchema,
    DocumentEditionByFunction: DocumentEditionByFunctionSchema,
    EmbedderSource: EmbedderSourceSchema,
    ErrorType: ErrorTypeSchema,
    FacetSearchQuery: FacetSearchQuerySchema,
    FacetStats: FacetStatsSchema,
    FacetValuesSort: FacetValuesSortSchema,
    FacetingSettings: FacetingSettingsSchema,
    FilterFeatures: FilterFeaturesSchema,
    FilterableAttributesFeatures: FilterableAttributesFeaturesSchema,
    FilterableAttributesPatterns: FilterableAttributesPatternsSchema,
    FilterableAttributesRule: FilterableAttributesRuleSchema,
    HitsInfo: HitsInfoSchema,
    HybridQuery: HybridQuerySchema,
    IndexCreateRequest: IndexCreateRequestSchema,
    IndexStats: IndexStatsSchema,
    IndexUid: IndexUidSchema,
    IndexView: IndexViewSchema,
    Kind: KindSchema,
    Locale: LocaleSchema,
    LocalizedAttributesRuleView: LocalizedAttributesRuleViewSchema,
    MatchingStrategy: MatchingStrategySchema,
    MinWordSizeTyposSetting: MinWordSizeTyposSettingSchema,
    OverridePooling: OverridePoolingSchema,
    PaginationSettings: PaginationSettingsSchema,
    PaginationViewIndexView: PaginationViewIndexViewSchema,
    PaginationViewValue: PaginationViewValueSchema,
    PrefixSearchSettings: PrefixSearchSettingsSchema,
    ProximityPrecisionView: ProximityPrecisionViewSchema,
    RankingRuleView: RankingRuleViewSchema,
    RankingScoreThreshold: RankingScoreThresholdSchema,
    ResponseError: ResponseErrorSchema,
    SearchHit: SearchHitSchema,
    SearchQuery: SearchQuerySchema,
    SearchResult: SearchResultSchema,
    SettingEmbeddingSettings: SettingEmbeddingSettingsSchema,
    SettingsUnchecked: SettingsUncheckedSchema,
    SimilarQuery: SimilarQuerySchema,
    SimilarResult: SimilarResultSchema,
    Status: StatusSchema,
    SubEmbeddingSettings: SubEmbeddingSettingsSchema,
    SummarizedTaskView: SummarizedTaskViewSchema,
    TypoSettings: TypoSettingsSchema,
    UpdateIndexRequest: UpdateIndexRequestSchema,
  })
  .get('/indexes', ({ query }) => { throw new Error('Not implemented') }, {
    query: IndexesModel.list_indexesQuery,
    response: { 200: 'PaginationViewIndexView', 401: 'ResponseError' },
    detail: {
      tags: ['Indexes'],
      summary: 'List indexes',
      description: 'List all indexes.',
      operationId: 'list_indexes',
      security: [{ Bearer: ['indexes.get', 'indexes.*', '*'] }],
    },
  })
  .post('/indexes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IndexCreateRequest',
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Indexes'],
      summary: 'Create index',
      description: 'Create an index.',
      operationId: 'create_index',
      security: [{ Bearer: ['indexes.create', 'indexes.*', '*'] }],
    },
  })
  .get('/indexes/:indexUid', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.get_indexParams,
    response: { 200: 'IndexView', 401: 'ResponseError', 404: 'ResponseError' },
    detail: {
      tags: ['Indexes'],
      summary: 'Get index',
      description: 'Get information about an index.',
      operationId: 'get_index',
      security: [{ Bearer: ['indexes.get', 'indexes.*', '*'] }],
    },
  })
  .delete('/indexes/:indexUid', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.delete_indexParams,
    response: { 202: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Indexes'],
      summary: 'Delete index',
      description: 'Delete an index.',
      operationId: 'delete_index',
      security: [{ Bearer: ['indexes.delete', 'indexes.*', '*'] }],
    },
  })
  .patch('/indexes/:indexUid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.update_indexParams,
    body: 'UpdateIndexRequest',
    response: { 202: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Indexes'],
      summary: 'Update index',
      description:
        "Update the `primaryKey` of an index.\nReturn an error if the index doesn't exists yet or if it contains documents.",
      operationId: 'update_index',
      security: [{ Bearer: ['indexes.update', 'indexes.*', '*'] }],
    },
  })
  .post('/indexes/:indexUid/delete-batch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.delete_documents_batchParams,
    body: IndexesModel.delete_documents_batchBody,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Documents'],
      summary: 'Delete documents by batch',
      description: 'Delete a set of documents based on an array of document ids.',
      operationId: 'delete_documents_batch',
      security: [{ Bearer: ['documents.delete', 'documents.*', '*'] }],
    },
  })
  .get('/indexes/:indexUid/documents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.get_documentsParams,
    query: IndexesModel.get_documentsQuery,
    response: { 200: 'PaginationViewValue', 401: 'ResponseError', 404: 'ResponseError' },
    detail: {
      tags: ['Documents'],
      summary: 'Get documents',
      description: 'Get documents by batches.',
      operationId: 'get_documents',
      security: [{ Bearer: ['documents.get', 'documents.*', '*'] }],
    },
  })
  .put('/indexes/:indexUid/documents', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.update_documentsParams,
    query: IndexesModel.update_documentsQuery,
    body: IndexesModel.update_documentsBody,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Documents'],
      summary: 'Add or update documents',
      description:
        'Add a list of documents or update them if they already exist.\nIf you send an already existing document (same id) the old document will be only partially updated according to the fields of the new document. Thus, any fields not present in the new document are kept and remained unchanged.\nTo completely overwrite a document, see Add or replace documents route.\n> info\n> If the provided index does not exist, it will be created.\n> info\n> Use the reserved `_geo` object to add geo coordinates to a document. `_geo` is an object made of `lat` and `lng` field.\n>\n> When the vectorStore feature is enabled you can use the reserved `_vectors` field in your documents.\n> It can accept an array of floats, multiple arrays of floats in an outer array or an object.\n> This object accepts keys corresponding to the different embedders defined your index settings.',
      operationId: 'update_documents',
      security: [{ Bearer: ['documents.add', 'documents.*', '*'] }],
    },
  })
  .post('/indexes/:indexUid/documents', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.replace_documentsParams,
    query: IndexesModel.replace_documentsQuery,
    body: IndexesModel.replace_documentsBody,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Documents'],
      summary: 'Add or replace documents',
      description:
        'Add a list of documents or replace them if they already exist.\n\nIf you send an already existing document (same id) the whole existing document will be overwritten by the new document. Fields previously in the document not present in the new document are removed.\n\nFor a partial update of the document see Add or update documents route.\n> info\n> If the provided index does not exist, it will be created.\n> info\n> Use the reserved `_geo` object to add geo coordinates to a document. `_geo` is an object made of `lat` and `lng` field.\n>\n> When the vectorStore feature is enabled you can use the reserved `_vectors` field in your documents.\n> It can accept an array of floats, multiple arrays of floats in an outer array or an object.\n> This object accepts keys corresponding to the different embedders defined your index settings.',
      operationId: 'replace_documents',
      security: [{ Bearer: ['documents.add', 'documents.*', '*'] }],
    },
  })
  .delete('/indexes/:indexUid/documents', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.clear_all_documentsParams,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Documents'],
      summary: 'Delete all documents',
      description: 'Delete all documents in the specified index.',
      operationId: 'clear_all_documents',
      security: [{ Bearer: ['documents.delete', 'documents.*', '*'] }],
    },
  })
  .post('/indexes/:indexUid/documents/delete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.delete_documents_by_filterParams,
    body: 'DocumentDeletionByFilter',
    response: { 202: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Documents'],
      summary: 'Delete documents by filter',
      description: 'Delete a set of documents based on a filter.',
      operationId: 'delete_documents_by_filter',
      security: [{ Bearer: ['documents.delete', 'documents.*', '*'] }],
    },
  })
  .post('/indexes/:indexUid/documents/edit', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.edit_documents_by_functionParams,
    body: 'DocumentEditionByFunction',
    response: { 202: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Documents'],
      summary: 'Edit documents by function.',
      description:
        'Use a [RHAI function](https://rhai.rs/book/engine/hello-world.html) to edit one or more documents directly in Meilisearch.',
      operationId: 'edit_documents_by_function',
      security: [{ Bearer: ['documents.*', '*'] }],
    },
  })
  .post('/indexes/:indexUid/documents/fetch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.documents_by_query_postParams,
    body: 'BrowseQuery',
    response: { 200: 'PaginationViewValue', 401: 'ResponseError' },
    detail: {
      tags: ['Documents'],
      summary: 'Get documents with POST',
      description: 'Get a set of documents.',
      operationId: 'documents_by_query_post',
      security: [{ Bearer: ['documents.delete', 'documents.*', '*'] }],
    },
  })
  .get('/indexes/:indexUid/documents/:documentId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.get_documentParams,
    query: IndexesModel.get_documentQuery,
    response: {
      200: IndexesModel.get_documentResponse200,
      401: 'ResponseError',
      404: 'ResponseError',
    },
    detail: {
      tags: ['Documents'],
      summary: 'Get one document',
      description: 'Get one document from its primary key.',
      operationId: 'get_document',
      security: [{ Bearer: ['documents.get', 'documents.*', '*'] }],
    },
  })
  .delete('/indexes/:indexUid/documents/:documentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.delete_documentParams,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Documents'],
      summary: 'Delete a document',
      description: 'Delete a single document by id.',
      operationId: 'delete_document',
      security: [{ Bearer: ['documents.delete', 'documents.*', '*'] }],
    },
  })
  .post('/indexes/:indexUid/facet-search', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.searchParams,
    body: 'FacetSearchQuery',
    response: { 200: 'SearchResult', 401: 'ResponseError', 404: 'ResponseError' },
    detail: {
      tags: ['Facet Search'],
      summary: 'Perform a facet search',
      description: 'Search for a facet value within a given facet.',
      operationId: 'search',
      security: [{ Bearer: ['search', '*'] }],
    },
  })
  .get('/indexes/:indexUid/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.search_with_url_queryParams,
    query: IndexesModel.search_with_url_queryQuery,
    response: { 200: 'SearchResult', 401: 'ResponseError', 404: 'ResponseError' },
    detail: {
      tags: ['Indexes', 'Search'],
      summary: 'Search an index with GET',
      description: 'Search for documents matching a specific query in the given index.',
      operationId: 'search_with_url_query',
      security: [{ Bearer: ['search', '*'] }],
    },
  })
  .post('/indexes/:indexUid/search', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.search_with_postParams,
    body: 'SearchQuery',
    response: { 200: 'SearchResult', 401: 'ResponseError', 404: 'ResponseError' },
    detail: {
      tags: ['Indexes', 'Search'],
      summary: 'Search with POST',
      description: 'Search for documents matching a specific query in the given index.',
      operationId: 'search_with_post',
      security: [{ Bearer: ['search', '*'] }],
    },
  })
  .get('/indexes/:indexUid/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.get_allParams,
    response: { 200: 'SettingsUnchecked', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'All settings',
      description:
        "This route allows you to retrieve, configure, or reset all of an index's settings at once.",
      operationId: 'get_all',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .delete('/indexes/:indexUid/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.delete_allParams,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Reset settings',
      description: 'Reset all the settings of an index to their default value.',
      operationId: 'delete_all',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .patch('/indexes/:indexUid/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.update_allParams,
    body: 'SettingsUnchecked',
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Update settings',
      description:
        'Update the settings of an index.\nPassing null to an index setting will reset it to its default value.\nUpdates in the settings route are partial. This means that any parameters not provided in the body will be left unchanged.\nIf the provided index does not exist, it will be created.',
      operationId: 'update_all',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .get('/indexes/:indexUid/settings/chat', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.getchatParams,
    response: { 200: 'ChatSettings', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Get chat',
      description: 'Get an user defined chat',
      operationId: 'getchat',
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    },
  })
  .put('/indexes/:indexUid/settings/chat', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.putchatParams,
    body: 'ChatSettings',
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Update chat',
      description: "Update an index's user defined chat",
      operationId: 'putchat',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .delete('/indexes/:indexUid/settings/chat', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.deletechatParams,
    body: 'ChatSettings',
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Reset chat',
      description: "Reset an index's chat to its default value",
      operationId: 'deletechat',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .get('/indexes/:indexUid/settings/dictionary', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.getdictionaryParams,
    response: { 200: IndexesModel.getdictionaryResponse200, 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Get dictionary',
      description: 'Get an user defined dictionary',
      operationId: 'getdictionary',
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    },
  })
  .put('/indexes/:indexUid/settings/dictionary', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.putdictionaryParams,
    body: IndexesModel.putdictionaryBody,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Update dictionary',
      description: "Update an index's user defined dictionary",
      operationId: 'putdictionary',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .delete('/indexes/:indexUid/settings/dictionary', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.deletedictionaryParams,
    body: IndexesModel.deletedictionaryBody,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Reset dictionary',
      description: "Reset an index's dictionary to its default value",
      operationId: 'deletedictionary',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .get('/indexes/:indexUid/settings/displayed-attributes', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.getdisplayedAttributesParams,
    response: { 200: IndexesModel.getdisplayedAttributesResponse200, 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Get displayedAttributes',
      description: 'Get an user defined displayedAttributes',
      operationId: 'getdisplayedAttributes',
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    },
  })
  .put('/indexes/:indexUid/settings/displayed-attributes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.putdisplayedAttributesParams,
    body: IndexesModel.putdisplayedAttributesBody,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Update displayedAttributes',
      description: "Update an index's user defined displayedAttributes",
      operationId: 'putdisplayedAttributes',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .delete('/indexes/:indexUid/settings/displayed-attributes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.deletedisplayedAttributesParams,
    body: IndexesModel.deletedisplayedAttributesBody,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Reset displayedAttributes',
      description: "Reset an index's displayedAttributes to its default value",
      operationId: 'deletedisplayedAttributes',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .get('/indexes/:indexUid/settings/distinct-attribute', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.getdistinctAttributeParams,
    response: { 200: IndexesModel.getdistinctAttributeResponse200, 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Get distinctAttribute',
      description: 'Get an user defined distinctAttribute',
      operationId: 'getdistinctAttribute',
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    },
  })
  .put('/indexes/:indexUid/settings/distinct-attribute', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.putdistinctAttributeParams,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Update distinctAttribute',
      description: "Update an index's user defined distinctAttribute",
      operationId: 'putdistinctAttribute',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .delete('/indexes/:indexUid/settings/distinct-attribute', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.deletedistinctAttributeParams,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Reset distinctAttribute',
      description: "Reset an index's distinctAttribute to its default value",
      operationId: 'deletedistinctAttribute',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .get('/indexes/:indexUid/settings/embedders', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.getembeddersParams,
    response: { 200: IndexesModel.getembeddersResponse200, 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Get embedders',
      description: 'Get an user defined embedders',
      operationId: 'getembedders',
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    },
  })
  .delete('/indexes/:indexUid/settings/embedders', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.deleteembeddersParams,
    body: IndexesModel.deleteembeddersBody,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Reset embedders',
      description: "Reset an index's embedders to its default value",
      operationId: 'deleteembedders',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .patch('/indexes/:indexUid/settings/embedders', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.patchembeddersParams,
    body: IndexesModel.patchembeddersBody,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Update embedders',
      description: "Update an index's user defined embedders",
      operationId: 'patchembedders',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .get('/indexes/:indexUid/settings/facet-search', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.getfacetSearchParams,
    response: { 200: IndexesModel.getfacetSearchResponse200, 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Get facetSearch',
      description: 'Get an user defined facetSearch',
      operationId: 'getfacetSearch',
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    },
  })
  .put('/indexes/:indexUid/settings/facet-search', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.putfacetSearchParams,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Update facetSearch',
      description: "Update an index's user defined facetSearch",
      operationId: 'putfacetSearch',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .delete('/indexes/:indexUid/settings/facet-search', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.deletefacetSearchParams,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Reset facetSearch',
      description: "Reset an index's facetSearch to its default value",
      operationId: 'deletefacetSearch',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .get('/indexes/:indexUid/settings/faceting', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.getfacetingParams,
    response: { 200: 'FacetingSettings', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Get faceting',
      description: 'Get an user defined faceting',
      operationId: 'getfaceting',
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    },
  })
  .delete('/indexes/:indexUid/settings/faceting', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.deletefacetingParams,
    body: 'FacetingSettings',
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Reset faceting',
      description: "Reset an index's faceting to its default value",
      operationId: 'deletefaceting',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .patch('/indexes/:indexUid/settings/faceting', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.patchfacetingParams,
    body: 'FacetingSettings',
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Update faceting',
      description: "Update an index's user defined faceting",
      operationId: 'patchfaceting',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .get('/indexes/:indexUid/settings/filterable-attributes', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.getfilterableAttributesParams,
    response: { 200: IndexesModel.getfilterableAttributesResponse200, 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Get filterableAttributes',
      description: 'Get an user defined filterableAttributes',
      operationId: 'getfilterableAttributes',
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    },
  })
  .put('/indexes/:indexUid/settings/filterable-attributes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.putfilterableAttributesParams,
    body: IndexesModel.putfilterableAttributesBody,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Update filterableAttributes',
      description: "Update an index's user defined filterableAttributes",
      operationId: 'putfilterableAttributes',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .delete('/indexes/:indexUid/settings/filterable-attributes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.deletefilterableAttributesParams,
    body: IndexesModel.deletefilterableAttributesBody,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Reset filterableAttributes',
      description: "Reset an index's filterableAttributes to its default value",
      operationId: 'deletefilterableAttributes',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .get('/indexes/:indexUid/settings/localized-attributes', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.getlocalizedAttributesParams,
    response: { 200: IndexesModel.getlocalizedAttributesResponse200, 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Get localizedAttributes',
      description: 'Get an user defined localizedAttributes',
      operationId: 'getlocalizedAttributes',
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    },
  })
  .put('/indexes/:indexUid/settings/localized-attributes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.putlocalizedAttributesParams,
    body: IndexesModel.putlocalizedAttributesBody,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Update localizedAttributes',
      description: "Update an index's user defined localizedAttributes",
      operationId: 'putlocalizedAttributes',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .delete('/indexes/:indexUid/settings/localized-attributes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.deletelocalizedAttributesParams,
    body: IndexesModel.deletelocalizedAttributesBody,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Reset localizedAttributes',
      description: "Reset an index's localizedAttributes to its default value",
      operationId: 'deletelocalizedAttributes',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .get('/indexes/:indexUid/settings/non-separator-tokens', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.getnonSeparatorTokensParams,
    response: { 200: IndexesModel.getnonSeparatorTokensResponse200, 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Get nonSeparatorTokens',
      description: 'Get an user defined nonSeparatorTokens',
      operationId: 'getnonSeparatorTokens',
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    },
  })
  .put('/indexes/:indexUid/settings/non-separator-tokens', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.putnonSeparatorTokensParams,
    body: IndexesModel.putnonSeparatorTokensBody,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Update nonSeparatorTokens',
      description: "Update an index's user defined nonSeparatorTokens",
      operationId: 'putnonSeparatorTokens',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .delete('/indexes/:indexUid/settings/non-separator-tokens', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.deletenonSeparatorTokensParams,
    body: IndexesModel.deletenonSeparatorTokensBody,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Reset nonSeparatorTokens',
      description: "Reset an index's nonSeparatorTokens to its default value",
      operationId: 'deletenonSeparatorTokens',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .get('/indexes/:indexUid/settings/pagination', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.getpaginationParams,
    response: { 200: 'PaginationSettings', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Get pagination',
      description: 'Get an user defined pagination',
      operationId: 'getpagination',
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    },
  })
  .delete('/indexes/:indexUid/settings/pagination', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.deletepaginationParams,
    body: 'PaginationSettings',
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Reset pagination',
      description: "Reset an index's pagination to its default value",
      operationId: 'deletepagination',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .patch('/indexes/:indexUid/settings/pagination', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.patchpaginationParams,
    body: 'PaginationSettings',
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Update pagination',
      description: "Update an index's user defined pagination",
      operationId: 'patchpagination',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .get('/indexes/:indexUid/settings/prefix-search', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.getprefixSearchParams,
    response: { 200: 'PrefixSearchSettings', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Get prefixSearch',
      description: 'Get an user defined prefixSearch',
      operationId: 'getprefixSearch',
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    },
  })
  .put('/indexes/:indexUid/settings/prefix-search', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.putprefixSearchParams,
    body: 'PrefixSearchSettings',
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Update prefixSearch',
      description: "Update an index's user defined prefixSearch",
      operationId: 'putprefixSearch',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .delete('/indexes/:indexUid/settings/prefix-search', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.deleteprefixSearchParams,
    body: 'PrefixSearchSettings',
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Reset prefixSearch',
      description: "Reset an index's prefixSearch to its default value",
      operationId: 'deleteprefixSearch',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .get('/indexes/:indexUid/settings/proximity-precision', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.getproximityPrecisionParams,
    response: { 200: 'ProximityPrecisionView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Get proximityPrecision',
      description: 'Get an user defined proximityPrecision',
      operationId: 'getproximityPrecision',
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    },
  })
  .put('/indexes/:indexUid/settings/proximity-precision', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.putproximityPrecisionParams,
    body: 'ProximityPrecisionView',
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Update proximityPrecision',
      description: "Update an index's user defined proximityPrecision",
      operationId: 'putproximityPrecision',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .delete('/indexes/:indexUid/settings/proximity-precision', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.deleteproximityPrecisionParams,
    body: 'ProximityPrecisionView',
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Reset proximityPrecision',
      description: "Reset an index's proximityPrecision to its default value",
      operationId: 'deleteproximityPrecision',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .get('/indexes/:indexUid/settings/ranking-rules', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.getrankingRulesParams,
    response: { 200: IndexesModel.getrankingRulesResponse200, 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Get rankingRules',
      description: 'Get an user defined rankingRules',
      operationId: 'getrankingRules',
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    },
  })
  .put('/indexes/:indexUid/settings/ranking-rules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.putrankingRulesParams,
    body: IndexesModel.putrankingRulesBody,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Update rankingRules',
      description: "Update an index's user defined rankingRules",
      operationId: 'putrankingRules',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .delete('/indexes/:indexUid/settings/ranking-rules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.deleterankingRulesParams,
    body: IndexesModel.deleterankingRulesBody,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Reset rankingRules',
      description: "Reset an index's rankingRules to its default value",
      operationId: 'deleterankingRules',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .get('/indexes/:indexUid/settings/search-cutoff-ms', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.getsearchCutoffMsParams,
    response: { 200: IndexesModel.getsearchCutoffMsResponse200, 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Get searchCutoffMs',
      description: 'Get an user defined searchCutoffMs',
      operationId: 'getsearchCutoffMs',
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    },
  })
  .put('/indexes/:indexUid/settings/search-cutoff-ms', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.putsearchCutoffMsParams,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Update searchCutoffMs',
      description: "Update an index's user defined searchCutoffMs",
      operationId: 'putsearchCutoffMs',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .delete('/indexes/:indexUid/settings/search-cutoff-ms', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.deletesearchCutoffMsParams,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Reset searchCutoffMs',
      description: "Reset an index's searchCutoffMs to its default value",
      operationId: 'deletesearchCutoffMs',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .get('/indexes/:indexUid/settings/searchable-attributes', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.getsearchableAttributesParams,
    response: { 200: IndexesModel.getsearchableAttributesResponse200, 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Get searchableAttributes',
      description: 'Get an user defined searchableAttributes',
      operationId: 'getsearchableAttributes',
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    },
  })
  .put('/indexes/:indexUid/settings/searchable-attributes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.putsearchableAttributesParams,
    body: IndexesModel.putsearchableAttributesBody,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Update searchableAttributes',
      description: "Update an index's user defined searchableAttributes",
      operationId: 'putsearchableAttributes',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .delete('/indexes/:indexUid/settings/searchable-attributes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.deletesearchableAttributesParams,
    body: IndexesModel.deletesearchableAttributesBody,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Reset searchableAttributes',
      description: "Reset an index's searchableAttributes to its default value",
      operationId: 'deletesearchableAttributes',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .get('/indexes/:indexUid/settings/separator-tokens', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.getseparatorTokensParams,
    response: { 200: IndexesModel.getseparatorTokensResponse200, 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Get separatorTokens',
      description: 'Get an user defined separatorTokens',
      operationId: 'getseparatorTokens',
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    },
  })
  .put('/indexes/:indexUid/settings/separator-tokens', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.putseparatorTokensParams,
    body: IndexesModel.putseparatorTokensBody,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Update separatorTokens',
      description: "Update an index's user defined separatorTokens",
      operationId: 'putseparatorTokens',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .delete('/indexes/:indexUid/settings/separator-tokens', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.deleteseparatorTokensParams,
    body: IndexesModel.deleteseparatorTokensBody,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Reset separatorTokens',
      description: "Reset an index's separatorTokens to its default value",
      operationId: 'deleteseparatorTokens',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .get('/indexes/:indexUid/settings/sortable-attributes', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.getsortableAttributesParams,
    response: { 200: IndexesModel.getsortableAttributesResponse200, 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Get sortableAttributes',
      description: 'Get an user defined sortableAttributes',
      operationId: 'getsortableAttributes',
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    },
  })
  .put('/indexes/:indexUid/settings/sortable-attributes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.putsortableAttributesParams,
    body: IndexesModel.putsortableAttributesBody,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Update sortableAttributes',
      description: "Update an index's user defined sortableAttributes",
      operationId: 'putsortableAttributes',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .delete('/indexes/:indexUid/settings/sortable-attributes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.deletesortableAttributesParams,
    body: IndexesModel.deletesortableAttributesBody,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Reset sortableAttributes',
      description: "Reset an index's sortableAttributes to its default value",
      operationId: 'deletesortableAttributes',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .get('/indexes/:indexUid/settings/stop-words', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.getstopWordsParams,
    response: { 200: IndexesModel.getstopWordsResponse200, 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Get stopWords',
      description: 'Get an user defined stopWords',
      operationId: 'getstopWords',
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    },
  })
  .put('/indexes/:indexUid/settings/stop-words', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.putstopWordsParams,
    body: IndexesModel.putstopWordsBody,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Update stopWords',
      description: "Update an index's user defined stopWords",
      operationId: 'putstopWords',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .delete('/indexes/:indexUid/settings/stop-words', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.deletestopWordsParams,
    body: IndexesModel.deletestopWordsBody,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Reset stopWords',
      description: "Reset an index's stopWords to its default value",
      operationId: 'deletestopWords',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .get('/indexes/:indexUid/settings/synonyms', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.getsynonymsParams,
    response: { 200: IndexesModel.getsynonymsResponse200, 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Get synonyms',
      description: 'Get an user defined synonyms',
      operationId: 'getsynonyms',
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    },
  })
  .put('/indexes/:indexUid/settings/synonyms', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.putsynonymsParams,
    body: IndexesModel.putsynonymsBody,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Update synonyms',
      description: "Update an index's user defined synonyms",
      operationId: 'putsynonyms',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .delete('/indexes/:indexUid/settings/synonyms', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.deletesynonymsParams,
    body: IndexesModel.deletesynonymsBody,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Reset synonyms',
      description: "Reset an index's synonyms to its default value",
      operationId: 'deletesynonyms',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .get('/indexes/:indexUid/settings/typo-tolerance', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.gettypoToleranceParams,
    response: { 200: 'TypoSettings', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Get typoTolerance',
      description: 'Get an user defined typoTolerance',
      operationId: 'gettypoTolerance',
      security: [{ Bearer: ['settings.get', 'settings.*', '*'] }],
    },
  })
  .delete('/indexes/:indexUid/settings/typo-tolerance', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.deletetypoToleranceParams,
    body: 'TypoSettings',
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Reset typoTolerance',
      description: "Reset an index's typoTolerance to its default value",
      operationId: 'deletetypoTolerance',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .patch('/indexes/:indexUid/settings/typo-tolerance', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.patchtypoToleranceParams,
    body: 'TypoSettings',
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Settings'],
      summary: 'Update typoTolerance',
      description: "Update an index's user defined typoTolerance",
      operationId: 'patchtypoTolerance',
      security: [{ Bearer: ['settings.update', 'settings.*', '*'] }],
    },
  })
  .get('/indexes/:indexUid/similar', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.similar_getParams,
    query: IndexesModel.similar_getQuery,
    response: { 200: 'SimilarResult', 401: 'ResponseError', 404: 'ResponseError' },
    detail: {
      tags: ['Similar documents'],
      summary: 'Get similar documents with GET',
      description: 'Retrieve documents similar to a specific search result.',
      operationId: 'similar_get',
      security: [{ Bearer: ['search', '*'] }],
    },
  })
  .post('/indexes/:indexUid/similar', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.similar_postParams,
    body: 'SimilarQuery',
    response: { 200: 'SimilarResult', 401: 'ResponseError', 404: 'ResponseError' },
    detail: {
      tags: ['Similar documents'],
      summary: 'Get similar documents with POST',
      description: 'Retrieve documents similar to a specific search result.',
      operationId: 'similar_post',
      security: [{ Bearer: ['search', '*'] }],
    },
  })
  .get('/indexes/:indexUid/stats', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.get_index_statsParams,
    response: { 200: 'IndexStats', 401: 'ResponseError', 404: 'ResponseError' },
    detail: {
      tags: ['Stats'],
      summary: 'Get stats of index',
      description: 'Get the stats of an index.',
      operationId: 'get_index_stats',
      security: [{ Bearer: ['stats.get', 'stats.*', '*'] }],
    },
  })
