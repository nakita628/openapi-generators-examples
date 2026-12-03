import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleDatastoreAdminV1CommonMetadataSchema = z
  .object({
    endTime: z
      .string()
      .meta({ description: 'The time the operation ended, either successfully or otherwise.' })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The client-assigned labels which were provided when the operation was created. May also include additional labels.',
      })
      .exactOptional(),
    operationType: z
      .enum([
        'OPERATION_TYPE_UNSPECIFIED',
        'EXPORT_ENTITIES',
        'IMPORT_ENTITIES',
        'CREATE_INDEX',
        'DELETE_INDEX',
      ])
      .meta({
        description: 'The type of the operation. Can be used as a filter in ListOperationsRequest.',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'The time that work began on the operation.' })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'INITIALIZING',
        'PROCESSING',
        'CANCELLING',
        'FINALIZING',
        'SUCCESSFUL',
        'FAILED',
        'CANCELLED',
      ])
      .meta({ description: 'The current state of the Operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata common to all Datastore Admin operations.' })

export type GoogleDatastoreAdminV1CommonMetadata = z.infer<
  typeof GoogleDatastoreAdminV1CommonMetadataSchema
>

export const GoogleDatastoreAdminV1DatastoreFirestoreMigrationMetadataSchema = z
  .object({
    migrationState: z
      .enum(['MIGRATION_STATE_UNSPECIFIED', 'RUNNING', 'PAUSED', 'COMPLETE'])
      .meta({
        description:
          'The current state of migration from Cloud Datastore to Cloud Firestore in Datastore mode.',
      })
      .exactOptional(),
    migrationStep: z
      .enum([
        'MIGRATION_STEP_UNSPECIFIED',
        'PREPARE',
        'START',
        'APPLY_WRITES_SYNCHRONOUSLY',
        'COPY_AND_VERIFY',
        'REDIRECT_EVENTUALLY_CONSISTENT_READS',
        'REDIRECT_STRONGLY_CONSISTENT_READS',
        'REDIRECT_WRITES',
      ])
      .meta({
        description:
          'The current step of migration from Cloud Datastore to Cloud Firestore in Datastore mode.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata for Datastore to Firestore migration operations. The DatastoreFirestoreMigration operation is not started by the end-user via an explicit "creation" method. This is an intentional deviation from the LRO design pattern. This singleton resource can be accessed at: "projects/{project_id}/operations/datastore-firestore-migration"',
  })

export type GoogleDatastoreAdminV1DatastoreFirestoreMigrationMetadata = z.infer<
  typeof GoogleDatastoreAdminV1DatastoreFirestoreMigrationMetadataSchema
>

export const GoogleDatastoreAdminV1EntityFilterSchema = z
  .object({
    kinds: z
      .array(z.string())
      .meta({ description: 'If empty, then this represents all kinds.' })
      .exactOptional(),
    namespaceIds: z
      .array(z.string())
      .meta({
        description:
          "An empty list represents all namespaces. This is the preferred usage for projects that don't use namespaces. An empty string element represents the default namespace. This should be used if the project has data in non-default namespaces, but doesn't want to include them. Each namespace in this list must be unique.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Identifies a subset of entities in a project. This is specified as combinations of kinds and namespaces (either or both of which may be all, as described in the following examples). Example usage: Entire project: kinds=[], namespace_ids=[] Kinds Foo and Bar in all namespaces: kinds=['Foo', 'Bar'], namespace_ids=[] Kinds Foo and Bar only in the default namespace: kinds=['Foo', 'Bar'], namespace_ids=[''] Kinds Foo and Bar in both the default and Baz namespaces: kinds=['Foo', 'Bar'], namespace_ids=['', 'Baz'] The entire Baz namespace: kinds=[], namespace_ids=['Baz']",
  })

export type GoogleDatastoreAdminV1EntityFilter = z.infer<
  typeof GoogleDatastoreAdminV1EntityFilterSchema
>

export const GoogleDatastoreAdminV1ProgressSchema = z
  .object({
    workCompleted: z
      .string()
      .meta({
        description:
          'The amount of work that has been completed. Note that this may be greater than work_estimated.',
      })
      .exactOptional(),
    workEstimated: z
      .string()
      .meta({
        description:
          'An estimate of how much work needs to be performed. May be zero if the work estimate is unavailable.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Measures the progress of a particular metric.' })

export type GoogleDatastoreAdminV1Progress = z.infer<typeof GoogleDatastoreAdminV1ProgressSchema>

export const GoogleDatastoreAdminV1ExportEntitiesMetadataSchema = z
  .object({
    common: GoogleDatastoreAdminV1CommonMetadataSchema.meta({
      description: 'Metadata common to all Datastore Admin operations.',
    }).exactOptional(),
    entityFilter: GoogleDatastoreAdminV1EntityFilterSchema.meta({
      description: 'Description of which entities are being exported.',
    }).exactOptional(),
    outputUrlPrefix: z
      .string()
      .meta({
        description:
          'Location for the export metadata and data files. This will be the same value as the google.datastore.admin.v1.ExportEntitiesRequest.output_url_prefix field. The final output location is provided in google.datastore.admin.v1.ExportEntitiesResponse.output_url.',
      })
      .exactOptional(),
    progressBytes: GoogleDatastoreAdminV1ProgressSchema.meta({
      description: 'An estimate of the number of bytes processed.',
    }).exactOptional(),
    progressEntities: GoogleDatastoreAdminV1ProgressSchema.meta({
      description: 'An estimate of the number of entities processed.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata for ExportEntities operations.' })

export type GoogleDatastoreAdminV1ExportEntitiesMetadata = z.infer<
  typeof GoogleDatastoreAdminV1ExportEntitiesMetadataSchema
>

export const GoogleDatastoreAdminV1ExportEntitiesResponseSchema = z
  .object({
    outputUrl: z
      .string()
      .meta({
        description:
          'Location of the output metadata file. This can be used to begin an import into Cloud Datastore (this project or another project). See google.datastore.admin.v1.ImportEntitiesRequest.input_url. Only present if the operation completed successfully.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'The response for google.datastore.admin.v1.DatastoreAdmin.ExportEntities.',
  })

export type GoogleDatastoreAdminV1ExportEntitiesResponse = z.infer<
  typeof GoogleDatastoreAdminV1ExportEntitiesResponseSchema
>

export const GoogleDatastoreAdminV1ImportEntitiesMetadataSchema = z
  .object({
    common: GoogleDatastoreAdminV1CommonMetadataSchema.meta({
      description: 'Metadata common to all Datastore Admin operations.',
    }).exactOptional(),
    entityFilter: GoogleDatastoreAdminV1EntityFilterSchema.meta({
      description: 'Description of which entities are being imported.',
    }).exactOptional(),
    inputUrl: z
      .string()
      .meta({
        description:
          'The location of the import metadata file. This will be the same value as the google.datastore.admin.v1.ExportEntitiesResponse.output_url field.',
      })
      .exactOptional(),
    progressBytes: GoogleDatastoreAdminV1ProgressSchema.meta({
      description: 'An estimate of the number of bytes processed.',
    }).exactOptional(),
    progressEntities: GoogleDatastoreAdminV1ProgressSchema.meta({
      description: 'An estimate of the number of entities processed.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata for ImportEntities operations.' })

export type GoogleDatastoreAdminV1ImportEntitiesMetadata = z.infer<
  typeof GoogleDatastoreAdminV1ImportEntitiesMetadataSchema
>

export const GoogleDatastoreAdminV1IndexOperationMetadataSchema = z
  .object({
    common: GoogleDatastoreAdminV1CommonMetadataSchema.meta({
      description: 'Metadata common to all Datastore Admin operations.',
    }).exactOptional(),
    indexId: z
      .string()
      .meta({ description: 'The index resource ID that this operation is acting on.' })
      .exactOptional(),
    progressEntities: GoogleDatastoreAdminV1ProgressSchema.meta({
      description: 'An estimate of the number of entities processed.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata for Index operations.' })

export type GoogleDatastoreAdminV1IndexOperationMetadata = z.infer<
  typeof GoogleDatastoreAdminV1IndexOperationMetadataSchema
>

export const GoogleDatastoreAdminV1PrepareStepDetailsSchema = z
  .object({
    concurrencyMode: z
      .enum([
        'CONCURRENCY_MODE_UNSPECIFIED',
        'PESSIMISTIC',
        'OPTIMISTIC',
        'OPTIMISTIC_WITH_ENTITY_GROUPS',
      ])
      .meta({
        description:
          'The concurrency mode this database will use when it reaches the `REDIRECT_WRITES` step.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details for the `PREPARE` step.' })

export type GoogleDatastoreAdminV1PrepareStepDetails = z.infer<
  typeof GoogleDatastoreAdminV1PrepareStepDetailsSchema
>

export const GoogleDatastoreAdminV1RedirectWritesStepDetailsSchema = z
  .object({
    concurrencyMode: z
      .enum([
        'CONCURRENCY_MODE_UNSPECIFIED',
        'PESSIMISTIC',
        'OPTIMISTIC',
        'OPTIMISTIC_WITH_ENTITY_GROUPS',
      ])
      .meta({ description: 'Ths concurrency mode for this database.' })
      .exactOptional(),
  })
  .meta({ description: 'Details for the `REDIRECT_WRITES` step.' })

export type GoogleDatastoreAdminV1RedirectWritesStepDetails = z.infer<
  typeof GoogleDatastoreAdminV1RedirectWritesStepDetailsSchema
>

export const GoogleDatastoreAdminV1MigrationProgressEventSchema = z
  .object({
    prepareStepDetails: GoogleDatastoreAdminV1PrepareStepDetailsSchema.meta({
      description: 'Details for the `PREPARE` step.',
    }).exactOptional(),
    redirectWritesStepDetails: GoogleDatastoreAdminV1RedirectWritesStepDetailsSchema.meta({
      description: 'Details for the `REDIRECT_WRITES` step.',
    }).exactOptional(),
    step: z
      .enum([
        'MIGRATION_STEP_UNSPECIFIED',
        'PREPARE',
        'START',
        'APPLY_WRITES_SYNCHRONOUSLY',
        'COPY_AND_VERIFY',
        'REDIRECT_EVENTUALLY_CONSISTENT_READS',
        'REDIRECT_STRONGLY_CONSISTENT_READS',
        'REDIRECT_WRITES',
      ])
      .meta({
        description:
          'The step that is starting. An event with step set to `START` indicates that the migration has been reverted back to the initial pre-migration state.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An event signifying the start of a new step in a [migration from Cloud Datastore to Cloud Firestore in Datastore mode](https://cloud.google.com/datastore/docs/upgrade-to-firestore).',
  })

export type GoogleDatastoreAdminV1MigrationProgressEvent = z.infer<
  typeof GoogleDatastoreAdminV1MigrationProgressEventSchema
>

export const GoogleDatastoreAdminV1MigrationStateEventSchema = z
  .object({
    state: z
      .enum(['MIGRATION_STATE_UNSPECIFIED', 'RUNNING', 'PAUSED', 'COMPLETE'])
      .meta({ description: 'The new state of the migration.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An event signifying a change in state of a [migration from Cloud Datastore to Cloud Firestore in Datastore mode](https://cloud.google.com/datastore/docs/upgrade-to-firestore).',
  })

export type GoogleDatastoreAdminV1MigrationStateEvent = z.infer<
  typeof GoogleDatastoreAdminV1MigrationStateEventSchema
>

export const GoogleDatastoreAdminV1beta1CommonMetadataSchema = z
  .object({
    endTime: z
      .string()
      .meta({ description: 'The time the operation ended, either successfully or otherwise.' })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The client-assigned labels which were provided when the operation was created. May also include additional labels.',
      })
      .exactOptional(),
    operationType: z
      .enum(['OPERATION_TYPE_UNSPECIFIED', 'EXPORT_ENTITIES', 'IMPORT_ENTITIES'])
      .meta({
        description: 'The type of the operation. Can be used as a filter in ListOperationsRequest.',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'The time that work began on the operation.' })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'INITIALIZING',
        'PROCESSING',
        'CANCELLING',
        'FINALIZING',
        'SUCCESSFUL',
        'FAILED',
        'CANCELLED',
      ])
      .meta({ description: 'The current state of the Operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata common to all Datastore Admin operations.' })

export type GoogleDatastoreAdminV1beta1CommonMetadata = z.infer<
  typeof GoogleDatastoreAdminV1beta1CommonMetadataSchema
>

export const GoogleDatastoreAdminV1beta1EntityFilterSchema = z
  .object({
    kinds: z
      .array(z.string())
      .meta({ description: 'If empty, then this represents all kinds.' })
      .exactOptional(),
    namespaceIds: z
      .array(z.string())
      .meta({
        description:
          "An empty list represents all namespaces. This is the preferred usage for projects that don't use namespaces. An empty string element represents the default namespace. This should be used if the project has data in non-default namespaces, but doesn't want to include them. Each namespace in this list must be unique.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Identifies a subset of entities in a project. This is specified as combinations of kinds and namespaces (either or both of which may be all, as described in the following examples). Example usage: Entire project: kinds=[], namespace_ids=[] Kinds Foo and Bar in all namespaces: kinds=['Foo', 'Bar'], namespace_ids=[] Kinds Foo and Bar only in the default namespace: kinds=['Foo', 'Bar'], namespace_ids=[''] Kinds Foo and Bar in both the default and Baz namespaces: kinds=['Foo', 'Bar'], namespace_ids=['', 'Baz'] The entire Baz namespace: kinds=[], namespace_ids=['Baz']",
  })

export type GoogleDatastoreAdminV1beta1EntityFilter = z.infer<
  typeof GoogleDatastoreAdminV1beta1EntityFilterSchema
>

export const GoogleDatastoreAdminV1beta1ProgressSchema = z
  .object({
    workCompleted: z
      .string()
      .meta({
        description:
          'The amount of work that has been completed. Note that this may be greater than work_estimated.',
      })
      .exactOptional(),
    workEstimated: z
      .string()
      .meta({
        description:
          'An estimate of how much work needs to be performed. May be zero if the work estimate is unavailable.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Measures the progress of a particular metric.' })

export type GoogleDatastoreAdminV1beta1Progress = z.infer<
  typeof GoogleDatastoreAdminV1beta1ProgressSchema
>

export const GoogleDatastoreAdminV1beta1ExportEntitiesMetadataSchema = z
  .object({
    common: GoogleDatastoreAdminV1beta1CommonMetadataSchema.meta({
      description: 'Metadata common to all Datastore Admin operations.',
    }).exactOptional(),
    entityFilter: GoogleDatastoreAdminV1beta1EntityFilterSchema.meta({
      description: 'Description of which entities are being exported.',
    }).exactOptional(),
    outputUrlPrefix: z
      .string()
      .meta({
        description:
          'Location for the export metadata and data files. This will be the same value as the google.datastore.admin.v1beta1.ExportEntitiesRequest.output_url_prefix field. The final output location is provided in google.datastore.admin.v1beta1.ExportEntitiesResponse.output_url.',
      })
      .exactOptional(),
    progressBytes: GoogleDatastoreAdminV1beta1ProgressSchema.meta({
      description: 'An estimate of the number of bytes processed.',
    }).exactOptional(),
    progressEntities: GoogleDatastoreAdminV1beta1ProgressSchema.meta({
      description: 'An estimate of the number of entities processed.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata for ExportEntities operations.' })

export type GoogleDatastoreAdminV1beta1ExportEntitiesMetadata = z.infer<
  typeof GoogleDatastoreAdminV1beta1ExportEntitiesMetadataSchema
>

export const GoogleDatastoreAdminV1beta1ExportEntitiesRequestSchema = z
  .object({
    entityFilter: GoogleDatastoreAdminV1beta1EntityFilterSchema.meta({
      description: 'Description of what data from the project is included in the export.',
    }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Client-assigned labels.' })
      .exactOptional(),
    outputUrlPrefix: z
      .string()
      .meta({
        description:
          'Location for the export metadata and data files. The full resource URL of the external storage location. Currently, only Google Cloud Storage is supported. So output_url_prefix should be of the form: `gs://BUCKET_NAME[/NAMESPACE_PATH]`, where `BUCKET_NAME` is the name of the Cloud Storage bucket and `NAMESPACE_PATH` is an optional Cloud Storage namespace path (this is not a Cloud Datastore namespace). For more information about Cloud Storage namespace paths, see [Object name considerations](https://cloud.google.com/storage/docs/naming#object-considerations). The resulting files will be nested deeper than the specified URL prefix. The final output URL will be provided in the google.datastore.admin.v1beta1.ExportEntitiesResponse.output_url field. That value should be used for subsequent ImportEntities operations. By nesting the data files deeper, the same Cloud Storage bucket can be used in multiple ExportEntities operations without conflict.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'The request for google.datastore.admin.v1beta1.DatastoreAdmin.ExportEntities.',
  })

export type GoogleDatastoreAdminV1beta1ExportEntitiesRequest = z.infer<
  typeof GoogleDatastoreAdminV1beta1ExportEntitiesRequestSchema
>

export const GoogleDatastoreAdminV1beta1ExportEntitiesResponseSchema = z
  .object({
    outputUrl: z
      .string()
      .meta({
        description:
          'Location of the output metadata file. This can be used to begin an import into Cloud Datastore (this project or another project). See google.datastore.admin.v1beta1.ImportEntitiesRequest.input_url. Only present if the operation completed successfully.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'The response for google.datastore.admin.v1beta1.DatastoreAdmin.ExportEntities.',
  })

export type GoogleDatastoreAdminV1beta1ExportEntitiesResponse = z.infer<
  typeof GoogleDatastoreAdminV1beta1ExportEntitiesResponseSchema
>

export const GoogleDatastoreAdminV1beta1ImportEntitiesMetadataSchema = z
  .object({
    common: GoogleDatastoreAdminV1beta1CommonMetadataSchema.meta({
      description: 'Metadata common to all Datastore Admin operations.',
    }).exactOptional(),
    entityFilter: GoogleDatastoreAdminV1beta1EntityFilterSchema.meta({
      description: 'Description of which entities are being imported.',
    }).exactOptional(),
    inputUrl: z
      .string()
      .meta({
        description:
          'The location of the import metadata file. This will be the same value as the google.datastore.admin.v1beta1.ExportEntitiesResponse.output_url field.',
      })
      .exactOptional(),
    progressBytes: GoogleDatastoreAdminV1beta1ProgressSchema.meta({
      description: 'An estimate of the number of bytes processed.',
    }).exactOptional(),
    progressEntities: GoogleDatastoreAdminV1beta1ProgressSchema.meta({
      description: 'An estimate of the number of entities processed.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata for ImportEntities operations.' })

export type GoogleDatastoreAdminV1beta1ImportEntitiesMetadata = z.infer<
  typeof GoogleDatastoreAdminV1beta1ImportEntitiesMetadataSchema
>

export const GoogleDatastoreAdminV1beta1ImportEntitiesRequestSchema = z
  .object({
    entityFilter: GoogleDatastoreAdminV1beta1EntityFilterSchema.meta({
      description:
        'Optionally specify which kinds/namespaces are to be imported. If provided, the list must be a subset of the EntityFilter used in creating the export, otherwise a FAILED_PRECONDITION error will be returned. If no filter is specified then all entities from the export are imported.',
    }).exactOptional(),
    inputUrl: z
      .string()
      .meta({
        description:
          'The full resource URL of the external storage location. Currently, only Google Cloud Storage is supported. So input_url should be of the form: `gs://BUCKET_NAME[/NAMESPACE_PATH]/OVERALL_EXPORT_METADATA_FILE`, where `BUCKET_NAME` is the name of the Cloud Storage bucket, `NAMESPACE_PATH` is an optional Cloud Storage namespace path (this is not a Cloud Datastore namespace), and `OVERALL_EXPORT_METADATA_FILE` is the metadata file written by the ExportEntities operation. For more information about Cloud Storage namespace paths, see [Object name considerations](https://cloud.google.com/storage/docs/naming#object-considerations). For more information, see google.datastore.admin.v1beta1.ExportEntitiesResponse.output_url.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Client-assigned labels.' })
      .exactOptional(),
  })
  .meta({
    description: 'The request for google.datastore.admin.v1beta1.DatastoreAdmin.ImportEntities.',
  })

export type GoogleDatastoreAdminV1beta1ImportEntitiesRequest = z.infer<
  typeof GoogleDatastoreAdminV1beta1ImportEntitiesRequestSchema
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
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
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

export const postV1beta1ProjectsProjectIdExportHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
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
  json: GoogleDatastoreAdminV1beta1ExportEntitiesRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1beta1ProjectsProjectIdImportHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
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
  json: GoogleDatastoreAdminV1beta1ImportEntitiesRequestSchema,
  response: GoogleLongrunningOperationSchema,
})
