import { t } from 'elysia'

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const GoogleFirestoreAdminV1CreateDatabaseMetadataSchema = t.Object(
  {},
  { description: 'Metadata related to the create database operation.' },
)

export const GoogleFirestoreAdminV1DeleteDatabaseMetadataSchema = t.Object(
  {},
  { description: 'Metadata related to the delete database operation.' },
)

export const GoogleFirestoreAdminV1ProgressSchema = t.Object(
  {
    completedWork: t.Optional(t.String({ description: 'The amount of work completed.' })),
    estimatedWork: t.Optional(t.String({ description: 'The amount of work estimated.' })),
  },
  {
    description:
      'Describes the progress of the operation. Unit of work is generic and must be interpreted based on where Progress is used.',
  },
)

export const GoogleFirestoreAdminV1RestoreDatabaseMetadataSchema = t.Object(
  {
    backup: t.Optional(t.String({ description: 'The name of the backup restoring from.' })),
    database: t.Optional(t.String({ description: 'The name of the database being restored to.' })),
    endTime: t.Optional(
      t.String({ description: 'The time the restore finished, unset for ongoing restores.' }),
    ),
    operationState: t.Optional(
      t.UnionEnum(
        [
          'OPERATION_STATE_UNSPECIFIED',
          'INITIALIZING',
          'PROCESSING',
          'CANCELLING',
          'FINALIZING',
          'SUCCESSFUL',
          'FAILED',
          'CANCELLED',
        ],
        { description: 'The operation state of the restore.', default: undefined },
      ),
    ),
    progressPercentage: t.Optional(GoogleFirestoreAdminV1ProgressSchema),
    startTime: t.Optional(t.String({ description: 'The time the restore was started.' })),
  },
  { description: 'Metadata for the long-running operation from the RestoreDatabase request.' },
)

export const GoogleFirestoreAdminV1UpdateDatabaseMetadataSchema = t.Object(
  {},
  { description: 'Metadata related to the update database operation.' },
)

export const GoogleFirestoreAdminV1beta2ProgressSchema = t.Object(
  {
    completedWork: t.Optional(t.String({ description: 'The amount of work completed.' })),
    estimatedWork: t.Optional(t.String({ description: 'The amount of work estimated.' })),
  },
  {
    description:
      'Describes the progress of the operation. Unit of work is generic and must be interpreted based on where Progress is used.',
  },
)

export const GoogleFirestoreAdminV1beta2ExportDocumentsMetadataSchema = t.Object(
  {
    collectionIds: t.Optional(
      t.Array(t.String(), { description: 'Which collection ids are being exported.' }),
    ),
    endTime: t.Optional(
      t.String({
        description:
          'The time this operation completed. Will be unset if operation still in progress.',
      }),
    ),
    operationState: t.Optional(
      t.UnionEnum(
        [
          'OPERATION_STATE_UNSPECIFIED',
          'INITIALIZING',
          'PROCESSING',
          'CANCELLING',
          'FINALIZING',
          'SUCCESSFUL',
          'FAILED',
          'CANCELLED',
        ],
        { description: 'The state of the export operation.', default: undefined },
      ),
    ),
    outputUriPrefix: t.Optional(
      t.String({ description: 'Where the entities are being exported to.' }),
    ),
    progressBytes: t.Optional(GoogleFirestoreAdminV1beta2ProgressSchema),
    progressDocuments: t.Optional(GoogleFirestoreAdminV1beta2ProgressSchema),
    startTime: t.Optional(t.String({ description: 'The time this operation started.' })),
  },
  {
    description:
      'Metadata for google.longrunning.Operation results from FirestoreAdmin.ExportDocuments.',
  },
)

export const GoogleFirestoreAdminV1beta2ExportDocumentsRequestSchema = t.Object(
  {
    collectionIds: t.Optional(
      t.Array(t.String(), {
        description: 'Which collection ids to export. Unspecified means all collections.',
      }),
    ),
    outputUriPrefix: t.Optional(
      t.String({
        description:
          'The output URI. Currently only supports Google Cloud Storage URIs of the form: `gs://BUCKET_NAME[/NAMESPACE_PATH]`, where `BUCKET_NAME` is the name of the Google Cloud Storage bucket and `NAMESPACE_PATH` is an optional Google Cloud Storage namespace path. When choosing a name, be sure to consider Google Cloud Storage naming guidelines: https://cloud.google.com/storage/docs/naming. If the URI is a bucket (without a namespace path), a prefix will be generated based on the start time.',
      }),
    ),
  },
  { description: 'The request for FirestoreAdmin.ExportDocuments.' },
)

export const GoogleFirestoreAdminV1beta2ExportDocumentsResponseSchema = t.Object(
  {
    outputUriPrefix: t.Optional(
      t.String({
        description:
          'Location of the output files. This can be used to begin an import into Cloud Firestore (this project or another project) after the operation completes successfully.',
      }),
    ),
  },
  { description: 'Returned in the google.longrunning.Operation response field.' },
)

export const GoogleFirestoreAdminV1beta2IndexFieldSchema = t.Object(
  {
    arrayConfig: t.Optional(
      t.UnionEnum(['ARRAY_CONFIG_UNSPECIFIED', 'CONTAINS'], {
        description: 'Indicates that this field supports operations on `array_value`s.',
        default: undefined,
      }),
    ),
    fieldPath: t.Optional(
      t.String({
        description:
          'Can be __name__. For single field indexes, this must match the name of the field or may be omitted.',
      }),
    ),
    order: t.Optional(
      t.UnionEnum(['ORDER_UNSPECIFIED', 'ASCENDING', 'DESCENDING'], {
        description:
          'Indicates that this field supports ordering by the specified order or comparing using =, <, <=, >, >=.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'A field in an index. The field_path describes which field is indexed, the value_mode describes how the field value is indexed.',
  },
)

export const GoogleFirestoreAdminV1beta2IndexSchema = t.Object(
  {
    fields: t.Optional(
      t.Array(GoogleFirestoreAdminV1beta2IndexFieldSchema, {
        description:
          'The fields supported by this index. For composite indexes, this is always 2 or more fields. The last field entry is always for the field path `__name__`. If, on creation, `__name__` was not specified as the last field, it will be added automatically with the same direction as that of the last field defined. If the final field in a composite index is not directional, the `__name__` will be ordered ASCENDING (unless explicitly specified). For single field indexes, this will always be exactly one entry with a field path equal to the field path of the associated field.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Output only. A server defined name for this index. The form of this name for composite indexes will be: `projects/{project_id}/databases/{database_id}/collectionGroups/{collection_id}/indexes/{composite_index_id}` For single field indexes, this field will be empty.',
      }),
    ),
    queryScope: t.Optional(
      t.UnionEnum(['QUERY_SCOPE_UNSPECIFIED', 'COLLECTION', 'COLLECTION_GROUP'], {
        description:
          'Indexes with a collection query scope specified allow queries against a collection that is the child of a specific document, specified at query time, and that has the same collection id. Indexes with a collection group query scope specified allow queries against all collections descended from a specific document, specified at query time, and that have the same collection id as this index.',
        default: undefined,
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'CREATING', 'READY', 'NEEDS_REPAIR'], {
        description: 'Output only. The serving state of the index.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Cloud Firestore indexes enable simple and complex queries against documents in a database.',
  },
)

export const GoogleFirestoreAdminV1beta2IndexConfigSchema = t.Object(
  {
    ancestorField: t.Optional(
      t.String({
        description:
          "Output only. Specifies the resource name of the `Field` from which this field's index configuration is set (when `uses_ancestor_config` is true), or from which it *would* be set if this field had no index configuration (when `uses_ancestor_config` is false).",
      }),
    ),
    indexes: t.Optional(
      t.Array(GoogleFirestoreAdminV1beta2IndexSchema, {
        description: 'The indexes supported for this field.',
      }),
    ),
    reverting: t.Optional(
      t.Boolean({
        description:
          "Output only When true, the `Field`'s index configuration is in the process of being reverted. Once complete, the index config will transition to the same state as the field specified by `ancestor_field`, at which point `uses_ancestor_config` will be `true` and `reverting` will be `false`.",
      }),
    ),
    usesAncestorConfig: t.Optional(
      t.Boolean({
        description:
          "Output only. When true, the `Field`'s index configuration is set from the configuration specified by the `ancestor_field`. When false, the `Field`'s index configuration is defined explicitly.",
      }),
    ),
  },
  { description: 'The index configuration for this field.' },
)

export const GoogleFirestoreAdminV1beta2FieldSchema = t.Object(
  {
    indexConfig: t.Optional(GoogleFirestoreAdminV1beta2IndexConfigSchema),
    name: t.Optional(
      t.String({
        description:
          "A field name of the form `projects/{project_id}/databases/{database_id}/collectionGroups/{collection_id}/fields/{field_path}` A field path may be a simple field name, e.g. `address` or a path to fields within map_value , e.g. `address.city`, or a special field path. The only valid special field is `*`, which represents any field. Field paths may be quoted using ` (backtick). The only character that needs to be escaped within a quoted field path is the backtick character itself, escaped using a backslash. Special characters in field paths that must be quoted include: `*`, `.`, ``` (backtick), `[`, `]`, as well as any ascii symbolic characters. Examples: (Note: Comments here are written in markdown syntax, so there is an additional layer of backticks to represent a code block) `\\`address.city\\`` represents a field named `address.city`, not the map key `city` in the field `address`. `\\`*\\`` represents a field named `*`, not any field. A special `Field` contains the default indexing settings for all fields. This field's resource name is: `projects/{project_id}/databases/{database_id}/collectionGroups/__default__/fields/*` Indexes defined on this `Field` will be applied to all fields which do not have their own `Field` index configuration.",
      }),
    ),
  },
  {
    description:
      'Represents a single field in the database. Fields are grouped by their "Collection Group", which represent all collections in the database with the same id.',
  },
)

export const GoogleFirestoreAdminV1beta2IndexConfigDeltaSchema = t.Object(
  {
    changeType: t.Optional(
      t.UnionEnum(['CHANGE_TYPE_UNSPECIFIED', 'ADD', 'REMOVE'], {
        description: 'Specifies how the index is changing.',
        default: undefined,
      }),
    ),
    index: t.Optional(GoogleFirestoreAdminV1beta2IndexSchema),
  },
  { description: 'Information about an index configuration change.' },
)

export const GoogleFirestoreAdminV1beta2FieldOperationMetadataSchema = t.Object(
  {
    bytesProgress: t.Optional(GoogleFirestoreAdminV1beta2ProgressSchema),
    documentProgress: t.Optional(GoogleFirestoreAdminV1beta2ProgressSchema),
    endTime: t.Optional(
      t.String({
        description:
          'The time this operation completed. Will be unset if operation still in progress.',
      }),
    ),
    field: t.Optional(
      t.String({
        description:
          'The field resource that this operation is acting on. For example: `projects/{project_id}/databases/{database_id}/collectionGroups/{collection_id}/fields/{field_path}`',
      }),
    ),
    indexConfigDeltas: t.Optional(
      t.Array(GoogleFirestoreAdminV1beta2IndexConfigDeltaSchema, {
        description: 'A list of IndexConfigDelta, which describe the intent of this operation.',
      }),
    ),
    startTime: t.Optional(t.String({ description: 'The time this operation started.' })),
    state: t.Optional(
      t.UnionEnum(
        [
          'OPERATION_STATE_UNSPECIFIED',
          'INITIALIZING',
          'PROCESSING',
          'CANCELLING',
          'FINALIZING',
          'SUCCESSFUL',
          'FAILED',
          'CANCELLED',
        ],
        { description: 'The state of the operation.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Metadata for google.longrunning.Operation results from FirestoreAdmin.UpdateField.',
  },
)

export const GoogleFirestoreAdminV1beta2ImportDocumentsMetadataSchema = t.Object(
  {
    collectionIds: t.Optional(
      t.Array(t.String(), { description: 'Which collection ids are being imported.' }),
    ),
    endTime: t.Optional(
      t.String({
        description:
          'The time this operation completed. Will be unset if operation still in progress.',
      }),
    ),
    inputUriPrefix: t.Optional(
      t.String({ description: 'The location of the documents being imported.' }),
    ),
    operationState: t.Optional(
      t.UnionEnum(
        [
          'OPERATION_STATE_UNSPECIFIED',
          'INITIALIZING',
          'PROCESSING',
          'CANCELLING',
          'FINALIZING',
          'SUCCESSFUL',
          'FAILED',
          'CANCELLED',
        ],
        { description: 'The state of the import operation.', default: undefined },
      ),
    ),
    progressBytes: t.Optional(GoogleFirestoreAdminV1beta2ProgressSchema),
    progressDocuments: t.Optional(GoogleFirestoreAdminV1beta2ProgressSchema),
    startTime: t.Optional(t.String({ description: 'The time this operation started.' })),
  },
  {
    description:
      'Metadata for google.longrunning.Operation results from FirestoreAdmin.ImportDocuments.',
  },
)

export const GoogleFirestoreAdminV1beta2ImportDocumentsRequestSchema = t.Object(
  {
    collectionIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Which collection ids to import. Unspecified means all collections included in the import.',
      }),
    ),
    inputUriPrefix: t.Optional(
      t.String({
        description:
          'Location of the exported files. This must match the output_uri_prefix of an ExportDocumentsResponse from an export that has completed successfully. See: google.firestore.admin.v1beta2.ExportDocumentsResponse.output_uri_prefix.',
      }),
    ),
  },
  { description: 'The request for FirestoreAdmin.ImportDocuments.' },
)

export const GoogleFirestoreAdminV1beta2IndexOperationMetadataSchema = t.Object(
  {
    endTime: t.Optional(
      t.String({
        description:
          'The time this operation completed. Will be unset if operation still in progress.',
      }),
    ),
    index: t.Optional(
      t.String({
        description:
          'The index resource that this operation is acting on. For example: `projects/{project_id}/databases/{database_id}/collectionGroups/{collection_id}/indexes/{index_id}`',
      }),
    ),
    progressBytes: t.Optional(GoogleFirestoreAdminV1beta2ProgressSchema),
    progressDocuments: t.Optional(GoogleFirestoreAdminV1beta2ProgressSchema),
    startTime: t.Optional(t.String({ description: 'The time this operation started.' })),
    state: t.Optional(
      t.UnionEnum(
        [
          'OPERATION_STATE_UNSPECIFIED',
          'INITIALIZING',
          'PROCESSING',
          'CANCELLING',
          'FINALIZING',
          'SUCCESSFUL',
          'FAILED',
          'CANCELLED',
        ],
        { description: 'The state of the operation.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Metadata for google.longrunning.Operation results from FirestoreAdmin.CreateIndex.',
  },
)

export const GoogleFirestoreAdminV1beta2ListFieldsResponseSchema = t.Object(
  {
    fields: t.Optional(
      t.Array(GoogleFirestoreAdminV1beta2FieldSchema, { description: 'The requested fields.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A page token that may be used to request another page of results. If blank, this is the last page.',
      }),
    ),
  },
  { description: 'The response for FirestoreAdmin.ListFields.' },
)

export const GoogleFirestoreAdminV1beta2ListIndexesResponseSchema = t.Object(
  {
    indexes: t.Optional(
      t.Array(GoogleFirestoreAdminV1beta2IndexSchema, { description: 'The requested indexes.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A page token that may be used to request another page of results. If blank, this is the last page.',
      }),
    ),
  },
  { description: 'The response for FirestoreAdmin.ListIndexes.' },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const GoogleLongrunningOperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(StatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)
