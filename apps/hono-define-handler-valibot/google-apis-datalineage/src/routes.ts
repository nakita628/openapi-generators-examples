import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GoogleCloudDatacatalogLineageV1BatchSearchLinkProcessesRequestSchema = v.pipe(
  v.partial(
    v.object({
      links: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. An array of links to check for their associated LineageProcesses. The maximum number of items in this array is 100. If the request contains more than 100 links, it returns the `INVALID_ARGUMENT` error. Format: `projects/{project}/locations/{location}/links/{link}`.',
        ),
      ),
      pageSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of processes to return in a single page of the response. A page may contain fewer results than this value.',
        ),
      ),
      pageToken: v.pipe(
        v.string(),
        v.description(
          'The page token received from a previous `BatchSearchLinkProcesses` call. Use it to get the next page. When requesting subsequent pages of a response, remember that all parameters must match the values you provided in the original request.',
        ),
      ),
    }),
  ),
  v.description('Request message for BatchSearchLinkProcesses.'),
)

export type GoogleCloudDatacatalogLineageV1BatchSearchLinkProcessesRequest = v.InferOutput<
  typeof GoogleCloudDatacatalogLineageV1BatchSearchLinkProcessesRequestSchema
>

export const GoogleCloudDatacatalogLineageV1ProcessLinkInfoSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description('The end of the last event establishing this link-process tuple.'),
      ),
      link: v.pipe(
        v.string(),
        v.description(
          'The name of the link in the format of `projects/{project}/locations/{location}/links/{link}`.',
        ),
      ),
      startTime: v.pipe(
        v.string(),
        v.description('The start of the first event establishing this link-process tuple.'),
      ),
    }),
  ),
  v.description('Link details.'),
)

export type GoogleCloudDatacatalogLineageV1ProcessLinkInfo = v.InferOutput<
  typeof GoogleCloudDatacatalogLineageV1ProcessLinkInfoSchema
>

export const GoogleCloudDatacatalogLineageV1ProcessLinksSchema = v.pipe(
  v.partial(
    v.object({
      links: v.pipe(
        v.array(GoogleCloudDatacatalogLineageV1ProcessLinkInfoSchema),
        v.description(
          'An array containing link details objects of the links provided in the original request. A single process can result in creating multiple links. If any of the links you provide in the request are created by the same process, they all are included in this array.',
        ),
      ),
      process: v.pipe(
        v.string(),
        v.description(
          'The process name in the format of `projects/{project}/locations/{location}/processes/{process}`.',
        ),
      ),
    }),
  ),
  v.description('Links associated with a specific process.'),
)

export type GoogleCloudDatacatalogLineageV1ProcessLinks = v.InferOutput<
  typeof GoogleCloudDatacatalogLineageV1ProcessLinksSchema
>

export const GoogleCloudDatacatalogLineageV1BatchSearchLinkProcessesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'The token to specify as `page_token` in the subsequent call to get the next page. Omitted if there are no more pages in the response.',
        ),
      ),
      processLinks: v.pipe(
        v.array(GoogleCloudDatacatalogLineageV1ProcessLinksSchema),
        v.description('An array of processes associated with the specified links.'),
      ),
    }),
  ),
  v.description('Response message for BatchSearchLinkProcesses.'),
)

export type GoogleCloudDatacatalogLineageV1BatchSearchLinkProcessesResponse = v.InferOutput<
  typeof GoogleCloudDatacatalogLineageV1BatchSearchLinkProcessesResponseSchema
>

export const GoogleCloudDatacatalogLineageV1EntityReferenceSchema = v.pipe(
  v.partial(
    v.object({
      fullyQualifiedName: v.pipe(
        v.string(),
        v.description(
          "Required. Fully Qualified Name of the entity. Useful for referencing entities that aren't represented as Google Cloud resources, for example, tables in Dataproc Metastore API. Examples: * `bigquery:dataset.project_id.dataset_id` * `bigquery:table.project_id.dataset_id.table_id` * `pubsub:project_id.topic_id` * `dataproc_metastore:projectId.locationId.instanceId.databaseId.tableId`",
        ),
      ),
    }),
  ),
  v.description('The soft reference to everything you can attach a lineage event to.'),
)

export type GoogleCloudDatacatalogLineageV1EntityReference = v.InferOutput<
  typeof GoogleCloudDatacatalogLineageV1EntityReferenceSchema
>

export const GoogleCloudDatacatalogLineageV1EventLinkSchema = v.pipe(
  v.partial(
    v.object({
      source: v.pipe(
        GoogleCloudDatacatalogLineageV1EntityReferenceSchema,
        v.description('Required. Reference to the source entity'),
      ),
      target: v.pipe(
        GoogleCloudDatacatalogLineageV1EntityReferenceSchema,
        v.description('Required. Reference to the target entity'),
      ),
    }),
  ),
  v.description('A lineage between source and target entities.'),
)

export type GoogleCloudDatacatalogLineageV1EventLink = v.InferOutput<
  typeof GoogleCloudDatacatalogLineageV1EventLinkSchema
>

export const GoogleCloudDatacatalogLineageV1LineageEventSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description(
          'Optional. The end of the transformation which resulted in this lineage event. For streaming scenarios, it should be the end of the period from which the lineage is being reported.',
        ),
      ),
      links: v.pipe(
        v.array(GoogleCloudDatacatalogLineageV1EventLinkSchema),
        v.description("Optional. List of source-target pairs. Can't contain more than 100 tuples."),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Immutable. The resource name of the lineage event. Format: `projects/{project}/locations/{location}/processes/{process}/runs/{run}/lineageEvents/{lineage_event}`. Can be specified or auto-assigned. {lineage_event} must be not longer than 200 characters and only contain characters in a set: `a-zA-Z0-9_-:.`',
        ),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          'Optional. The beginning of the transformation which resulted in this lineage event. For streaming scenarios, it should be the beginning of the period from which the lineage is being reported.',
        ),
      ),
    }),
  ),
  v.description(
    'A lineage event represents an operation on assets. Within the operation, the data flows from the source to the target defined in the links field.',
  ),
)

export type GoogleCloudDatacatalogLineageV1LineageEvent = v.InferOutput<
  typeof GoogleCloudDatacatalogLineageV1LineageEventSchema
>

export const GoogleCloudDatacatalogLineageV1LinkSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description('The end of the last event establishing this link.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Immutable. The name of the link. Format: `projects/{project}/locations/{location}/links/{link}`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      source: v.pipe(
        GoogleCloudDatacatalogLineageV1EntityReferenceSchema,
        v.description('The pointer to the entity that is the **source** of this link.'),
      ),
      startTime: v.pipe(
        v.string(),
        v.description('The start of the first event establishing this link.'),
      ),
      target: v.pipe(
        GoogleCloudDatacatalogLineageV1EntityReferenceSchema,
        v.description('The pointer to the entity that is the **target** of this link.'),
      ),
    }),
  ),
  v.description(
    'Links represent the data flow between **source** (upstream) and **target** (downstream) assets in transformation pipelines. Links are created when LineageEvents record data transformation between related assets.',
  ),
)

export type GoogleCloudDatacatalogLineageV1Link = v.InferOutput<
  typeof GoogleCloudDatacatalogLineageV1LinkSchema
>

export const GoogleCloudDatacatalogLineageV1ListLineageEventsResponseSchema = v.pipe(
  v.partial(
    v.object({
      lineageEvents: v.pipe(
        v.array(GoogleCloudDatacatalogLineageV1LineageEventSchema),
        v.description('Lineage events from the specified project and location.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'The token to specify as `page_token` in the next call to get the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListLineageEvents.'),
)

export type GoogleCloudDatacatalogLineageV1ListLineageEventsResponse = v.InferOutput<
  typeof GoogleCloudDatacatalogLineageV1ListLineageEventsResponseSchema
>

export const GoogleCloudDatacatalogLineageV1OriginSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'If the source_type isn\'t CUSTOM, the value of this field should be a Google Cloud resource name of the system, which reports lineage. The project and location parts of the resource name must match the project and location of the lineage resource being created. Examples: - `{source_type: COMPOSER, name: "projects/foo/locations/us/environments/bar"}` - `{source_type: BIGQUERY, name: "projects/foo/locations/eu"}` - `{source_type: CUSTOM, name: "myCustomIntegration"}`',
        ),
      ),
      sourceType: v.pipe(
        v.picklist([
          'SOURCE_TYPE_UNSPECIFIED',
          'CUSTOM',
          'BIGQUERY',
          'DATA_FUSION',
          'COMPOSER',
          'LOOKER_STUDIO',
          'DATAPROC',
        ]),
        v.description('Type of the source.'),
      ),
    }),
  ),
  v.description('Origin of a process.'),
)

export type GoogleCloudDatacatalogLineageV1Origin = v.InferOutput<
  typeof GoogleCloudDatacatalogLineageV1OriginSchema
>

export const GoogleCloudDatacatalogLineageV1ProcessSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          'Optional. The attributes of the process. Should only be used for the purpose of non-semantic management (classifying, describing or labeling the process). Up to 100 attributes are allowed.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Optional. A human-readable name you can set to display in a user interface. Must be not longer than 200 characters and only contain UTF-8 letters or numbers, spaces or characters like `_-:&.`',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Immutable. The resource name of the lineage process. Format: `projects/{project}/locations/{location}/processes/{process}`. Can be specified or auto-assigned. {process} must be not longer than 200 characters and only contain characters in a set: `a-zA-Z0-9_-:.`',
        ),
      ),
      origin: v.pipe(
        GoogleCloudDatacatalogLineageV1OriginSchema,
        v.description('Optional. The origin of this process and its runs and lineage events.'),
      ),
    }),
  ),
  v.description('A process is the definition of a data transformation operation.'),
)

export type GoogleCloudDatacatalogLineageV1Process = v.InferOutput<
  typeof GoogleCloudDatacatalogLineageV1ProcessSchema
>

export const GoogleCloudDatacatalogLineageV1ListProcessesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'The token to specify as `page_token` in the next call to get the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      processes: v.pipe(
        v.array(GoogleCloudDatacatalogLineageV1ProcessSchema),
        v.description('The processes from the specified project and location.'),
      ),
    }),
  ),
  v.description('Response message for ListProcesses.'),
)

export type GoogleCloudDatacatalogLineageV1ListProcessesResponse = v.InferOutput<
  typeof GoogleCloudDatacatalogLineageV1ListProcessesResponseSchema
>

export const GoogleCloudDatacatalogLineageV1RunSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          'Optional. The attributes of the run. Should only be used for the purpose of non-semantic management (classifying, describing or labeling the run). Up to 100 attributes are allowed.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Optional. A human-readable name you can set to display in a user interface. Must be not longer than 1024 characters and only contain UTF-8 letters or numbers, spaces or characters like `_-:&.`',
        ),
      ),
      endTime: v.pipe(v.string(), v.description('Optional. The timestamp of the end of the run.')),
      name: v.pipe(
        v.string(),
        v.description(
          'Immutable. The resource name of the run. Format: `projects/{project}/locations/{location}/processes/{process}/runs/{run}`. Can be specified or auto-assigned. {run} must be not longer than 200 characters and only contain characters in a set: `a-zA-Z0-9_-:.`',
        ),
      ),
      startTime: v.pipe(
        v.string(),
        v.description('Required. The timestamp of the start of the run.'),
      ),
      state: v.pipe(
        v.picklist(['UNKNOWN', 'STARTED', 'COMPLETED', 'FAILED', 'ABORTED']),
        v.description('Required. The state of the run.'),
      ),
    }),
  ),
  v.description('A lineage run represents an execution of a process that creates lineage events.'),
)

export type GoogleCloudDatacatalogLineageV1Run = v.InferOutput<
  typeof GoogleCloudDatacatalogLineageV1RunSchema
>

export const GoogleCloudDatacatalogLineageV1ListRunsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'The token to specify as `page_token` in the next call to get the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      runs: v.pipe(
        v.array(GoogleCloudDatacatalogLineageV1RunSchema),
        v.description('The runs from the specified project and location.'),
      ),
    }),
  ),
  v.description('Response message for ListRuns.'),
)

export type GoogleCloudDatacatalogLineageV1ListRunsResponse = v.InferOutput<
  typeof GoogleCloudDatacatalogLineageV1ListRunsResponseSchema
>

export const GoogleCloudDatacatalogLineageV1OperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp of the operation submission to the server.'),
        v.metadata({ readOnly: true }),
      ),
      endTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The timestamp of the operation termination, regardless of its success. This field is unset if the operation is still ongoing.',
        ),
        v.metadata({ readOnly: true }),
      ),
      operationType: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'DELETE']),
        v.description('Output only. The type of the operation being performed.'),
        v.metadata({ readOnly: true }),
      ),
      resource: v.pipe(
        v.string(),
        v.description(
          'Output only. The [relative name] (https://cloud.google.com//apis/design/resource_names#relative_resource_name) of the resource being operated on.',
        ),
        v.metadata({ readOnly: true }),
      ),
      resourceUuid: v.pipe(
        v.string(),
        v.description('Output only. The UUID of the resource being operated on.'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'SUCCEEDED', 'FAILED']),
        v.description('Output only. The current operation state.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Metadata describing the operation.'),
)

export type GoogleCloudDatacatalogLineageV1OperationMetadata = v.InferOutput<
  typeof GoogleCloudDatacatalogLineageV1OperationMetadataSchema
>

export const GoogleCloudDatacatalogLineageV1SearchLinksRequestSchema = v.pipe(
  v.partial(
    v.object({
      pageSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. The maximum number of links to return in a single page of the response. A page may contain fewer links than this value. If unspecified, at most 10 links are returned. Maximum value is 100; values greater than 100 are reduced to 100.',
        ),
      ),
      pageToken: v.pipe(
        v.string(),
        v.description(
          'Optional. The page token received from a previous `SearchLinksRequest` call. Use it to get the next page. When requesting subsequent pages of a response, remember that all parameters must match the values you provided in the original request.',
        ),
      ),
      source: v.pipe(
        GoogleCloudDatacatalogLineageV1EntityReferenceSchema,
        v.description(
          'Optional. Send asset information in the **source** field to retrieve all links that lead from the specified asset to downstream assets.',
        ),
      ),
      target: v.pipe(
        GoogleCloudDatacatalogLineageV1EntityReferenceSchema,
        v.description(
          'Optional. Send asset information in the **target** field to retrieve all links that lead from upstream assets to the specified asset.',
        ),
      ),
    }),
  ),
  v.description('Request message for SearchLinks.'),
)

export type GoogleCloudDatacatalogLineageV1SearchLinksRequest = v.InferOutput<
  typeof GoogleCloudDatacatalogLineageV1SearchLinksRequestSchema
>

export const GoogleCloudDatacatalogLineageV1SearchLinksResponseSchema = v.pipe(
  v.partial(
    v.object({
      links: v.pipe(
        v.array(GoogleCloudDatacatalogLineageV1LinkSchema),
        v.description(
          'The list of links for a given asset. Can be empty if the asset has no relations of requested type (source or target).',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'The token to specify as `page_token` in the subsequent call to get the next page. Omitted if there are no more pages in the response.',
        ),
      ),
    }),
  ),
  v.description('Response message for SearchLinks.'),
)

export type GoogleCloudDatacatalogLineageV1SearchLinksResponse = v.InferOutput<
  typeof GoogleCloudDatacatalogLineageV1SearchLinksResponseSchema
>

export const GoogleLongrunningCancelOperationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request message for Operations.CancelOperation.'),
)

export type GoogleLongrunningCancelOperationRequest = v.InferOutput<
  typeof GoogleLongrunningCancelOperationRequestSchema
>

export const GoogleRpcStatusSchema = v.pipe(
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

export type GoogleRpcStatus = v.InferOutput<typeof GoogleRpcStatusSchema>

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
        GoogleRpcStatusSchema,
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
)

export type GoogleLongrunningOperation = v.InferOutput<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
      operations: v.pipe(
        v.array(GoogleLongrunningOperationSchema),
        v.description('A list of operations that matches the specified filter in the request.'),
      ),
    }),
  ),
  v.description('The response message for Operations.ListOperations.'),
)

export type GoogleLongrunningListOperationsResponse = v.InferOutput<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type GoogleProtobufEmpty = v.InferOutput<typeof GoogleProtobufEmptySchema>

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
  response: GoogleCloudDatacatalogLineageV1LineageEventSchema,
})

export const deleteV1NameHandler = defineHandler({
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
      allowMissing: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: GoogleProtobufEmptySchema,
})

export const patchV1NameHandler = defineHandler({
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
      allowMissing: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      updateMask: v.string(),
    }),
  ),
  json: GoogleCloudDatacatalogLineageV1RunSchema,
  response: GoogleCloudDatacatalogLineageV1RunSchema,
})

export const getV1NameOperationsHandler = defineHandler({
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
  response: GoogleLongrunningListOperationsResponseSchema,
})

export const postV1NameCancelHandler = defineHandler({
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
  json: GoogleLongrunningCancelOperationRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const getV1ParentLineageEventsHandler = defineHandler({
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
  response: GoogleCloudDatacatalogLineageV1ListLineageEventsResponseSchema,
})

export const postV1ParentLineageEventsHandler = defineHandler({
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
      requestId: v.string(),
    }),
  ),
  json: GoogleCloudDatacatalogLineageV1LineageEventSchema,
  response: GoogleCloudDatacatalogLineageV1LineageEventSchema,
})

export const getV1ParentProcessesHandler = defineHandler({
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
  response: GoogleCloudDatacatalogLineageV1ListProcessesResponseSchema,
})

export const postV1ParentProcessesHandler = defineHandler({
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
      requestId: v.string(),
    }),
  ),
  json: GoogleCloudDatacatalogLineageV1ProcessSchema,
  response: GoogleCloudDatacatalogLineageV1ProcessSchema,
})

export const getV1ParentRunsHandler = defineHandler({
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
  response: GoogleCloudDatacatalogLineageV1ListRunsResponseSchema,
})

export const postV1ParentRunsHandler = defineHandler({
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
      requestId: v.string(),
    }),
  ),
  json: GoogleCloudDatacatalogLineageV1RunSchema,
  response: GoogleCloudDatacatalogLineageV1RunSchema,
})

export const postV1ParentBatchSearchLinkProcessesHandler = defineHandler({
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
  json: GoogleCloudDatacatalogLineageV1BatchSearchLinkProcessesRequestSchema,
  response: GoogleCloudDatacatalogLineageV1BatchSearchLinkProcessesResponseSchema,
})

export const postV1ParentSearchLinksHandler = defineHandler({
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
  json: GoogleCloudDatacatalogLineageV1SearchLinksRequestSchema,
  response: GoogleCloudDatacatalogLineageV1SearchLinksResponseSchema,
})
