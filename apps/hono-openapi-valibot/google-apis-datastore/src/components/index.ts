import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const GoogleDatastoreAdminV1CommonMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endTime: v.pipe(
          v.string(),
          v.description('The time the operation ended, either successfully or otherwise.'),
        ),
        labels: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'The client-assigned labels which were provided when the operation was created. May also include additional labels.',
          ),
        ),
        operationType: v.pipe(
          v.picklist([
            'OPERATION_TYPE_UNSPECIFIED',
            'EXPORT_ENTITIES',
            'IMPORT_ENTITIES',
            'CREATE_INDEX',
            'DELETE_INDEX',
          ]),
          v.description(
            'The type of the operation. Can be used as a filter in ListOperationsRequest.',
          ),
        ),
        startTime: v.pipe(v.string(), v.description('The time that work began on the operation.')),
        state: v.pipe(
          v.picklist([
            'STATE_UNSPECIFIED',
            'INITIALIZING',
            'PROCESSING',
            'CANCELLING',
            'FINALIZING',
            'SUCCESSFUL',
            'FAILED',
            'CANCELLED',
          ]),
          v.description('The current state of the Operation.'),
        ),
      }),
    ),
    v.description('Metadata common to all Datastore Admin operations.'),
  ),
  v.metadata({ ref: 'GoogleDatastoreAdminV1CommonMetadata' }),
)

export type GoogleDatastoreAdminV1CommonMetadata = v.InferOutput<
  typeof GoogleDatastoreAdminV1CommonMetadataSchema
>

export const GoogleDatastoreAdminV1DatastoreFirestoreMigrationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        migrationState: v.pipe(
          v.picklist(['MIGRATION_STATE_UNSPECIFIED', 'RUNNING', 'PAUSED', 'COMPLETE']),
          v.description(
            'The current state of migration from Cloud Datastore to Cloud Firestore in Datastore mode.',
          ),
        ),
        migrationStep: v.pipe(
          v.picklist([
            'MIGRATION_STEP_UNSPECIFIED',
            'PREPARE',
            'START',
            'APPLY_WRITES_SYNCHRONOUSLY',
            'COPY_AND_VERIFY',
            'REDIRECT_EVENTUALLY_CONSISTENT_READS',
            'REDIRECT_STRONGLY_CONSISTENT_READS',
            'REDIRECT_WRITES',
          ]),
          v.description(
            'The current step of migration from Cloud Datastore to Cloud Firestore in Datastore mode.',
          ),
        ),
      }),
    ),
    v.description(
      'Metadata for Datastore to Firestore migration operations. The DatastoreFirestoreMigration operation is not started by the end-user via an explicit "creation" method. This is an intentional deviation from the LRO design pattern. This singleton resource can be accessed at: "projects/{project_id}/operations/datastore-firestore-migration"',
    ),
  ),
  v.metadata({ ref: 'GoogleDatastoreAdminV1DatastoreFirestoreMigrationMetadata' }),
)

export type GoogleDatastoreAdminV1DatastoreFirestoreMigrationMetadata = v.InferOutput<
  typeof GoogleDatastoreAdminV1DatastoreFirestoreMigrationMetadataSchema
>

export const GoogleDatastoreAdminV1EntityFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        kinds: v.pipe(
          v.array(v.string()),
          v.description('If empty, then this represents all kinds.'),
        ),
        namespaceIds: v.pipe(
          v.array(v.string()),
          v.description(
            "An empty list represents all namespaces. This is the preferred usage for projects that don't use namespaces. An empty string element represents the default namespace. This should be used if the project has data in non-default namespaces, but doesn't want to include them. Each namespace in this list must be unique.",
          ),
        ),
      }),
    ),
    v.description(
      "Identifies a subset of entities in a project. This is specified as combinations of kinds and namespaces (either or both of which may be all, as described in the following examples). Example usage: Entire project: kinds=[], namespace_ids=[] Kinds Foo and Bar in all namespaces: kinds=['Foo', 'Bar'], namespace_ids=[] Kinds Foo and Bar only in the default namespace: kinds=['Foo', 'Bar'], namespace_ids=[''] Kinds Foo and Bar in both the default and Baz namespaces: kinds=['Foo', 'Bar'], namespace_ids=['', 'Baz'] The entire Baz namespace: kinds=[], namespace_ids=['Baz']",
    ),
  ),
  v.metadata({ ref: 'GoogleDatastoreAdminV1EntityFilter' }),
)

export type GoogleDatastoreAdminV1EntityFilter = v.InferOutput<
  typeof GoogleDatastoreAdminV1EntityFilterSchema
>

export const GoogleDatastoreAdminV1ProgressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        workCompleted: v.pipe(
          v.string(),
          v.description(
            'The amount of work that has been completed. Note that this may be greater than work_estimated.',
          ),
        ),
        workEstimated: v.pipe(
          v.string(),
          v.description(
            'An estimate of how much work needs to be performed. May be zero if the work estimate is unavailable.',
          ),
        ),
      }),
    ),
    v.description('Measures the progress of a particular metric.'),
  ),
  v.metadata({ ref: 'GoogleDatastoreAdminV1Progress' }),
)

export type GoogleDatastoreAdminV1Progress = v.InferOutput<
  typeof GoogleDatastoreAdminV1ProgressSchema
>

export const GoogleDatastoreAdminV1ExportEntitiesMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        common: v.pipe(
          GoogleDatastoreAdminV1CommonMetadataSchema,
          v.description('Metadata common to all Datastore Admin operations.'),
        ),
        entityFilter: v.pipe(
          GoogleDatastoreAdminV1EntityFilterSchema,
          v.description('Description of which entities are being exported.'),
        ),
        outputUrlPrefix: v.pipe(
          v.string(),
          v.description(
            'Location for the export metadata and data files. This will be the same value as the google.datastore.admin.v1.ExportEntitiesRequest.output_url_prefix field. The final output location is provided in google.datastore.admin.v1.ExportEntitiesResponse.output_url.',
          ),
        ),
        progressBytes: v.pipe(
          GoogleDatastoreAdminV1ProgressSchema,
          v.description('An estimate of the number of bytes processed.'),
        ),
        progressEntities: v.pipe(
          GoogleDatastoreAdminV1ProgressSchema,
          v.description('An estimate of the number of entities processed.'),
        ),
      }),
    ),
    v.description('Metadata for ExportEntities operations.'),
  ),
  v.metadata({ ref: 'GoogleDatastoreAdminV1ExportEntitiesMetadata' }),
)

export type GoogleDatastoreAdminV1ExportEntitiesMetadata = v.InferOutput<
  typeof GoogleDatastoreAdminV1ExportEntitiesMetadataSchema
>

export const GoogleDatastoreAdminV1ExportEntitiesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        outputUrl: v.pipe(
          v.string(),
          v.description(
            'Location of the output metadata file. This can be used to begin an import into Cloud Datastore (this project or another project). See google.datastore.admin.v1.ImportEntitiesRequest.input_url. Only present if the operation completed successfully.',
          ),
        ),
      }),
    ),
    v.description('The response for google.datastore.admin.v1.DatastoreAdmin.ExportEntities.'),
  ),
  v.metadata({ ref: 'GoogleDatastoreAdminV1ExportEntitiesResponse' }),
)

export type GoogleDatastoreAdminV1ExportEntitiesResponse = v.InferOutput<
  typeof GoogleDatastoreAdminV1ExportEntitiesResponseSchema
>

export const GoogleDatastoreAdminV1ImportEntitiesMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        common: v.pipe(
          GoogleDatastoreAdminV1CommonMetadataSchema,
          v.description('Metadata common to all Datastore Admin operations.'),
        ),
        entityFilter: v.pipe(
          GoogleDatastoreAdminV1EntityFilterSchema,
          v.description('Description of which entities are being imported.'),
        ),
        inputUrl: v.pipe(
          v.string(),
          v.description(
            'The location of the import metadata file. This will be the same value as the google.datastore.admin.v1.ExportEntitiesResponse.output_url field.',
          ),
        ),
        progressBytes: v.pipe(
          GoogleDatastoreAdminV1ProgressSchema,
          v.description('An estimate of the number of bytes processed.'),
        ),
        progressEntities: v.pipe(
          GoogleDatastoreAdminV1ProgressSchema,
          v.description('An estimate of the number of entities processed.'),
        ),
      }),
    ),
    v.description('Metadata for ImportEntities operations.'),
  ),
  v.metadata({ ref: 'GoogleDatastoreAdminV1ImportEntitiesMetadata' }),
)

export type GoogleDatastoreAdminV1ImportEntitiesMetadata = v.InferOutput<
  typeof GoogleDatastoreAdminV1ImportEntitiesMetadataSchema
>

export const GoogleDatastoreAdminV1IndexOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        common: v.pipe(
          GoogleDatastoreAdminV1CommonMetadataSchema,
          v.description('Metadata common to all Datastore Admin operations.'),
        ),
        indexId: v.pipe(
          v.string(),
          v.description('The index resource ID that this operation is acting on.'),
        ),
        progressEntities: v.pipe(
          GoogleDatastoreAdminV1ProgressSchema,
          v.description('An estimate of the number of entities processed.'),
        ),
      }),
    ),
    v.description('Metadata for Index operations.'),
  ),
  v.metadata({ ref: 'GoogleDatastoreAdminV1IndexOperationMetadata' }),
)

export type GoogleDatastoreAdminV1IndexOperationMetadata = v.InferOutput<
  typeof GoogleDatastoreAdminV1IndexOperationMetadataSchema
>

export const GoogleDatastoreAdminV1PrepareStepDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        concurrencyMode: v.pipe(
          v.picklist([
            'CONCURRENCY_MODE_UNSPECIFIED',
            'PESSIMISTIC',
            'OPTIMISTIC',
            'OPTIMISTIC_WITH_ENTITY_GROUPS',
          ]),
          v.description(
            'The concurrency mode this database will use when it reaches the `REDIRECT_WRITES` step.',
          ),
        ),
      }),
    ),
    v.description('Details for the `PREPARE` step.'),
  ),
  v.metadata({ ref: 'GoogleDatastoreAdminV1PrepareStepDetails' }),
)

export type GoogleDatastoreAdminV1PrepareStepDetails = v.InferOutput<
  typeof GoogleDatastoreAdminV1PrepareStepDetailsSchema
>

export const GoogleDatastoreAdminV1RedirectWritesStepDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        concurrencyMode: v.pipe(
          v.picklist([
            'CONCURRENCY_MODE_UNSPECIFIED',
            'PESSIMISTIC',
            'OPTIMISTIC',
            'OPTIMISTIC_WITH_ENTITY_GROUPS',
          ]),
          v.description('Ths concurrency mode for this database.'),
        ),
      }),
    ),
    v.description('Details for the `REDIRECT_WRITES` step.'),
  ),
  v.metadata({ ref: 'GoogleDatastoreAdminV1RedirectWritesStepDetails' }),
)

export type GoogleDatastoreAdminV1RedirectWritesStepDetails = v.InferOutput<
  typeof GoogleDatastoreAdminV1RedirectWritesStepDetailsSchema
>

export const GoogleDatastoreAdminV1MigrationProgressEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        prepareStepDetails: v.pipe(
          GoogleDatastoreAdminV1PrepareStepDetailsSchema,
          v.description('Details for the `PREPARE` step.'),
        ),
        redirectWritesStepDetails: v.pipe(
          GoogleDatastoreAdminV1RedirectWritesStepDetailsSchema,
          v.description('Details for the `REDIRECT_WRITES` step.'),
        ),
        step: v.pipe(
          v.picklist([
            'MIGRATION_STEP_UNSPECIFIED',
            'PREPARE',
            'START',
            'APPLY_WRITES_SYNCHRONOUSLY',
            'COPY_AND_VERIFY',
            'REDIRECT_EVENTUALLY_CONSISTENT_READS',
            'REDIRECT_STRONGLY_CONSISTENT_READS',
            'REDIRECT_WRITES',
          ]),
          v.description(
            'The step that is starting. An event with step set to `START` indicates that the migration has been reverted back to the initial pre-migration state.',
          ),
        ),
      }),
    ),
    v.description(
      'An event signifying the start of a new step in a [migration from Cloud Datastore to Cloud Firestore in Datastore mode](https://cloud.google.com/datastore/docs/upgrade-to-firestore).',
    ),
  ),
  v.metadata({ ref: 'GoogleDatastoreAdminV1MigrationProgressEvent' }),
)

export type GoogleDatastoreAdminV1MigrationProgressEvent = v.InferOutput<
  typeof GoogleDatastoreAdminV1MigrationProgressEventSchema
>

export const GoogleDatastoreAdminV1MigrationStateEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        state: v.pipe(
          v.picklist(['MIGRATION_STATE_UNSPECIFIED', 'RUNNING', 'PAUSED', 'COMPLETE']),
          v.description('The new state of the migration.'),
        ),
      }),
    ),
    v.description(
      'An event signifying a change in state of a [migration from Cloud Datastore to Cloud Firestore in Datastore mode](https://cloud.google.com/datastore/docs/upgrade-to-firestore).',
    ),
  ),
  v.metadata({ ref: 'GoogleDatastoreAdminV1MigrationStateEvent' }),
)

export type GoogleDatastoreAdminV1MigrationStateEvent = v.InferOutput<
  typeof GoogleDatastoreAdminV1MigrationStateEventSchema
>

export const GoogleDatastoreAdminV1beta1CommonMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endTime: v.pipe(
          v.string(),
          v.description('The time the operation ended, either successfully or otherwise.'),
        ),
        labels: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'The client-assigned labels which were provided when the operation was created. May also include additional labels.',
          ),
        ),
        operationType: v.pipe(
          v.picklist(['OPERATION_TYPE_UNSPECIFIED', 'EXPORT_ENTITIES', 'IMPORT_ENTITIES']),
          v.description(
            'The type of the operation. Can be used as a filter in ListOperationsRequest.',
          ),
        ),
        startTime: v.pipe(v.string(), v.description('The time that work began on the operation.')),
        state: v.pipe(
          v.picklist([
            'STATE_UNSPECIFIED',
            'INITIALIZING',
            'PROCESSING',
            'CANCELLING',
            'FINALIZING',
            'SUCCESSFUL',
            'FAILED',
            'CANCELLED',
          ]),
          v.description('The current state of the Operation.'),
        ),
      }),
    ),
    v.description('Metadata common to all Datastore Admin operations.'),
  ),
  v.metadata({ ref: 'GoogleDatastoreAdminV1beta1CommonMetadata' }),
)

export type GoogleDatastoreAdminV1beta1CommonMetadata = v.InferOutput<
  typeof GoogleDatastoreAdminV1beta1CommonMetadataSchema
>

export const GoogleDatastoreAdminV1beta1EntityFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        kinds: v.pipe(
          v.array(v.string()),
          v.description('If empty, then this represents all kinds.'),
        ),
        namespaceIds: v.pipe(
          v.array(v.string()),
          v.description(
            "An empty list represents all namespaces. This is the preferred usage for projects that don't use namespaces. An empty string element represents the default namespace. This should be used if the project has data in non-default namespaces, but doesn't want to include them. Each namespace in this list must be unique.",
          ),
        ),
      }),
    ),
    v.description(
      "Identifies a subset of entities in a project. This is specified as combinations of kinds and namespaces (either or both of which may be all, as described in the following examples). Example usage: Entire project: kinds=[], namespace_ids=[] Kinds Foo and Bar in all namespaces: kinds=['Foo', 'Bar'], namespace_ids=[] Kinds Foo and Bar only in the default namespace: kinds=['Foo', 'Bar'], namespace_ids=[''] Kinds Foo and Bar in both the default and Baz namespaces: kinds=['Foo', 'Bar'], namespace_ids=['', 'Baz'] The entire Baz namespace: kinds=[], namespace_ids=['Baz']",
    ),
  ),
  v.metadata({ ref: 'GoogleDatastoreAdminV1beta1EntityFilter' }),
)

export type GoogleDatastoreAdminV1beta1EntityFilter = v.InferOutput<
  typeof GoogleDatastoreAdminV1beta1EntityFilterSchema
>

export const GoogleDatastoreAdminV1beta1ProgressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        workCompleted: v.pipe(
          v.string(),
          v.description(
            'The amount of work that has been completed. Note that this may be greater than work_estimated.',
          ),
        ),
        workEstimated: v.pipe(
          v.string(),
          v.description(
            'An estimate of how much work needs to be performed. May be zero if the work estimate is unavailable.',
          ),
        ),
      }),
    ),
    v.description('Measures the progress of a particular metric.'),
  ),
  v.metadata({ ref: 'GoogleDatastoreAdminV1beta1Progress' }),
)

export type GoogleDatastoreAdminV1beta1Progress = v.InferOutput<
  typeof GoogleDatastoreAdminV1beta1ProgressSchema
>

export const GoogleDatastoreAdminV1beta1ExportEntitiesMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        common: v.pipe(
          GoogleDatastoreAdminV1beta1CommonMetadataSchema,
          v.description('Metadata common to all Datastore Admin operations.'),
        ),
        entityFilter: v.pipe(
          GoogleDatastoreAdminV1beta1EntityFilterSchema,
          v.description('Description of which entities are being exported.'),
        ),
        outputUrlPrefix: v.pipe(
          v.string(),
          v.description(
            'Location for the export metadata and data files. This will be the same value as the google.datastore.admin.v1beta1.ExportEntitiesRequest.output_url_prefix field. The final output location is provided in google.datastore.admin.v1beta1.ExportEntitiesResponse.output_url.',
          ),
        ),
        progressBytes: v.pipe(
          GoogleDatastoreAdminV1beta1ProgressSchema,
          v.description('An estimate of the number of bytes processed.'),
        ),
        progressEntities: v.pipe(
          GoogleDatastoreAdminV1beta1ProgressSchema,
          v.description('An estimate of the number of entities processed.'),
        ),
      }),
    ),
    v.description('Metadata for ExportEntities operations.'),
  ),
  v.metadata({ ref: 'GoogleDatastoreAdminV1beta1ExportEntitiesMetadata' }),
)

export type GoogleDatastoreAdminV1beta1ExportEntitiesMetadata = v.InferOutput<
  typeof GoogleDatastoreAdminV1beta1ExportEntitiesMetadataSchema
>

export const GoogleDatastoreAdminV1beta1ExportEntitiesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        entityFilter: v.pipe(
          GoogleDatastoreAdminV1beta1EntityFilterSchema,
          v.description('Description of what data from the project is included in the export.'),
        ),
        labels: v.pipe(v.record(v.string(), v.string()), v.description('Client-assigned labels.')),
        outputUrlPrefix: v.pipe(
          v.string(),
          v.description(
            'Location for the export metadata and data files. The full resource URL of the external storage location. Currently, only Google Cloud Storage is supported. So output_url_prefix should be of the form: `gs://BUCKET_NAME[/NAMESPACE_PATH]`, where `BUCKET_NAME` is the name of the Cloud Storage bucket and `NAMESPACE_PATH` is an optional Cloud Storage namespace path (this is not a Cloud Datastore namespace). For more information about Cloud Storage namespace paths, see [Object name considerations](https://cloud.google.com/storage/docs/naming#object-considerations). The resulting files will be nested deeper than the specified URL prefix. The final output URL will be provided in the google.datastore.admin.v1beta1.ExportEntitiesResponse.output_url field. That value should be used for subsequent ImportEntities operations. By nesting the data files deeper, the same Cloud Storage bucket can be used in multiple ExportEntities operations without conflict.',
          ),
        ),
      }),
    ),
    v.description('The request for google.datastore.admin.v1beta1.DatastoreAdmin.ExportEntities.'),
  ),
  v.metadata({ ref: 'GoogleDatastoreAdminV1beta1ExportEntitiesRequest' }),
)

export type GoogleDatastoreAdminV1beta1ExportEntitiesRequest = v.InferOutput<
  typeof GoogleDatastoreAdminV1beta1ExportEntitiesRequestSchema
>

export const GoogleDatastoreAdminV1beta1ExportEntitiesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        outputUrl: v.pipe(
          v.string(),
          v.description(
            'Location of the output metadata file. This can be used to begin an import into Cloud Datastore (this project or another project). See google.datastore.admin.v1beta1.ImportEntitiesRequest.input_url. Only present if the operation completed successfully.',
          ),
        ),
      }),
    ),
    v.description('The response for google.datastore.admin.v1beta1.DatastoreAdmin.ExportEntities.'),
  ),
  v.metadata({ ref: 'GoogleDatastoreAdminV1beta1ExportEntitiesResponse' }),
)

export type GoogleDatastoreAdminV1beta1ExportEntitiesResponse = v.InferOutput<
  typeof GoogleDatastoreAdminV1beta1ExportEntitiesResponseSchema
>

export const GoogleDatastoreAdminV1beta1ImportEntitiesMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        common: v.pipe(
          GoogleDatastoreAdminV1beta1CommonMetadataSchema,
          v.description('Metadata common to all Datastore Admin operations.'),
        ),
        entityFilter: v.pipe(
          GoogleDatastoreAdminV1beta1EntityFilterSchema,
          v.description('Description of which entities are being imported.'),
        ),
        inputUrl: v.pipe(
          v.string(),
          v.description(
            'The location of the import metadata file. This will be the same value as the google.datastore.admin.v1beta1.ExportEntitiesResponse.output_url field.',
          ),
        ),
        progressBytes: v.pipe(
          GoogleDatastoreAdminV1beta1ProgressSchema,
          v.description('An estimate of the number of bytes processed.'),
        ),
        progressEntities: v.pipe(
          GoogleDatastoreAdminV1beta1ProgressSchema,
          v.description('An estimate of the number of entities processed.'),
        ),
      }),
    ),
    v.description('Metadata for ImportEntities operations.'),
  ),
  v.metadata({ ref: 'GoogleDatastoreAdminV1beta1ImportEntitiesMetadata' }),
)

export type GoogleDatastoreAdminV1beta1ImportEntitiesMetadata = v.InferOutput<
  typeof GoogleDatastoreAdminV1beta1ImportEntitiesMetadataSchema
>

export const GoogleDatastoreAdminV1beta1ImportEntitiesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        entityFilter: v.pipe(
          GoogleDatastoreAdminV1beta1EntityFilterSchema,
          v.description(
            'Optionally specify which kinds/namespaces are to be imported. If provided, the list must be a subset of the EntityFilter used in creating the export, otherwise a FAILED_PRECONDITION error will be returned. If no filter is specified then all entities from the export are imported.',
          ),
        ),
        inputUrl: v.pipe(
          v.string(),
          v.description(
            'The full resource URL of the external storage location. Currently, only Google Cloud Storage is supported. So input_url should be of the form: `gs://BUCKET_NAME[/NAMESPACE_PATH]/OVERALL_EXPORT_METADATA_FILE`, where `BUCKET_NAME` is the name of the Cloud Storage bucket, `NAMESPACE_PATH` is an optional Cloud Storage namespace path (this is not a Cloud Datastore namespace), and `OVERALL_EXPORT_METADATA_FILE` is the metadata file written by the ExportEntities operation. For more information about Cloud Storage namespace paths, see [Object name considerations](https://cloud.google.com/storage/docs/naming#object-considerations). For more information, see google.datastore.admin.v1beta1.ExportEntitiesResponse.output_url.',
          ),
        ),
        labels: v.pipe(v.record(v.string(), v.string()), v.description('Client-assigned labels.')),
      }),
    ),
    v.description('The request for google.datastore.admin.v1beta1.DatastoreAdmin.ImportEntities.'),
  ),
  v.metadata({ ref: 'GoogleDatastoreAdminV1beta1ImportEntitiesRequest' }),
)

export type GoogleDatastoreAdminV1beta1ImportEntitiesRequest = v.InferOutput<
  typeof GoogleDatastoreAdminV1beta1ImportEntitiesRequestSchema
>

export const StatusSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const GoogleLongrunningOperationSchema = v.pipe(
  v.pipe(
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
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
          ),
        ),
      }),
    ),
    v.description(
      'This resource represents a long-running operation that is the result of a network API call.',
    ),
  ),
  v.metadata({ ref: 'GoogleLongrunningOperation' }),
)

export type GoogleLongrunningOperation = v.InferOutput<typeof GoogleLongrunningOperationSchema>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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
