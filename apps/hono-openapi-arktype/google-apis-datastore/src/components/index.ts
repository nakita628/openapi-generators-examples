import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const GoogleDatastoreAdminV1CommonMetadataSchema = type({
  'endTime?': type('string').describe(
    'The time the operation ended, either successfully or otherwise.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'The client-assigned labels which were provided when the operation was created. May also include additional labels.',
  ),
  'operationType?': type(
    "'OPERATION_TYPE_UNSPECIFIED' | 'EXPORT_ENTITIES' | 'IMPORT_ENTITIES' | 'CREATE_INDEX' | 'DELETE_INDEX'",
  ).describe('The type of the operation. Can be used as a filter in ListOperationsRequest.'),
  'startTime?': type('string').describe('The time that work began on the operation.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'INITIALIZING' | 'PROCESSING' | 'CANCELLING' | 'FINALIZING' | 'SUCCESSFUL' | 'FAILED' | 'CANCELLED'",
  ).describe('The current state of the Operation.'),
})
  .describe('Metadata common to all Datastore Admin operations.')
  .configure({ ref: 'GoogleDatastoreAdminV1CommonMetadata' })

export type GoogleDatastoreAdminV1CommonMetadata =
  typeof GoogleDatastoreAdminV1CommonMetadataSchema.infer

export const GoogleDatastoreAdminV1DatastoreFirestoreMigrationMetadataSchema = type({
  'migrationState?': type(
    "'MIGRATION_STATE_UNSPECIFIED' | 'RUNNING' | 'PAUSED' | 'COMPLETE'",
  ).describe(
    'The current state of migration from Cloud Datastore to Cloud Firestore in Datastore mode.',
  ),
  'migrationStep?': type(
    "'MIGRATION_STEP_UNSPECIFIED' | 'PREPARE' | 'START' | 'APPLY_WRITES_SYNCHRONOUSLY' | 'COPY_AND_VERIFY' | 'REDIRECT_EVENTUALLY_CONSISTENT_READS' | 'REDIRECT_STRONGLY_CONSISTENT_READS' | 'REDIRECT_WRITES'",
  ).describe(
    'The current step of migration from Cloud Datastore to Cloud Firestore in Datastore mode.',
  ),
})
  .describe(
    'Metadata for Datastore to Firestore migration operations. The DatastoreFirestoreMigration operation is not started by the end-user via an explicit "creation" method. This is an intentional deviation from the LRO design pattern. This singleton resource can be accessed at: "projects/{project_id}/operations/datastore-firestore-migration"',
  )
  .configure({ ref: 'GoogleDatastoreAdminV1DatastoreFirestoreMigrationMetadata' })

export type GoogleDatastoreAdminV1DatastoreFirestoreMigrationMetadata =
  typeof GoogleDatastoreAdminV1DatastoreFirestoreMigrationMetadataSchema.infer

export const GoogleDatastoreAdminV1EntityFilterSchema = type({
  'kinds?': type('string[]').describe('If empty, then this represents all kinds.'),
  'namespaceIds?': type('string[]').describe(
    "An empty list represents all namespaces. This is the preferred usage for projects that don't use namespaces. An empty string element represents the default namespace. This should be used if the project has data in non-default namespaces, but doesn't want to include them. Each namespace in this list must be unique.",
  ),
})
  .describe(
    "Identifies a subset of entities in a project. This is specified as combinations of kinds and namespaces (either or both of which may be all, as described in the following examples). Example usage: Entire project: kinds=[], namespace_ids=[] Kinds Foo and Bar in all namespaces: kinds=['Foo', 'Bar'], namespace_ids=[] Kinds Foo and Bar only in the default namespace: kinds=['Foo', 'Bar'], namespace_ids=[''] Kinds Foo and Bar in both the default and Baz namespaces: kinds=['Foo', 'Bar'], namespace_ids=['', 'Baz'] The entire Baz namespace: kinds=[], namespace_ids=['Baz']",
  )
  .configure({ ref: 'GoogleDatastoreAdminV1EntityFilter' })

export type GoogleDatastoreAdminV1EntityFilter =
  typeof GoogleDatastoreAdminV1EntityFilterSchema.infer

export const GoogleDatastoreAdminV1ProgressSchema = type({
  'workCompleted?': type('string').describe(
    'The amount of work that has been completed. Note that this may be greater than work_estimated.',
  ),
  'workEstimated?': type('string').describe(
    'An estimate of how much work needs to be performed. May be zero if the work estimate is unavailable.',
  ),
})
  .describe('Measures the progress of a particular metric.')
  .configure({ ref: 'GoogleDatastoreAdminV1Progress' })

export type GoogleDatastoreAdminV1Progress = typeof GoogleDatastoreAdminV1ProgressSchema.infer

export const GoogleDatastoreAdminV1ExportEntitiesMetadataSchema = type({
  'common?': GoogleDatastoreAdminV1CommonMetadataSchema.describe(
    'Metadata common to all Datastore Admin operations.',
  ),
  'entityFilter?': GoogleDatastoreAdminV1EntityFilterSchema.describe(
    'Description of which entities are being exported.',
  ),
  'outputUrlPrefix?': type('string').describe(
    'Location for the export metadata and data files. This will be the same value as the google.datastore.admin.v1.ExportEntitiesRequest.output_url_prefix field. The final output location is provided in google.datastore.admin.v1.ExportEntitiesResponse.output_url.',
  ),
  'progressBytes?': GoogleDatastoreAdminV1ProgressSchema.describe(
    'An estimate of the number of bytes processed.',
  ),
  'progressEntities?': GoogleDatastoreAdminV1ProgressSchema.describe(
    'An estimate of the number of entities processed.',
  ),
})
  .describe('Metadata for ExportEntities operations.')
  .configure({ ref: 'GoogleDatastoreAdminV1ExportEntitiesMetadata' })

export type GoogleDatastoreAdminV1ExportEntitiesMetadata =
  typeof GoogleDatastoreAdminV1ExportEntitiesMetadataSchema.infer

export const GoogleDatastoreAdminV1ExportEntitiesResponseSchema = type({
  'outputUrl?': type('string').describe(
    'Location of the output metadata file. This can be used to begin an import into Cloud Datastore (this project or another project). See google.datastore.admin.v1.ImportEntitiesRequest.input_url. Only present if the operation completed successfully.',
  ),
})
  .describe('The response for google.datastore.admin.v1.DatastoreAdmin.ExportEntities.')
  .configure({ ref: 'GoogleDatastoreAdminV1ExportEntitiesResponse' })

export type GoogleDatastoreAdminV1ExportEntitiesResponse =
  typeof GoogleDatastoreAdminV1ExportEntitiesResponseSchema.infer

export const GoogleDatastoreAdminV1ImportEntitiesMetadataSchema = type({
  'common?': GoogleDatastoreAdminV1CommonMetadataSchema.describe(
    'Metadata common to all Datastore Admin operations.',
  ),
  'entityFilter?': GoogleDatastoreAdminV1EntityFilterSchema.describe(
    'Description of which entities are being imported.',
  ),
  'inputUrl?': type('string').describe(
    'The location of the import metadata file. This will be the same value as the google.datastore.admin.v1.ExportEntitiesResponse.output_url field.',
  ),
  'progressBytes?': GoogleDatastoreAdminV1ProgressSchema.describe(
    'An estimate of the number of bytes processed.',
  ),
  'progressEntities?': GoogleDatastoreAdminV1ProgressSchema.describe(
    'An estimate of the number of entities processed.',
  ),
})
  .describe('Metadata for ImportEntities operations.')
  .configure({ ref: 'GoogleDatastoreAdminV1ImportEntitiesMetadata' })

export type GoogleDatastoreAdminV1ImportEntitiesMetadata =
  typeof GoogleDatastoreAdminV1ImportEntitiesMetadataSchema.infer

export const GoogleDatastoreAdminV1IndexOperationMetadataSchema = type({
  'common?': GoogleDatastoreAdminV1CommonMetadataSchema.describe(
    'Metadata common to all Datastore Admin operations.',
  ),
  'indexId?': type('string').describe('The index resource ID that this operation is acting on.'),
  'progressEntities?': GoogleDatastoreAdminV1ProgressSchema.describe(
    'An estimate of the number of entities processed.',
  ),
})
  .describe('Metadata for Index operations.')
  .configure({ ref: 'GoogleDatastoreAdminV1IndexOperationMetadata' })

export type GoogleDatastoreAdminV1IndexOperationMetadata =
  typeof GoogleDatastoreAdminV1IndexOperationMetadataSchema.infer

export const GoogleDatastoreAdminV1PrepareStepDetailsSchema = type({
  'concurrencyMode?': type(
    "'CONCURRENCY_MODE_UNSPECIFIED' | 'PESSIMISTIC' | 'OPTIMISTIC' | 'OPTIMISTIC_WITH_ENTITY_GROUPS'",
  ).describe(
    'The concurrency mode this database will use when it reaches the `REDIRECT_WRITES` step.',
  ),
})
  .describe('Details for the `PREPARE` step.')
  .configure({ ref: 'GoogleDatastoreAdminV1PrepareStepDetails' })

export type GoogleDatastoreAdminV1PrepareStepDetails =
  typeof GoogleDatastoreAdminV1PrepareStepDetailsSchema.infer

export const GoogleDatastoreAdminV1RedirectWritesStepDetailsSchema = type({
  'concurrencyMode?': type(
    "'CONCURRENCY_MODE_UNSPECIFIED' | 'PESSIMISTIC' | 'OPTIMISTIC' | 'OPTIMISTIC_WITH_ENTITY_GROUPS'",
  ).describe('Ths concurrency mode for this database.'),
})
  .describe('Details for the `REDIRECT_WRITES` step.')
  .configure({ ref: 'GoogleDatastoreAdminV1RedirectWritesStepDetails' })

export type GoogleDatastoreAdminV1RedirectWritesStepDetails =
  typeof GoogleDatastoreAdminV1RedirectWritesStepDetailsSchema.infer

export const GoogleDatastoreAdminV1MigrationProgressEventSchema = type({
  'prepareStepDetails?': GoogleDatastoreAdminV1PrepareStepDetailsSchema.describe(
    'Details for the `PREPARE` step.',
  ),
  'redirectWritesStepDetails?': GoogleDatastoreAdminV1RedirectWritesStepDetailsSchema.describe(
    'Details for the `REDIRECT_WRITES` step.',
  ),
  'step?': type(
    "'MIGRATION_STEP_UNSPECIFIED' | 'PREPARE' | 'START' | 'APPLY_WRITES_SYNCHRONOUSLY' | 'COPY_AND_VERIFY' | 'REDIRECT_EVENTUALLY_CONSISTENT_READS' | 'REDIRECT_STRONGLY_CONSISTENT_READS' | 'REDIRECT_WRITES'",
  ).describe(
    'The step that is starting. An event with step set to `START` indicates that the migration has been reverted back to the initial pre-migration state.',
  ),
})
  .describe(
    'An event signifying the start of a new step in a [migration from Cloud Datastore to Cloud Firestore in Datastore mode](https://cloud.google.com/datastore/docs/upgrade-to-firestore).',
  )
  .configure({ ref: 'GoogleDatastoreAdminV1MigrationProgressEvent' })

export type GoogleDatastoreAdminV1MigrationProgressEvent =
  typeof GoogleDatastoreAdminV1MigrationProgressEventSchema.infer

export const GoogleDatastoreAdminV1MigrationStateEventSchema = type({
  'state?': type("'MIGRATION_STATE_UNSPECIFIED' | 'RUNNING' | 'PAUSED' | 'COMPLETE'").describe(
    'The new state of the migration.',
  ),
})
  .describe(
    'An event signifying a change in state of a [migration from Cloud Datastore to Cloud Firestore in Datastore mode](https://cloud.google.com/datastore/docs/upgrade-to-firestore).',
  )
  .configure({ ref: 'GoogleDatastoreAdminV1MigrationStateEvent' })

export type GoogleDatastoreAdminV1MigrationStateEvent =
  typeof GoogleDatastoreAdminV1MigrationStateEventSchema.infer

export const GoogleDatastoreAdminV1beta1CommonMetadataSchema = type({
  'endTime?': type('string').describe(
    'The time the operation ended, either successfully or otherwise.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'The client-assigned labels which were provided when the operation was created. May also include additional labels.',
  ),
  'operationType?': type(
    "'OPERATION_TYPE_UNSPECIFIED' | 'EXPORT_ENTITIES' | 'IMPORT_ENTITIES'",
  ).describe('The type of the operation. Can be used as a filter in ListOperationsRequest.'),
  'startTime?': type('string').describe('The time that work began on the operation.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'INITIALIZING' | 'PROCESSING' | 'CANCELLING' | 'FINALIZING' | 'SUCCESSFUL' | 'FAILED' | 'CANCELLED'",
  ).describe('The current state of the Operation.'),
})
  .describe('Metadata common to all Datastore Admin operations.')
  .configure({ ref: 'GoogleDatastoreAdminV1beta1CommonMetadata' })

export type GoogleDatastoreAdminV1beta1CommonMetadata =
  typeof GoogleDatastoreAdminV1beta1CommonMetadataSchema.infer

export const GoogleDatastoreAdminV1beta1EntityFilterSchema = type({
  'kinds?': type('string[]').describe('If empty, then this represents all kinds.'),
  'namespaceIds?': type('string[]').describe(
    "An empty list represents all namespaces. This is the preferred usage for projects that don't use namespaces. An empty string element represents the default namespace. This should be used if the project has data in non-default namespaces, but doesn't want to include them. Each namespace in this list must be unique.",
  ),
})
  .describe(
    "Identifies a subset of entities in a project. This is specified as combinations of kinds and namespaces (either or both of which may be all, as described in the following examples). Example usage: Entire project: kinds=[], namespace_ids=[] Kinds Foo and Bar in all namespaces: kinds=['Foo', 'Bar'], namespace_ids=[] Kinds Foo and Bar only in the default namespace: kinds=['Foo', 'Bar'], namespace_ids=[''] Kinds Foo and Bar in both the default and Baz namespaces: kinds=['Foo', 'Bar'], namespace_ids=['', 'Baz'] The entire Baz namespace: kinds=[], namespace_ids=['Baz']",
  )
  .configure({ ref: 'GoogleDatastoreAdminV1beta1EntityFilter' })

export type GoogleDatastoreAdminV1beta1EntityFilter =
  typeof GoogleDatastoreAdminV1beta1EntityFilterSchema.infer

export const GoogleDatastoreAdminV1beta1ProgressSchema = type({
  'workCompleted?': type('string').describe(
    'The amount of work that has been completed. Note that this may be greater than work_estimated.',
  ),
  'workEstimated?': type('string').describe(
    'An estimate of how much work needs to be performed. May be zero if the work estimate is unavailable.',
  ),
})
  .describe('Measures the progress of a particular metric.')
  .configure({ ref: 'GoogleDatastoreAdminV1beta1Progress' })

export type GoogleDatastoreAdminV1beta1Progress =
  typeof GoogleDatastoreAdminV1beta1ProgressSchema.infer

export const GoogleDatastoreAdminV1beta1ExportEntitiesMetadataSchema = type({
  'common?': GoogleDatastoreAdminV1beta1CommonMetadataSchema.describe(
    'Metadata common to all Datastore Admin operations.',
  ),
  'entityFilter?': GoogleDatastoreAdminV1beta1EntityFilterSchema.describe(
    'Description of which entities are being exported.',
  ),
  'outputUrlPrefix?': type('string').describe(
    'Location for the export metadata and data files. This will be the same value as the google.datastore.admin.v1beta1.ExportEntitiesRequest.output_url_prefix field. The final output location is provided in google.datastore.admin.v1beta1.ExportEntitiesResponse.output_url.',
  ),
  'progressBytes?': GoogleDatastoreAdminV1beta1ProgressSchema.describe(
    'An estimate of the number of bytes processed.',
  ),
  'progressEntities?': GoogleDatastoreAdminV1beta1ProgressSchema.describe(
    'An estimate of the number of entities processed.',
  ),
})
  .describe('Metadata for ExportEntities operations.')
  .configure({ ref: 'GoogleDatastoreAdminV1beta1ExportEntitiesMetadata' })

export type GoogleDatastoreAdminV1beta1ExportEntitiesMetadata =
  typeof GoogleDatastoreAdminV1beta1ExportEntitiesMetadataSchema.infer

export const GoogleDatastoreAdminV1beta1ExportEntitiesRequestSchema = type({
  'entityFilter?': GoogleDatastoreAdminV1beta1EntityFilterSchema.describe(
    'Description of what data from the project is included in the export.',
  ),
  'labels?': type({ '[string]': 'string' }).describe('Client-assigned labels.'),
  'outputUrlPrefix?': type('string').describe(
    'Location for the export metadata and data files. The full resource URL of the external storage location. Currently, only Google Cloud Storage is supported. So output_url_prefix should be of the form: `gs://BUCKET_NAME[/NAMESPACE_PATH]`, where `BUCKET_NAME` is the name of the Cloud Storage bucket and `NAMESPACE_PATH` is an optional Cloud Storage namespace path (this is not a Cloud Datastore namespace). For more information about Cloud Storage namespace paths, see [Object name considerations](https://cloud.google.com/storage/docs/naming#object-considerations). The resulting files will be nested deeper than the specified URL prefix. The final output URL will be provided in the google.datastore.admin.v1beta1.ExportEntitiesResponse.output_url field. That value should be used for subsequent ImportEntities operations. By nesting the data files deeper, the same Cloud Storage bucket can be used in multiple ExportEntities operations without conflict.',
  ),
})
  .describe('The request for google.datastore.admin.v1beta1.DatastoreAdmin.ExportEntities.')
  .configure({ ref: 'GoogleDatastoreAdminV1beta1ExportEntitiesRequest' })

export type GoogleDatastoreAdminV1beta1ExportEntitiesRequest =
  typeof GoogleDatastoreAdminV1beta1ExportEntitiesRequestSchema.infer

export const GoogleDatastoreAdminV1beta1ExportEntitiesResponseSchema = type({
  'outputUrl?': type('string').describe(
    'Location of the output metadata file. This can be used to begin an import into Cloud Datastore (this project or another project). See google.datastore.admin.v1beta1.ImportEntitiesRequest.input_url. Only present if the operation completed successfully.',
  ),
})
  .describe('The response for google.datastore.admin.v1beta1.DatastoreAdmin.ExportEntities.')
  .configure({ ref: 'GoogleDatastoreAdminV1beta1ExportEntitiesResponse' })

export type GoogleDatastoreAdminV1beta1ExportEntitiesResponse =
  typeof GoogleDatastoreAdminV1beta1ExportEntitiesResponseSchema.infer

export const GoogleDatastoreAdminV1beta1ImportEntitiesMetadataSchema = type({
  'common?': GoogleDatastoreAdminV1beta1CommonMetadataSchema.describe(
    'Metadata common to all Datastore Admin operations.',
  ),
  'entityFilter?': GoogleDatastoreAdminV1beta1EntityFilterSchema.describe(
    'Description of which entities are being imported.',
  ),
  'inputUrl?': type('string').describe(
    'The location of the import metadata file. This will be the same value as the google.datastore.admin.v1beta1.ExportEntitiesResponse.output_url field.',
  ),
  'progressBytes?': GoogleDatastoreAdminV1beta1ProgressSchema.describe(
    'An estimate of the number of bytes processed.',
  ),
  'progressEntities?': GoogleDatastoreAdminV1beta1ProgressSchema.describe(
    'An estimate of the number of entities processed.',
  ),
})
  .describe('Metadata for ImportEntities operations.')
  .configure({ ref: 'GoogleDatastoreAdminV1beta1ImportEntitiesMetadata' })

export type GoogleDatastoreAdminV1beta1ImportEntitiesMetadata =
  typeof GoogleDatastoreAdminV1beta1ImportEntitiesMetadataSchema.infer

export const GoogleDatastoreAdminV1beta1ImportEntitiesRequestSchema = type({
  'entityFilter?': GoogleDatastoreAdminV1beta1EntityFilterSchema.describe(
    'Optionally specify which kinds/namespaces are to be imported. If provided, the list must be a subset of the EntityFilter used in creating the export, otherwise a FAILED_PRECONDITION error will be returned. If no filter is specified then all entities from the export are imported.',
  ),
  'inputUrl?': type('string').describe(
    'The full resource URL of the external storage location. Currently, only Google Cloud Storage is supported. So input_url should be of the form: `gs://BUCKET_NAME[/NAMESPACE_PATH]/OVERALL_EXPORT_METADATA_FILE`, where `BUCKET_NAME` is the name of the Cloud Storage bucket, `NAMESPACE_PATH` is an optional Cloud Storage namespace path (this is not a Cloud Datastore namespace), and `OVERALL_EXPORT_METADATA_FILE` is the metadata file written by the ExportEntities operation. For more information about Cloud Storage namespace paths, see [Object name considerations](https://cloud.google.com/storage/docs/naming#object-considerations). For more information, see google.datastore.admin.v1beta1.ExportEntitiesResponse.output_url.',
  ),
  'labels?': type({ '[string]': 'string' }).describe('Client-assigned labels.'),
})
  .describe('The request for google.datastore.admin.v1beta1.DatastoreAdmin.ImportEntities.')
  .configure({ ref: 'GoogleDatastoreAdminV1beta1ImportEntitiesRequest' })

export type GoogleDatastoreAdminV1beta1ImportEntitiesRequest =
  typeof GoogleDatastoreAdminV1beta1ImportEntitiesRequestSchema.infer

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
    'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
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
