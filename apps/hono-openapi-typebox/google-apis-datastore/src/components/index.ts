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

export const GoogleDatastoreAdminV1CommonMetadataSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description: 'The time the operation ended, either successfully or otherwise.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The client-assigned labels which were provided when the operation was created. May also include additional labels.',
      }),
    ),
    operationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('OPERATION_TYPE_UNSPECIFIED'),
          Type.Literal('EXPORT_ENTITIES'),
          Type.Literal('IMPORT_ENTITIES'),
          Type.Literal('CREATE_INDEX'),
          Type.Literal('DELETE_INDEX'),
        ],
        {
          description:
            'The type of the operation. Can be used as a filter in ListOperationsRequest.',
        },
      ),
    ),
    startTime: Type.Optional(
      Type.String({ description: 'The time that work began on the operation.' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('INITIALIZING'),
          Type.Literal('PROCESSING'),
          Type.Literal('CANCELLING'),
          Type.Literal('FINALIZING'),
          Type.Literal('SUCCESSFUL'),
          Type.Literal('FAILED'),
          Type.Literal('CANCELLED'),
        ],
        { description: 'The current state of the Operation.' },
      ),
    ),
  },
  {
    ref: 'GoogleDatastoreAdminV1CommonMetadata',
    description: 'Metadata common to all Datastore Admin operations.',
  },
)

export type GoogleDatastoreAdminV1CommonMetadata = Static<
  typeof GoogleDatastoreAdminV1CommonMetadataSchema
>

export const GoogleDatastoreAdminV1DatastoreFirestoreMigrationMetadataSchema = Type.Object(
  {
    migrationState: Type.Optional(
      Type.Union(
        [
          Type.Literal('MIGRATION_STATE_UNSPECIFIED'),
          Type.Literal('RUNNING'),
          Type.Literal('PAUSED'),
          Type.Literal('COMPLETE'),
        ],
        {
          description:
            'The current state of migration from Cloud Datastore to Cloud Firestore in Datastore mode.',
        },
      ),
    ),
    migrationStep: Type.Optional(
      Type.Union(
        [
          Type.Literal('MIGRATION_STEP_UNSPECIFIED'),
          Type.Literal('PREPARE'),
          Type.Literal('START'),
          Type.Literal('APPLY_WRITES_SYNCHRONOUSLY'),
          Type.Literal('COPY_AND_VERIFY'),
          Type.Literal('REDIRECT_EVENTUALLY_CONSISTENT_READS'),
          Type.Literal('REDIRECT_STRONGLY_CONSISTENT_READS'),
          Type.Literal('REDIRECT_WRITES'),
        ],
        {
          description:
            'The current step of migration from Cloud Datastore to Cloud Firestore in Datastore mode.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleDatastoreAdminV1DatastoreFirestoreMigrationMetadata',
    description:
      'Metadata for Datastore to Firestore migration operations. The DatastoreFirestoreMigration operation is not started by the end-user via an explicit "creation" method. This is an intentional deviation from the LRO design pattern. This singleton resource can be accessed at: "projects/{project_id}/operations/datastore-firestore-migration"',
  },
)

export type GoogleDatastoreAdminV1DatastoreFirestoreMigrationMetadata = Static<
  typeof GoogleDatastoreAdminV1DatastoreFirestoreMigrationMetadataSchema
>

export const GoogleDatastoreAdminV1EntityFilterSchema = Type.Object(
  {
    kinds: Type.Optional(
      Type.Array(Type.String(), { description: 'If empty, then this represents all kinds.' }),
    ),
    namespaceIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "An empty list represents all namespaces. This is the preferred usage for projects that don't use namespaces. An empty string element represents the default namespace. This should be used if the project has data in non-default namespaces, but doesn't want to include them. Each namespace in this list must be unique.",
      }),
    ),
  },
  {
    ref: 'GoogleDatastoreAdminV1EntityFilter',
    description:
      "Identifies a subset of entities in a project. This is specified as combinations of kinds and namespaces (either or both of which may be all, as described in the following examples). Example usage: Entire project: kinds=[], namespace_ids=[] Kinds Foo and Bar in all namespaces: kinds=['Foo', 'Bar'], namespace_ids=[] Kinds Foo and Bar only in the default namespace: kinds=['Foo', 'Bar'], namespace_ids=[''] Kinds Foo and Bar in both the default and Baz namespaces: kinds=['Foo', 'Bar'], namespace_ids=['', 'Baz'] The entire Baz namespace: kinds=[], namespace_ids=['Baz']",
  },
)

export type GoogleDatastoreAdminV1EntityFilter = Static<
  typeof GoogleDatastoreAdminV1EntityFilterSchema
>

export const GoogleDatastoreAdminV1ProgressSchema = Type.Object(
  {
    workCompleted: Type.Optional(
      Type.String({
        description:
          'The amount of work that has been completed. Note that this may be greater than work_estimated.',
      }),
    ),
    workEstimated: Type.Optional(
      Type.String({
        description:
          'An estimate of how much work needs to be performed. May be zero if the work estimate is unavailable.',
      }),
    ),
  },
  {
    ref: 'GoogleDatastoreAdminV1Progress',
    description: 'Measures the progress of a particular metric.',
  },
)

export type GoogleDatastoreAdminV1Progress = Static<typeof GoogleDatastoreAdminV1ProgressSchema>

export const GoogleDatastoreAdminV1ExportEntitiesMetadataSchema = Type.Object(
  {
    common: Type.Optional(GoogleDatastoreAdminV1CommonMetadataSchema),
    entityFilter: Type.Optional(GoogleDatastoreAdminV1EntityFilterSchema),
    outputUrlPrefix: Type.Optional(
      Type.String({
        description:
          'Location for the export metadata and data files. This will be the same value as the google.datastore.admin.v1.ExportEntitiesRequest.output_url_prefix field. The final output location is provided in google.datastore.admin.v1.ExportEntitiesResponse.output_url.',
      }),
    ),
    progressBytes: Type.Optional(GoogleDatastoreAdminV1ProgressSchema),
    progressEntities: Type.Optional(GoogleDatastoreAdminV1ProgressSchema),
  },
  {
    ref: 'GoogleDatastoreAdminV1ExportEntitiesMetadata',
    description: 'Metadata for ExportEntities operations.',
  },
)

export type GoogleDatastoreAdminV1ExportEntitiesMetadata = Static<
  typeof GoogleDatastoreAdminV1ExportEntitiesMetadataSchema
>

export const GoogleDatastoreAdminV1ExportEntitiesResponseSchema = Type.Object(
  {
    outputUrl: Type.Optional(
      Type.String({
        description:
          'Location of the output metadata file. This can be used to begin an import into Cloud Datastore (this project or another project). See google.datastore.admin.v1.ImportEntitiesRequest.input_url. Only present if the operation completed successfully.',
      }),
    ),
  },
  {
    ref: 'GoogleDatastoreAdminV1ExportEntitiesResponse',
    description: 'The response for google.datastore.admin.v1.DatastoreAdmin.ExportEntities.',
  },
)

export type GoogleDatastoreAdminV1ExportEntitiesResponse = Static<
  typeof GoogleDatastoreAdminV1ExportEntitiesResponseSchema
>

export const GoogleDatastoreAdminV1ImportEntitiesMetadataSchema = Type.Object(
  {
    common: Type.Optional(GoogleDatastoreAdminV1CommonMetadataSchema),
    entityFilter: Type.Optional(GoogleDatastoreAdminV1EntityFilterSchema),
    inputUrl: Type.Optional(
      Type.String({
        description:
          'The location of the import metadata file. This will be the same value as the google.datastore.admin.v1.ExportEntitiesResponse.output_url field.',
      }),
    ),
    progressBytes: Type.Optional(GoogleDatastoreAdminV1ProgressSchema),
    progressEntities: Type.Optional(GoogleDatastoreAdminV1ProgressSchema),
  },
  {
    ref: 'GoogleDatastoreAdminV1ImportEntitiesMetadata',
    description: 'Metadata for ImportEntities operations.',
  },
)

export type GoogleDatastoreAdminV1ImportEntitiesMetadata = Static<
  typeof GoogleDatastoreAdminV1ImportEntitiesMetadataSchema
>

export const GoogleDatastoreAdminV1IndexOperationMetadataSchema = Type.Object(
  {
    common: Type.Optional(GoogleDatastoreAdminV1CommonMetadataSchema),
    indexId: Type.Optional(
      Type.String({ description: 'The index resource ID that this operation is acting on.' }),
    ),
    progressEntities: Type.Optional(GoogleDatastoreAdminV1ProgressSchema),
  },
  {
    ref: 'GoogleDatastoreAdminV1IndexOperationMetadata',
    description: 'Metadata for Index operations.',
  },
)

export type GoogleDatastoreAdminV1IndexOperationMetadata = Static<
  typeof GoogleDatastoreAdminV1IndexOperationMetadataSchema
>

export const GoogleDatastoreAdminV1PrepareStepDetailsSchema = Type.Object(
  {
    concurrencyMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONCURRENCY_MODE_UNSPECIFIED'),
          Type.Literal('PESSIMISTIC'),
          Type.Literal('OPTIMISTIC'),
          Type.Literal('OPTIMISTIC_WITH_ENTITY_GROUPS'),
        ],
        {
          description:
            'The concurrency mode this database will use when it reaches the `REDIRECT_WRITES` step.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleDatastoreAdminV1PrepareStepDetails',
    description: 'Details for the `PREPARE` step.',
  },
)

export type GoogleDatastoreAdminV1PrepareStepDetails = Static<
  typeof GoogleDatastoreAdminV1PrepareStepDetailsSchema
>

export const GoogleDatastoreAdminV1RedirectWritesStepDetailsSchema = Type.Object(
  {
    concurrencyMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONCURRENCY_MODE_UNSPECIFIED'),
          Type.Literal('PESSIMISTIC'),
          Type.Literal('OPTIMISTIC'),
          Type.Literal('OPTIMISTIC_WITH_ENTITY_GROUPS'),
        ],
        { description: 'Ths concurrency mode for this database.' },
      ),
    ),
  },
  {
    ref: 'GoogleDatastoreAdminV1RedirectWritesStepDetails',
    description: 'Details for the `REDIRECT_WRITES` step.',
  },
)

export type GoogleDatastoreAdminV1RedirectWritesStepDetails = Static<
  typeof GoogleDatastoreAdminV1RedirectWritesStepDetailsSchema
>

export const GoogleDatastoreAdminV1MigrationProgressEventSchema = Type.Object(
  {
    prepareStepDetails: Type.Optional(GoogleDatastoreAdminV1PrepareStepDetailsSchema),
    redirectWritesStepDetails: Type.Optional(GoogleDatastoreAdminV1RedirectWritesStepDetailsSchema),
    step: Type.Optional(
      Type.Union(
        [
          Type.Literal('MIGRATION_STEP_UNSPECIFIED'),
          Type.Literal('PREPARE'),
          Type.Literal('START'),
          Type.Literal('APPLY_WRITES_SYNCHRONOUSLY'),
          Type.Literal('COPY_AND_VERIFY'),
          Type.Literal('REDIRECT_EVENTUALLY_CONSISTENT_READS'),
          Type.Literal('REDIRECT_STRONGLY_CONSISTENT_READS'),
          Type.Literal('REDIRECT_WRITES'),
        ],
        {
          description:
            'The step that is starting. An event with step set to `START` indicates that the migration has been reverted back to the initial pre-migration state.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleDatastoreAdminV1MigrationProgressEvent',
    description:
      'An event signifying the start of a new step in a [migration from Cloud Datastore to Cloud Firestore in Datastore mode](https://cloud.google.com/datastore/docs/upgrade-to-firestore).',
  },
)

export type GoogleDatastoreAdminV1MigrationProgressEvent = Static<
  typeof GoogleDatastoreAdminV1MigrationProgressEventSchema
>

export const GoogleDatastoreAdminV1MigrationStateEventSchema = Type.Object(
  {
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('MIGRATION_STATE_UNSPECIFIED'),
          Type.Literal('RUNNING'),
          Type.Literal('PAUSED'),
          Type.Literal('COMPLETE'),
        ],
        { description: 'The new state of the migration.' },
      ),
    ),
  },
  {
    ref: 'GoogleDatastoreAdminV1MigrationStateEvent',
    description:
      'An event signifying a change in state of a [migration from Cloud Datastore to Cloud Firestore in Datastore mode](https://cloud.google.com/datastore/docs/upgrade-to-firestore).',
  },
)

export type GoogleDatastoreAdminV1MigrationStateEvent = Static<
  typeof GoogleDatastoreAdminV1MigrationStateEventSchema
>

export const GoogleDatastoreAdminV1beta1CommonMetadataSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description: 'The time the operation ended, either successfully or otherwise.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The client-assigned labels which were provided when the operation was created. May also include additional labels.',
      }),
    ),
    operationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('OPERATION_TYPE_UNSPECIFIED'),
          Type.Literal('EXPORT_ENTITIES'),
          Type.Literal('IMPORT_ENTITIES'),
        ],
        {
          description:
            'The type of the operation. Can be used as a filter in ListOperationsRequest.',
        },
      ),
    ),
    startTime: Type.Optional(
      Type.String({ description: 'The time that work began on the operation.' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('INITIALIZING'),
          Type.Literal('PROCESSING'),
          Type.Literal('CANCELLING'),
          Type.Literal('FINALIZING'),
          Type.Literal('SUCCESSFUL'),
          Type.Literal('FAILED'),
          Type.Literal('CANCELLED'),
        ],
        { description: 'The current state of the Operation.' },
      ),
    ),
  },
  {
    ref: 'GoogleDatastoreAdminV1beta1CommonMetadata',
    description: 'Metadata common to all Datastore Admin operations.',
  },
)

export type GoogleDatastoreAdminV1beta1CommonMetadata = Static<
  typeof GoogleDatastoreAdminV1beta1CommonMetadataSchema
>

export const GoogleDatastoreAdminV1beta1EntityFilterSchema = Type.Object(
  {
    kinds: Type.Optional(
      Type.Array(Type.String(), { description: 'If empty, then this represents all kinds.' }),
    ),
    namespaceIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "An empty list represents all namespaces. This is the preferred usage for projects that don't use namespaces. An empty string element represents the default namespace. This should be used if the project has data in non-default namespaces, but doesn't want to include them. Each namespace in this list must be unique.",
      }),
    ),
  },
  {
    ref: 'GoogleDatastoreAdminV1beta1EntityFilter',
    description:
      "Identifies a subset of entities in a project. This is specified as combinations of kinds and namespaces (either or both of which may be all, as described in the following examples). Example usage: Entire project: kinds=[], namespace_ids=[] Kinds Foo and Bar in all namespaces: kinds=['Foo', 'Bar'], namespace_ids=[] Kinds Foo and Bar only in the default namespace: kinds=['Foo', 'Bar'], namespace_ids=[''] Kinds Foo and Bar in both the default and Baz namespaces: kinds=['Foo', 'Bar'], namespace_ids=['', 'Baz'] The entire Baz namespace: kinds=[], namespace_ids=['Baz']",
  },
)

export type GoogleDatastoreAdminV1beta1EntityFilter = Static<
  typeof GoogleDatastoreAdminV1beta1EntityFilterSchema
>

export const GoogleDatastoreAdminV1beta1ProgressSchema = Type.Object(
  {
    workCompleted: Type.Optional(
      Type.String({
        description:
          'The amount of work that has been completed. Note that this may be greater than work_estimated.',
      }),
    ),
    workEstimated: Type.Optional(
      Type.String({
        description:
          'An estimate of how much work needs to be performed. May be zero if the work estimate is unavailable.',
      }),
    ),
  },
  {
    ref: 'GoogleDatastoreAdminV1beta1Progress',
    description: 'Measures the progress of a particular metric.',
  },
)

export type GoogleDatastoreAdminV1beta1Progress = Static<
  typeof GoogleDatastoreAdminV1beta1ProgressSchema
>

export const GoogleDatastoreAdminV1beta1ExportEntitiesMetadataSchema = Type.Object(
  {
    common: Type.Optional(GoogleDatastoreAdminV1beta1CommonMetadataSchema),
    entityFilter: Type.Optional(GoogleDatastoreAdminV1beta1EntityFilterSchema),
    outputUrlPrefix: Type.Optional(
      Type.String({
        description:
          'Location for the export metadata and data files. This will be the same value as the google.datastore.admin.v1beta1.ExportEntitiesRequest.output_url_prefix field. The final output location is provided in google.datastore.admin.v1beta1.ExportEntitiesResponse.output_url.',
      }),
    ),
    progressBytes: Type.Optional(GoogleDatastoreAdminV1beta1ProgressSchema),
    progressEntities: Type.Optional(GoogleDatastoreAdminV1beta1ProgressSchema),
  },
  {
    ref: 'GoogleDatastoreAdminV1beta1ExportEntitiesMetadata',
    description: 'Metadata for ExportEntities operations.',
  },
)

export type GoogleDatastoreAdminV1beta1ExportEntitiesMetadata = Static<
  typeof GoogleDatastoreAdminV1beta1ExportEntitiesMetadataSchema
>

export const GoogleDatastoreAdminV1beta1ExportEntitiesRequestSchema = Type.Object(
  {
    entityFilter: Type.Optional(GoogleDatastoreAdminV1beta1EntityFilterSchema),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'Client-assigned labels.' }),
    ),
    outputUrlPrefix: Type.Optional(
      Type.String({
        description:
          'Location for the export metadata and data files. The full resource URL of the external storage location. Currently, only Google Cloud Storage is supported. So output_url_prefix should be of the form: `gs://BUCKET_NAME[/NAMESPACE_PATH]`, where `BUCKET_NAME` is the name of the Cloud Storage bucket and `NAMESPACE_PATH` is an optional Cloud Storage namespace path (this is not a Cloud Datastore namespace). For more information about Cloud Storage namespace paths, see [Object name considerations](https://cloud.google.com/storage/docs/naming#object-considerations). The resulting files will be nested deeper than the specified URL prefix. The final output URL will be provided in the google.datastore.admin.v1beta1.ExportEntitiesResponse.output_url field. That value should be used for subsequent ImportEntities operations. By nesting the data files deeper, the same Cloud Storage bucket can be used in multiple ExportEntities operations without conflict.',
      }),
    ),
  },
  {
    ref: 'GoogleDatastoreAdminV1beta1ExportEntitiesRequest',
    description: 'The request for google.datastore.admin.v1beta1.DatastoreAdmin.ExportEntities.',
  },
)

export type GoogleDatastoreAdminV1beta1ExportEntitiesRequest = Static<
  typeof GoogleDatastoreAdminV1beta1ExportEntitiesRequestSchema
>

export const GoogleDatastoreAdminV1beta1ExportEntitiesResponseSchema = Type.Object(
  {
    outputUrl: Type.Optional(
      Type.String({
        description:
          'Location of the output metadata file. This can be used to begin an import into Cloud Datastore (this project or another project). See google.datastore.admin.v1beta1.ImportEntitiesRequest.input_url. Only present if the operation completed successfully.',
      }),
    ),
  },
  {
    ref: 'GoogleDatastoreAdminV1beta1ExportEntitiesResponse',
    description: 'The response for google.datastore.admin.v1beta1.DatastoreAdmin.ExportEntities.',
  },
)

export type GoogleDatastoreAdminV1beta1ExportEntitiesResponse = Static<
  typeof GoogleDatastoreAdminV1beta1ExportEntitiesResponseSchema
>

export const GoogleDatastoreAdminV1beta1ImportEntitiesMetadataSchema = Type.Object(
  {
    common: Type.Optional(GoogleDatastoreAdminV1beta1CommonMetadataSchema),
    entityFilter: Type.Optional(GoogleDatastoreAdminV1beta1EntityFilterSchema),
    inputUrl: Type.Optional(
      Type.String({
        description:
          'The location of the import metadata file. This will be the same value as the google.datastore.admin.v1beta1.ExportEntitiesResponse.output_url field.',
      }),
    ),
    progressBytes: Type.Optional(GoogleDatastoreAdminV1beta1ProgressSchema),
    progressEntities: Type.Optional(GoogleDatastoreAdminV1beta1ProgressSchema),
  },
  {
    ref: 'GoogleDatastoreAdminV1beta1ImportEntitiesMetadata',
    description: 'Metadata for ImportEntities operations.',
  },
)

export type GoogleDatastoreAdminV1beta1ImportEntitiesMetadata = Static<
  typeof GoogleDatastoreAdminV1beta1ImportEntitiesMetadataSchema
>

export const GoogleDatastoreAdminV1beta1ImportEntitiesRequestSchema = Type.Object(
  {
    entityFilter: Type.Optional(GoogleDatastoreAdminV1beta1EntityFilterSchema),
    inputUrl: Type.Optional(
      Type.String({
        description:
          'The full resource URL of the external storage location. Currently, only Google Cloud Storage is supported. So input_url should be of the form: `gs://BUCKET_NAME[/NAMESPACE_PATH]/OVERALL_EXPORT_METADATA_FILE`, where `BUCKET_NAME` is the name of the Cloud Storage bucket, `NAMESPACE_PATH` is an optional Cloud Storage namespace path (this is not a Cloud Datastore namespace), and `OVERALL_EXPORT_METADATA_FILE` is the metadata file written by the ExportEntities operation. For more information about Cloud Storage namespace paths, see [Object name considerations](https://cloud.google.com/storage/docs/naming#object-considerations). For more information, see google.datastore.admin.v1beta1.ExportEntitiesResponse.output_url.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'Client-assigned labels.' }),
    ),
  },
  {
    ref: 'GoogleDatastoreAdminV1beta1ImportEntitiesRequest',
    description: 'The request for google.datastore.admin.v1beta1.DatastoreAdmin.ImportEntities.',
  },
)

export type GoogleDatastoreAdminV1beta1ImportEntitiesRequest = Static<
  typeof GoogleDatastoreAdminV1beta1ImportEntitiesRequestSchema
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
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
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
