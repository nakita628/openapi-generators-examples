import { Elysia, t } from 'elysia'
import {
  ApiResponseSchema,
  CollectionResponseSchema,
  CollectionSchemaSchema,
  CollectionUpdateSchemaSchema,
  DirtyValuesSchema,
  DropTokensModeSchema,
  FacetCountsSchema,
  FieldSchema,
  IndexActionSchema,
  SearchGroupedHitSchema,
  SearchHighlightSchema,
  SearchParametersSchema,
  SearchRequestParamsSchema,
  SearchResultSchema,
  SearchResultConversationSchema,
  SearchResultHitSchema,
  VoiceQueryModelCollectionConfigSchema,
} from '../../components/schemas'
import { CollectionsModel } from './model'

export const collections = new Elysia()
  .model({
    ApiResponse: ApiResponseSchema,
    CollectionResponse: CollectionResponseSchema,
    CollectionSchema: CollectionSchemaSchema,
    CollectionUpdateSchema: CollectionUpdateSchemaSchema,
    DirtyValues: DirtyValuesSchema,
    DropTokensMode: DropTokensModeSchema,
    FacetCounts: FacetCountsSchema,
    Field: FieldSchema,
    IndexAction: IndexActionSchema,
    SearchGroupedHit: SearchGroupedHitSchema,
    SearchHighlight: SearchHighlightSchema,
    SearchParameters: SearchParametersSchema,
    SearchRequestParams: SearchRequestParamsSchema,
    SearchResult: SearchResultSchema,
    SearchResultConversation: SearchResultConversationSchema,
    SearchResultHit: SearchResultHitSchema,
    VoiceQueryModelCollectionConfig: VoiceQueryModelCollectionConfigSchema,
  })
  .get('/collections', ({ query }) => { throw new Error('Not implemented') }, {
    query: CollectionsModel.getCollectionsQuery,
    response: { 200: CollectionsModel.getCollectionsResponse200 },
    detail: {
      tags: ['collections'],
      summary: 'List all collections',
      description:
        'Returns a summary of all your collections. The collections are returned sorted by creation date, with the most recent collections appearing first.',
      operationId: 'getCollections',
    },
  })
  .post('/collections', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CollectionsModel.createCollectionQuery,
    body: 'CollectionSchema',
    response: { 201: 'CollectionResponse', 400: 'ApiResponse', 409: 'ApiResponse' },
    detail: {
      tags: ['collections'],
      summary: 'Create a new collection',
      description:
        'When a collection is created, we give it a name and describe the fields that will be indexed from the documents added to the collection.',
      operationId: 'createCollection',
    },
  })
  .get('/collections/:collectionName', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.getCollectionParams,
    response: { 200: 'CollectionResponse', 404: 'ApiResponse' },
    detail: {
      tags: ['collections'],
      summary: 'Retrieve a single collection',
      description: 'Retrieve the details of a collection, given its name.',
      operationId: 'getCollection',
    },
  })
  .delete('/collections/:collectionName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.deleteCollectionParams,
    query: CollectionsModel.deleteCollectionQuery,
    response: { 200: 'CollectionResponse', 404: 'ApiResponse' },
    detail: {
      tags: ['collections'],
      summary: 'Delete a collection',
      description:
        'Permanently drops a collection. This action cannot be undone. For large collections, this might have an impact on read latencies.',
      operationId: 'deleteCollection',
    },
  })
  .patch('/collections/:collectionName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.updateCollectionParams,
    body: 'CollectionUpdateSchema',
    response: { 200: 'CollectionUpdateSchema', 400: 'ApiResponse', 404: 'ApiResponse' },
    detail: {
      tags: ['collections'],
      summary: 'Update a collection',
      description: "Update a collection's schema to modify the fields and their types.",
      operationId: 'updateCollection',
    },
  })
  .post('/collections/:collectionName/documents', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.indexDocumentParams,
    query: CollectionsModel.indexDocumentQuery,
    body: CollectionsModel.indexDocumentBody,
    response: { 201: CollectionsModel.indexDocumentResponse201, 404: 'ApiResponse' },
    detail: {
      tags: ['documents'],
      summary: 'Index a document',
      description:
        'A document to be indexed in a given collection must conform to the schema of the collection.',
      operationId: 'indexDocument',
    },
  })
  .delete('/collections/:collectionName/documents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.deleteDocumentsParams,
    query: CollectionsModel.deleteDocumentsQuery,
    response: { 200: CollectionsModel.deleteDocumentsResponse200, 404: 'ApiResponse' },
    detail: {
      tags: ['documents'],
      summary: 'Delete a bunch of documents',
      description:
        'Delete a bunch of documents that match a specific filter condition. Use the `batch_size` parameter to control the number of documents that should deleted at a time. A larger value will speed up deletions, but will impact performance of other operations running on the server.',
      operationId: 'deleteDocuments',
    },
  })
  .patch('/collections/:collectionName/documents', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.updateDocumentsParams,
    query: CollectionsModel.updateDocumentsQuery,
    body: CollectionsModel.updateDocumentsBody,
    response: {
      200: CollectionsModel.updateDocumentsResponse200,
      400: 'ApiResponse',
      404: 'ApiResponse',
    },
    detail: {
      tags: ['documents'],
      summary: 'Update documents with conditional query',
      description:
        'The filter_by query parameter is used to filter to specify a condition against which the documents are matched. The request body contains the fields that should be updated for any documents that match the filter condition. This endpoint is only available if the Typesense server is version `0.25.0.rc12` or later.',
      operationId: 'updateDocuments',
    },
  })
  .get('/collections/:collectionName/documents/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.searchCollectionParams,
    query: CollectionsModel.searchCollectionQuery,
    response: { 200: 'SearchResult', 400: 'ApiResponse', 404: 'ApiResponse' },
    detail: {
      tags: ['documents'],
      summary: 'Search for documents in a collection',
      description: 'Search for documents in a collection that match the search criteria.',
      operationId: 'searchCollection',
    },
  })
  .get('/collections/:collectionName/documents/export', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.exportDocumentsParams,
    query: CollectionsModel.exportDocumentsQuery,
    response: { 200: t.Void(), 404: 'ApiResponse' },
    detail: {
      tags: ['documents'],
      summary: 'Export all documents in a collection',
      description: 'Export all documents in a collection in JSON lines format.',
      operationId: 'exportDocuments',
    },
  })
  .post('/collections/:collectionName/documents/import', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.importDocumentsParams,
    query: CollectionsModel.importDocumentsQuery,
    body: CollectionsModel.importDocumentsBody,
    response: { 200: t.Void(), 400: 'ApiResponse', 404: 'ApiResponse' },
    detail: {
      tags: ['documents'],
      summary: 'Import documents into a collection',
      description:
        'The documents to be imported must be formatted in a newline delimited JSON structure. You can feed the output file from a Typesense export operation directly as import.',
      operationId: 'importDocuments',
    },
  })
  .get('/collections/:collectionName/documents/:documentId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.getDocumentParams,
    query: CollectionsModel.getDocumentQuery,
    response: { 200: CollectionsModel.getDocumentResponse200, 404: 'ApiResponse' },
    detail: {
      tags: ['documents'],
      summary: 'Retrieve a document',
      description: 'Fetch an individual document from a collection by using its ID.',
      operationId: 'getDocument',
    },
  })
  .delete('/collections/:collectionName/documents/:documentId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.deleteDocumentParams,
    query: CollectionsModel.deleteDocumentQuery,
    response: { 200: CollectionsModel.deleteDocumentResponse200, 404: 'ApiResponse' },
    detail: {
      tags: ['documents'],
      summary: 'Delete a document',
      description: 'Delete an individual document from a collection by using its ID.',
      operationId: 'deleteDocument',
    },
  })
  .patch('/collections/:collectionName/documents/:documentId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.updateDocumentParams,
    query: CollectionsModel.updateDocumentQuery,
    body: CollectionsModel.updateDocumentBody,
    response: { 200: CollectionsModel.updateDocumentResponse200, 404: 'ApiResponse' },
    detail: {
      tags: ['documents'],
      summary: 'Update a document',
      description:
        'Update an individual document from a collection by using its ID. The update can be partial.',
      operationId: 'updateDocument',
    },
  })
