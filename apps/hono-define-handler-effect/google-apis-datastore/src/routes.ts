import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleDatastoreAdminV1CommonMetadataSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time the operation ended, either successfully or otherwise.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The client-assigned labels which were provided when the operation was created. May also include additional labels.',
    }),
  ),
  operationType: Schema.optionalKey(
    Schema.Literals([
      'OPERATION_TYPE_UNSPECIFIED',
      'EXPORT_ENTITIES',
      'IMPORT_ENTITIES',
      'CREATE_INDEX',
      'DELETE_INDEX',
    ]).annotate({
      description: 'The type of the operation. Can be used as a filter in ListOperationsRequest.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time that work began on the operation.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'INITIALIZING',
      'PROCESSING',
      'CANCELLING',
      'FINALIZING',
      'SUCCESSFUL',
      'FAILED',
      'CANCELLED',
    ]).annotate({ description: 'The current state of the Operation.' }),
  ),
}).annotate({ description: 'Metadata common to all Datastore Admin operations.' })

export type GoogleDatastoreAdminV1CommonMetadata = Schema.Schema.Type<
  typeof GoogleDatastoreAdminV1CommonMetadataSchema
>

export const GoogleDatastoreAdminV1DatastoreFirestoreMigrationMetadataSchema = Schema.Struct({
  migrationState: Schema.optionalKey(
    Schema.Literals(['MIGRATION_STATE_UNSPECIFIED', 'RUNNING', 'PAUSED', 'COMPLETE']).annotate({
      description:
        'The current state of migration from Cloud Datastore to Cloud Firestore in Datastore mode.',
    }),
  ),
  migrationStep: Schema.optionalKey(
    Schema.Literals([
      'MIGRATION_STEP_UNSPECIFIED',
      'PREPARE',
      'START',
      'APPLY_WRITES_SYNCHRONOUSLY',
      'COPY_AND_VERIFY',
      'REDIRECT_EVENTUALLY_CONSISTENT_READS',
      'REDIRECT_STRONGLY_CONSISTENT_READS',
      'REDIRECT_WRITES',
    ]).annotate({
      description:
        'The current step of migration from Cloud Datastore to Cloud Firestore in Datastore mode.',
    }),
  ),
}).annotate({
  description:
    'Metadata for Datastore to Firestore migration operations. The DatastoreFirestoreMigration operation is not started by the end-user via an explicit "creation" method. This is an intentional deviation from the LRO design pattern. This singleton resource can be accessed at: "projects/{project_id}/operations/datastore-firestore-migration"',
})

export type GoogleDatastoreAdminV1DatastoreFirestoreMigrationMetadata = Schema.Schema.Type<
  typeof GoogleDatastoreAdminV1DatastoreFirestoreMigrationMetadataSchema
>

export const GoogleDatastoreAdminV1EntityFilterSchema = Schema.Struct({
  kinds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'If empty, then this represents all kinds.',
    }),
  ),
  namespaceIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "An empty list represents all namespaces. This is the preferred usage for projects that don't use namespaces. An empty string element represents the default namespace. This should be used if the project has data in non-default namespaces, but doesn't want to include them. Each namespace in this list must be unique.",
    }),
  ),
}).annotate({
  description:
    "Identifies a subset of entities in a project. This is specified as combinations of kinds and namespaces (either or both of which may be all, as described in the following examples). Example usage: Entire project: kinds=[], namespace_ids=[] Kinds Foo and Bar in all namespaces: kinds=['Foo', 'Bar'], namespace_ids=[] Kinds Foo and Bar only in the default namespace: kinds=['Foo', 'Bar'], namespace_ids=[''] Kinds Foo and Bar in both the default and Baz namespaces: kinds=['Foo', 'Bar'], namespace_ids=['', 'Baz'] The entire Baz namespace: kinds=[], namespace_ids=['Baz']",
})

export type GoogleDatastoreAdminV1EntityFilter = Schema.Schema.Type<
  typeof GoogleDatastoreAdminV1EntityFilterSchema
>

export const GoogleDatastoreAdminV1ProgressSchema = Schema.Struct({
  workCompleted: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The amount of work that has been completed. Note that this may be greater than work_estimated.',
    }),
  ),
  workEstimated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An estimate of how much work needs to be performed. May be zero if the work estimate is unavailable.',
    }),
  ),
}).annotate({ description: 'Measures the progress of a particular metric.' })

export type GoogleDatastoreAdminV1Progress = Schema.Schema.Type<
  typeof GoogleDatastoreAdminV1ProgressSchema
>

export const GoogleDatastoreAdminV1ExportEntitiesMetadataSchema = Schema.Struct({
  common: Schema.optionalKey(
    GoogleDatastoreAdminV1CommonMetadataSchema.annotate({
      description: 'Metadata common to all Datastore Admin operations.',
    }),
  ),
  entityFilter: Schema.optionalKey(
    GoogleDatastoreAdminV1EntityFilterSchema.annotate({
      description: 'Description of which entities are being exported.',
    }),
  ),
  outputUrlPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Location for the export metadata and data files. This will be the same value as the google.datastore.admin.v1.ExportEntitiesRequest.output_url_prefix field. The final output location is provided in google.datastore.admin.v1.ExportEntitiesResponse.output_url.',
    }),
  ),
  progressBytes: Schema.optionalKey(
    GoogleDatastoreAdminV1ProgressSchema.annotate({
      description: 'An estimate of the number of bytes processed.',
    }),
  ),
  progressEntities: Schema.optionalKey(
    GoogleDatastoreAdminV1ProgressSchema.annotate({
      description: 'An estimate of the number of entities processed.',
    }),
  ),
}).annotate({ description: 'Metadata for ExportEntities operations.' })

export type GoogleDatastoreAdminV1ExportEntitiesMetadata = Schema.Schema.Type<
  typeof GoogleDatastoreAdminV1ExportEntitiesMetadataSchema
>

export const GoogleDatastoreAdminV1ExportEntitiesResponseSchema = Schema.Struct({
  outputUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Location of the output metadata file. This can be used to begin an import into Cloud Datastore (this project or another project). See google.datastore.admin.v1.ImportEntitiesRequest.input_url. Only present if the operation completed successfully.',
    }),
  ),
}).annotate({
  description: 'The response for google.datastore.admin.v1.DatastoreAdmin.ExportEntities.',
})

export type GoogleDatastoreAdminV1ExportEntitiesResponse = Schema.Schema.Type<
  typeof GoogleDatastoreAdminV1ExportEntitiesResponseSchema
>

export const GoogleDatastoreAdminV1ImportEntitiesMetadataSchema = Schema.Struct({
  common: Schema.optionalKey(
    GoogleDatastoreAdminV1CommonMetadataSchema.annotate({
      description: 'Metadata common to all Datastore Admin operations.',
    }),
  ),
  entityFilter: Schema.optionalKey(
    GoogleDatastoreAdminV1EntityFilterSchema.annotate({
      description: 'Description of which entities are being imported.',
    }),
  ),
  inputUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The location of the import metadata file. This will be the same value as the google.datastore.admin.v1.ExportEntitiesResponse.output_url field.',
    }),
  ),
  progressBytes: Schema.optionalKey(
    GoogleDatastoreAdminV1ProgressSchema.annotate({
      description: 'An estimate of the number of bytes processed.',
    }),
  ),
  progressEntities: Schema.optionalKey(
    GoogleDatastoreAdminV1ProgressSchema.annotate({
      description: 'An estimate of the number of entities processed.',
    }),
  ),
}).annotate({ description: 'Metadata for ImportEntities operations.' })

export type GoogleDatastoreAdminV1ImportEntitiesMetadata = Schema.Schema.Type<
  typeof GoogleDatastoreAdminV1ImportEntitiesMetadataSchema
>

export const GoogleDatastoreAdminV1IndexOperationMetadataSchema = Schema.Struct({
  common: Schema.optionalKey(
    GoogleDatastoreAdminV1CommonMetadataSchema.annotate({
      description: 'Metadata common to all Datastore Admin operations.',
    }),
  ),
  indexId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The index resource ID that this operation is acting on.',
    }),
  ),
  progressEntities: Schema.optionalKey(
    GoogleDatastoreAdminV1ProgressSchema.annotate({
      description: 'An estimate of the number of entities processed.',
    }),
  ),
}).annotate({ description: 'Metadata for Index operations.' })

export type GoogleDatastoreAdminV1IndexOperationMetadata = Schema.Schema.Type<
  typeof GoogleDatastoreAdminV1IndexOperationMetadataSchema
>

export const GoogleDatastoreAdminV1PrepareStepDetailsSchema = Schema.Struct({
  concurrencyMode: Schema.optionalKey(
    Schema.Literals([
      'CONCURRENCY_MODE_UNSPECIFIED',
      'PESSIMISTIC',
      'OPTIMISTIC',
      'OPTIMISTIC_WITH_ENTITY_GROUPS',
    ]).annotate({
      description:
        'The concurrency mode this database will use when it reaches the `REDIRECT_WRITES` step.',
    }),
  ),
}).annotate({ description: 'Details for the `PREPARE` step.' })

export type GoogleDatastoreAdminV1PrepareStepDetails = Schema.Schema.Type<
  typeof GoogleDatastoreAdminV1PrepareStepDetailsSchema
>

export const GoogleDatastoreAdminV1RedirectWritesStepDetailsSchema = Schema.Struct({
  concurrencyMode: Schema.optionalKey(
    Schema.Literals([
      'CONCURRENCY_MODE_UNSPECIFIED',
      'PESSIMISTIC',
      'OPTIMISTIC',
      'OPTIMISTIC_WITH_ENTITY_GROUPS',
    ]).annotate({ description: 'Ths concurrency mode for this database.' }),
  ),
}).annotate({ description: 'Details for the `REDIRECT_WRITES` step.' })

export type GoogleDatastoreAdminV1RedirectWritesStepDetails = Schema.Schema.Type<
  typeof GoogleDatastoreAdminV1RedirectWritesStepDetailsSchema
>

export const GoogleDatastoreAdminV1MigrationProgressEventSchema = Schema.Struct({
  prepareStepDetails: Schema.optionalKey(
    GoogleDatastoreAdminV1PrepareStepDetailsSchema.annotate({
      description: 'Details for the `PREPARE` step.',
    }),
  ),
  redirectWritesStepDetails: Schema.optionalKey(
    GoogleDatastoreAdminV1RedirectWritesStepDetailsSchema.annotate({
      description: 'Details for the `REDIRECT_WRITES` step.',
    }),
  ),
  step: Schema.optionalKey(
    Schema.Literals([
      'MIGRATION_STEP_UNSPECIFIED',
      'PREPARE',
      'START',
      'APPLY_WRITES_SYNCHRONOUSLY',
      'COPY_AND_VERIFY',
      'REDIRECT_EVENTUALLY_CONSISTENT_READS',
      'REDIRECT_STRONGLY_CONSISTENT_READS',
      'REDIRECT_WRITES',
    ]).annotate({
      description:
        'The step that is starting. An event with step set to `START` indicates that the migration has been reverted back to the initial pre-migration state.',
    }),
  ),
}).annotate({
  description:
    'An event signifying the start of a new step in a [migration from Cloud Datastore to Cloud Firestore in Datastore mode](https://cloud.google.com/datastore/docs/upgrade-to-firestore).',
})

export type GoogleDatastoreAdminV1MigrationProgressEvent = Schema.Schema.Type<
  typeof GoogleDatastoreAdminV1MigrationProgressEventSchema
>

export const GoogleDatastoreAdminV1MigrationStateEventSchema = Schema.Struct({
  state: Schema.optionalKey(
    Schema.Literals(['MIGRATION_STATE_UNSPECIFIED', 'RUNNING', 'PAUSED', 'COMPLETE']).annotate({
      description: 'The new state of the migration.',
    }),
  ),
}).annotate({
  description:
    'An event signifying a change in state of a [migration from Cloud Datastore to Cloud Firestore in Datastore mode](https://cloud.google.com/datastore/docs/upgrade-to-firestore).',
})

export type GoogleDatastoreAdminV1MigrationStateEvent = Schema.Schema.Type<
  typeof GoogleDatastoreAdminV1MigrationStateEventSchema
>

export const GoogleDatastoreAdminV1beta1CommonMetadataSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time the operation ended, either successfully or otherwise.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The client-assigned labels which were provided when the operation was created. May also include additional labels.',
    }),
  ),
  operationType: Schema.optionalKey(
    Schema.Literals(['OPERATION_TYPE_UNSPECIFIED', 'EXPORT_ENTITIES', 'IMPORT_ENTITIES']).annotate({
      description: 'The type of the operation. Can be used as a filter in ListOperationsRequest.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time that work began on the operation.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'INITIALIZING',
      'PROCESSING',
      'CANCELLING',
      'FINALIZING',
      'SUCCESSFUL',
      'FAILED',
      'CANCELLED',
    ]).annotate({ description: 'The current state of the Operation.' }),
  ),
}).annotate({ description: 'Metadata common to all Datastore Admin operations.' })

export type GoogleDatastoreAdminV1beta1CommonMetadata = Schema.Schema.Type<
  typeof GoogleDatastoreAdminV1beta1CommonMetadataSchema
>

export const GoogleDatastoreAdminV1beta1EntityFilterSchema = Schema.Struct({
  kinds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'If empty, then this represents all kinds.',
    }),
  ),
  namespaceIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "An empty list represents all namespaces. This is the preferred usage for projects that don't use namespaces. An empty string element represents the default namespace. This should be used if the project has data in non-default namespaces, but doesn't want to include them. Each namespace in this list must be unique.",
    }),
  ),
}).annotate({
  description:
    "Identifies a subset of entities in a project. This is specified as combinations of kinds and namespaces (either or both of which may be all, as described in the following examples). Example usage: Entire project: kinds=[], namespace_ids=[] Kinds Foo and Bar in all namespaces: kinds=['Foo', 'Bar'], namespace_ids=[] Kinds Foo and Bar only in the default namespace: kinds=['Foo', 'Bar'], namespace_ids=[''] Kinds Foo and Bar in both the default and Baz namespaces: kinds=['Foo', 'Bar'], namespace_ids=['', 'Baz'] The entire Baz namespace: kinds=[], namespace_ids=['Baz']",
})

export type GoogleDatastoreAdminV1beta1EntityFilter = Schema.Schema.Type<
  typeof GoogleDatastoreAdminV1beta1EntityFilterSchema
>

export const GoogleDatastoreAdminV1beta1ProgressSchema = Schema.Struct({
  workCompleted: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The amount of work that has been completed. Note that this may be greater than work_estimated.',
    }),
  ),
  workEstimated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An estimate of how much work needs to be performed. May be zero if the work estimate is unavailable.',
    }),
  ),
}).annotate({ description: 'Measures the progress of a particular metric.' })

export type GoogleDatastoreAdminV1beta1Progress = Schema.Schema.Type<
  typeof GoogleDatastoreAdminV1beta1ProgressSchema
>

export const GoogleDatastoreAdminV1beta1ExportEntitiesMetadataSchema = Schema.Struct({
  common: Schema.optionalKey(
    GoogleDatastoreAdminV1beta1CommonMetadataSchema.annotate({
      description: 'Metadata common to all Datastore Admin operations.',
    }),
  ),
  entityFilter: Schema.optionalKey(
    GoogleDatastoreAdminV1beta1EntityFilterSchema.annotate({
      description: 'Description of which entities are being exported.',
    }),
  ),
  outputUrlPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Location for the export metadata and data files. This will be the same value as the google.datastore.admin.v1beta1.ExportEntitiesRequest.output_url_prefix field. The final output location is provided in google.datastore.admin.v1beta1.ExportEntitiesResponse.output_url.',
    }),
  ),
  progressBytes: Schema.optionalKey(
    GoogleDatastoreAdminV1beta1ProgressSchema.annotate({
      description: 'An estimate of the number of bytes processed.',
    }),
  ),
  progressEntities: Schema.optionalKey(
    GoogleDatastoreAdminV1beta1ProgressSchema.annotate({
      description: 'An estimate of the number of entities processed.',
    }),
  ),
}).annotate({ description: 'Metadata for ExportEntities operations.' })

export type GoogleDatastoreAdminV1beta1ExportEntitiesMetadata = Schema.Schema.Type<
  typeof GoogleDatastoreAdminV1beta1ExportEntitiesMetadataSchema
>

export const GoogleDatastoreAdminV1beta1ExportEntitiesRequestSchema = Schema.Struct({
  entityFilter: Schema.optionalKey(
    GoogleDatastoreAdminV1beta1EntityFilterSchema.annotate({
      description: 'Description of what data from the project is included in the export.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Client-assigned labels.',
    }),
  ),
  outputUrlPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Location for the export metadata and data files. The full resource URL of the external storage location. Currently, only Google Cloud Storage is supported. So output_url_prefix should be of the form: `gs://BUCKET_NAME[/NAMESPACE_PATH]`, where `BUCKET_NAME` is the name of the Cloud Storage bucket and `NAMESPACE_PATH` is an optional Cloud Storage namespace path (this is not a Cloud Datastore namespace). For more information about Cloud Storage namespace paths, see [Object name considerations](https://cloud.google.com/storage/docs/naming#object-considerations). The resulting files will be nested deeper than the specified URL prefix. The final output URL will be provided in the google.datastore.admin.v1beta1.ExportEntitiesResponse.output_url field. That value should be used for subsequent ImportEntities operations. By nesting the data files deeper, the same Cloud Storage bucket can be used in multiple ExportEntities operations without conflict.',
    }),
  ),
}).annotate({
  description: 'The request for google.datastore.admin.v1beta1.DatastoreAdmin.ExportEntities.',
})

export type GoogleDatastoreAdminV1beta1ExportEntitiesRequest = Schema.Schema.Type<
  typeof GoogleDatastoreAdminV1beta1ExportEntitiesRequestSchema
>

export const GoogleDatastoreAdminV1beta1ExportEntitiesResponseSchema = Schema.Struct({
  outputUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Location of the output metadata file. This can be used to begin an import into Cloud Datastore (this project or another project). See google.datastore.admin.v1beta1.ImportEntitiesRequest.input_url. Only present if the operation completed successfully.',
    }),
  ),
}).annotate({
  description: 'The response for google.datastore.admin.v1beta1.DatastoreAdmin.ExportEntities.',
})

export type GoogleDatastoreAdminV1beta1ExportEntitiesResponse = Schema.Schema.Type<
  typeof GoogleDatastoreAdminV1beta1ExportEntitiesResponseSchema
>

export const GoogleDatastoreAdminV1beta1ImportEntitiesMetadataSchema = Schema.Struct({
  common: Schema.optionalKey(
    GoogleDatastoreAdminV1beta1CommonMetadataSchema.annotate({
      description: 'Metadata common to all Datastore Admin operations.',
    }),
  ),
  entityFilter: Schema.optionalKey(
    GoogleDatastoreAdminV1beta1EntityFilterSchema.annotate({
      description: 'Description of which entities are being imported.',
    }),
  ),
  inputUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The location of the import metadata file. This will be the same value as the google.datastore.admin.v1beta1.ExportEntitiesResponse.output_url field.',
    }),
  ),
  progressBytes: Schema.optionalKey(
    GoogleDatastoreAdminV1beta1ProgressSchema.annotate({
      description: 'An estimate of the number of bytes processed.',
    }),
  ),
  progressEntities: Schema.optionalKey(
    GoogleDatastoreAdminV1beta1ProgressSchema.annotate({
      description: 'An estimate of the number of entities processed.',
    }),
  ),
}).annotate({ description: 'Metadata for ImportEntities operations.' })

export type GoogleDatastoreAdminV1beta1ImportEntitiesMetadata = Schema.Schema.Type<
  typeof GoogleDatastoreAdminV1beta1ImportEntitiesMetadataSchema
>

export const GoogleDatastoreAdminV1beta1ImportEntitiesRequestSchema = Schema.Struct({
  entityFilter: Schema.optionalKey(
    GoogleDatastoreAdminV1beta1EntityFilterSchema.annotate({
      description:
        'Optionally specify which kinds/namespaces are to be imported. If provided, the list must be a subset of the EntityFilter used in creating the export, otherwise a FAILED_PRECONDITION error will be returned. If no filter is specified then all entities from the export are imported.',
    }),
  ),
  inputUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The full resource URL of the external storage location. Currently, only Google Cloud Storage is supported. So input_url should be of the form: `gs://BUCKET_NAME[/NAMESPACE_PATH]/OVERALL_EXPORT_METADATA_FILE`, where `BUCKET_NAME` is the name of the Cloud Storage bucket, `NAMESPACE_PATH` is an optional Cloud Storage namespace path (this is not a Cloud Datastore namespace), and `OVERALL_EXPORT_METADATA_FILE` is the metadata file written by the ExportEntities operation. For more information about Cloud Storage namespace paths, see [Object name considerations](https://cloud.google.com/storage/docs/naming#object-considerations). For more information, see google.datastore.admin.v1beta1.ExportEntitiesResponse.output_url.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Client-assigned labels.',
    }),
  ),
}).annotate({
  description: 'The request for google.datastore.admin.v1beta1.DatastoreAdmin.ImportEntities.',
})

export type GoogleDatastoreAdminV1beta1ImportEntitiesRequest = Schema.Schema.Type<
  typeof GoogleDatastoreAdminV1beta1ImportEntitiesRequestSchema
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
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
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

export const postV1beta1ProjectsProjectIdExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleDatastoreAdminV1beta1ExportEntitiesRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1beta1ProjectsProjectIdImportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleDatastoreAdminV1beta1ImportEntitiesRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})
