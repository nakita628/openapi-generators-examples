import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const GoogleFirestoreAdminV1CreateDatabaseMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Metadata related to the create database operation.'),
)

export type GoogleFirestoreAdminV1CreateDatabaseMetadata = v.InferOutput<
  typeof GoogleFirestoreAdminV1CreateDatabaseMetadataSchema
>

export const GoogleFirestoreAdminV1DeleteDatabaseMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Metadata related to the delete database operation.'),
)

export type GoogleFirestoreAdminV1DeleteDatabaseMetadata = v.InferOutput<
  typeof GoogleFirestoreAdminV1DeleteDatabaseMetadataSchema
>

export const GoogleFirestoreAdminV1ProgressSchema = v.pipe(
  v.partial(
    v.object({
      completedWork: v.pipe(v.string(), v.description('The amount of work completed.')),
      estimatedWork: v.pipe(v.string(), v.description('The amount of work estimated.')),
    }),
  ),
  v.description(
    'Describes the progress of the operation. Unit of work is generic and must be interpreted based on where Progress is used.',
  ),
)

export type GoogleFirestoreAdminV1Progress = v.InferOutput<
  typeof GoogleFirestoreAdminV1ProgressSchema
>

export const GoogleFirestoreAdminV1RestoreDatabaseMetadataSchema = v.pipe(
  v.partial(
    v.object({
      backup: v.pipe(v.string(), v.description('The name of the backup restoring from.')),
      database: v.pipe(v.string(), v.description('The name of the database being restored to.')),
      endTime: v.pipe(
        v.string(),
        v.description('The time the restore finished, unset for ongoing restores.'),
      ),
      operationState: v.pipe(
        v.picklist([
          'OPERATION_STATE_UNSPECIFIED',
          'INITIALIZING',
          'PROCESSING',
          'CANCELLING',
          'FINALIZING',
          'SUCCESSFUL',
          'FAILED',
          'CANCELLED',
        ]),
        v.description('The operation state of the restore.'),
      ),
      progressPercentage: v.pipe(
        GoogleFirestoreAdminV1ProgressSchema,
        v.description('How far along the restore is as an estimated percentage of remaining time.'),
      ),
      startTime: v.pipe(v.string(), v.description('The time the restore was started.')),
    }),
  ),
  v.description('Metadata for the long-running operation from the RestoreDatabase request.'),
)

export type GoogleFirestoreAdminV1RestoreDatabaseMetadata = v.InferOutput<
  typeof GoogleFirestoreAdminV1RestoreDatabaseMetadataSchema
>

export const GoogleFirestoreAdminV1UpdateDatabaseMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Metadata related to the update database operation.'),
)

export type GoogleFirestoreAdminV1UpdateDatabaseMetadata = v.InferOutput<
  typeof GoogleFirestoreAdminV1UpdateDatabaseMetadataSchema
>

export const GoogleFirestoreAdminV1beta2ProgressSchema = v.pipe(
  v.partial(
    v.object({
      completedWork: v.pipe(v.string(), v.description('The amount of work completed.')),
      estimatedWork: v.pipe(v.string(), v.description('The amount of work estimated.')),
    }),
  ),
  v.description(
    'Describes the progress of the operation. Unit of work is generic and must be interpreted based on where Progress is used.',
  ),
)

export type GoogleFirestoreAdminV1beta2Progress = v.InferOutput<
  typeof GoogleFirestoreAdminV1beta2ProgressSchema
>

export const GoogleFirestoreAdminV1beta2ExportDocumentsMetadataSchema = v.pipe(
  v.partial(
    v.object({
      collectionIds: v.pipe(
        v.array(v.string()),
        v.description('Which collection ids are being exported.'),
      ),
      endTime: v.pipe(
        v.string(),
        v.description(
          'The time this operation completed. Will be unset if operation still in progress.',
        ),
      ),
      operationState: v.pipe(
        v.picklist([
          'OPERATION_STATE_UNSPECIFIED',
          'INITIALIZING',
          'PROCESSING',
          'CANCELLING',
          'FINALIZING',
          'SUCCESSFUL',
          'FAILED',
          'CANCELLED',
        ]),
        v.description('The state of the export operation.'),
      ),
      outputUriPrefix: v.pipe(
        v.string(),
        v.description('Where the entities are being exported to.'),
      ),
      progressBytes: v.pipe(
        GoogleFirestoreAdminV1beta2ProgressSchema,
        v.description('The progress, in bytes, of this operation.'),
      ),
      progressDocuments: v.pipe(
        GoogleFirestoreAdminV1beta2ProgressSchema,
        v.description('The progress, in documents, of this operation.'),
      ),
      startTime: v.pipe(v.string(), v.description('The time this operation started.')),
    }),
  ),
  v.description(
    'Metadata for google.longrunning.Operation results from FirestoreAdmin.ExportDocuments.',
  ),
)

export type GoogleFirestoreAdminV1beta2ExportDocumentsMetadata = v.InferOutput<
  typeof GoogleFirestoreAdminV1beta2ExportDocumentsMetadataSchema
>

export const GoogleFirestoreAdminV1beta2ExportDocumentsRequestSchema = v.pipe(
  v.partial(
    v.object({
      collectionIds: v.pipe(
        v.array(v.string()),
        v.description('Which collection ids to export. Unspecified means all collections.'),
      ),
      outputUriPrefix: v.pipe(
        v.string(),
        v.description(
          'The output URI. Currently only supports Google Cloud Storage URIs of the form: `gs://BUCKET_NAME[/NAMESPACE_PATH]`, where `BUCKET_NAME` is the name of the Google Cloud Storage bucket and `NAMESPACE_PATH` is an optional Google Cloud Storage namespace path. When choosing a name, be sure to consider Google Cloud Storage naming guidelines: https://cloud.google.com/storage/docs/naming. If the URI is a bucket (without a namespace path), a prefix will be generated based on the start time.',
        ),
      ),
    }),
  ),
  v.description('The request for FirestoreAdmin.ExportDocuments.'),
)

export type GoogleFirestoreAdminV1beta2ExportDocumentsRequest = v.InferOutput<
  typeof GoogleFirestoreAdminV1beta2ExportDocumentsRequestSchema
>

export const GoogleFirestoreAdminV1beta2ExportDocumentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      outputUriPrefix: v.pipe(
        v.string(),
        v.description(
          'Location of the output files. This can be used to begin an import into Cloud Firestore (this project or another project) after the operation completes successfully.',
        ),
      ),
    }),
  ),
  v.description('Returned in the google.longrunning.Operation response field.'),
)

export type GoogleFirestoreAdminV1beta2ExportDocumentsResponse = v.InferOutput<
  typeof GoogleFirestoreAdminV1beta2ExportDocumentsResponseSchema
>

export const GoogleFirestoreAdminV1beta2IndexFieldSchema = v.pipe(
  v.partial(
    v.object({
      arrayConfig: v.pipe(
        v.picklist(['ARRAY_CONFIG_UNSPECIFIED', 'CONTAINS']),
        v.description('Indicates that this field supports operations on `array_value`s.'),
      ),
      fieldPath: v.pipe(
        v.string(),
        v.description(
          'Can be __name__. For single field indexes, this must match the name of the field or may be omitted.',
        ),
      ),
      order: v.pipe(
        v.picklist(['ORDER_UNSPECIFIED', 'ASCENDING', 'DESCENDING']),
        v.description(
          'Indicates that this field supports ordering by the specified order or comparing using =, <, <=, >, >=.',
        ),
      ),
    }),
  ),
  v.description(
    'A field in an index. The field_path describes which field is indexed, the value_mode describes how the field value is indexed.',
  ),
)

export type GoogleFirestoreAdminV1beta2IndexField = v.InferOutput<
  typeof GoogleFirestoreAdminV1beta2IndexFieldSchema
>

export const GoogleFirestoreAdminV1beta2IndexSchema = v.pipe(
  v.partial(
    v.object({
      fields: v.pipe(
        v.array(GoogleFirestoreAdminV1beta2IndexFieldSchema),
        v.description(
          'The fields supported by this index. For composite indexes, this is always 2 or more fields. The last field entry is always for the field path `__name__`. If, on creation, `__name__` was not specified as the last field, it will be added automatically with the same direction as that of the last field defined. If the final field in a composite index is not directional, the `__name__` will be ordered ASCENDING (unless explicitly specified). For single field indexes, this will always be exactly one entry with a field path equal to the field path of the associated field.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. A server defined name for this index. The form of this name for composite indexes will be: `projects/{project_id}/databases/{database_id}/collectionGroups/{collection_id}/indexes/{composite_index_id}` For single field indexes, this field will be empty.',
        ),
      ),
      queryScope: v.pipe(
        v.picklist(['QUERY_SCOPE_UNSPECIFIED', 'COLLECTION', 'COLLECTION_GROUP']),
        v.description(
          'Indexes with a collection query scope specified allow queries against a collection that is the child of a specific document, specified at query time, and that has the same collection id. Indexes with a collection group query scope specified allow queries against all collections descended from a specific document, specified at query time, and that have the same collection id as this index.',
        ),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'READY', 'NEEDS_REPAIR']),
        v.description('Output only. The serving state of the index.'),
      ),
    }),
  ),
  v.description(
    'Cloud Firestore indexes enable simple and complex queries against documents in a database.',
  ),
)

export type GoogleFirestoreAdminV1beta2Index = v.InferOutput<
  typeof GoogleFirestoreAdminV1beta2IndexSchema
>

export const GoogleFirestoreAdminV1beta2IndexConfigSchema = v.pipe(
  v.partial(
    v.object({
      ancestorField: v.pipe(
        v.string(),
        v.description(
          "Output only. Specifies the resource name of the `Field` from which this field's index configuration is set (when `uses_ancestor_config` is true), or from which it *would* be set if this field had no index configuration (when `uses_ancestor_config` is false).",
        ),
      ),
      indexes: v.pipe(
        v.array(GoogleFirestoreAdminV1beta2IndexSchema),
        v.description('The indexes supported for this field.'),
      ),
      reverting: v.pipe(
        v.boolean(),
        v.description(
          "Output only When true, the `Field`'s index configuration is in the process of being reverted. Once complete, the index config will transition to the same state as the field specified by `ancestor_field`, at which point `uses_ancestor_config` will be `true` and `reverting` will be `false`.",
        ),
      ),
      usesAncestorConfig: v.pipe(
        v.boolean(),
        v.description(
          "Output only. When true, the `Field`'s index configuration is set from the configuration specified by the `ancestor_field`. When false, the `Field`'s index configuration is defined explicitly.",
        ),
      ),
    }),
  ),
  v.description('The index configuration for this field.'),
)

export type GoogleFirestoreAdminV1beta2IndexConfig = v.InferOutput<
  typeof GoogleFirestoreAdminV1beta2IndexConfigSchema
>

export const GoogleFirestoreAdminV1beta2FieldSchema = v.pipe(
  v.partial(
    v.object({
      indexConfig: v.pipe(
        GoogleFirestoreAdminV1beta2IndexConfigSchema,
        v.description(
          'The index configuration for this field. If unset, field indexing will revert to the configuration defined by the `ancestor_field`. To explicitly remove all indexes for this field, specify an index config with an empty list of indexes.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "A field name of the form `projects/{project_id}/databases/{database_id}/collectionGroups/{collection_id}/fields/{field_path}` A field path may be a simple field name, e.g. `address` or a path to fields within map_value , e.g. `address.city`, or a special field path. The only valid special field is `*`, which represents any field. Field paths may be quoted using ` (backtick). The only character that needs to be escaped within a quoted field path is the backtick character itself, escaped using a backslash. Special characters in field paths that must be quoted include: `*`, `.`, ``` (backtick), `[`, `]`, as well as any ascii symbolic characters. Examples: (Note: Comments here are written in markdown syntax, so there is an additional layer of backticks to represent a code block) `\\`address.city\\`` represents a field named `address.city`, not the map key `city` in the field `address`. `\\`*\\`` represents a field named `*`, not any field. A special `Field` contains the default indexing settings for all fields. This field's resource name is: `projects/{project_id}/databases/{database_id}/collectionGroups/__default__/fields/*` Indexes defined on this `Field` will be applied to all fields which do not have their own `Field` index configuration.",
        ),
      ),
    }),
  ),
  v.description(
    'Represents a single field in the database. Fields are grouped by their "Collection Group", which represent all collections in the database with the same id.',
  ),
)

export type GoogleFirestoreAdminV1beta2Field = v.InferOutput<
  typeof GoogleFirestoreAdminV1beta2FieldSchema
>

export const GoogleFirestoreAdminV1beta2IndexConfigDeltaSchema = v.pipe(
  v.partial(
    v.object({
      changeType: v.pipe(
        v.picklist(['CHANGE_TYPE_UNSPECIFIED', 'ADD', 'REMOVE']),
        v.description('Specifies how the index is changing.'),
      ),
      index: v.pipe(
        GoogleFirestoreAdminV1beta2IndexSchema,
        v.description('The index being changed.'),
      ),
    }),
  ),
  v.description('Information about an index configuration change.'),
)

export type GoogleFirestoreAdminV1beta2IndexConfigDelta = v.InferOutput<
  typeof GoogleFirestoreAdminV1beta2IndexConfigDeltaSchema
>

export const GoogleFirestoreAdminV1beta2FieldOperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      bytesProgress: v.pipe(
        GoogleFirestoreAdminV1beta2ProgressSchema,
        v.description('The progress, in bytes, of this operation.'),
      ),
      documentProgress: v.pipe(
        GoogleFirestoreAdminV1beta2ProgressSchema,
        v.description('The progress, in documents, of this operation.'),
      ),
      endTime: v.pipe(
        v.string(),
        v.description(
          'The time this operation completed. Will be unset if operation still in progress.',
        ),
      ),
      field: v.pipe(
        v.string(),
        v.description(
          'The field resource that this operation is acting on. For example: `projects/{project_id}/databases/{database_id}/collectionGroups/{collection_id}/fields/{field_path}`',
        ),
      ),
      indexConfigDeltas: v.pipe(
        v.array(GoogleFirestoreAdminV1beta2IndexConfigDeltaSchema),
        v.description('A list of IndexConfigDelta, which describe the intent of this operation.'),
      ),
      startTime: v.pipe(v.string(), v.description('The time this operation started.')),
      state: v.pipe(
        v.picklist([
          'OPERATION_STATE_UNSPECIFIED',
          'INITIALIZING',
          'PROCESSING',
          'CANCELLING',
          'FINALIZING',
          'SUCCESSFUL',
          'FAILED',
          'CANCELLED',
        ]),
        v.description('The state of the operation.'),
      ),
    }),
  ),
  v.description(
    'Metadata for google.longrunning.Operation results from FirestoreAdmin.UpdateField.',
  ),
)

export type GoogleFirestoreAdminV1beta2FieldOperationMetadata = v.InferOutput<
  typeof GoogleFirestoreAdminV1beta2FieldOperationMetadataSchema
>

export const GoogleFirestoreAdminV1beta2ImportDocumentsMetadataSchema = v.pipe(
  v.partial(
    v.object({
      collectionIds: v.pipe(
        v.array(v.string()),
        v.description('Which collection ids are being imported.'),
      ),
      endTime: v.pipe(
        v.string(),
        v.description(
          'The time this operation completed. Will be unset if operation still in progress.',
        ),
      ),
      inputUriPrefix: v.pipe(
        v.string(),
        v.description('The location of the documents being imported.'),
      ),
      operationState: v.pipe(
        v.picklist([
          'OPERATION_STATE_UNSPECIFIED',
          'INITIALIZING',
          'PROCESSING',
          'CANCELLING',
          'FINALIZING',
          'SUCCESSFUL',
          'FAILED',
          'CANCELLED',
        ]),
        v.description('The state of the import operation.'),
      ),
      progressBytes: v.pipe(
        GoogleFirestoreAdminV1beta2ProgressSchema,
        v.description('The progress, in bytes, of this operation.'),
      ),
      progressDocuments: v.pipe(
        GoogleFirestoreAdminV1beta2ProgressSchema,
        v.description('The progress, in documents, of this operation.'),
      ),
      startTime: v.pipe(v.string(), v.description('The time this operation started.')),
    }),
  ),
  v.description(
    'Metadata for google.longrunning.Operation results from FirestoreAdmin.ImportDocuments.',
  ),
)

export type GoogleFirestoreAdminV1beta2ImportDocumentsMetadata = v.InferOutput<
  typeof GoogleFirestoreAdminV1beta2ImportDocumentsMetadataSchema
>

export const GoogleFirestoreAdminV1beta2ImportDocumentsRequestSchema = v.pipe(
  v.partial(
    v.object({
      collectionIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Which collection ids to import. Unspecified means all collections included in the import.',
        ),
      ),
      inputUriPrefix: v.pipe(
        v.string(),
        v.description(
          'Location of the exported files. This must match the output_uri_prefix of an ExportDocumentsResponse from an export that has completed successfully. See: google.firestore.admin.v1beta2.ExportDocumentsResponse.output_uri_prefix.',
        ),
      ),
    }),
  ),
  v.description('The request for FirestoreAdmin.ImportDocuments.'),
)

export type GoogleFirestoreAdminV1beta2ImportDocumentsRequest = v.InferOutput<
  typeof GoogleFirestoreAdminV1beta2ImportDocumentsRequestSchema
>

export const GoogleFirestoreAdminV1beta2IndexOperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description(
          'The time this operation completed. Will be unset if operation still in progress.',
        ),
      ),
      index: v.pipe(
        v.string(),
        v.description(
          'The index resource that this operation is acting on. For example: `projects/{project_id}/databases/{database_id}/collectionGroups/{collection_id}/indexes/{index_id}`',
        ),
      ),
      progressBytes: v.pipe(
        GoogleFirestoreAdminV1beta2ProgressSchema,
        v.description('The progress, in bytes, of this operation.'),
      ),
      progressDocuments: v.pipe(
        GoogleFirestoreAdminV1beta2ProgressSchema,
        v.description('The progress, in documents, of this operation.'),
      ),
      startTime: v.pipe(v.string(), v.description('The time this operation started.')),
      state: v.pipe(
        v.picklist([
          'OPERATION_STATE_UNSPECIFIED',
          'INITIALIZING',
          'PROCESSING',
          'CANCELLING',
          'FINALIZING',
          'SUCCESSFUL',
          'FAILED',
          'CANCELLED',
        ]),
        v.description('The state of the operation.'),
      ),
    }),
  ),
  v.description(
    'Metadata for google.longrunning.Operation results from FirestoreAdmin.CreateIndex.',
  ),
)

export type GoogleFirestoreAdminV1beta2IndexOperationMetadata = v.InferOutput<
  typeof GoogleFirestoreAdminV1beta2IndexOperationMetadataSchema
>

export const GoogleFirestoreAdminV1beta2ListFieldsResponseSchema = v.pipe(
  v.partial(
    v.object({
      fields: v.pipe(
        v.array(GoogleFirestoreAdminV1beta2FieldSchema),
        v.description('The requested fields.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A page token that may be used to request another page of results. If blank, this is the last page.',
        ),
      ),
    }),
  ),
  v.description('The response for FirestoreAdmin.ListFields.'),
)

export type GoogleFirestoreAdminV1beta2ListFieldsResponse = v.InferOutput<
  typeof GoogleFirestoreAdminV1beta2ListFieldsResponseSchema
>

export const GoogleFirestoreAdminV1beta2ListIndexesResponseSchema = v.pipe(
  v.partial(
    v.object({
      indexes: v.pipe(
        v.array(GoogleFirestoreAdminV1beta2IndexSchema),
        v.description('The requested indexes.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A page token that may be used to request another page of results. If blank, this is the last page.',
        ),
      ),
    }),
  ),
  v.description('The response for FirestoreAdmin.ListIndexes.'),
)

export type GoogleFirestoreAdminV1beta2ListIndexesResponse = v.InferOutput<
  typeof GoogleFirestoreAdminV1beta2ListIndexesResponseSchema
>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const GoogleLongrunningOperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        StatusSchema,
        v.description('The error result of the operation in case of failure or cancellation.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
        ),
      ),
      response: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type GoogleLongrunningOperation = v.InferOutput<typeof GoogleLongrunningOperationSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleFirestoreAdminV1beta2IndexSchema,
})

export const deleteV1beta2NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const patchV1beta2NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: GoogleFirestoreAdminV1beta2FieldSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1beta2NameExportDocumentsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleFirestoreAdminV1beta2ExportDocumentsRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1beta2NameImportDocumentsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleFirestoreAdminV1beta2ImportDocumentsRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1beta2ParentFieldsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleFirestoreAdminV1beta2ListFieldsResponseSchema,
})

export const getV1beta2ParentIndexesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleFirestoreAdminV1beta2ListIndexesResponseSchema,
})

export const postV1beta2ParentIndexesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleFirestoreAdminV1beta2IndexSchema,
  response: GoogleLongrunningOperationSchema,
})
