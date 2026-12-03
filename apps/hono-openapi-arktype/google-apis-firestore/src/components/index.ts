import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const EmptySchema = type({})
  .describe(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  )
  .configure({ ref: 'Empty' })

export type Empty = typeof EmptySchema.infer

export const GoogleFirestoreAdminV1CreateDatabaseMetadataSchema = type({})
  .describe('Metadata related to the create database operation.')
  .configure({ ref: 'GoogleFirestoreAdminV1CreateDatabaseMetadata' })

export type GoogleFirestoreAdminV1CreateDatabaseMetadata =
  typeof GoogleFirestoreAdminV1CreateDatabaseMetadataSchema.infer

export const GoogleFirestoreAdminV1DeleteDatabaseMetadataSchema = type({})
  .describe('Metadata related to the delete database operation.')
  .configure({ ref: 'GoogleFirestoreAdminV1DeleteDatabaseMetadata' })

export type GoogleFirestoreAdminV1DeleteDatabaseMetadata =
  typeof GoogleFirestoreAdminV1DeleteDatabaseMetadataSchema.infer

export const GoogleFirestoreAdminV1ProgressSchema = type({
  'completedWork?': type('string').describe('The amount of work completed.'),
  'estimatedWork?': type('string').describe('The amount of work estimated.'),
})
  .describe(
    'Describes the progress of the operation. Unit of work is generic and must be interpreted based on where Progress is used.',
  )
  .configure({ ref: 'GoogleFirestoreAdminV1Progress' })

export type GoogleFirestoreAdminV1Progress = typeof GoogleFirestoreAdminV1ProgressSchema.infer

export const GoogleFirestoreAdminV1RestoreDatabaseMetadataSchema = type({
  'backup?': type('string').describe('The name of the backup restoring from.'),
  'database?': type('string').describe('The name of the database being restored to.'),
  'endTime?': type('string').describe('The time the restore finished, unset for ongoing restores.'),
  'operationState?': type(
    "'OPERATION_STATE_UNSPECIFIED' | 'INITIALIZING' | 'PROCESSING' | 'CANCELLING' | 'FINALIZING' | 'SUCCESSFUL' | 'FAILED' | 'CANCELLED'",
  ).describe('The operation state of the restore.'),
  'progressPercentage?': GoogleFirestoreAdminV1ProgressSchema.describe(
    'How far along the restore is as an estimated percentage of remaining time.',
  ),
  'startTime?': type('string').describe('The time the restore was started.'),
})
  .describe('Metadata for the long-running operation from the RestoreDatabase request.')
  .configure({ ref: 'GoogleFirestoreAdminV1RestoreDatabaseMetadata' })

export type GoogleFirestoreAdminV1RestoreDatabaseMetadata =
  typeof GoogleFirestoreAdminV1RestoreDatabaseMetadataSchema.infer

export const GoogleFirestoreAdminV1UpdateDatabaseMetadataSchema = type({})
  .describe('Metadata related to the update database operation.')
  .configure({ ref: 'GoogleFirestoreAdminV1UpdateDatabaseMetadata' })

export type GoogleFirestoreAdminV1UpdateDatabaseMetadata =
  typeof GoogleFirestoreAdminV1UpdateDatabaseMetadataSchema.infer

export const GoogleFirestoreAdminV1beta2ProgressSchema = type({
  'completedWork?': type('string').describe('The amount of work completed.'),
  'estimatedWork?': type('string').describe('The amount of work estimated.'),
})
  .describe(
    'Describes the progress of the operation. Unit of work is generic and must be interpreted based on where Progress is used.',
  )
  .configure({ ref: 'GoogleFirestoreAdminV1beta2Progress' })

export type GoogleFirestoreAdminV1beta2Progress =
  typeof GoogleFirestoreAdminV1beta2ProgressSchema.infer

export const GoogleFirestoreAdminV1beta2ExportDocumentsMetadataSchema = type({
  'collectionIds?': type('string[]').describe('Which collection ids are being exported.'),
  'endTime?': type('string').describe(
    'The time this operation completed. Will be unset if operation still in progress.',
  ),
  'operationState?': type(
    "'OPERATION_STATE_UNSPECIFIED' | 'INITIALIZING' | 'PROCESSING' | 'CANCELLING' | 'FINALIZING' | 'SUCCESSFUL' | 'FAILED' | 'CANCELLED'",
  ).describe('The state of the export operation.'),
  'outputUriPrefix?': type('string').describe('Where the entities are being exported to.'),
  'progressBytes?': GoogleFirestoreAdminV1beta2ProgressSchema.describe(
    'The progress, in bytes, of this operation.',
  ),
  'progressDocuments?': GoogleFirestoreAdminV1beta2ProgressSchema.describe(
    'The progress, in documents, of this operation.',
  ),
  'startTime?': type('string').describe('The time this operation started.'),
})
  .describe(
    'Metadata for google.longrunning.Operation results from FirestoreAdmin.ExportDocuments.',
  )
  .configure({ ref: 'GoogleFirestoreAdminV1beta2ExportDocumentsMetadata' })

export type GoogleFirestoreAdminV1beta2ExportDocumentsMetadata =
  typeof GoogleFirestoreAdminV1beta2ExportDocumentsMetadataSchema.infer

export const GoogleFirestoreAdminV1beta2ExportDocumentsRequestSchema = type({
  'collectionIds?': type('string[]').describe(
    'Which collection ids to export. Unspecified means all collections.',
  ),
  'outputUriPrefix?': type('string').describe(
    'The output URI. Currently only supports Google Cloud Storage URIs of the form: `gs://BUCKET_NAME[/NAMESPACE_PATH]`, where `BUCKET_NAME` is the name of the Google Cloud Storage bucket and `NAMESPACE_PATH` is an optional Google Cloud Storage namespace path. When choosing a name, be sure to consider Google Cloud Storage naming guidelines: https://cloud.google.com/storage/docs/naming. If the URI is a bucket (without a namespace path), a prefix will be generated based on the start time.',
  ),
})
  .describe('The request for FirestoreAdmin.ExportDocuments.')
  .configure({ ref: 'GoogleFirestoreAdminV1beta2ExportDocumentsRequest' })

export type GoogleFirestoreAdminV1beta2ExportDocumentsRequest =
  typeof GoogleFirestoreAdminV1beta2ExportDocumentsRequestSchema.infer

export const GoogleFirestoreAdminV1beta2ExportDocumentsResponseSchema = type({
  'outputUriPrefix?': type('string').describe(
    'Location of the output files. This can be used to begin an import into Cloud Firestore (this project or another project) after the operation completes successfully.',
  ),
})
  .describe('Returned in the google.longrunning.Operation response field.')
  .configure({ ref: 'GoogleFirestoreAdminV1beta2ExportDocumentsResponse' })

export type GoogleFirestoreAdminV1beta2ExportDocumentsResponse =
  typeof GoogleFirestoreAdminV1beta2ExportDocumentsResponseSchema.infer

export const GoogleFirestoreAdminV1beta2IndexFieldSchema = type({
  'arrayConfig?': type("'ARRAY_CONFIG_UNSPECIFIED' | 'CONTAINS'").describe(
    'Indicates that this field supports operations on `array_value`s.',
  ),
  'fieldPath?': type('string').describe(
    'Can be __name__. For single field indexes, this must match the name of the field or may be omitted.',
  ),
  'order?': type("'ORDER_UNSPECIFIED' | 'ASCENDING' | 'DESCENDING'").describe(
    'Indicates that this field supports ordering by the specified order or comparing using =, <, <=, >, >=.',
  ),
})
  .describe(
    'A field in an index. The field_path describes which field is indexed, the value_mode describes how the field value is indexed.',
  )
  .configure({ ref: 'GoogleFirestoreAdminV1beta2IndexField' })

export type GoogleFirestoreAdminV1beta2IndexField =
  typeof GoogleFirestoreAdminV1beta2IndexFieldSchema.infer

export const GoogleFirestoreAdminV1beta2IndexSchema = type({
  'fields?': type(GoogleFirestoreAdminV1beta2IndexFieldSchema)
    .array()
    .describe(
      'The fields supported by this index. For composite indexes, this is always 2 or more fields. The last field entry is always for the field path `__name__`. If, on creation, `__name__` was not specified as the last field, it will be added automatically with the same direction as that of the last field defined. If the final field in a composite index is not directional, the `__name__` will be ordered ASCENDING (unless explicitly specified). For single field indexes, this will always be exactly one entry with a field path equal to the field path of the associated field.',
    ),
  'name?': type('string').describe(
    'Output only. A server defined name for this index. The form of this name for composite indexes will be: `projects/{project_id}/databases/{database_id}/collectionGroups/{collection_id}/indexes/{composite_index_id}` For single field indexes, this field will be empty.',
  ),
  'queryScope?': type("'QUERY_SCOPE_UNSPECIFIED' | 'COLLECTION' | 'COLLECTION_GROUP'").describe(
    'Indexes with a collection query scope specified allow queries against a collection that is the child of a specific document, specified at query time, and that has the same collection id. Indexes with a collection group query scope specified allow queries against all collections descended from a specific document, specified at query time, and that have the same collection id as this index.',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'CREATING' | 'READY' | 'NEEDS_REPAIR'").describe(
    'Output only. The serving state of the index.',
  ),
})
  .describe(
    'Cloud Firestore indexes enable simple and complex queries against documents in a database.',
  )
  .configure({ ref: 'GoogleFirestoreAdminV1beta2Index' })

export type GoogleFirestoreAdminV1beta2Index = typeof GoogleFirestoreAdminV1beta2IndexSchema.infer

export const GoogleFirestoreAdminV1beta2IndexConfigSchema = type({
  'ancestorField?': type('string').describe(
    "Output only. Specifies the resource name of the `Field` from which this field's index configuration is set (when `uses_ancestor_config` is true), or from which it *would* be set if this field had no index configuration (when `uses_ancestor_config` is false).",
  ),
  'indexes?': type(GoogleFirestoreAdminV1beta2IndexSchema)
    .array()
    .describe('The indexes supported for this field.'),
  'reverting?': type('boolean').describe(
    "Output only When true, the `Field`'s index configuration is in the process of being reverted. Once complete, the index config will transition to the same state as the field specified by `ancestor_field`, at which point `uses_ancestor_config` will be `true` and `reverting` will be `false`.",
  ),
  'usesAncestorConfig?': type('boolean').describe(
    "Output only. When true, the `Field`'s index configuration is set from the configuration specified by the `ancestor_field`. When false, the `Field`'s index configuration is defined explicitly.",
  ),
})
  .describe('The index configuration for this field.')
  .configure({ ref: 'GoogleFirestoreAdminV1beta2IndexConfig' })

export type GoogleFirestoreAdminV1beta2IndexConfig =
  typeof GoogleFirestoreAdminV1beta2IndexConfigSchema.infer

export const GoogleFirestoreAdminV1beta2FieldSchema = type({
  'indexConfig?': GoogleFirestoreAdminV1beta2IndexConfigSchema.describe(
    'The index configuration for this field. If unset, field indexing will revert to the configuration defined by the `ancestor_field`. To explicitly remove all indexes for this field, specify an index config with an empty list of indexes.',
  ),
  'name?': type('string').describe(
    "A field name of the form `projects/{project_id}/databases/{database_id}/collectionGroups/{collection_id}/fields/{field_path}` A field path may be a simple field name, e.g. `address` or a path to fields within map_value , e.g. `address.city`, or a special field path. The only valid special field is `*`, which represents any field. Field paths may be quoted using ` (backtick). The only character that needs to be escaped within a quoted field path is the backtick character itself, escaped using a backslash. Special characters in field paths that must be quoted include: `*`, `.`, ``` (backtick), `[`, `]`, as well as any ascii symbolic characters. Examples: (Note: Comments here are written in markdown syntax, so there is an additional layer of backticks to represent a code block) `\\`address.city\\`` represents a field named `address.city`, not the map key `city` in the field `address`. `\\`*\\`` represents a field named `*`, not any field. A special `Field` contains the default indexing settings for all fields. This field's resource name is: `projects/{project_id}/databases/{database_id}/collectionGroups/__default__/fields/*` Indexes defined on this `Field` will be applied to all fields which do not have their own `Field` index configuration.",
  ),
})
  .describe(
    'Represents a single field in the database. Fields are grouped by their "Collection Group", which represent all collections in the database with the same id.',
  )
  .configure({ ref: 'GoogleFirestoreAdminV1beta2Field' })

export type GoogleFirestoreAdminV1beta2Field = typeof GoogleFirestoreAdminV1beta2FieldSchema.infer

export const GoogleFirestoreAdminV1beta2IndexConfigDeltaSchema = type({
  'changeType?': type("'CHANGE_TYPE_UNSPECIFIED' | 'ADD' | 'REMOVE'").describe(
    'Specifies how the index is changing.',
  ),
  'index?': GoogleFirestoreAdminV1beta2IndexSchema.describe('The index being changed.'),
})
  .describe('Information about an index configuration change.')
  .configure({ ref: 'GoogleFirestoreAdminV1beta2IndexConfigDelta' })

export type GoogleFirestoreAdminV1beta2IndexConfigDelta =
  typeof GoogleFirestoreAdminV1beta2IndexConfigDeltaSchema.infer

export const GoogleFirestoreAdminV1beta2FieldOperationMetadataSchema = type({
  'bytesProgress?': GoogleFirestoreAdminV1beta2ProgressSchema.describe(
    'The progress, in bytes, of this operation.',
  ),
  'documentProgress?': GoogleFirestoreAdminV1beta2ProgressSchema.describe(
    'The progress, in documents, of this operation.',
  ),
  'endTime?': type('string').describe(
    'The time this operation completed. Will be unset if operation still in progress.',
  ),
  'field?': type('string').describe(
    'The field resource that this operation is acting on. For example: `projects/{project_id}/databases/{database_id}/collectionGroups/{collection_id}/fields/{field_path}`',
  ),
  'indexConfigDeltas?': type(GoogleFirestoreAdminV1beta2IndexConfigDeltaSchema)
    .array()
    .describe('A list of IndexConfigDelta, which describe the intent of this operation.'),
  'startTime?': type('string').describe('The time this operation started.'),
  'state?': type(
    "'OPERATION_STATE_UNSPECIFIED' | 'INITIALIZING' | 'PROCESSING' | 'CANCELLING' | 'FINALIZING' | 'SUCCESSFUL' | 'FAILED' | 'CANCELLED'",
  ).describe('The state of the operation.'),
})
  .describe('Metadata for google.longrunning.Operation results from FirestoreAdmin.UpdateField.')
  .configure({ ref: 'GoogleFirestoreAdminV1beta2FieldOperationMetadata' })

export type GoogleFirestoreAdminV1beta2FieldOperationMetadata =
  typeof GoogleFirestoreAdminV1beta2FieldOperationMetadataSchema.infer

export const GoogleFirestoreAdminV1beta2ImportDocumentsMetadataSchema = type({
  'collectionIds?': type('string[]').describe('Which collection ids are being imported.'),
  'endTime?': type('string').describe(
    'The time this operation completed. Will be unset if operation still in progress.',
  ),
  'inputUriPrefix?': type('string').describe('The location of the documents being imported.'),
  'operationState?': type(
    "'OPERATION_STATE_UNSPECIFIED' | 'INITIALIZING' | 'PROCESSING' | 'CANCELLING' | 'FINALIZING' | 'SUCCESSFUL' | 'FAILED' | 'CANCELLED'",
  ).describe('The state of the import operation.'),
  'progressBytes?': GoogleFirestoreAdminV1beta2ProgressSchema.describe(
    'The progress, in bytes, of this operation.',
  ),
  'progressDocuments?': GoogleFirestoreAdminV1beta2ProgressSchema.describe(
    'The progress, in documents, of this operation.',
  ),
  'startTime?': type('string').describe('The time this operation started.'),
})
  .describe(
    'Metadata for google.longrunning.Operation results from FirestoreAdmin.ImportDocuments.',
  )
  .configure({ ref: 'GoogleFirestoreAdminV1beta2ImportDocumentsMetadata' })

export type GoogleFirestoreAdminV1beta2ImportDocumentsMetadata =
  typeof GoogleFirestoreAdminV1beta2ImportDocumentsMetadataSchema.infer

export const GoogleFirestoreAdminV1beta2ImportDocumentsRequestSchema = type({
  'collectionIds?': type('string[]').describe(
    'Which collection ids to import. Unspecified means all collections included in the import.',
  ),
  'inputUriPrefix?': type('string').describe(
    'Location of the exported files. This must match the output_uri_prefix of an ExportDocumentsResponse from an export that has completed successfully. See: google.firestore.admin.v1beta2.ExportDocumentsResponse.output_uri_prefix.',
  ),
})
  .describe('The request for FirestoreAdmin.ImportDocuments.')
  .configure({ ref: 'GoogleFirestoreAdminV1beta2ImportDocumentsRequest' })

export type GoogleFirestoreAdminV1beta2ImportDocumentsRequest =
  typeof GoogleFirestoreAdminV1beta2ImportDocumentsRequestSchema.infer

export const GoogleFirestoreAdminV1beta2IndexOperationMetadataSchema = type({
  'endTime?': type('string').describe(
    'The time this operation completed. Will be unset if operation still in progress.',
  ),
  'index?': type('string').describe(
    'The index resource that this operation is acting on. For example: `projects/{project_id}/databases/{database_id}/collectionGroups/{collection_id}/indexes/{index_id}`',
  ),
  'progressBytes?': GoogleFirestoreAdminV1beta2ProgressSchema.describe(
    'The progress, in bytes, of this operation.',
  ),
  'progressDocuments?': GoogleFirestoreAdminV1beta2ProgressSchema.describe(
    'The progress, in documents, of this operation.',
  ),
  'startTime?': type('string').describe('The time this operation started.'),
  'state?': type(
    "'OPERATION_STATE_UNSPECIFIED' | 'INITIALIZING' | 'PROCESSING' | 'CANCELLING' | 'FINALIZING' | 'SUCCESSFUL' | 'FAILED' | 'CANCELLED'",
  ).describe('The state of the operation.'),
})
  .describe('Metadata for google.longrunning.Operation results from FirestoreAdmin.CreateIndex.')
  .configure({ ref: 'GoogleFirestoreAdminV1beta2IndexOperationMetadata' })

export type GoogleFirestoreAdminV1beta2IndexOperationMetadata =
  typeof GoogleFirestoreAdminV1beta2IndexOperationMetadataSchema.infer

export const GoogleFirestoreAdminV1beta2ListFieldsResponseSchema = type({
  'fields?': type(GoogleFirestoreAdminV1beta2FieldSchema).array().describe('The requested fields.'),
  'nextPageToken?': type('string').describe(
    'A page token that may be used to request another page of results. If blank, this is the last page.',
  ),
})
  .describe('The response for FirestoreAdmin.ListFields.')
  .configure({ ref: 'GoogleFirestoreAdminV1beta2ListFieldsResponse' })

export type GoogleFirestoreAdminV1beta2ListFieldsResponse =
  typeof GoogleFirestoreAdminV1beta2ListFieldsResponseSchema.infer

export const GoogleFirestoreAdminV1beta2ListIndexesResponseSchema = type({
  'indexes?': type(GoogleFirestoreAdminV1beta2IndexSchema)
    .array()
    .describe('The requested indexes.'),
  'nextPageToken?': type('string').describe(
    'A page token that may be used to request another page of results. If blank, this is the last page.',
  ),
})
  .describe('The response for FirestoreAdmin.ListIndexes.')
  .configure({ ref: 'GoogleFirestoreAdminV1beta2ListIndexesResponse' })

export type GoogleFirestoreAdminV1beta2ListIndexesResponse =
  typeof GoogleFirestoreAdminV1beta2ListIndexesResponseSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
})
  .describe(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  )
  .configure({ ref: 'Status' })

export type Status = typeof StatusSchema.infer

export const GoogleLongrunningOperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': StatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
})
  .describe(
    'This resource represents a long-running operation that is the result of a network API call.',
  )
  .configure({ ref: 'GoogleLongrunningOperation' })

export type GoogleLongrunningOperation = typeof GoogleLongrunningOperationSchema.infer

export const XgafvParamsSchema = resolver(type("'1' | '2'"))
export const AccessTokenParamsSchema = resolver(type('string'))
export const AltParamsSchema = resolver(type("'json' | 'media' | 'proto'"))
export const CallbackParamsSchema = resolver(type('string'))
export const FieldsParamsSchema = resolver(type('string'))
export const KeyParamsSchema = resolver(type('string'))
export const OauthTokenParamsSchema = resolver(type('string'))
export const PrettyPrintParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const QuotaUserParamsSchema = resolver(type('string'))
export const UploadTypeParamsSchema = resolver(type('string'))
export const UploadProtocolParamsSchema = resolver(type('string'))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/datastore':
          'View and manage your Google Cloud Datastore data',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/datastore':
          'View and manage your Google Cloud Datastore data',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
