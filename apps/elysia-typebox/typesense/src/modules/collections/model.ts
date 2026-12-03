import { t, type UnwrapSchema } from 'elysia'
import {
  CollectionResponseSchema,
  DirtyValuesSchema,
  IndexActionSchema,
  SearchParametersSchema,
} from '../../components/schemas'

export const CollectionsModel = {
  getCollectionsQuery: t.Object({
    getCollectionsParameters: t.Optional(
      t.ObjectString({
        exclude_fields: t.Optional(
          t.String({
            description:
              'Comma-separated list of fields from the collection to exclude from the response',
          }),
        ),
        limit: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Number of collections to fetch. Default: returns all collections.\n',
          }),
        ),
        offset: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Identifies the starting point to return collections when paginating.',
          }),
        ),
      }),
    ),
  }),
  getCollectionsResponse200: t.Array(CollectionResponseSchema),
  createCollectionQuery: t.Object({
    src_name: t.Optional(t.String()),
    copy_documents: t.Optional(t.Boolean()),
  }),
  getCollectionParams: t.Object({ collectionName: t.String() }),
  deleteCollectionParams: t.Object({ collectionName: t.String() }),
  deleteCollectionQuery: t.Object({ compact_store: t.Optional(t.Boolean()) }),
  updateCollectionParams: t.Object({ collectionName: t.String() }),
  indexDocumentParams: t.Object({ collectionName: t.String() }),
  indexDocumentQuery: t.Object({
    action: t.Optional(
      t.UnionEnum(['create', 'update', 'upsert', 'emplace'], {
        example: 'upsert',
        default: undefined,
      }),
    ),
    dirty_values: t.Optional(
      t.UnionEnum(['coerce_or_reject', 'coerce_or_drop', 'drop', 'reject'], { default: undefined }),
    ),
    remote_embedding_timeout_ms: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    remote_embedding_num_tries: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  indexDocumentBody: t.Object({}, { description: 'Can be any key-value pair' }),
  indexDocumentResponse201: t.Object({}, { description: 'Can be any key-value pair' }),
  deleteDocumentsParams: t.Object({ collectionName: t.String() }),
  deleteDocumentsQuery: t.Object({
    deleteDocumentsParameters: t.Optional(
      t.ObjectString({
        filter_by: t.String({ example: 'num_employees:>100 && country: [USA, UK]' }),
        batch_size: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'Batch size parameter controls the number of documents that should be deleted at a time. A larger value will speed up deletions, but will impact performance of other operations running on the server.',
          }),
        ),
        ignore_not_found: t.Optional(t.Boolean()),
        truncate: t.Optional(
          t.Boolean({
            description:
              'When true, removes all documents from the collection while preserving the collection and its schema.',
          }),
        ),
      }),
    ),
  }),
  deleteDocumentsResponse200: t.Object({ num_deleted: t.Integer({ maximum: 9007199254740991 }) }),
  updateDocumentsParams: t.Object({ collectionName: t.String() }),
  updateDocumentsQuery: t.Object({
    updateDocumentsParameters: t.Optional(
      t.ObjectString({
        filter_by: t.Optional(t.String({ example: 'num_employees:>100 && country: [USA, UK]' })),
      }),
    ),
  }),
  updateDocumentsBody: t.Object({}, { description: 'Can be any key-value pair' }),
  updateDocumentsResponse200: t.Object({
    num_updated: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The number of documents that have been updated',
    }),
  }),
  searchCollectionParams: t.Object({ collectionName: t.String() }),
  searchCollectionQuery: t.Object({ searchParameters: SearchParametersSchema }),
  exportDocumentsParams: t.Object({ collectionName: t.String() }),
  exportDocumentsQuery: t.Object({
    exportDocumentsParameters: t.Optional(
      t.ObjectString({
        filter_by: t.Optional(
          t.String({
            description:
              'Filter conditions for refining your search results. Separate multiple conditions with &&.',
          }),
        ),
        include_fields: t.Optional(
          t.String({
            description: 'List of fields from the document to include in the search result',
          }),
        ),
        exclude_fields: t.Optional(
          t.String({
            description: 'List of fields from the document to exclude in the search result',
          }),
        ),
      }),
    ),
  }),
  importDocumentsParams: t.Object({ collectionName: t.String() }),
  importDocumentsQuery: t.Object({
    importDocumentsParameters: t.Optional(
      t.ObjectString({
        batch_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        return_id: t.Optional(
          t.Boolean({
            description:
              "Returning the id of the imported documents. If you want the import response to return the ingested document's id in the response, you can use the return_id parameter.",
          }),
        ),
        remote_embedding_batch_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        remote_embedding_timeout_ms: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'Timeout (in milliseconds) for fetching remote embeddings. Default: 60000.',
          }),
        ),
        remote_embedding_num_tries: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Number of times to retry fetching remote embeddings. Default: 2.',
          }),
        ),
        return_doc: t.Optional(t.Boolean()),
        action: t.Optional(IndexActionSchema),
        dirty_values: t.Optional(DirtyValuesSchema),
      }),
    ),
  }),
  importDocumentsBody: t.String({ description: 'The JSONL file to import' }),
  getDocumentParams: t.Object({ collectionName: t.String(), documentId: t.String() }),
  getDocumentQuery: t.Object({
    include_fields: t.Optional(t.String()),
    exclude_fields: t.Optional(t.String()),
  }),
  getDocumentResponse200: t.Object({}, { description: 'Can be any key-value pair' }),
  deleteDocumentParams: t.Object({ collectionName: t.String(), documentId: t.String() }),
  deleteDocumentQuery: t.Object({ ignore_not_found: t.Optional(t.Boolean()) }),
  deleteDocumentResponse200: t.Object({}, { description: 'Can be any key-value pair' }),
  updateDocumentParams: t.Object({ collectionName: t.String(), documentId: t.String() }),
  updateDocumentQuery: t.Object({
    dirty_values: t.Optional(
      t.UnionEnum(['coerce_or_reject', 'coerce_or_drop', 'drop', 'reject'], { default: undefined }),
    ),
  }),
  updateDocumentBody: t.Object({}, { description: 'Can be any key-value pair' }),
  updateDocumentResponse200: t.Object({}, { description: 'Can be any key-value pair' }),
} as const

export type CollectionsModel = {
  [k in keyof typeof CollectionsModel]: UnwrapSchema<(typeof CollectionsModel)[k]>
}
