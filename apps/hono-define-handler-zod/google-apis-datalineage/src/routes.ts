import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleCloudDatacatalogLineageV1BatchSearchLinkProcessesRequestSchema = z
  .object({
    links: z
      .array(z.string())
      .meta({
        description:
          'Required. An array of links to check for their associated LineageProcesses. The maximum number of items in this array is 100. If the request contains more than 100 links, it returns the `INVALID_ARGUMENT` error. Format: `projects/{project}/locations/{location}/links/{link}`.',
      })
      .exactOptional(),
    pageSize: z
      .int32()
      .meta({
        description:
          'The maximum number of processes to return in a single page of the response. A page may contain fewer results than this value.',
      })
      .exactOptional(),
    pageToken: z
      .string()
      .meta({
        description:
          'The page token received from a previous `BatchSearchLinkProcesses` call. Use it to get the next page. When requesting subsequent pages of a response, remember that all parameters must match the values you provided in the original request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for BatchSearchLinkProcesses.' })

export type GoogleCloudDatacatalogLineageV1BatchSearchLinkProcessesRequest = z.infer<
  typeof GoogleCloudDatacatalogLineageV1BatchSearchLinkProcessesRequestSchema
>

export const GoogleCloudDatacatalogLineageV1ProcessLinkInfoSchema = z
  .object({
    endTime: z
      .string()
      .meta({ description: 'The end of the last event establishing this link-process tuple.' })
      .exactOptional(),
    link: z
      .string()
      .meta({
        description:
          'The name of the link in the format of `projects/{project}/locations/{location}/links/{link}`.',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'The start of the first event establishing this link-process tuple.' })
      .exactOptional(),
  })
  .meta({ description: 'Link details.' })

export type GoogleCloudDatacatalogLineageV1ProcessLinkInfo = z.infer<
  typeof GoogleCloudDatacatalogLineageV1ProcessLinkInfoSchema
>

export const GoogleCloudDatacatalogLineageV1ProcessLinksSchema = z
  .object({
    links: z
      .array(GoogleCloudDatacatalogLineageV1ProcessLinkInfoSchema)
      .meta({
        description:
          'An array containing link details objects of the links provided in the original request. A single process can result in creating multiple links. If any of the links you provide in the request are created by the same process, they all are included in this array.',
      })
      .exactOptional(),
    process: z
      .string()
      .meta({
        description:
          'The process name in the format of `projects/{project}/locations/{location}/processes/{process}`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Links associated with a specific process.' })

export type GoogleCloudDatacatalogLineageV1ProcessLinks = z.infer<
  typeof GoogleCloudDatacatalogLineageV1ProcessLinksSchema
>

export const GoogleCloudDatacatalogLineageV1BatchSearchLinkProcessesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'The token to specify as `page_token` in the subsequent call to get the next page. Omitted if there are no more pages in the response.',
      })
      .exactOptional(),
    processLinks: z
      .array(GoogleCloudDatacatalogLineageV1ProcessLinksSchema)
      .meta({ description: 'An array of processes associated with the specified links.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for BatchSearchLinkProcesses.' })

export type GoogleCloudDatacatalogLineageV1BatchSearchLinkProcessesResponse = z.infer<
  typeof GoogleCloudDatacatalogLineageV1BatchSearchLinkProcessesResponseSchema
>

export const GoogleCloudDatacatalogLineageV1EntityReferenceSchema = z
  .object({
    fullyQualifiedName: z
      .string()
      .meta({
        description:
          "Required. Fully Qualified Name of the entity. Useful for referencing entities that aren't represented as Google Cloud resources, for example, tables in Dataproc Metastore API. Examples: * `bigquery:dataset.project_id.dataset_id` * `bigquery:table.project_id.dataset_id.table_id` * `pubsub:project_id.topic_id` * `dataproc_metastore:projectId.locationId.instanceId.databaseId.tableId`",
      })
      .exactOptional(),
  })
  .meta({ description: 'The soft reference to everything you can attach a lineage event to.' })

export type GoogleCloudDatacatalogLineageV1EntityReference = z.infer<
  typeof GoogleCloudDatacatalogLineageV1EntityReferenceSchema
>

export const GoogleCloudDatacatalogLineageV1EventLinkSchema = z
  .object({
    source: GoogleCloudDatacatalogLineageV1EntityReferenceSchema.meta({
      description: 'Required. Reference to the source entity',
    }).exactOptional(),
    target: GoogleCloudDatacatalogLineageV1EntityReferenceSchema.meta({
      description: 'Required. Reference to the target entity',
    }).exactOptional(),
  })
  .meta({ description: 'A lineage between source and target entities.' })

export type GoogleCloudDatacatalogLineageV1EventLink = z.infer<
  typeof GoogleCloudDatacatalogLineageV1EventLinkSchema
>

export const GoogleCloudDatacatalogLineageV1LineageEventSchema = z
  .object({
    endTime: z
      .string()
      .meta({
        description:
          'Optional. The end of the transformation which resulted in this lineage event. For streaming scenarios, it should be the end of the period from which the lineage is being reported.',
      })
      .exactOptional(),
    links: z
      .array(GoogleCloudDatacatalogLineageV1EventLinkSchema)
      .meta({
        description: "Optional. List of source-target pairs. Can't contain more than 100 tuples.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the lineage event. Format: `projects/{project}/locations/{location}/processes/{process}/runs/{run}/lineageEvents/{lineage_event}`. Can be specified or auto-assigned. {lineage_event} must be not longer than 200 characters and only contain characters in a set: `a-zA-Z0-9_-:.`',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'Optional. The beginning of the transformation which resulted in this lineage event. For streaming scenarios, it should be the beginning of the period from which the lineage is being reported.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A lineage event represents an operation on assets. Within the operation, the data flows from the source to the target defined in the links field.',
  })

export type GoogleCloudDatacatalogLineageV1LineageEvent = z.infer<
  typeof GoogleCloudDatacatalogLineageV1LineageEventSchema
>

export const GoogleCloudDatacatalogLineageV1LinkSchema = z
  .object({
    endTime: z
      .string()
      .meta({ description: 'The end of the last event establishing this link.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Immutable. The name of the link. Format: `projects/{project}/locations/{location}/links/{link}`.',
        readOnly: true,
      })
      .exactOptional(),
    source: GoogleCloudDatacatalogLineageV1EntityReferenceSchema.meta({
      description: 'The pointer to the entity that is the **source** of this link.',
    }).exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'The start of the first event establishing this link.' })
      .exactOptional(),
    target: GoogleCloudDatacatalogLineageV1EntityReferenceSchema.meta({
      description: 'The pointer to the entity that is the **target** of this link.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Links represent the data flow between **source** (upstream) and **target** (downstream) assets in transformation pipelines. Links are created when LineageEvents record data transformation between related assets.',
  })

export type GoogleCloudDatacatalogLineageV1Link = z.infer<
  typeof GoogleCloudDatacatalogLineageV1LinkSchema
>

export const GoogleCloudDatacatalogLineageV1ListLineageEventsResponseSchema = z
  .object({
    lineageEvents: z
      .array(GoogleCloudDatacatalogLineageV1LineageEventSchema)
      .meta({ description: 'Lineage events from the specified project and location.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'The token to specify as `page_token` in the next call to get the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListLineageEvents.' })

export type GoogleCloudDatacatalogLineageV1ListLineageEventsResponse = z.infer<
  typeof GoogleCloudDatacatalogLineageV1ListLineageEventsResponseSchema
>

export const GoogleCloudDatacatalogLineageV1OriginSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'If the source_type isn\'t CUSTOM, the value of this field should be a Google Cloud resource name of the system, which reports lineage. The project and location parts of the resource name must match the project and location of the lineage resource being created. Examples: - `{source_type: COMPOSER, name: "projects/foo/locations/us/environments/bar"}` - `{source_type: BIGQUERY, name: "projects/foo/locations/eu"}` - `{source_type: CUSTOM, name: "myCustomIntegration"}`',
      })
      .exactOptional(),
    sourceType: z
      .enum([
        'SOURCE_TYPE_UNSPECIFIED',
        'CUSTOM',
        'BIGQUERY',
        'DATA_FUSION',
        'COMPOSER',
        'LOOKER_STUDIO',
        'DATAPROC',
      ])
      .meta({ description: 'Type of the source.' })
      .exactOptional(),
  })
  .meta({ description: 'Origin of a process.' })

export type GoogleCloudDatacatalogLineageV1Origin = z.infer<
  typeof GoogleCloudDatacatalogLineageV1OriginSchema
>

export const GoogleCloudDatacatalogLineageV1ProcessSchema = z
  .object({
    attributes: z
      .record(z.string(), z.any())
      .meta({
        description:
          'Optional. The attributes of the process. Should only be used for the purpose of non-semantic management (classifying, describing or labeling the process). Up to 100 attributes are allowed.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Optional. A human-readable name you can set to display in a user interface. Must be not longer than 200 characters and only contain UTF-8 letters or numbers, spaces or characters like `_-:&.`',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the lineage process. Format: `projects/{project}/locations/{location}/processes/{process}`. Can be specified or auto-assigned. {process} must be not longer than 200 characters and only contain characters in a set: `a-zA-Z0-9_-:.`',
      })
      .exactOptional(),
    origin: GoogleCloudDatacatalogLineageV1OriginSchema.meta({
      description: 'Optional. The origin of this process and its runs and lineage events.',
    }).exactOptional(),
  })
  .meta({ description: 'A process is the definition of a data transformation operation.' })

export type GoogleCloudDatacatalogLineageV1Process = z.infer<
  typeof GoogleCloudDatacatalogLineageV1ProcessSchema
>

export const GoogleCloudDatacatalogLineageV1ListProcessesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'The token to specify as `page_token` in the next call to get the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    processes: z
      .array(GoogleCloudDatacatalogLineageV1ProcessSchema)
      .meta({ description: 'The processes from the specified project and location.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListProcesses.' })

export type GoogleCloudDatacatalogLineageV1ListProcessesResponse = z.infer<
  typeof GoogleCloudDatacatalogLineageV1ListProcessesResponseSchema
>

export const GoogleCloudDatacatalogLineageV1RunSchema = z
  .object({
    attributes: z
      .record(z.string(), z.any())
      .meta({
        description:
          'Optional. The attributes of the run. Should only be used for the purpose of non-semantic management (classifying, describing or labeling the run). Up to 100 attributes are allowed.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Optional. A human-readable name you can set to display in a user interface. Must be not longer than 1024 characters and only contain UTF-8 letters or numbers, spaces or characters like `_-:&.`',
      })
      .exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'Optional. The timestamp of the end of the run.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the run. Format: `projects/{project}/locations/{location}/processes/{process}/runs/{run}`. Can be specified or auto-assigned. {run} must be not longer than 200 characters and only contain characters in a set: `a-zA-Z0-9_-:.`',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Required. The timestamp of the start of the run.' })
      .exactOptional(),
    state: z
      .enum(['UNKNOWN', 'STARTED', 'COMPLETED', 'FAILED', 'ABORTED'])
      .meta({ description: 'Required. The state of the run.' })
      .exactOptional(),
  })
  .meta({
    description: 'A lineage run represents an execution of a process that creates lineage events.',
  })

export type GoogleCloudDatacatalogLineageV1Run = z.infer<
  typeof GoogleCloudDatacatalogLineageV1RunSchema
>

export const GoogleCloudDatacatalogLineageV1ListRunsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'The token to specify as `page_token` in the next call to get the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    runs: z
      .array(GoogleCloudDatacatalogLineageV1RunSchema)
      .meta({ description: 'The runs from the specified project and location.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListRuns.' })

export type GoogleCloudDatacatalogLineageV1ListRunsResponse = z.infer<
  typeof GoogleCloudDatacatalogLineageV1ListRunsResponseSchema
>

export const GoogleCloudDatacatalogLineageV1OperationMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp of the operation submission to the server.',
        readOnly: true,
      })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp of the operation termination, regardless of its success. This field is unset if the operation is still ongoing.',
        readOnly: true,
      })
      .exactOptional(),
    operationType: z
      .enum(['TYPE_UNSPECIFIED', 'DELETE'])
      .meta({
        description: 'Output only. The type of the operation being performed.',
        readOnly: true,
      })
      .exactOptional(),
    resource: z
      .string()
      .meta({
        description:
          'Output only. The [relative name] (https://cloud.google.com//apis/design/resource_names#relative_resource_name) of the resource being operated on.',
        readOnly: true,
      })
      .exactOptional(),
    resourceUuid: z
      .string()
      .meta({
        description: 'Output only. The UUID of the resource being operated on.',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'SUCCEEDED', 'FAILED'])
      .meta({ description: 'Output only. The current operation state.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Metadata describing the operation.' })

export type GoogleCloudDatacatalogLineageV1OperationMetadata = z.infer<
  typeof GoogleCloudDatacatalogLineageV1OperationMetadataSchema
>

export const GoogleCloudDatacatalogLineageV1SearchLinksRequestSchema = z
  .object({
    pageSize: z
      .int32()
      .meta({
        description:
          'Optional. The maximum number of links to return in a single page of the response. A page may contain fewer links than this value. If unspecified, at most 10 links are returned. Maximum value is 100; values greater than 100 are reduced to 100.',
      })
      .exactOptional(),
    pageToken: z
      .string()
      .meta({
        description:
          'Optional. The page token received from a previous `SearchLinksRequest` call. Use it to get the next page. When requesting subsequent pages of a response, remember that all parameters must match the values you provided in the original request.',
      })
      .exactOptional(),
    source: GoogleCloudDatacatalogLineageV1EntityReferenceSchema.meta({
      description:
        'Optional. Send asset information in the **source** field to retrieve all links that lead from the specified asset to downstream assets.',
    }).exactOptional(),
    target: GoogleCloudDatacatalogLineageV1EntityReferenceSchema.meta({
      description:
        'Optional. Send asset information in the **target** field to retrieve all links that lead from upstream assets to the specified asset.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for SearchLinks.' })

export type GoogleCloudDatacatalogLineageV1SearchLinksRequest = z.infer<
  typeof GoogleCloudDatacatalogLineageV1SearchLinksRequestSchema
>

export const GoogleCloudDatacatalogLineageV1SearchLinksResponseSchema = z
  .object({
    links: z
      .array(GoogleCloudDatacatalogLineageV1LinkSchema)
      .meta({
        description:
          'The list of links for a given asset. Can be empty if the asset has no relations of requested type (source or target).',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'The token to specify as `page_token` in the subsequent call to get the next page. Omitted if there are no more pages in the response.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for SearchLinks.' })

export type GoogleCloudDatacatalogLineageV1SearchLinksResponse = z.infer<
  typeof GoogleCloudDatacatalogLineageV1SearchLinksResponseSchema
>

export const GoogleLongrunningCancelOperationRequestSchema = z
  .object({})
  .meta({ description: 'The request message for Operations.CancelOperation.' })

export type GoogleLongrunningCancelOperationRequest = z.infer<
  typeof GoogleLongrunningCancelOperationRequestSchema
>

export const GoogleRpcStatusSchema = z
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

export type GoogleRpcStatus = z.infer<typeof GoogleRpcStatusSchema>

export const GoogleLongrunningOperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: GoogleRpcStatusSchema.meta({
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

export const GoogleLongrunningListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(GoogleLongrunningOperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type GoogleLongrunningListOperationsResponse = z.infer<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type GoogleProtobufEmpty = z.infer<typeof GoogleProtobufEmptySchema>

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
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1NameHandler = defineHandler({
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
  response: GoogleCloudDatacatalogLineageV1LineageEventSchema,
})

export const deleteV1NameHandler = defineHandler({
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
    allowMissing: z.stringbool().exactOptional(),
  }),
  response: GoogleProtobufEmptySchema,
})

export const patchV1NameHandler = defineHandler({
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
    allowMissing: z.stringbool().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: GoogleCloudDatacatalogLineageV1RunSchema,
  response: GoogleCloudDatacatalogLineageV1RunSchema,
})

export const getV1NameOperationsHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleLongrunningListOperationsResponseSchema,
})

export const postV1NameCancelHandler = defineHandler({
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
  json: GoogleLongrunningCancelOperationRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const getV1ParentLineageEventsHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudDatacatalogLineageV1ListLineageEventsResponseSchema,
})

export const postV1ParentLineageEventsHandler = defineHandler({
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
    requestId: z.string().exactOptional(),
  }),
  json: GoogleCloudDatacatalogLineageV1LineageEventSchema,
  response: GoogleCloudDatacatalogLineageV1LineageEventSchema,
})

export const getV1ParentProcessesHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudDatacatalogLineageV1ListProcessesResponseSchema,
})

export const postV1ParentProcessesHandler = defineHandler({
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
    requestId: z.string().exactOptional(),
  }),
  json: GoogleCloudDatacatalogLineageV1ProcessSchema,
  response: GoogleCloudDatacatalogLineageV1ProcessSchema,
})

export const getV1ParentRunsHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudDatacatalogLineageV1ListRunsResponseSchema,
})

export const postV1ParentRunsHandler = defineHandler({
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
    requestId: z.string().exactOptional(),
  }),
  json: GoogleCloudDatacatalogLineageV1RunSchema,
  response: GoogleCloudDatacatalogLineageV1RunSchema,
})

export const postV1ParentBatchSearchLinkProcessesHandler = defineHandler({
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
  json: GoogleCloudDatacatalogLineageV1BatchSearchLinkProcessesRequestSchema,
  response: GoogleCloudDatacatalogLineageV1BatchSearchLinkProcessesResponseSchema,
})

export const postV1ParentSearchLinksHandler = defineHandler({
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
  json: GoogleCloudDatacatalogLineageV1SearchLinksRequestSchema,
  response: GoogleCloudDatacatalogLineageV1SearchLinksResponseSchema,
})
