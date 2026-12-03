import { t } from 'elysia'

export const GoogleCloudDatacatalogLineageV1BatchSearchLinkProcessesRequestSchema = t.Object(
  {
    links: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. An array of links to check for their associated LineageProcesses. The maximum number of items in this array is 100. If the request contains more than 100 links, it returns the `INVALID_ARGUMENT` error. Format: `projects/{project}/locations/{location}/links/{link}`.',
      }),
    ),
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of processes to return in a single page of the response. A page may contain fewer results than this value.',
      }),
    ),
    pageToken: t.Optional(
      t.String({
        description:
          'The page token received from a previous `BatchSearchLinkProcesses` call. Use it to get the next page. When requesting subsequent pages of a response, remember that all parameters must match the values you provided in the original request.',
      }),
    ),
  },
  { description: 'Request message for BatchSearchLinkProcesses.' },
)

export const GoogleCloudDatacatalogLineageV1ProcessLinkInfoSchema = t.Object(
  {
    endTime: t.Optional(
      t.String({ description: 'The end of the last event establishing this link-process tuple.' }),
    ),
    link: t.Optional(
      t.String({
        description:
          'The name of the link in the format of `projects/{project}/locations/{location}/links/{link}`.',
      }),
    ),
    startTime: t.Optional(
      t.String({
        description: 'The start of the first event establishing this link-process tuple.',
      }),
    ),
  },
  { description: 'Link details.' },
)

export const GoogleCloudDatacatalogLineageV1ProcessLinksSchema = t.Object(
  {
    links: t.Optional(
      t.Array(GoogleCloudDatacatalogLineageV1ProcessLinkInfoSchema, {
        description:
          'An array containing link details objects of the links provided in the original request. A single process can result in creating multiple links. If any of the links you provide in the request are created by the same process, they all are included in this array.',
      }),
    ),
    process: t.Optional(
      t.String({
        description:
          'The process name in the format of `projects/{project}/locations/{location}/processes/{process}`.',
      }),
    ),
  },
  { description: 'Links associated with a specific process.' },
)

export const GoogleCloudDatacatalogLineageV1BatchSearchLinkProcessesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'The token to specify as `page_token` in the subsequent call to get the next page. Omitted if there are no more pages in the response.',
      }),
    ),
    processLinks: t.Optional(
      t.Array(GoogleCloudDatacatalogLineageV1ProcessLinksSchema, {
        description: 'An array of processes associated with the specified links.',
      }),
    ),
  },
  { description: 'Response message for BatchSearchLinkProcesses.' },
)

export const GoogleCloudDatacatalogLineageV1EntityReferenceSchema = t.Object(
  {
    fullyQualifiedName: t.Optional(
      t.String({
        description:
          "Required. Fully Qualified Name of the entity. Useful for referencing entities that aren't represented as Google Cloud resources, for example, tables in Dataproc Metastore API. Examples: * `bigquery:dataset.project_id.dataset_id` * `bigquery:table.project_id.dataset_id.table_id` * `pubsub:project_id.topic_id` * `dataproc_metastore:projectId.locationId.instanceId.databaseId.tableId`",
      }),
    ),
  },
  { description: 'The soft reference to everything you can attach a lineage event to.' },
)

export const GoogleCloudDatacatalogLineageV1EventLinkSchema = t.Object(
  {
    source: t.Optional(GoogleCloudDatacatalogLineageV1EntityReferenceSchema),
    target: t.Optional(GoogleCloudDatacatalogLineageV1EntityReferenceSchema),
  },
  { description: 'A lineage between source and target entities.' },
)

export const GoogleCloudDatacatalogLineageV1LineageEventSchema = t.Object(
  {
    endTime: t.Optional(
      t.String({
        description:
          'Optional. The end of the transformation which resulted in this lineage event. For streaming scenarios, it should be the end of the period from which the lineage is being reported.',
      }),
    ),
    links: t.Optional(
      t.Array(GoogleCloudDatacatalogLineageV1EventLinkSchema, {
        description: "Optional. List of source-target pairs. Can't contain more than 100 tuples.",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the lineage event. Format: `projects/{project}/locations/{location}/processes/{process}/runs/{run}/lineageEvents/{lineage_event}`. Can be specified or auto-assigned. {lineage_event} must be not longer than 200 characters and only contain characters in a set: `a-zA-Z0-9_-:.`',
      }),
    ),
    startTime: t.Optional(
      t.String({
        description:
          'Optional. The beginning of the transformation which resulted in this lineage event. For streaming scenarios, it should be the beginning of the period from which the lineage is being reported.',
      }),
    ),
  },
  {
    description:
      'A lineage event represents an operation on assets. Within the operation, the data flows from the source to the target defined in the links field.',
  },
)

export const GoogleCloudDatacatalogLineageV1LinkSchema = t.Object(
  {
    endTime: t.Optional(
      t.String({ description: 'The end of the last event establishing this link.' }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Immutable. The name of the link. Format: `projects/{project}/locations/{location}/links/{link}`.',
        readOnly: true,
      }),
    ),
    source: t.Optional(GoogleCloudDatacatalogLineageV1EntityReferenceSchema),
    startTime: t.Optional(
      t.String({ description: 'The start of the first event establishing this link.' }),
    ),
    target: t.Optional(GoogleCloudDatacatalogLineageV1EntityReferenceSchema),
  },
  {
    description:
      'Links represent the data flow between **source** (upstream) and **target** (downstream) assets in transformation pipelines. Links are created when LineageEvents record data transformation between related assets.',
  },
)

export const GoogleCloudDatacatalogLineageV1ListLineageEventsResponseSchema = t.Object(
  {
    lineageEvents: t.Optional(
      t.Array(GoogleCloudDatacatalogLineageV1LineageEventSchema, {
        description: 'Lineage events from the specified project and location.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'The token to specify as `page_token` in the next call to get the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'Response message for ListLineageEvents.' },
)

export const GoogleCloudDatacatalogLineageV1OriginSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'If the source_type isn\'t CUSTOM, the value of this field should be a Google Cloud resource name of the system, which reports lineage. The project and location parts of the resource name must match the project and location of the lineage resource being created. Examples: - `{source_type: COMPOSER, name: "projects/foo/locations/us/environments/bar"}` - `{source_type: BIGQUERY, name: "projects/foo/locations/eu"}` - `{source_type: CUSTOM, name: "myCustomIntegration"}`',
      }),
    ),
    sourceType: t.Optional(
      t.UnionEnum(
        [
          'SOURCE_TYPE_UNSPECIFIED',
          'CUSTOM',
          'BIGQUERY',
          'DATA_FUSION',
          'COMPOSER',
          'LOOKER_STUDIO',
          'DATAPROC',
        ],
        { description: 'Type of the source.', default: undefined },
      ),
    ),
  },
  { description: 'Origin of a process.' },
)

export const GoogleCloudDatacatalogLineageV1ProcessSchema = t.Object(
  {
    attributes: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Optional. The attributes of the process. Should only be used for the purpose of non-semantic management (classifying, describing or labeling the process). Up to 100 attributes are allowed.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Optional. A human-readable name you can set to display in a user interface. Must be not longer than 200 characters and only contain UTF-8 letters or numbers, spaces or characters like `_-:&.`',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the lineage process. Format: `projects/{project}/locations/{location}/processes/{process}`. Can be specified or auto-assigned. {process} must be not longer than 200 characters and only contain characters in a set: `a-zA-Z0-9_-:.`',
      }),
    ),
    origin: t.Optional(GoogleCloudDatacatalogLineageV1OriginSchema),
  },
  { description: 'A process is the definition of a data transformation operation.' },
)

export const GoogleCloudDatacatalogLineageV1ListProcessesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'The token to specify as `page_token` in the next call to get the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    processes: t.Optional(
      t.Array(GoogleCloudDatacatalogLineageV1ProcessSchema, {
        description: 'The processes from the specified project and location.',
      }),
    ),
  },
  { description: 'Response message for ListProcesses.' },
)

export const GoogleCloudDatacatalogLineageV1RunSchema = t.Object(
  {
    attributes: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Optional. The attributes of the run. Should only be used for the purpose of non-semantic management (classifying, describing or labeling the run). Up to 100 attributes are allowed.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Optional. A human-readable name you can set to display in a user interface. Must be not longer than 1024 characters and only contain UTF-8 letters or numbers, spaces or characters like `_-:&.`',
      }),
    ),
    endTime: t.Optional(
      t.String({ description: 'Optional. The timestamp of the end of the run.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the run. Format: `projects/{project}/locations/{location}/processes/{process}/runs/{run}`. Can be specified or auto-assigned. {run} must be not longer than 200 characters and only contain characters in a set: `a-zA-Z0-9_-:.`',
      }),
    ),
    startTime: t.Optional(
      t.String({ description: 'Required. The timestamp of the start of the run.' }),
    ),
    state: t.Optional(
      t.UnionEnum(['UNKNOWN', 'STARTED', 'COMPLETED', 'FAILED', 'ABORTED'], {
        description: 'Required. The state of the run.',
        default: undefined,
      }),
    ),
  },
  {
    description: 'A lineage run represents an execution of a process that creates lineage events.',
  },
)

export const GoogleCloudDatacatalogLineageV1ListRunsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'The token to specify as `page_token` in the next call to get the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    runs: t.Optional(
      t.Array(GoogleCloudDatacatalogLineageV1RunSchema, {
        description: 'The runs from the specified project and location.',
      }),
    ),
  },
  { description: 'Response message for ListRuns.' },
)

export const GoogleCloudDatacatalogLineageV1OperationMetadataSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp of the operation submission to the server.',
        readOnly: true,
      }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The timestamp of the operation termination, regardless of its success. This field is unset if the operation is still ongoing.',
        readOnly: true,
      }),
    ),
    operationType: t.ReadonlyOptional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'DELETE'], {
        description: 'Output only. The type of the operation being performed.',
        readOnly: true,
        default: undefined,
      }),
    ),
    resource: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The [relative name] (https://cloud.google.com//apis/design/resource_names#relative_resource_name) of the resource being operated on.',
        readOnly: true,
      }),
    ),
    resourceUuid: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The UUID of the resource being operated on.',
        readOnly: true,
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'SUCCEEDED', 'FAILED'], {
        description: 'Output only. The current operation state.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'Metadata describing the operation.' },
)

export const GoogleCloudDatacatalogLineageV1SearchLinksRequestSchema = t.Object(
  {
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. The maximum number of links to return in a single page of the response. A page may contain fewer links than this value. If unspecified, at most 10 links are returned. Maximum value is 100; values greater than 100 are reduced to 100.',
      }),
    ),
    pageToken: t.Optional(
      t.String({
        description:
          'Optional. The page token received from a previous `SearchLinksRequest` call. Use it to get the next page. When requesting subsequent pages of a response, remember that all parameters must match the values you provided in the original request.',
      }),
    ),
    source: t.Optional(GoogleCloudDatacatalogLineageV1EntityReferenceSchema),
    target: t.Optional(GoogleCloudDatacatalogLineageV1EntityReferenceSchema),
  },
  { description: 'Request message for SearchLinks.' },
)

export const GoogleCloudDatacatalogLineageV1SearchLinksResponseSchema = t.Object(
  {
    links: t.Optional(
      t.Array(GoogleCloudDatacatalogLineageV1LinkSchema, {
        description:
          'The list of links for a given asset. Can be empty if the asset has no relations of requested type (source or target).',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'The token to specify as `page_token` in the subsequent call to get the next page. Omitted if there are no more pages in the response.',
      }),
    ),
  },
  { description: 'Response message for SearchLinks.' },
)

export const GoogleLongrunningCancelOperationRequestSchema = t.Object(
  {},
  { description: 'The request message for Operations.CancelOperation.' },
)

export const GoogleRpcStatusSchema = t.Object(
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
    error: t.Optional(GoogleRpcStatusSchema),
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
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const GoogleLongrunningListOperationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
    operations: t.Optional(
      t.Array(GoogleLongrunningOperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  { description: 'The response message for Operations.ListOperations.' },
)

export const GoogleProtobufEmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)
