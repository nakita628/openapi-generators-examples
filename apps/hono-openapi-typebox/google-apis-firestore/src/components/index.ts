import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const GoogleFirestoreAdminV1CreateDatabaseMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleFirestoreAdminV1CreateDatabaseMetadata',
    description: 'Metadata related to the create database operation.',
  },
)

export type GoogleFirestoreAdminV1CreateDatabaseMetadata = Static<
  typeof GoogleFirestoreAdminV1CreateDatabaseMetadataSchema
>

export const GoogleFirestoreAdminV1DeleteDatabaseMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleFirestoreAdminV1DeleteDatabaseMetadata',
    description: 'Metadata related to the delete database operation.',
  },
)

export type GoogleFirestoreAdminV1DeleteDatabaseMetadata = Static<
  typeof GoogleFirestoreAdminV1DeleteDatabaseMetadataSchema
>

export const GoogleFirestoreAdminV1ProgressSchema = Type.Object(
  {
    completedWork: Type.Optional(Type.String({ description: 'The amount of work completed.' })),
    estimatedWork: Type.Optional(Type.String({ description: 'The amount of work estimated.' })),
  },
  {
    ref: 'GoogleFirestoreAdminV1Progress',
    description:
      'Describes the progress of the operation. Unit of work is generic and must be interpreted based on where Progress is used.',
  },
)

export type GoogleFirestoreAdminV1Progress = Static<typeof GoogleFirestoreAdminV1ProgressSchema>

export const GoogleFirestoreAdminV1RestoreDatabaseMetadataSchema = Type.Object(
  {
    backup: Type.Optional(Type.String({ description: 'The name of the backup restoring from.' })),
    database: Type.Optional(
      Type.String({ description: 'The name of the database being restored to.' }),
    ),
    endTime: Type.Optional(
      Type.String({ description: 'The time the restore finished, unset for ongoing restores.' }),
    ),
    operationState: Type.Optional(
      Type.Union(
        [
          Type.Literal('OPERATION_STATE_UNSPECIFIED'),
          Type.Literal('INITIALIZING'),
          Type.Literal('PROCESSING'),
          Type.Literal('CANCELLING'),
          Type.Literal('FINALIZING'),
          Type.Literal('SUCCESSFUL'),
          Type.Literal('FAILED'),
          Type.Literal('CANCELLED'),
        ],
        { description: 'The operation state of the restore.' },
      ),
    ),
    progressPercentage: Type.Optional(GoogleFirestoreAdminV1ProgressSchema),
    startTime: Type.Optional(Type.String({ description: 'The time the restore was started.' })),
  },
  {
    ref: 'GoogleFirestoreAdminV1RestoreDatabaseMetadata',
    description: 'Metadata for the long-running operation from the RestoreDatabase request.',
  },
)

export type GoogleFirestoreAdminV1RestoreDatabaseMetadata = Static<
  typeof GoogleFirestoreAdminV1RestoreDatabaseMetadataSchema
>

export const GoogleFirestoreAdminV1UpdateDatabaseMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleFirestoreAdminV1UpdateDatabaseMetadata',
    description: 'Metadata related to the update database operation.',
  },
)

export type GoogleFirestoreAdminV1UpdateDatabaseMetadata = Static<
  typeof GoogleFirestoreAdminV1UpdateDatabaseMetadataSchema
>

export const GoogleFirestoreAdminV1beta2ProgressSchema = Type.Object(
  {
    completedWork: Type.Optional(Type.String({ description: 'The amount of work completed.' })),
    estimatedWork: Type.Optional(Type.String({ description: 'The amount of work estimated.' })),
  },
  {
    ref: 'GoogleFirestoreAdminV1beta2Progress',
    description:
      'Describes the progress of the operation. Unit of work is generic and must be interpreted based on where Progress is used.',
  },
)

export type GoogleFirestoreAdminV1beta2Progress = Static<
  typeof GoogleFirestoreAdminV1beta2ProgressSchema
>

export const GoogleFirestoreAdminV1beta2ExportDocumentsMetadataSchema = Type.Object(
  {
    collectionIds: Type.Optional(
      Type.Array(Type.String(), { description: 'Which collection ids are being exported.' }),
    ),
    endTime: Type.Optional(
      Type.String({
        description:
          'The time this operation completed. Will be unset if operation still in progress.',
      }),
    ),
    operationState: Type.Optional(
      Type.Union(
        [
          Type.Literal('OPERATION_STATE_UNSPECIFIED'),
          Type.Literal('INITIALIZING'),
          Type.Literal('PROCESSING'),
          Type.Literal('CANCELLING'),
          Type.Literal('FINALIZING'),
          Type.Literal('SUCCESSFUL'),
          Type.Literal('FAILED'),
          Type.Literal('CANCELLED'),
        ],
        { description: 'The state of the export operation.' },
      ),
    ),
    outputUriPrefix: Type.Optional(
      Type.String({ description: 'Where the entities are being exported to.' }),
    ),
    progressBytes: Type.Optional(GoogleFirestoreAdminV1beta2ProgressSchema),
    progressDocuments: Type.Optional(GoogleFirestoreAdminV1beta2ProgressSchema),
    startTime: Type.Optional(Type.String({ description: 'The time this operation started.' })),
  },
  {
    ref: 'GoogleFirestoreAdminV1beta2ExportDocumentsMetadata',
    description:
      'Metadata for google.longrunning.Operation results from FirestoreAdmin.ExportDocuments.',
  },
)

export type GoogleFirestoreAdminV1beta2ExportDocumentsMetadata = Static<
  typeof GoogleFirestoreAdminV1beta2ExportDocumentsMetadataSchema
>

export const GoogleFirestoreAdminV1beta2ExportDocumentsRequestSchema = Type.Object(
  {
    collectionIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Which collection ids to export. Unspecified means all collections.',
      }),
    ),
    outputUriPrefix: Type.Optional(
      Type.String({
        description:
          'The output URI. Currently only supports Google Cloud Storage URIs of the form: `gs://BUCKET_NAME[/NAMESPACE_PATH]`, where `BUCKET_NAME` is the name of the Google Cloud Storage bucket and `NAMESPACE_PATH` is an optional Google Cloud Storage namespace path. When choosing a name, be sure to consider Google Cloud Storage naming guidelines: https://cloud.google.com/storage/docs/naming. If the URI is a bucket (without a namespace path), a prefix will be generated based on the start time.',
      }),
    ),
  },
  {
    ref: 'GoogleFirestoreAdminV1beta2ExportDocumentsRequest',
    description: 'The request for FirestoreAdmin.ExportDocuments.',
  },
)

export type GoogleFirestoreAdminV1beta2ExportDocumentsRequest = Static<
  typeof GoogleFirestoreAdminV1beta2ExportDocumentsRequestSchema
>

export const GoogleFirestoreAdminV1beta2ExportDocumentsResponseSchema = Type.Object(
  {
    outputUriPrefix: Type.Optional(
      Type.String({
        description:
          'Location of the output files. This can be used to begin an import into Cloud Firestore (this project or another project) after the operation completes successfully.',
      }),
    ),
  },
  {
    ref: 'GoogleFirestoreAdminV1beta2ExportDocumentsResponse',
    description: 'Returned in the google.longrunning.Operation response field.',
  },
)

export type GoogleFirestoreAdminV1beta2ExportDocumentsResponse = Static<
  typeof GoogleFirestoreAdminV1beta2ExportDocumentsResponseSchema
>

export const GoogleFirestoreAdminV1beta2IndexFieldSchema = Type.Object(
  {
    arrayConfig: Type.Optional(
      Type.Union([Type.Literal('ARRAY_CONFIG_UNSPECIFIED'), Type.Literal('CONTAINS')], {
        description: 'Indicates that this field supports operations on `array_value`s.',
      }),
    ),
    fieldPath: Type.Optional(
      Type.String({
        description:
          'Can be __name__. For single field indexes, this must match the name of the field or may be omitted.',
      }),
    ),
    order: Type.Optional(
      Type.Union(
        [Type.Literal('ORDER_UNSPECIFIED'), Type.Literal('ASCENDING'), Type.Literal('DESCENDING')],
        {
          description:
            'Indicates that this field supports ordering by the specified order or comparing using =, <, <=, >, >=.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleFirestoreAdminV1beta2IndexField',
    description:
      'A field in an index. The field_path describes which field is indexed, the value_mode describes how the field value is indexed.',
  },
)

export type GoogleFirestoreAdminV1beta2IndexField = Static<
  typeof GoogleFirestoreAdminV1beta2IndexFieldSchema
>

export const GoogleFirestoreAdminV1beta2IndexSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.Array(GoogleFirestoreAdminV1beta2IndexFieldSchema, {
        description:
          'The fields supported by this index. For composite indexes, this is always 2 or more fields. The last field entry is always for the field path `__name__`. If, on creation, `__name__` was not specified as the last field, it will be added automatically with the same direction as that of the last field defined. If the final field in a composite index is not directional, the `__name__` will be ordered ASCENDING (unless explicitly specified). For single field indexes, this will always be exactly one entry with a field path equal to the field path of the associated field.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. A server defined name for this index. The form of this name for composite indexes will be: `projects/{project_id}/databases/{database_id}/collectionGroups/{collection_id}/indexes/{composite_index_id}` For single field indexes, this field will be empty.',
      }),
    ),
    queryScope: Type.Optional(
      Type.Union(
        [
          Type.Literal('QUERY_SCOPE_UNSPECIFIED'),
          Type.Literal('COLLECTION'),
          Type.Literal('COLLECTION_GROUP'),
        ],
        {
          description:
            'Indexes with a collection query scope specified allow queries against a collection that is the child of a specific document, specified at query time, and that has the same collection id. Indexes with a collection group query scope specified allow queries against all collections descended from a specific document, specified at query time, and that have the same collection id as this index.',
        },
      ),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('READY'),
          Type.Literal('NEEDS_REPAIR'),
        ],
        { description: 'Output only. The serving state of the index.' },
      ),
    ),
  },
  {
    ref: 'GoogleFirestoreAdminV1beta2Index',
    description:
      'Cloud Firestore indexes enable simple and complex queries against documents in a database.',
  },
)

export type GoogleFirestoreAdminV1beta2Index = Static<typeof GoogleFirestoreAdminV1beta2IndexSchema>

export const GoogleFirestoreAdminV1beta2IndexConfigSchema = Type.Object(
  {
    ancestorField: Type.Optional(
      Type.String({
        description:
          "Output only. Specifies the resource name of the `Field` from which this field's index configuration is set (when `uses_ancestor_config` is true), or from which it *would* be set if this field had no index configuration (when `uses_ancestor_config` is false).",
      }),
    ),
    indexes: Type.Optional(
      Type.Array(GoogleFirestoreAdminV1beta2IndexSchema, {
        description: 'The indexes supported for this field.',
      }),
    ),
    reverting: Type.Optional(
      Type.Boolean({
        description:
          "Output only When true, the `Field`'s index configuration is in the process of being reverted. Once complete, the index config will transition to the same state as the field specified by `ancestor_field`, at which point `uses_ancestor_config` will be `true` and `reverting` will be `false`.",
      }),
    ),
    usesAncestorConfig: Type.Optional(
      Type.Boolean({
        description:
          "Output only. When true, the `Field`'s index configuration is set from the configuration specified by the `ancestor_field`. When false, the `Field`'s index configuration is defined explicitly.",
      }),
    ),
  },
  {
    ref: 'GoogleFirestoreAdminV1beta2IndexConfig',
    description: 'The index configuration for this field.',
  },
)

export type GoogleFirestoreAdminV1beta2IndexConfig = Static<
  typeof GoogleFirestoreAdminV1beta2IndexConfigSchema
>

export const GoogleFirestoreAdminV1beta2FieldSchema = Type.Object(
  {
    indexConfig: Type.Optional(GoogleFirestoreAdminV1beta2IndexConfigSchema),
    name: Type.Optional(
      Type.String({
        description:
          "A field name of the form `projects/{project_id}/databases/{database_id}/collectionGroups/{collection_id}/fields/{field_path}` A field path may be a simple field name, e.g. `address` or a path to fields within map_value , e.g. `address.city`, or a special field path. The only valid special field is `*`, which represents any field. Field paths may be quoted using ` (backtick). The only character that needs to be escaped within a quoted field path is the backtick character itself, escaped using a backslash. Special characters in field paths that must be quoted include: `*`, `.`, ``` (backtick), `[`, `]`, as well as any ascii symbolic characters. Examples: (Note: Comments here are written in markdown syntax, so there is an additional layer of backticks to represent a code block) `\\`address.city\\`` represents a field named `address.city`, not the map key `city` in the field `address`. `\\`*\\`` represents a field named `*`, not any field. A special `Field` contains the default indexing settings for all fields. This field's resource name is: `projects/{project_id}/databases/{database_id}/collectionGroups/__default__/fields/*` Indexes defined on this `Field` will be applied to all fields which do not have their own `Field` index configuration.",
      }),
    ),
  },
  {
    ref: 'GoogleFirestoreAdminV1beta2Field',
    description:
      'Represents a single field in the database. Fields are grouped by their "Collection Group", which represent all collections in the database with the same id.',
  },
)

export type GoogleFirestoreAdminV1beta2Field = Static<typeof GoogleFirestoreAdminV1beta2FieldSchema>

export const GoogleFirestoreAdminV1beta2IndexConfigDeltaSchema = Type.Object(
  {
    changeType: Type.Optional(
      Type.Union(
        [Type.Literal('CHANGE_TYPE_UNSPECIFIED'), Type.Literal('ADD'), Type.Literal('REMOVE')],
        { description: 'Specifies how the index is changing.' },
      ),
    ),
    index: Type.Optional(GoogleFirestoreAdminV1beta2IndexSchema),
  },
  {
    ref: 'GoogleFirestoreAdminV1beta2IndexConfigDelta',
    description: 'Information about an index configuration change.',
  },
)

export type GoogleFirestoreAdminV1beta2IndexConfigDelta = Static<
  typeof GoogleFirestoreAdminV1beta2IndexConfigDeltaSchema
>

export const GoogleFirestoreAdminV1beta2FieldOperationMetadataSchema = Type.Object(
  {
    bytesProgress: Type.Optional(GoogleFirestoreAdminV1beta2ProgressSchema),
    documentProgress: Type.Optional(GoogleFirestoreAdminV1beta2ProgressSchema),
    endTime: Type.Optional(
      Type.String({
        description:
          'The time this operation completed. Will be unset if operation still in progress.',
      }),
    ),
    field: Type.Optional(
      Type.String({
        description:
          'The field resource that this operation is acting on. For example: `projects/{project_id}/databases/{database_id}/collectionGroups/{collection_id}/fields/{field_path}`',
      }),
    ),
    indexConfigDeltas: Type.Optional(
      Type.Array(GoogleFirestoreAdminV1beta2IndexConfigDeltaSchema, {
        description: 'A list of IndexConfigDelta, which describe the intent of this operation.',
      }),
    ),
    startTime: Type.Optional(Type.String({ description: 'The time this operation started.' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('OPERATION_STATE_UNSPECIFIED'),
          Type.Literal('INITIALIZING'),
          Type.Literal('PROCESSING'),
          Type.Literal('CANCELLING'),
          Type.Literal('FINALIZING'),
          Type.Literal('SUCCESSFUL'),
          Type.Literal('FAILED'),
          Type.Literal('CANCELLED'),
        ],
        { description: 'The state of the operation.' },
      ),
    ),
  },
  {
    ref: 'GoogleFirestoreAdminV1beta2FieldOperationMetadata',
    description:
      'Metadata for google.longrunning.Operation results from FirestoreAdmin.UpdateField.',
  },
)

export type GoogleFirestoreAdminV1beta2FieldOperationMetadata = Static<
  typeof GoogleFirestoreAdminV1beta2FieldOperationMetadataSchema
>

export const GoogleFirestoreAdminV1beta2ImportDocumentsMetadataSchema = Type.Object(
  {
    collectionIds: Type.Optional(
      Type.Array(Type.String(), { description: 'Which collection ids are being imported.' }),
    ),
    endTime: Type.Optional(
      Type.String({
        description:
          'The time this operation completed. Will be unset if operation still in progress.',
      }),
    ),
    inputUriPrefix: Type.Optional(
      Type.String({ description: 'The location of the documents being imported.' }),
    ),
    operationState: Type.Optional(
      Type.Union(
        [
          Type.Literal('OPERATION_STATE_UNSPECIFIED'),
          Type.Literal('INITIALIZING'),
          Type.Literal('PROCESSING'),
          Type.Literal('CANCELLING'),
          Type.Literal('FINALIZING'),
          Type.Literal('SUCCESSFUL'),
          Type.Literal('FAILED'),
          Type.Literal('CANCELLED'),
        ],
        { description: 'The state of the import operation.' },
      ),
    ),
    progressBytes: Type.Optional(GoogleFirestoreAdminV1beta2ProgressSchema),
    progressDocuments: Type.Optional(GoogleFirestoreAdminV1beta2ProgressSchema),
    startTime: Type.Optional(Type.String({ description: 'The time this operation started.' })),
  },
  {
    ref: 'GoogleFirestoreAdminV1beta2ImportDocumentsMetadata',
    description:
      'Metadata for google.longrunning.Operation results from FirestoreAdmin.ImportDocuments.',
  },
)

export type GoogleFirestoreAdminV1beta2ImportDocumentsMetadata = Static<
  typeof GoogleFirestoreAdminV1beta2ImportDocumentsMetadataSchema
>

export const GoogleFirestoreAdminV1beta2ImportDocumentsRequestSchema = Type.Object(
  {
    collectionIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Which collection ids to import. Unspecified means all collections included in the import.',
      }),
    ),
    inputUriPrefix: Type.Optional(
      Type.String({
        description:
          'Location of the exported files. This must match the output_uri_prefix of an ExportDocumentsResponse from an export that has completed successfully. See: google.firestore.admin.v1beta2.ExportDocumentsResponse.output_uri_prefix.',
      }),
    ),
  },
  {
    ref: 'GoogleFirestoreAdminV1beta2ImportDocumentsRequest',
    description: 'The request for FirestoreAdmin.ImportDocuments.',
  },
)

export type GoogleFirestoreAdminV1beta2ImportDocumentsRequest = Static<
  typeof GoogleFirestoreAdminV1beta2ImportDocumentsRequestSchema
>

export const GoogleFirestoreAdminV1beta2IndexOperationMetadataSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description:
          'The time this operation completed. Will be unset if operation still in progress.',
      }),
    ),
    index: Type.Optional(
      Type.String({
        description:
          'The index resource that this operation is acting on. For example: `projects/{project_id}/databases/{database_id}/collectionGroups/{collection_id}/indexes/{index_id}`',
      }),
    ),
    progressBytes: Type.Optional(GoogleFirestoreAdminV1beta2ProgressSchema),
    progressDocuments: Type.Optional(GoogleFirestoreAdminV1beta2ProgressSchema),
    startTime: Type.Optional(Type.String({ description: 'The time this operation started.' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('OPERATION_STATE_UNSPECIFIED'),
          Type.Literal('INITIALIZING'),
          Type.Literal('PROCESSING'),
          Type.Literal('CANCELLING'),
          Type.Literal('FINALIZING'),
          Type.Literal('SUCCESSFUL'),
          Type.Literal('FAILED'),
          Type.Literal('CANCELLED'),
        ],
        { description: 'The state of the operation.' },
      ),
    ),
  },
  {
    ref: 'GoogleFirestoreAdminV1beta2IndexOperationMetadata',
    description:
      'Metadata for google.longrunning.Operation results from FirestoreAdmin.CreateIndex.',
  },
)

export type GoogleFirestoreAdminV1beta2IndexOperationMetadata = Static<
  typeof GoogleFirestoreAdminV1beta2IndexOperationMetadataSchema
>

export const GoogleFirestoreAdminV1beta2ListFieldsResponseSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.Array(GoogleFirestoreAdminV1beta2FieldSchema, { description: 'The requested fields.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A page token that may be used to request another page of results. If blank, this is the last page.',
      }),
    ),
  },
  {
    ref: 'GoogleFirestoreAdminV1beta2ListFieldsResponse',
    description: 'The response for FirestoreAdmin.ListFields.',
  },
)

export type GoogleFirestoreAdminV1beta2ListFieldsResponse = Static<
  typeof GoogleFirestoreAdminV1beta2ListFieldsResponseSchema
>

export const GoogleFirestoreAdminV1beta2ListIndexesResponseSchema = Type.Object(
  {
    indexes: Type.Optional(
      Type.Array(GoogleFirestoreAdminV1beta2IndexSchema, { description: 'The requested indexes.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A page token that may be used to request another page of results. If blank, this is the last page.',
      }),
    ),
  },
  {
    ref: 'GoogleFirestoreAdminV1beta2ListIndexesResponse',
    description: 'The response for FirestoreAdmin.ListIndexes.',
  },
)

export type GoogleFirestoreAdminV1beta2ListIndexesResponse = Static<
  typeof GoogleFirestoreAdminV1beta2ListIndexesResponseSchema
>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const GoogleLongrunningOperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleLongrunningOperation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type GoogleLongrunningOperation = Static<typeof GoogleLongrunningOperationSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
