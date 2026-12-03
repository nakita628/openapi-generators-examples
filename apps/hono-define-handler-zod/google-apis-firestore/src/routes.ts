import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const GoogleFirestoreAdminV1CreateDatabaseMetadataSchema = z
  .object({})
  .meta({ description: 'Metadata related to the create database operation.' })

export type GoogleFirestoreAdminV1CreateDatabaseMetadata = z.infer<
  typeof GoogleFirestoreAdminV1CreateDatabaseMetadataSchema
>

export const GoogleFirestoreAdminV1DeleteDatabaseMetadataSchema = z
  .object({})
  .meta({ description: 'Metadata related to the delete database operation.' })

export type GoogleFirestoreAdminV1DeleteDatabaseMetadata = z.infer<
  typeof GoogleFirestoreAdminV1DeleteDatabaseMetadataSchema
>

export const GoogleFirestoreAdminV1ProgressSchema = z
  .object({
    completedWork: z
      .string()
      .meta({ description: 'The amount of work completed.' })
      .exactOptional(),
    estimatedWork: z
      .string()
      .meta({ description: 'The amount of work estimated.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the progress of the operation. Unit of work is generic and must be interpreted based on where Progress is used.',
  })

export type GoogleFirestoreAdminV1Progress = z.infer<typeof GoogleFirestoreAdminV1ProgressSchema>

export const GoogleFirestoreAdminV1RestoreDatabaseMetadataSchema = z
  .object({
    backup: z
      .string()
      .meta({ description: 'The name of the backup restoring from.' })
      .exactOptional(),
    database: z
      .string()
      .meta({ description: 'The name of the database being restored to.' })
      .exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'The time the restore finished, unset for ongoing restores.' })
      .exactOptional(),
    operationState: z
      .enum([
        'OPERATION_STATE_UNSPECIFIED',
        'INITIALIZING',
        'PROCESSING',
        'CANCELLING',
        'FINALIZING',
        'SUCCESSFUL',
        'FAILED',
        'CANCELLED',
      ])
      .meta({ description: 'The operation state of the restore.' })
      .exactOptional(),
    progressPercentage: GoogleFirestoreAdminV1ProgressSchema.meta({
      description: 'How far along the restore is as an estimated percentage of remaining time.',
    }).exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'The time the restore was started.' })
      .exactOptional(),
  })
  .meta({
    description: 'Metadata for the long-running operation from the RestoreDatabase request.',
  })

export type GoogleFirestoreAdminV1RestoreDatabaseMetadata = z.infer<
  typeof GoogleFirestoreAdminV1RestoreDatabaseMetadataSchema
>

export const GoogleFirestoreAdminV1UpdateDatabaseMetadataSchema = z
  .object({})
  .meta({ description: 'Metadata related to the update database operation.' })

export type GoogleFirestoreAdminV1UpdateDatabaseMetadata = z.infer<
  typeof GoogleFirestoreAdminV1UpdateDatabaseMetadataSchema
>

export const GoogleFirestoreAdminV1beta2ProgressSchema = z
  .object({
    completedWork: z
      .string()
      .meta({ description: 'The amount of work completed.' })
      .exactOptional(),
    estimatedWork: z
      .string()
      .meta({ description: 'The amount of work estimated.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the progress of the operation. Unit of work is generic and must be interpreted based on where Progress is used.',
  })

export type GoogleFirestoreAdminV1beta2Progress = z.infer<
  typeof GoogleFirestoreAdminV1beta2ProgressSchema
>

export const GoogleFirestoreAdminV1beta2ExportDocumentsMetadataSchema = z
  .object({
    collectionIds: z
      .array(z.string())
      .meta({ description: 'Which collection ids are being exported.' })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description:
          'The time this operation completed. Will be unset if operation still in progress.',
      })
      .exactOptional(),
    operationState: z
      .enum([
        'OPERATION_STATE_UNSPECIFIED',
        'INITIALIZING',
        'PROCESSING',
        'CANCELLING',
        'FINALIZING',
        'SUCCESSFUL',
        'FAILED',
        'CANCELLED',
      ])
      .meta({ description: 'The state of the export operation.' })
      .exactOptional(),
    outputUriPrefix: z
      .string()
      .meta({ description: 'Where the entities are being exported to.' })
      .exactOptional(),
    progressBytes: GoogleFirestoreAdminV1beta2ProgressSchema.meta({
      description: 'The progress, in bytes, of this operation.',
    }).exactOptional(),
    progressDocuments: GoogleFirestoreAdminV1beta2ProgressSchema.meta({
      description: 'The progress, in documents, of this operation.',
    }).exactOptional(),
    startTime: z.string().meta({ description: 'The time this operation started.' }).exactOptional(),
  })
  .meta({
    description:
      'Metadata for google.longrunning.Operation results from FirestoreAdmin.ExportDocuments.',
  })

export type GoogleFirestoreAdminV1beta2ExportDocumentsMetadata = z.infer<
  typeof GoogleFirestoreAdminV1beta2ExportDocumentsMetadataSchema
>

export const GoogleFirestoreAdminV1beta2ExportDocumentsRequestSchema = z
  .object({
    collectionIds: z
      .array(z.string())
      .meta({ description: 'Which collection ids to export. Unspecified means all collections.' })
      .exactOptional(),
    outputUriPrefix: z
      .string()
      .meta({
        description:
          'The output URI. Currently only supports Google Cloud Storage URIs of the form: `gs://BUCKET_NAME[/NAMESPACE_PATH]`, where `BUCKET_NAME` is the name of the Google Cloud Storage bucket and `NAMESPACE_PATH` is an optional Google Cloud Storage namespace path. When choosing a name, be sure to consider Google Cloud Storage naming guidelines: https://cloud.google.com/storage/docs/naming. If the URI is a bucket (without a namespace path), a prefix will be generated based on the start time.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request for FirestoreAdmin.ExportDocuments.' })

export type GoogleFirestoreAdminV1beta2ExportDocumentsRequest = z.infer<
  typeof GoogleFirestoreAdminV1beta2ExportDocumentsRequestSchema
>

export const GoogleFirestoreAdminV1beta2ExportDocumentsResponseSchema = z
  .object({
    outputUriPrefix: z
      .string()
      .meta({
        description:
          'Location of the output files. This can be used to begin an import into Cloud Firestore (this project or another project) after the operation completes successfully.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Returned in the google.longrunning.Operation response field.' })

export type GoogleFirestoreAdminV1beta2ExportDocumentsResponse = z.infer<
  typeof GoogleFirestoreAdminV1beta2ExportDocumentsResponseSchema
>

export const GoogleFirestoreAdminV1beta2IndexFieldSchema = z
  .object({
    arrayConfig: z
      .enum(['ARRAY_CONFIG_UNSPECIFIED', 'CONTAINS'])
      .meta({ description: 'Indicates that this field supports operations on `array_value`s.' })
      .exactOptional(),
    fieldPath: z
      .string()
      .meta({
        description:
          'Can be __name__. For single field indexes, this must match the name of the field or may be omitted.',
      })
      .exactOptional(),
    order: z
      .enum(['ORDER_UNSPECIFIED', 'ASCENDING', 'DESCENDING'])
      .meta({
        description:
          'Indicates that this field supports ordering by the specified order or comparing using =, <, <=, >, >=.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A field in an index. The field_path describes which field is indexed, the value_mode describes how the field value is indexed.',
  })

export type GoogleFirestoreAdminV1beta2IndexField = z.infer<
  typeof GoogleFirestoreAdminV1beta2IndexFieldSchema
>

export const GoogleFirestoreAdminV1beta2IndexSchema = z
  .object({
    fields: z
      .array(GoogleFirestoreAdminV1beta2IndexFieldSchema)
      .meta({
        description:
          'The fields supported by this index. For composite indexes, this is always 2 or more fields. The last field entry is always for the field path `__name__`. If, on creation, `__name__` was not specified as the last field, it will be added automatically with the same direction as that of the last field defined. If the final field in a composite index is not directional, the `__name__` will be ordered ASCENDING (unless explicitly specified). For single field indexes, this will always be exactly one entry with a field path equal to the field path of the associated field.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. A server defined name for this index. The form of this name for composite indexes will be: `projects/{project_id}/databases/{database_id}/collectionGroups/{collection_id}/indexes/{composite_index_id}` For single field indexes, this field will be empty.',
      })
      .exactOptional(),
    queryScope: z
      .enum(['QUERY_SCOPE_UNSPECIFIED', 'COLLECTION', 'COLLECTION_GROUP'])
      .meta({
        description:
          'Indexes with a collection query scope specified allow queries against a collection that is the child of a specific document, specified at query time, and that has the same collection id. Indexes with a collection group query scope specified allow queries against all collections descended from a specific document, specified at query time, and that have the same collection id as this index.',
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'CREATING', 'READY', 'NEEDS_REPAIR'])
      .meta({ description: 'Output only. The serving state of the index.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Cloud Firestore indexes enable simple and complex queries against documents in a database.',
  })

export type GoogleFirestoreAdminV1beta2Index = z.infer<
  typeof GoogleFirestoreAdminV1beta2IndexSchema
>

export const GoogleFirestoreAdminV1beta2IndexConfigSchema = z
  .object({
    ancestorField: z
      .string()
      .meta({
        description:
          "Output only. Specifies the resource name of the `Field` from which this field's index configuration is set (when `uses_ancestor_config` is true), or from which it *would* be set if this field had no index configuration (when `uses_ancestor_config` is false).",
      })
      .exactOptional(),
    indexes: z
      .array(GoogleFirestoreAdminV1beta2IndexSchema)
      .meta({ description: 'The indexes supported for this field.' })
      .exactOptional(),
    reverting: z
      .boolean()
      .meta({
        description:
          "Output only When true, the `Field`'s index configuration is in the process of being reverted. Once complete, the index config will transition to the same state as the field specified by `ancestor_field`, at which point `uses_ancestor_config` will be `true` and `reverting` will be `false`.",
      })
      .exactOptional(),
    usesAncestorConfig: z
      .boolean()
      .meta({
        description:
          "Output only. When true, the `Field`'s index configuration is set from the configuration specified by the `ancestor_field`. When false, the `Field`'s index configuration is defined explicitly.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The index configuration for this field.' })

export type GoogleFirestoreAdminV1beta2IndexConfig = z.infer<
  typeof GoogleFirestoreAdminV1beta2IndexConfigSchema
>

export const GoogleFirestoreAdminV1beta2FieldSchema = z
  .object({
    indexConfig: GoogleFirestoreAdminV1beta2IndexConfigSchema.meta({
      description:
        'The index configuration for this field. If unset, field indexing will revert to the configuration defined by the `ancestor_field`. To explicitly remove all indexes for this field, specify an index config with an empty list of indexes.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "A field name of the form `projects/{project_id}/databases/{database_id}/collectionGroups/{collection_id}/fields/{field_path}` A field path may be a simple field name, e.g. `address` or a path to fields within map_value , e.g. `address.city`, or a special field path. The only valid special field is `*`, which represents any field. Field paths may be quoted using ` (backtick). The only character that needs to be escaped within a quoted field path is the backtick character itself, escaped using a backslash. Special characters in field paths that must be quoted include: `*`, `.`, ``` (backtick), `[`, `]`, as well as any ascii symbolic characters. Examples: (Note: Comments here are written in markdown syntax, so there is an additional layer of backticks to represent a code block) `\\`address.city\\`` represents a field named `address.city`, not the map key `city` in the field `address`. `\\`*\\`` represents a field named `*`, not any field. A special `Field` contains the default indexing settings for all fields. This field's resource name is: `projects/{project_id}/databases/{database_id}/collectionGroups/__default__/fields/*` Indexes defined on this `Field` will be applied to all fields which do not have their own `Field` index configuration.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a single field in the database. Fields are grouped by their "Collection Group", which represent all collections in the database with the same id.',
  })

export type GoogleFirestoreAdminV1beta2Field = z.infer<
  typeof GoogleFirestoreAdminV1beta2FieldSchema
>

export const GoogleFirestoreAdminV1beta2IndexConfigDeltaSchema = z
  .object({
    changeType: z
      .enum(['CHANGE_TYPE_UNSPECIFIED', 'ADD', 'REMOVE'])
      .meta({ description: 'Specifies how the index is changing.' })
      .exactOptional(),
    index: GoogleFirestoreAdminV1beta2IndexSchema.meta({
      description: 'The index being changed.',
    }).exactOptional(),
  })
  .meta({ description: 'Information about an index configuration change.' })

export type GoogleFirestoreAdminV1beta2IndexConfigDelta = z.infer<
  typeof GoogleFirestoreAdminV1beta2IndexConfigDeltaSchema
>

export const GoogleFirestoreAdminV1beta2FieldOperationMetadataSchema = z
  .object({
    bytesProgress: GoogleFirestoreAdminV1beta2ProgressSchema.meta({
      description: 'The progress, in bytes, of this operation.',
    }).exactOptional(),
    documentProgress: GoogleFirestoreAdminV1beta2ProgressSchema.meta({
      description: 'The progress, in documents, of this operation.',
    }).exactOptional(),
    endTime: z
      .string()
      .meta({
        description:
          'The time this operation completed. Will be unset if operation still in progress.',
      })
      .exactOptional(),
    field: z
      .string()
      .meta({
        description:
          'The field resource that this operation is acting on. For example: `projects/{project_id}/databases/{database_id}/collectionGroups/{collection_id}/fields/{field_path}`',
      })
      .exactOptional(),
    indexConfigDeltas: z
      .array(GoogleFirestoreAdminV1beta2IndexConfigDeltaSchema)
      .meta({
        description: 'A list of IndexConfigDelta, which describe the intent of this operation.',
      })
      .exactOptional(),
    startTime: z.string().meta({ description: 'The time this operation started.' }).exactOptional(),
    state: z
      .enum([
        'OPERATION_STATE_UNSPECIFIED',
        'INITIALIZING',
        'PROCESSING',
        'CANCELLING',
        'FINALIZING',
        'SUCCESSFUL',
        'FAILED',
        'CANCELLED',
      ])
      .meta({ description: 'The state of the operation.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata for google.longrunning.Operation results from FirestoreAdmin.UpdateField.',
  })

export type GoogleFirestoreAdminV1beta2FieldOperationMetadata = z.infer<
  typeof GoogleFirestoreAdminV1beta2FieldOperationMetadataSchema
>

export const GoogleFirestoreAdminV1beta2ImportDocumentsMetadataSchema = z
  .object({
    collectionIds: z
      .array(z.string())
      .meta({ description: 'Which collection ids are being imported.' })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description:
          'The time this operation completed. Will be unset if operation still in progress.',
      })
      .exactOptional(),
    inputUriPrefix: z
      .string()
      .meta({ description: 'The location of the documents being imported.' })
      .exactOptional(),
    operationState: z
      .enum([
        'OPERATION_STATE_UNSPECIFIED',
        'INITIALIZING',
        'PROCESSING',
        'CANCELLING',
        'FINALIZING',
        'SUCCESSFUL',
        'FAILED',
        'CANCELLED',
      ])
      .meta({ description: 'The state of the import operation.' })
      .exactOptional(),
    progressBytes: GoogleFirestoreAdminV1beta2ProgressSchema.meta({
      description: 'The progress, in bytes, of this operation.',
    }).exactOptional(),
    progressDocuments: GoogleFirestoreAdminV1beta2ProgressSchema.meta({
      description: 'The progress, in documents, of this operation.',
    }).exactOptional(),
    startTime: z.string().meta({ description: 'The time this operation started.' }).exactOptional(),
  })
  .meta({
    description:
      'Metadata for google.longrunning.Operation results from FirestoreAdmin.ImportDocuments.',
  })

export type GoogleFirestoreAdminV1beta2ImportDocumentsMetadata = z.infer<
  typeof GoogleFirestoreAdminV1beta2ImportDocumentsMetadataSchema
>

export const GoogleFirestoreAdminV1beta2ImportDocumentsRequestSchema = z
  .object({
    collectionIds: z
      .array(z.string())
      .meta({
        description:
          'Which collection ids to import. Unspecified means all collections included in the import.',
      })
      .exactOptional(),
    inputUriPrefix: z
      .string()
      .meta({
        description:
          'Location of the exported files. This must match the output_uri_prefix of an ExportDocumentsResponse from an export that has completed successfully. See: google.firestore.admin.v1beta2.ExportDocumentsResponse.output_uri_prefix.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request for FirestoreAdmin.ImportDocuments.' })

export type GoogleFirestoreAdminV1beta2ImportDocumentsRequest = z.infer<
  typeof GoogleFirestoreAdminV1beta2ImportDocumentsRequestSchema
>

export const GoogleFirestoreAdminV1beta2IndexOperationMetadataSchema = z
  .object({
    endTime: z
      .string()
      .meta({
        description:
          'The time this operation completed. Will be unset if operation still in progress.',
      })
      .exactOptional(),
    index: z
      .string()
      .meta({
        description:
          'The index resource that this operation is acting on. For example: `projects/{project_id}/databases/{database_id}/collectionGroups/{collection_id}/indexes/{index_id}`',
      })
      .exactOptional(),
    progressBytes: GoogleFirestoreAdminV1beta2ProgressSchema.meta({
      description: 'The progress, in bytes, of this operation.',
    }).exactOptional(),
    progressDocuments: GoogleFirestoreAdminV1beta2ProgressSchema.meta({
      description: 'The progress, in documents, of this operation.',
    }).exactOptional(),
    startTime: z.string().meta({ description: 'The time this operation started.' }).exactOptional(),
    state: z
      .enum([
        'OPERATION_STATE_UNSPECIFIED',
        'INITIALIZING',
        'PROCESSING',
        'CANCELLING',
        'FINALIZING',
        'SUCCESSFUL',
        'FAILED',
        'CANCELLED',
      ])
      .meta({ description: 'The state of the operation.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata for google.longrunning.Operation results from FirestoreAdmin.CreateIndex.',
  })

export type GoogleFirestoreAdminV1beta2IndexOperationMetadata = z.infer<
  typeof GoogleFirestoreAdminV1beta2IndexOperationMetadataSchema
>

export const GoogleFirestoreAdminV1beta2ListFieldsResponseSchema = z
  .object({
    fields: z
      .array(GoogleFirestoreAdminV1beta2FieldSchema)
      .meta({ description: 'The requested fields.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A page token that may be used to request another page of results. If blank, this is the last page.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response for FirestoreAdmin.ListFields.' })

export type GoogleFirestoreAdminV1beta2ListFieldsResponse = z.infer<
  typeof GoogleFirestoreAdminV1beta2ListFieldsResponseSchema
>

export const GoogleFirestoreAdminV1beta2ListIndexesResponseSchema = z
  .object({
    indexes: z
      .array(GoogleFirestoreAdminV1beta2IndexSchema)
      .meta({ description: 'The requested indexes.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A page token that may be used to request another page of results. If blank, this is the last page.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response for FirestoreAdmin.ListIndexes.' })

export type GoogleFirestoreAdminV1beta2ListIndexesResponse = z.infer<
  typeof GoogleFirestoreAdminV1beta2ListIndexesResponseSchema
>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const GoogleLongrunningOperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type GoogleLongrunningOperation = z.infer<typeof GoogleLongrunningOperationSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleFirestoreAdminV1beta2IndexSchema,
})

export const deleteV1beta2NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV1beta2NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: GoogleFirestoreAdminV1beta2FieldSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1beta2NameExportDocumentsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleFirestoreAdminV1beta2ExportDocumentsRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1beta2NameImportDocumentsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleFirestoreAdminV1beta2ImportDocumentsRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1beta2ParentFieldsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleFirestoreAdminV1beta2ListFieldsResponseSchema,
})

export const getV1beta2ParentIndexesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleFirestoreAdminV1beta2ListIndexesResponseSchema,
})

export const postV1beta2ParentIndexesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleFirestoreAdminV1beta2IndexSchema,
  response: GoogleLongrunningOperationSchema,
})
