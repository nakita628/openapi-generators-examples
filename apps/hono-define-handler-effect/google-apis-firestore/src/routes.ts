import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const GoogleFirestoreAdminV1CreateDatabaseMetadataSchema = Schema.Struct({}).annotate({
  description: 'Metadata related to the create database operation.',
})

export type GoogleFirestoreAdminV1CreateDatabaseMetadata = Schema.Schema.Type<
  typeof GoogleFirestoreAdminV1CreateDatabaseMetadataSchema
>

export const GoogleFirestoreAdminV1DeleteDatabaseMetadataSchema = Schema.Struct({}).annotate({
  description: 'Metadata related to the delete database operation.',
})

export type GoogleFirestoreAdminV1DeleteDatabaseMetadata = Schema.Schema.Type<
  typeof GoogleFirestoreAdminV1DeleteDatabaseMetadataSchema
>

export const GoogleFirestoreAdminV1ProgressSchema = Schema.Struct({
  completedWork: Schema.optionalKey(
    Schema.String.annotate({ description: 'The amount of work completed.' }),
  ),
  estimatedWork: Schema.optionalKey(
    Schema.String.annotate({ description: 'The amount of work estimated.' }),
  ),
}).annotate({
  description:
    'Describes the progress of the operation. Unit of work is generic and must be interpreted based on where Progress is used.',
})

export type GoogleFirestoreAdminV1Progress = Schema.Schema.Type<
  typeof GoogleFirestoreAdminV1ProgressSchema
>

export const GoogleFirestoreAdminV1RestoreDatabaseMetadataSchema = Schema.Struct({
  backup: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the backup restoring from.' }),
  ),
  database: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the database being restored to.' }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time the restore finished, unset for ongoing restores.',
    }),
  ),
  operationState: Schema.optionalKey(
    Schema.Literals([
      'OPERATION_STATE_UNSPECIFIED',
      'INITIALIZING',
      'PROCESSING',
      'CANCELLING',
      'FINALIZING',
      'SUCCESSFUL',
      'FAILED',
      'CANCELLED',
    ]).annotate({ description: 'The operation state of the restore.' }),
  ),
  progressPercentage: Schema.optionalKey(
    GoogleFirestoreAdminV1ProgressSchema.annotate({
      description: 'How far along the restore is as an estimated percentage of remaining time.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time the restore was started.' }),
  ),
}).annotate({
  description: 'Metadata for the long-running operation from the RestoreDatabase request.',
})

export type GoogleFirestoreAdminV1RestoreDatabaseMetadata = Schema.Schema.Type<
  typeof GoogleFirestoreAdminV1RestoreDatabaseMetadataSchema
>

export const GoogleFirestoreAdminV1UpdateDatabaseMetadataSchema = Schema.Struct({}).annotate({
  description: 'Metadata related to the update database operation.',
})

export type GoogleFirestoreAdminV1UpdateDatabaseMetadata = Schema.Schema.Type<
  typeof GoogleFirestoreAdminV1UpdateDatabaseMetadataSchema
>

export const GoogleFirestoreAdminV1beta2ProgressSchema = Schema.Struct({
  completedWork: Schema.optionalKey(
    Schema.String.annotate({ description: 'The amount of work completed.' }),
  ),
  estimatedWork: Schema.optionalKey(
    Schema.String.annotate({ description: 'The amount of work estimated.' }),
  ),
}).annotate({
  description:
    'Describes the progress of the operation. Unit of work is generic and must be interpreted based on where Progress is used.',
})

export type GoogleFirestoreAdminV1beta2Progress = Schema.Schema.Type<
  typeof GoogleFirestoreAdminV1beta2ProgressSchema
>

export const GoogleFirestoreAdminV1beta2ExportDocumentsMetadataSchema = Schema.Struct({
  collectionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Which collection ids are being exported.',
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time this operation completed. Will be unset if operation still in progress.',
    }),
  ),
  operationState: Schema.optionalKey(
    Schema.Literals([
      'OPERATION_STATE_UNSPECIFIED',
      'INITIALIZING',
      'PROCESSING',
      'CANCELLING',
      'FINALIZING',
      'SUCCESSFUL',
      'FAILED',
      'CANCELLED',
    ]).annotate({ description: 'The state of the export operation.' }),
  ),
  outputUriPrefix: Schema.optionalKey(
    Schema.String.annotate({ description: 'Where the entities are being exported to.' }),
  ),
  progressBytes: Schema.optionalKey(
    GoogleFirestoreAdminV1beta2ProgressSchema.annotate({
      description: 'The progress, in bytes, of this operation.',
    }),
  ),
  progressDocuments: Schema.optionalKey(
    GoogleFirestoreAdminV1beta2ProgressSchema.annotate({
      description: 'The progress, in documents, of this operation.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time this operation started.' }),
  ),
}).annotate({
  description:
    'Metadata for google.longrunning.Operation results from FirestoreAdmin.ExportDocuments.',
})

export type GoogleFirestoreAdminV1beta2ExportDocumentsMetadata = Schema.Schema.Type<
  typeof GoogleFirestoreAdminV1beta2ExportDocumentsMetadataSchema
>

export const GoogleFirestoreAdminV1beta2ExportDocumentsRequestSchema = Schema.Struct({
  collectionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Which collection ids to export. Unspecified means all collections.',
    }),
  ),
  outputUriPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The output URI. Currently only supports Google Cloud Storage URIs of the form: `gs://BUCKET_NAME[/NAMESPACE_PATH]`, where `BUCKET_NAME` is the name of the Google Cloud Storage bucket and `NAMESPACE_PATH` is an optional Google Cloud Storage namespace path. When choosing a name, be sure to consider Google Cloud Storage naming guidelines: https://cloud.google.com/storage/docs/naming. If the URI is a bucket (without a namespace path), a prefix will be generated based on the start time.',
    }),
  ),
}).annotate({ description: 'The request for FirestoreAdmin.ExportDocuments.' })

export type GoogleFirestoreAdminV1beta2ExportDocumentsRequest = Schema.Schema.Type<
  typeof GoogleFirestoreAdminV1beta2ExportDocumentsRequestSchema
>

export const GoogleFirestoreAdminV1beta2ExportDocumentsResponseSchema = Schema.Struct({
  outputUriPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Location of the output files. This can be used to begin an import into Cloud Firestore (this project or another project) after the operation completes successfully.',
    }),
  ),
}).annotate({ description: 'Returned in the google.longrunning.Operation response field.' })

export type GoogleFirestoreAdminV1beta2ExportDocumentsResponse = Schema.Schema.Type<
  typeof GoogleFirestoreAdminV1beta2ExportDocumentsResponseSchema
>

export const GoogleFirestoreAdminV1beta2IndexFieldSchema = Schema.Struct({
  arrayConfig: Schema.optionalKey(
    Schema.Literals(['ARRAY_CONFIG_UNSPECIFIED', 'CONTAINS']).annotate({
      description: 'Indicates that this field supports operations on `array_value`s.',
    }),
  ),
  fieldPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Can be __name__. For single field indexes, this must match the name of the field or may be omitted.',
    }),
  ),
  order: Schema.optionalKey(
    Schema.Literals(['ORDER_UNSPECIFIED', 'ASCENDING', 'DESCENDING']).annotate({
      description:
        'Indicates that this field supports ordering by the specified order or comparing using =, <, <=, >, >=.',
    }),
  ),
}).annotate({
  description:
    'A field in an index. The field_path describes which field is indexed, the value_mode describes how the field value is indexed.',
})

export type GoogleFirestoreAdminV1beta2IndexField = Schema.Schema.Type<
  typeof GoogleFirestoreAdminV1beta2IndexFieldSchema
>

export const GoogleFirestoreAdminV1beta2IndexSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.Array(GoogleFirestoreAdminV1beta2IndexFieldSchema).annotate({
      description:
        'The fields supported by this index. For composite indexes, this is always 2 or more fields. The last field entry is always for the field path `__name__`. If, on creation, `__name__` was not specified as the last field, it will be added automatically with the same direction as that of the last field defined. If the final field in a composite index is not directional, the `__name__` will be ordered ASCENDING (unless explicitly specified). For single field indexes, this will always be exactly one entry with a field path equal to the field path of the associated field.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A server defined name for this index. The form of this name for composite indexes will be: `projects/{project_id}/databases/{database_id}/collectionGroups/{collection_id}/indexes/{composite_index_id}` For single field indexes, this field will be empty.',
    }),
  ),
  queryScope: Schema.optionalKey(
    Schema.Literals(['QUERY_SCOPE_UNSPECIFIED', 'COLLECTION', 'COLLECTION_GROUP']).annotate({
      description:
        'Indexes with a collection query scope specified allow queries against a collection that is the child of a specific document, specified at query time, and that has the same collection id. Indexes with a collection group query scope specified allow queries against all collections descended from a specific document, specified at query time, and that have the same collection id as this index.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'CREATING', 'READY', 'NEEDS_REPAIR']).annotate({
      description: 'Output only. The serving state of the index.',
    }),
  ),
}).annotate({
  description:
    'Cloud Firestore indexes enable simple and complex queries against documents in a database.',
})

export type GoogleFirestoreAdminV1beta2Index = Schema.Schema.Type<
  typeof GoogleFirestoreAdminV1beta2IndexSchema
>

export const GoogleFirestoreAdminV1beta2IndexConfigSchema = Schema.Struct({
  ancestorField: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. Specifies the resource name of the `Field` from which this field's index configuration is set (when `uses_ancestor_config` is true), or from which it *would* be set if this field had no index configuration (when `uses_ancestor_config` is false).",
    }),
  ),
  indexes: Schema.optionalKey(
    Schema.Array(GoogleFirestoreAdminV1beta2IndexSchema).annotate({
      description: 'The indexes supported for this field.',
    }),
  ),
  reverting: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Output only When true, the `Field`'s index configuration is in the process of being reverted. Once complete, the index config will transition to the same state as the field specified by `ancestor_field`, at which point `uses_ancestor_config` will be `true` and `reverting` will be `false`.",
    }),
  ),
  usesAncestorConfig: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Output only. When true, the `Field`'s index configuration is set from the configuration specified by the `ancestor_field`. When false, the `Field`'s index configuration is defined explicitly.",
    }),
  ),
}).annotate({ description: 'The index configuration for this field.' })

export type GoogleFirestoreAdminV1beta2IndexConfig = Schema.Schema.Type<
  typeof GoogleFirestoreAdminV1beta2IndexConfigSchema
>

export const GoogleFirestoreAdminV1beta2FieldSchema = Schema.Struct({
  indexConfig: Schema.optionalKey(
    GoogleFirestoreAdminV1beta2IndexConfigSchema.annotate({
      description:
        'The index configuration for this field. If unset, field indexing will revert to the configuration defined by the `ancestor_field`. To explicitly remove all indexes for this field, specify an index config with an empty list of indexes.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A field name of the form `projects/{project_id}/databases/{database_id}/collectionGroups/{collection_id}/fields/{field_path}` A field path may be a simple field name, e.g. `address` or a path to fields within map_value , e.g. `address.city`, or a special field path. The only valid special field is `*`, which represents any field. Field paths may be quoted using ` (backtick). The only character that needs to be escaped within a quoted field path is the backtick character itself, escaped using a backslash. Special characters in field paths that must be quoted include: `*`, `.`, ``` (backtick), `[`, `]`, as well as any ascii symbolic characters. Examples: (Note: Comments here are written in markdown syntax, so there is an additional layer of backticks to represent a code block) `\\`address.city\\`` represents a field named `address.city`, not the map key `city` in the field `address`. `\\`*\\`` represents a field named `*`, not any field. A special `Field` contains the default indexing settings for all fields. This field's resource name is: `projects/{project_id}/databases/{database_id}/collectionGroups/__default__/fields/*` Indexes defined on this `Field` will be applied to all fields which do not have their own `Field` index configuration.",
    }),
  ),
}).annotate({
  description:
    'Represents a single field in the database. Fields are grouped by their "Collection Group", which represent all collections in the database with the same id.',
})

export type GoogleFirestoreAdminV1beta2Field = Schema.Schema.Type<
  typeof GoogleFirestoreAdminV1beta2FieldSchema
>

export const GoogleFirestoreAdminV1beta2IndexConfigDeltaSchema = Schema.Struct({
  changeType: Schema.optionalKey(
    Schema.Literals(['CHANGE_TYPE_UNSPECIFIED', 'ADD', 'REMOVE']).annotate({
      description: 'Specifies how the index is changing.',
    }),
  ),
  index: Schema.optionalKey(
    GoogleFirestoreAdminV1beta2IndexSchema.annotate({ description: 'The index being changed.' }),
  ),
}).annotate({ description: 'Information about an index configuration change.' })

export type GoogleFirestoreAdminV1beta2IndexConfigDelta = Schema.Schema.Type<
  typeof GoogleFirestoreAdminV1beta2IndexConfigDeltaSchema
>

export const GoogleFirestoreAdminV1beta2FieldOperationMetadataSchema = Schema.Struct({
  bytesProgress: Schema.optionalKey(
    GoogleFirestoreAdminV1beta2ProgressSchema.annotate({
      description: 'The progress, in bytes, of this operation.',
    }),
  ),
  documentProgress: Schema.optionalKey(
    GoogleFirestoreAdminV1beta2ProgressSchema.annotate({
      description: 'The progress, in documents, of this operation.',
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time this operation completed. Will be unset if operation still in progress.',
    }),
  ),
  field: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The field resource that this operation is acting on. For example: `projects/{project_id}/databases/{database_id}/collectionGroups/{collection_id}/fields/{field_path}`',
    }),
  ),
  indexConfigDeltas: Schema.optionalKey(
    Schema.Array(GoogleFirestoreAdminV1beta2IndexConfigDeltaSchema).annotate({
      description: 'A list of IndexConfigDelta, which describe the intent of this operation.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time this operation started.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'OPERATION_STATE_UNSPECIFIED',
      'INITIALIZING',
      'PROCESSING',
      'CANCELLING',
      'FINALIZING',
      'SUCCESSFUL',
      'FAILED',
      'CANCELLED',
    ]).annotate({ description: 'The state of the operation.' }),
  ),
}).annotate({
  description: 'Metadata for google.longrunning.Operation results from FirestoreAdmin.UpdateField.',
})

export type GoogleFirestoreAdminV1beta2FieldOperationMetadata = Schema.Schema.Type<
  typeof GoogleFirestoreAdminV1beta2FieldOperationMetadataSchema
>

export const GoogleFirestoreAdminV1beta2ImportDocumentsMetadataSchema = Schema.Struct({
  collectionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Which collection ids are being imported.',
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time this operation completed. Will be unset if operation still in progress.',
    }),
  ),
  inputUriPrefix: Schema.optionalKey(
    Schema.String.annotate({ description: 'The location of the documents being imported.' }),
  ),
  operationState: Schema.optionalKey(
    Schema.Literals([
      'OPERATION_STATE_UNSPECIFIED',
      'INITIALIZING',
      'PROCESSING',
      'CANCELLING',
      'FINALIZING',
      'SUCCESSFUL',
      'FAILED',
      'CANCELLED',
    ]).annotate({ description: 'The state of the import operation.' }),
  ),
  progressBytes: Schema.optionalKey(
    GoogleFirestoreAdminV1beta2ProgressSchema.annotate({
      description: 'The progress, in bytes, of this operation.',
    }),
  ),
  progressDocuments: Schema.optionalKey(
    GoogleFirestoreAdminV1beta2ProgressSchema.annotate({
      description: 'The progress, in documents, of this operation.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time this operation started.' }),
  ),
}).annotate({
  description:
    'Metadata for google.longrunning.Operation results from FirestoreAdmin.ImportDocuments.',
})

export type GoogleFirestoreAdminV1beta2ImportDocumentsMetadata = Schema.Schema.Type<
  typeof GoogleFirestoreAdminV1beta2ImportDocumentsMetadataSchema
>

export const GoogleFirestoreAdminV1beta2ImportDocumentsRequestSchema = Schema.Struct({
  collectionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Which collection ids to import. Unspecified means all collections included in the import.',
    }),
  ),
  inputUriPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Location of the exported files. This must match the output_uri_prefix of an ExportDocumentsResponse from an export that has completed successfully. See: google.firestore.admin.v1beta2.ExportDocumentsResponse.output_uri_prefix.',
    }),
  ),
}).annotate({ description: 'The request for FirestoreAdmin.ImportDocuments.' })

export type GoogleFirestoreAdminV1beta2ImportDocumentsRequest = Schema.Schema.Type<
  typeof GoogleFirestoreAdminV1beta2ImportDocumentsRequestSchema
>

export const GoogleFirestoreAdminV1beta2IndexOperationMetadataSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time this operation completed. Will be unset if operation still in progress.',
    }),
  ),
  index: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The index resource that this operation is acting on. For example: `projects/{project_id}/databases/{database_id}/collectionGroups/{collection_id}/indexes/{index_id}`',
    }),
  ),
  progressBytes: Schema.optionalKey(
    GoogleFirestoreAdminV1beta2ProgressSchema.annotate({
      description: 'The progress, in bytes, of this operation.',
    }),
  ),
  progressDocuments: Schema.optionalKey(
    GoogleFirestoreAdminV1beta2ProgressSchema.annotate({
      description: 'The progress, in documents, of this operation.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time this operation started.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'OPERATION_STATE_UNSPECIFIED',
      'INITIALIZING',
      'PROCESSING',
      'CANCELLING',
      'FINALIZING',
      'SUCCESSFUL',
      'FAILED',
      'CANCELLED',
    ]).annotate({ description: 'The state of the operation.' }),
  ),
}).annotate({
  description: 'Metadata for google.longrunning.Operation results from FirestoreAdmin.CreateIndex.',
})

export type GoogleFirestoreAdminV1beta2IndexOperationMetadata = Schema.Schema.Type<
  typeof GoogleFirestoreAdminV1beta2IndexOperationMetadataSchema
>

export const GoogleFirestoreAdminV1beta2ListFieldsResponseSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.Array(GoogleFirestoreAdminV1beta2FieldSchema).annotate({
      description: 'The requested fields.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A page token that may be used to request another page of results. If blank, this is the last page.',
    }),
  ),
}).annotate({ description: 'The response for FirestoreAdmin.ListFields.' })

export type GoogleFirestoreAdminV1beta2ListFieldsResponse = Schema.Schema.Type<
  typeof GoogleFirestoreAdminV1beta2ListFieldsResponseSchema
>

export const GoogleFirestoreAdminV1beta2ListIndexesResponseSchema = Schema.Struct({
  indexes: Schema.optionalKey(
    Schema.Array(GoogleFirestoreAdminV1beta2IndexSchema).annotate({
      description: 'The requested indexes.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A page token that may be used to request another page of results. If blank, this is the last page.',
    }),
  ),
}).annotate({ description: 'The response for FirestoreAdmin.ListIndexes.' })

export type GoogleFirestoreAdminV1beta2ListIndexesResponse = Schema.Schema.Type<
  typeof GoogleFirestoreAdminV1beta2ListIndexesResponseSchema
>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const GoogleLongrunningOperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type GoogleLongrunningOperation = Schema.Schema.Type<typeof GoogleLongrunningOperationSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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

export const getV1beta2NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleFirestoreAdminV1beta2IndexSchema),
})

export const deleteV1beta2NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1beta2NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleFirestoreAdminV1beta2FieldSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1beta2NameExportDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleFirestoreAdminV1beta2ExportDocumentsRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1beta2NameImportDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleFirestoreAdminV1beta2ImportDocumentsRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1beta2ParentFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleFirestoreAdminV1beta2ListFieldsResponseSchema),
})

export const getV1beta2ParentIndexesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleFirestoreAdminV1beta2ListIndexesResponseSchema),
})

export const postV1beta2ParentIndexesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleFirestoreAdminV1beta2IndexSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})
