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

export const GoogleCloudDatacatalogLineageV1BatchSearchLinkProcessesRequestSchema = Type.Object(
  {
    links: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. An array of links to check for their associated LineageProcesses. The maximum number of items in this array is 100. If the request contains more than 100 links, it returns the `INVALID_ARGUMENT` error. Format: `projects/{project}/locations/{location}/links/{link}`.',
      }),
    ),
    pageSize: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of processes to return in a single page of the response. A page may contain fewer results than this value.',
      }),
    ),
    pageToken: Type.Optional(
      Type.String({
        description:
          'The page token received from a previous `BatchSearchLinkProcesses` call. Use it to get the next page. When requesting subsequent pages of a response, remember that all parameters must match the values you provided in the original request.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogLineageV1BatchSearchLinkProcessesRequest',
    description: 'Request message for BatchSearchLinkProcesses.',
  },
)

export type GoogleCloudDatacatalogLineageV1BatchSearchLinkProcessesRequest = Static<
  typeof GoogleCloudDatacatalogLineageV1BatchSearchLinkProcessesRequestSchema
>

export const GoogleCloudDatacatalogLineageV1ProcessLinkInfoSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description: 'The end of the last event establishing this link-process tuple.',
      }),
    ),
    link: Type.Optional(
      Type.String({
        description:
          'The name of the link in the format of `projects/{project}/locations/{location}/links/{link}`.',
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description: 'The start of the first event establishing this link-process tuple.',
      }),
    ),
  },
  { ref: 'GoogleCloudDatacatalogLineageV1ProcessLinkInfo', description: 'Link details.' },
)

export type GoogleCloudDatacatalogLineageV1ProcessLinkInfo = Static<
  typeof GoogleCloudDatacatalogLineageV1ProcessLinkInfoSchema
>

export const GoogleCloudDatacatalogLineageV1ProcessLinksSchema = Type.Object(
  {
    links: Type.Optional(
      Type.Array(GoogleCloudDatacatalogLineageV1ProcessLinkInfoSchema, {
        description:
          'An array containing link details objects of the links provided in the original request. A single process can result in creating multiple links. If any of the links you provide in the request are created by the same process, they all are included in this array.',
      }),
    ),
    process: Type.Optional(
      Type.String({
        description:
          'The process name in the format of `projects/{project}/locations/{location}/processes/{process}`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogLineageV1ProcessLinks',
    description: 'Links associated with a specific process.',
  },
)

export type GoogleCloudDatacatalogLineageV1ProcessLinks = Static<
  typeof GoogleCloudDatacatalogLineageV1ProcessLinksSchema
>

export const GoogleCloudDatacatalogLineageV1BatchSearchLinkProcessesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token to specify as `page_token` in the subsequent call to get the next page. Omitted if there are no more pages in the response.',
      }),
    ),
    processLinks: Type.Optional(
      Type.Array(GoogleCloudDatacatalogLineageV1ProcessLinksSchema, {
        description: 'An array of processes associated with the specified links.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogLineageV1BatchSearchLinkProcessesResponse',
    description: 'Response message for BatchSearchLinkProcesses.',
  },
)

export type GoogleCloudDatacatalogLineageV1BatchSearchLinkProcessesResponse = Static<
  typeof GoogleCloudDatacatalogLineageV1BatchSearchLinkProcessesResponseSchema
>

export const GoogleCloudDatacatalogLineageV1EntityReferenceSchema = Type.Object(
  {
    fullyQualifiedName: Type.Optional(
      Type.String({
        description:
          "Required. Fully Qualified Name of the entity. Useful for referencing entities that aren't represented as Google Cloud resources, for example, tables in Dataproc Metastore API. Examples: * `bigquery:dataset.project_id.dataset_id` * `bigquery:table.project_id.dataset_id.table_id` * `pubsub:project_id.topic_id` * `dataproc_metastore:projectId.locationId.instanceId.databaseId.tableId`",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogLineageV1EntityReference',
    description: 'The soft reference to everything you can attach a lineage event to.',
  },
)

export type GoogleCloudDatacatalogLineageV1EntityReference = Static<
  typeof GoogleCloudDatacatalogLineageV1EntityReferenceSchema
>

export const GoogleCloudDatacatalogLineageV1EventLinkSchema = Type.Object(
  {
    source: Type.Optional(GoogleCloudDatacatalogLineageV1EntityReferenceSchema),
    target: Type.Optional(GoogleCloudDatacatalogLineageV1EntityReferenceSchema),
  },
  {
    ref: 'GoogleCloudDatacatalogLineageV1EventLink',
    description: 'A lineage between source and target entities.',
  },
)

export type GoogleCloudDatacatalogLineageV1EventLink = Static<
  typeof GoogleCloudDatacatalogLineageV1EventLinkSchema
>

export const GoogleCloudDatacatalogLineageV1LineageEventSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description:
          'Optional. The end of the transformation which resulted in this lineage event. For streaming scenarios, it should be the end of the period from which the lineage is being reported.',
      }),
    ),
    links: Type.Optional(
      Type.Array(GoogleCloudDatacatalogLineageV1EventLinkSchema, {
        description: "Optional. List of source-target pairs. Can't contain more than 100 tuples.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the lineage event. Format: `projects/{project}/locations/{location}/processes/{process}/runs/{run}/lineageEvents/{lineage_event}`. Can be specified or auto-assigned. {lineage_event} must be not longer than 200 characters and only contain characters in a set: `a-zA-Z0-9_-:.`',
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'Optional. The beginning of the transformation which resulted in this lineage event. For streaming scenarios, it should be the beginning of the period from which the lineage is being reported.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogLineageV1LineageEvent',
    description:
      'A lineage event represents an operation on assets. Within the operation, the data flows from the source to the target defined in the links field.',
  },
)

export type GoogleCloudDatacatalogLineageV1LineageEvent = Static<
  typeof GoogleCloudDatacatalogLineageV1LineageEventSchema
>

export const GoogleCloudDatacatalogLineageV1LinkSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({ description: 'The end of the last event establishing this link.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Immutable. The name of the link. Format: `projects/{project}/locations/{location}/links/{link}`.',
        readOnly: true,
      }),
    ),
    source: Type.Optional(GoogleCloudDatacatalogLineageV1EntityReferenceSchema),
    startTime: Type.Optional(
      Type.String({ description: 'The start of the first event establishing this link.' }),
    ),
    target: Type.Optional(GoogleCloudDatacatalogLineageV1EntityReferenceSchema),
  },
  {
    ref: 'GoogleCloudDatacatalogLineageV1Link',
    description:
      'Links represent the data flow between **source** (upstream) and **target** (downstream) assets in transformation pipelines. Links are created when LineageEvents record data transformation between related assets.',
  },
)

export type GoogleCloudDatacatalogLineageV1Link = Static<
  typeof GoogleCloudDatacatalogLineageV1LinkSchema
>

export const GoogleCloudDatacatalogLineageV1ListLineageEventsResponseSchema = Type.Object(
  {
    lineageEvents: Type.Optional(
      Type.Array(GoogleCloudDatacatalogLineageV1LineageEventSchema, {
        description: 'Lineage events from the specified project and location.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token to specify as `page_token` in the next call to get the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogLineageV1ListLineageEventsResponse',
    description: 'Response message for ListLineageEvents.',
  },
)

export type GoogleCloudDatacatalogLineageV1ListLineageEventsResponse = Static<
  typeof GoogleCloudDatacatalogLineageV1ListLineageEventsResponseSchema
>

export const GoogleCloudDatacatalogLineageV1OriginSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'If the source_type isn\'t CUSTOM, the value of this field should be a Google Cloud resource name of the system, which reports lineage. The project and location parts of the resource name must match the project and location of the lineage resource being created. Examples: - `{source_type: COMPOSER, name: "projects/foo/locations/us/environments/bar"}` - `{source_type: BIGQUERY, name: "projects/foo/locations/eu"}` - `{source_type: CUSTOM, name: "myCustomIntegration"}`',
      }),
    ),
    sourceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SOURCE_TYPE_UNSPECIFIED'),
          Type.Literal('CUSTOM'),
          Type.Literal('BIGQUERY'),
          Type.Literal('DATA_FUSION'),
          Type.Literal('COMPOSER'),
          Type.Literal('LOOKER_STUDIO'),
          Type.Literal('DATAPROC'),
        ],
        { description: 'Type of the source.' },
      ),
    ),
  },
  { ref: 'GoogleCloudDatacatalogLineageV1Origin', description: 'Origin of a process.' },
)

export type GoogleCloudDatacatalogLineageV1Origin = Static<
  typeof GoogleCloudDatacatalogLineageV1OriginSchema
>

export const GoogleCloudDatacatalogLineageV1ProcessSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          'Optional. The attributes of the process. Should only be used for the purpose of non-semantic management (classifying, describing or labeling the process). Up to 100 attributes are allowed.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Optional. A human-readable name you can set to display in a user interface. Must be not longer than 200 characters and only contain UTF-8 letters or numbers, spaces or characters like `_-:&.`',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the lineage process. Format: `projects/{project}/locations/{location}/processes/{process}`. Can be specified or auto-assigned. {process} must be not longer than 200 characters and only contain characters in a set: `a-zA-Z0-9_-:.`',
      }),
    ),
    origin: Type.Optional(GoogleCloudDatacatalogLineageV1OriginSchema),
  },
  {
    ref: 'GoogleCloudDatacatalogLineageV1Process',
    description: 'A process is the definition of a data transformation operation.',
  },
)

export type GoogleCloudDatacatalogLineageV1Process = Static<
  typeof GoogleCloudDatacatalogLineageV1ProcessSchema
>

export const GoogleCloudDatacatalogLineageV1ListProcessesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token to specify as `page_token` in the next call to get the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    processes: Type.Optional(
      Type.Array(GoogleCloudDatacatalogLineageV1ProcessSchema, {
        description: 'The processes from the specified project and location.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogLineageV1ListProcessesResponse',
    description: 'Response message for ListProcesses.',
  },
)

export type GoogleCloudDatacatalogLineageV1ListProcessesResponse = Static<
  typeof GoogleCloudDatacatalogLineageV1ListProcessesResponseSchema
>

export const GoogleCloudDatacatalogLineageV1RunSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          'Optional. The attributes of the run. Should only be used for the purpose of non-semantic management (classifying, describing or labeling the run). Up to 100 attributes are allowed.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Optional. A human-readable name you can set to display in a user interface. Must be not longer than 1024 characters and only contain UTF-8 letters or numbers, spaces or characters like `_-:&.`',
      }),
    ),
    endTime: Type.Optional(
      Type.String({ description: 'Optional. The timestamp of the end of the run.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the run. Format: `projects/{project}/locations/{location}/processes/{process}/runs/{run}`. Can be specified or auto-assigned. {run} must be not longer than 200 characters and only contain characters in a set: `a-zA-Z0-9_-:.`',
      }),
    ),
    startTime: Type.Optional(
      Type.String({ description: 'Required. The timestamp of the start of the run.' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('STARTED'),
          Type.Literal('COMPLETED'),
          Type.Literal('FAILED'),
          Type.Literal('ABORTED'),
        ],
        { description: 'Required. The state of the run.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogLineageV1Run',
    description: 'A lineage run represents an execution of a process that creates lineage events.',
  },
)

export type GoogleCloudDatacatalogLineageV1Run = Static<
  typeof GoogleCloudDatacatalogLineageV1RunSchema
>

export const GoogleCloudDatacatalogLineageV1ListRunsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token to specify as `page_token` in the next call to get the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    runs: Type.Optional(
      Type.Array(GoogleCloudDatacatalogLineageV1RunSchema, {
        description: 'The runs from the specified project and location.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogLineageV1ListRunsResponse',
    description: 'Response message for ListRuns.',
  },
)

export type GoogleCloudDatacatalogLineageV1ListRunsResponse = Static<
  typeof GoogleCloudDatacatalogLineageV1ListRunsResponseSchema
>

export const GoogleCloudDatacatalogLineageV1OperationMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp of the operation submission to the server.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description:
          'Output only. The timestamp of the operation termination, regardless of its success. This field is unset if the operation is still ongoing.',
        readOnly: true,
      }),
    ),
    operationType: Type.Optional(
      Type.Union([Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('DELETE')], {
        description: 'Output only. The type of the operation being performed.',
        readOnly: true,
      }),
    ),
    resource: Type.Optional(
      Type.String({
        description:
          'Output only. The [relative name] (https://cloud.google.com//apis/design/resource_names#relative_resource_name) of the resource being operated on.',
        readOnly: true,
      }),
    ),
    resourceUuid: Type.Optional(
      Type.String({
        description: 'Output only. The UUID of the resource being operated on.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('RUNNING'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
        ],
        { description: 'Output only. The current operation state.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogLineageV1OperationMetadata',
    description: 'Metadata describing the operation.',
  },
)

export type GoogleCloudDatacatalogLineageV1OperationMetadata = Static<
  typeof GoogleCloudDatacatalogLineageV1OperationMetadataSchema
>

export const GoogleCloudDatacatalogLineageV1SearchLinksRequestSchema = Type.Object(
  {
    pageSize: Type.Optional(
      Type.Integer({
        description:
          'Optional. The maximum number of links to return in a single page of the response. A page may contain fewer links than this value. If unspecified, at most 10 links are returned. Maximum value is 100; values greater than 100 are reduced to 100.',
      }),
    ),
    pageToken: Type.Optional(
      Type.String({
        description:
          'Optional. The page token received from a previous `SearchLinksRequest` call. Use it to get the next page. When requesting subsequent pages of a response, remember that all parameters must match the values you provided in the original request.',
      }),
    ),
    source: Type.Optional(GoogleCloudDatacatalogLineageV1EntityReferenceSchema),
    target: Type.Optional(GoogleCloudDatacatalogLineageV1EntityReferenceSchema),
  },
  {
    ref: 'GoogleCloudDatacatalogLineageV1SearchLinksRequest',
    description: 'Request message for SearchLinks.',
  },
)

export type GoogleCloudDatacatalogLineageV1SearchLinksRequest = Static<
  typeof GoogleCloudDatacatalogLineageV1SearchLinksRequestSchema
>

export const GoogleCloudDatacatalogLineageV1SearchLinksResponseSchema = Type.Object(
  {
    links: Type.Optional(
      Type.Array(GoogleCloudDatacatalogLineageV1LinkSchema, {
        description:
          'The list of links for a given asset. Can be empty if the asset has no relations of requested type (source or target).',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token to specify as `page_token` in the subsequent call to get the next page. Omitted if there are no more pages in the response.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogLineageV1SearchLinksResponse',
    description: 'Response message for SearchLinks.',
  },
)

export type GoogleCloudDatacatalogLineageV1SearchLinksResponse = Static<
  typeof GoogleCloudDatacatalogLineageV1SearchLinksResponseSchema
>

export const GoogleLongrunningCancelOperationRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleLongrunningCancelOperationRequest',
    description: 'The request message for Operations.CancelOperation.',
  },
)

export type GoogleLongrunningCancelOperationRequest = Static<
  typeof GoogleLongrunningCancelOperationRequestSchema
>

export const GoogleRpcStatusSchema = Type.Object(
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
    ref: 'GoogleRpcStatus',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type GoogleRpcStatus = Static<typeof GoogleRpcStatusSchema>

export const GoogleLongrunningOperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(GoogleRpcStatusSchema),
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

export const GoogleLongrunningListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(GoogleLongrunningOperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'GoogleLongrunningListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type GoogleLongrunningListOperationsResponse = Static<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = Type.Object(
  {},
  {
    ref: 'GoogleProtobufEmpty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type GoogleProtobufEmpty = Static<typeof GoogleProtobufEmptySchema>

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
