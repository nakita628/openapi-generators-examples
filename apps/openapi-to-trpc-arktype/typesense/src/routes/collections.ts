import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CollectionResponseSchema,
  CollectionUpdateSchemaSchema,
  DirtyValuesSchema,
  FieldSchema,
  IndexActionSchema,
  SearchParametersSchema,
  SearchResultSchema,
  VoiceQueryModelCollectionConfigSchema,
} from '../components'

const t = initTRPC.create()

export const collectionsRouter = t.router({
  getCollections: t.procedure
    .input(
      type({
        'getCollectionsParameters?': type({
          'exclude_fields?': type('string').describe(
            'Comma-separated list of fields from the collection to exclude from the response',
          ),
          'limit?': type('number.integer').describe(
            'Number of collections to fetch. Default: returns all collections.\n',
          ),
          'offset?': type('number.integer').describe(
            'Identifies the starting point to return collections when paginating.',
          ),
        }),
      }),
    )
    .output(type(CollectionResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollections: t.procedure
    .input(
      type({
        'src_name?': 'string',
        'copy_documents?': 'boolean',
        name: type('string').describe('Name of the collection'),
        fields: type(FieldSchema)
          .array()
          .describe('A list of fields for querying, filtering and faceting'),
        'default_sorting_field?': type('string').describe(
          'The name of an int32 / float field that determines the order in which the search results are ranked when a sort_by clause is not provided during searching. This field must indicate some kind of popularity.',
        ),
        'token_separators?': type(
          type('string').narrow(
            (data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'),
          ),
        )
          .array()
          .describe(
            'List of symbols or special characters to be used for splitting the text into individual words in addition to space and new-line characters.\n',
          ),
        'synonym_sets?': type('string[]').describe(
          'List of synonym set names to associate with this collection',
        ),
        'enable_nested_fields?': type('boolean').describe(
          'Enables experimental support at a collection level for nested object or object array fields. This field is only available if the Typesense server is version `0.24.0.rcn34` or later.',
        ),
        'symbols_to_index?': type(
          type('string').narrow(
            (data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'),
          ),
        )
          .array()
          .describe('List of symbols or special characters to be indexed.\n'),
        'curation_sets?': type('string[]').describe(
          'List of curation set names to associate with this collection',
        ),
        'voice_query_model?': VoiceQueryModelCollectionConfigSchema,
        'metadata?': type({}).describe(
          'Optional details about the collection, e.g., when it was created, who created it etc.\n',
        ),
      }),
    )
    .output(CollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionName: t.procedure
    .input(type({ collectionName: 'string' }))
    .output(CollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionName: t.procedure
    .input(type({ collectionName: 'string', 'compact_store?': 'boolean' }))
    .output(CollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCollectionsCollectionName: t.procedure
    .input(
      type({
        collectionName: 'string',
        'fields?': type(FieldSchema)
          .array()
          .describe('A list of fields for querying, filtering and faceting'),
        'synonym_sets?': type('string[]').describe(
          'List of synonym set names to associate with this collection',
        ),
        'curation_sets?': type('string[]').describe(
          'List of curation set names to associate with this collection',
        ),
        'metadata?': type({}).describe(
          'Optional details about the collection, e.g., when it was created, who created it etc.\n',
        ),
      }),
    )
    .output(CollectionUpdateSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameDocuments: t.procedure
    .input(
      type({
        collectionName: 'string',
        'action?': IndexActionSchema,
        'dirty_values?': DirtyValuesSchema,
        'remote_embedding_timeout_ms?': 'number.integer',
        'remote_embedding_num_tries?': 'number.integer',
        body: type({}).describe('Can be any key-value pair'),
      }),
    )
    .output(type({}).describe('Can be any key-value pair'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionNameDocuments: t.procedure
    .input(
      type({
        collectionName: 'string',
        'deleteDocumentsParameters?': type({
          filter_by: 'string',
          'batch_size?': type('number.integer').describe(
            'Batch size parameter controls the number of documents that should be deleted at a time. A larger value will speed up deletions, but will impact performance of other operations running on the server.',
          ),
          'ignore_not_found?': 'boolean',
          'truncate?': type('boolean').describe(
            'When true, removes all documents from the collection while preserving the collection and its schema.',
          ),
        }),
      }),
    )
    .output(type({ num_deleted: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCollectionsCollectionNameDocuments: t.procedure
    .input(
      type({
        collectionName: 'string',
        'updateDocumentsParameters?': type({ 'filter_by?': 'string' }),
        body: type({}).describe('Can be any key-value pair'),
      }),
    )
    .output(
      type({
        num_updated: type('number.integer').describe(
          'The number of documents that have been updated',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameDocumentsSearch: t.procedure
    .input(type({ collectionName: 'string', searchParameters: SearchParametersSchema }))
    .output(SearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameDocumentsExport: t.procedure
    .input(
      type({
        collectionName: 'string',
        'exportDocumentsParameters?': type({
          'filter_by?': type('string').describe(
            'Filter conditions for refining your search results. Separate multiple conditions with &&.',
          ),
          'include_fields?': type('string').describe(
            'List of fields from the document to include in the search result',
          ),
          'exclude_fields?': type('string').describe(
            'List of fields from the document to exclude in the search result',
          ),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameDocumentsImport: t.procedure
    .input(
      type({
        collectionName: 'string',
        'importDocumentsParameters?': type({
          'batch_size?': 'number.integer',
          'return_id?': type('boolean').describe(
            "Returning the id of the imported documents. If you want the import response to return the ingested document's id in the response, you can use the return_id parameter.",
          ),
          'remote_embedding_batch_size?': 'number.integer',
          'remote_embedding_timeout_ms?': type('number.integer').describe(
            'Timeout (in milliseconds) for fetching remote embeddings. Default: 60000.',
          ),
          'remote_embedding_num_tries?': type('number.integer').describe(
            'Number of times to retry fetching remote embeddings. Default: 2.',
          ),
          'return_doc?': 'boolean',
          'action?': IndexActionSchema,
          'dirty_values?': DirtyValuesSchema,
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameDocumentsDocumentId: t.procedure
    .input(
      type({
        collectionName: 'string',
        documentId: 'string',
        'include_fields?': 'string',
        'exclude_fields?': 'string',
      }),
    )
    .output(type({}).describe('Can be any key-value pair'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionNameDocumentsDocumentId: t.procedure
    .input(type({ collectionName: 'string', documentId: 'string', 'ignore_not_found?': 'boolean' }))
    .output(type({}).describe('Can be any key-value pair'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCollectionsCollectionNameDocumentsDocumentId: t.procedure
    .input(
      type({
        collectionName: 'string',
        documentId: 'string',
        'dirty_values?': DirtyValuesSchema,
        body: type({}).describe('Can be any key-value pair'),
      }),
    )
    .output(type({}).describe('Can be any key-value pair'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
