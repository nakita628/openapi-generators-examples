import { t } from 'elysia'

export const CancelOperationRequestSchema = t.Object(
  {},
  { description: 'The request message for Operations.CancelOperation.' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const GceInstanceFilterSchema = t.Object(
  {
    serviceAccounts: t.Optional(
      t.Array(t.String(), { description: 'Service account of compute engine' }),
    ),
  },
  { description: 'Message describing compute engine instance filter' },
)

export const ResourceFilterSchema = t.Object(
  {
    gceInstanceFilter: t.Optional(GceInstanceFilterSchema),
    inclusionLabels: t.Optional(
      t.Record(t.String(), t.String(), { description: 'The label used for filter resource' }),
    ),
    resourceIdPatterns: t.Optional(
      t.Array(t.String(), { description: 'The id pattern for filter resource' }),
    ),
    scopes: t.Optional(t.Array(t.String(), { description: 'The scopes of evaluation resource' })),
  },
  { description: 'Message describing resource filters' },
)

export const ResourceStatusSchema = t.Object(
  {
    rulesNewerVersions: t.Optional(
      t.Array(t.String(), { description: 'the new version of rule id if exists' }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'DELETING'], {
        description: 'State of the resource',
        default: undefined,
      }),
    ),
  },
  { description: 'Message describing resource status' },
)

export const EvaluationSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. [Output only] Create time stamp', readOnly: true }),
    ),
    description: t.Optional(t.String({ description: 'Description of the Evaluation' })),
    labels: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Labels as key value pairs' }),
    ),
    name: t.Optional(
      t.String({
        description:
          "name of resource names have the form 'projects/{project_id}/locations/{location_id}/evaluations/{evaluation_id}'",
      }),
    ),
    resourceFilter: t.Optional(ResourceFilterSchema),
    resourceStatus: t.ReadonlyOptional(ResourceStatusSchema),
    ruleNames: t.Optional(t.Array(t.String(), { description: 'the name of the rule' })),
    ruleVersions: t.ReadonlyOptional(
      t.Array(t.String(), {
        description: 'Output only. [Output only] The updated rule ids if exist.',
        readOnly: true,
      }),
    ),
    schedule: t.Optional(
      t.String({
        description: 'crontab format schedule for scheduled evaluation, example: 0 */3 * * *',
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. [Output only] Update time stamp', readOnly: true }),
    ),
  },
  { description: 'Message describing Evaluation object' },
)

export const ExecutionSchema = t.Object(
  {
    endTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. [Output only] End time stamp', readOnly: true }),
    ),
    evaluationId: t.ReadonlyOptional(
      t.String({ description: 'Output only. [Output only] Evaluation ID', readOnly: true }),
    ),
    inventoryTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. [Output only] Inventory time stamp', readOnly: true }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Labels as key value pairs' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of execution resource. The format is projects/{project}/locations/{location}/evaluations/{evaluation}/executions/{execution}',
      }),
    ),
    runType: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'ONE_TIME', 'SCHEDULED'], {
        description:
          'type represent whether the execution executed directly by user or scheduled according evaluation.schedule field.',
        default: undefined,
      }),
    ),
    startTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. [Output only] Start time stamp', readOnly: true }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'RUNNING', 'SUCCEEDED', 'FAILED'], {
        description: 'Output only. [Output only] State',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'Message describing Execution object' },
)

export const ResourceSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'the name of the resource' })),
    serviceAccount: t.Optional(
      t.String({ description: 'the service account accosiate with resource' }),
    ),
    type: t.Optional(t.String({ description: 'the type of reresource' })),
  },
  { description: 'Message represent resource in execution result' },
)

export const ViolationDetailsSchema = t.Object(
  {
    asset: t.Optional(t.String({ description: 'the name of asset' })),
    observed: t.Optional(t.Record(t.String(), t.String(), { description: 'observed' })),
    serviceAccount: t.Optional(
      t.String({ description: 'the service account associate with resource' }),
    ),
  },
  { description: 'Message describing the violdation in execution result' },
)

export const ExecutionResultSchema = t.Object(
  {
    documentationUrl: t.Optional(t.String({ description: 'the document url of the rule' })),
    resource: t.Optional(ResourceSchema),
    rule: t.Optional(t.String({ description: 'the rule which violate in execution' })),
    severity: t.Optional(t.String({ description: 'severity of violation' })),
    violationDetails: t.Optional(ViolationDetailsSchema),
    violationMessage: t.Optional(
      t.String({ description: 'the violation message of an execution' }),
    ),
  },
  { description: 'Message describing the result of an execution' },
)

export const SapDiscoveryResourceSchema = t.Object(
  {
    relatedResources: t.Optional(
      t.Array(t.String(), { description: 'A list of resource URIs related to this resource.' }),
    ),
    resourceKind: t.Optional(
      t.String({ description: 'ComputeInstance, ComputeDisk, VPC, Bare Metal server, etc.' }),
    ),
    resourceState: t.Optional(
      t.UnionEnum(
        ['RESOURCE_STATE_UNSPECIFIED', 'ADDED', 'UPDATED', 'REMOVED', 'REPLACED', 'MISSING'],
        {
          description: 'Indicates whether this is a new, updated, or missing resource.',
          default: undefined,
        },
      ),
    ),
    resourceType: t.Optional(
      t.UnionEnum(['RESOURCE_TYPE_UNSPECIFIED', 'COMPUTE', 'STORAGE', 'NETWORK'], {
        description: 'The type of this resource.',
        default: undefined,
      }),
    ),
    resourceUri: t.Optional(
      t.String({ description: 'URI of the resource, includes project, location, and name.' }),
    ),
    updateTime: t.Optional(
      t.String({
        description: 'Unix timestamp of when this resource last had its discovery data updated.',
      }),
    ),
  },
  { description: 'Message describing a resource.' },
)

export const SapDiscoveryComponentSchema = t.Object(
  {
    applicationType: t.Optional(t.String({ description: 'The component is a SAP application.' })),
    databaseType: t.Optional(t.String({ description: 'The component is a SAP database.' })),
    hostProject: t.Optional(
      t.String({ description: 'Pantheon Project in which the resources reside.' }),
    ),
    resources: t.Optional(
      t.Array(SapDiscoveryResourceSchema, { description: 'The resources in a component.' }),
    ),
    sid: t.Optional(
      t.String({
        description:
          'The sap identifier, used by the SAP software and helps differentiate systems for customers.',
      }),
    ),
  },
  { description: 'Message describing the system component.' },
)

export const SapDiscoveryMetadataSchema = t.Object(
  {
    customerRegion: t.Optional(
      t.String({
        description: "Customer region string for customer's use. Does not represent GCP region.",
      }),
    ),
    definedSystem: t.Optional(
      t.String({ description: 'Customer defined, something like "E-commerce pre prod"' }),
    ),
    environmentType: t.Optional(
      t.String({ description: 'Should be "prod", "QA", "dev", "staging", etc.' }),
    ),
    sapProduct: t.Optional(t.String({ description: 'This sap product name' })),
  },
  { description: 'Message describing SAP discovery system metadata' },
)

export const SapDiscoverySchema = t.Object(
  {
    applicationLayer: t.Optional(SapDiscoveryComponentSchema),
    databaseLayer: t.Optional(SapDiscoveryComponentSchema),
    metadata: t.Optional(SapDiscoveryMetadataSchema),
    systemId: t.Optional(
      t.String({
        description:
          'A combination of database SID, database instance URI and tenant DB name to make a unique identifier per-system.',
      }),
    ),
    updateTime: t.Optional(
      t.String({ description: 'Unix timestamp this system has been updated last.' }),
    ),
  },
  { description: 'The schema of SAP system discovery data.' },
)

export const SapValidationValidationDetailSchema = t.Object(
  {
    details: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'The pairs of metrics data: field name & field value.',
      }),
    ),
    sapValidationType: t.Optional(
      t.UnionEnum(
        ['SAP_VALIDATION_TYPE_UNSPECIFIED', 'SYSTEM', 'COROSYNC', 'PACEMAKER', 'HANA', 'NETWEAVER'],
        { description: 'The SAP system that the validation data is from.', default: undefined },
      ),
    ),
  },
  { description: 'Message describing the SAP validation metrics.' },
)

export const SapValidationSchema = t.Object(
  {
    validationDetails: t.Optional(
      t.Array(SapValidationValidationDetailSchema, {
        description: 'A list of SAP validation metrics data.',
      }),
    ),
  },
  {
    description:
      'A presentation of SAP workload insight. The schema of SAP workloads validation related data.',
  },
)

export const InsightSchema = t.Object(
  {
    sapDiscovery: t.Optional(SapDiscoverySchema),
    sapValidation: t.Optional(SapValidationSchema),
    sentTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. [Output only] Create time stamp', readOnly: true }),
    ),
  },
  { description: 'A presentation of host resource usage where the workload runs.' },
)

export const ListEvaluationsResponseSchema = t.Object(
  {
    evaluations: t.Optional(t.Array(EvaluationSchema, { description: 'The list of Evaluation' })),
    nextPageToken: t.Optional(
      t.String({ description: 'A token identifying a page of results the server should return.' }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'Message for response to listing Evaluations' },
)

export const ListExecutionResultsResponseSchema = t.Object(
  {
    executionResults: t.Optional(
      t.Array(ExecutionResultSchema, { description: 'The versions from the specified publisher.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'Message for response of list execution results' },
)

export const ListExecutionsResponseSchema = t.Object(
  {
    executions: t.Optional(t.Array(ExecutionSchema, { description: 'The list of Execution' })),
    nextPageToken: t.Optional(
      t.String({ description: 'A token identifying a page of results the server should return.' }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'Message for response to listing Executions' },
)

export const LocationSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: t.Optional(
      t.String({ description: 'The canonical id for this location. For example: `"us-east1"`.' }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { description: 'A resource that represents Google Cloud Platform location.' },
)

export const ListLocationsResponseSchema = t.Object(
  {
    locations: t.Optional(
      t.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
  },
  { description: 'The response message for Locations.ListLocations.' },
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

export const OperationSchema = t.Object(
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
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const ListOperationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
    operations: t.Optional(
      t.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  { description: 'The response message for Operations.ListOperations.' },
)

export const RuleSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'descrite rule in plain language' })),
    displayName: t.Optional(t.String({ description: 'the name display in UI' })),
    errorMessage: t.Optional(t.String({ description: 'the message template for rule' })),
    name: t.Optional(t.String({ description: 'rule name' })),
    primaryCategory: t.Optional(t.String({ description: 'the primary category' })),
    remediation: t.Optional(t.String({ description: 'the remediation for the rule' })),
    revisionId: t.ReadonlyOptional(
      t.String({ description: 'Output only. the version of the rule', readOnly: true }),
    ),
    secondaryCategory: t.Optional(t.String({ description: 'the secondary category' })),
    severity: t.Optional(t.String({ description: 'the severity of the rule' })),
    uri: t.Optional(t.String({ description: 'the docuement url for the rule' })),
  },
  { description: 'Message represent a rule' },
)

export const ListRulesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'A token identifying a page of results the server should return.' }),
    ),
    rules: t.Optional(t.Array(RuleSchema, { description: 'all rules in response' })),
  },
  { description: 'Mesesage of response of list rules' },
)

export const ScannedResourceSchema = t.Object(
  { resource: t.Optional(t.String({ description: 'resource name' })) },
  { description: 'Message of scanned resource' },
)

export const ListScannedResourcesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    scannedResources: t.Optional(
      t.Array(ScannedResourceSchema, { description: 'All scanned resources in response' }),
    ),
  },
  { description: 'Message for response to list scanned resources' },
)

export const OperationMetadataSchema = t.Object(
  {
    apiVersion: t.ReadonlyOptional(
      t.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the operation was created.', readOnly: true }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    requestedCancellation: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      }),
    ),
    statusMessage: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      }),
    ),
    target: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    verb: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Represents the metadata of the long-running operation.' },
)

export const RunEvaluationRequestSchema = t.Object(
  {
    execution: t.Optional(ExecutionSchema),
    executionId: t.Optional(
      t.String({
        description:
          'Required. Id of the requesting object If auto-generating Id server-side, remove this field and execution_id from the method_signature of Create RPC',
      }),
    ),
    requestId: t.Optional(
      t.String({
        description:
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      }),
    ),
  },
  { description: 'Message for creating a Execution' },
)

export const WriteInsightRequestSchema = t.Object(
  {
    insight: t.Optional(InsightSchema),
    requestId: t.Optional(
      t.String({
        description:
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      }),
    ),
  },
  { description: 'Request for sending the data insights.' },
)

export const WriteInsightResponseSchema = t.Object(
  {},
  { description: 'The response for write insights request.' },
)
