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

export const CancelOperationRequestSchema = Type.Object(
  {},
  {
    ref: 'CancelOperationRequest',
    description: 'The request message for Operations.CancelOperation.',
  },
)

export type CancelOperationRequest = Static<typeof CancelOperationRequestSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const GceInstanceFilterSchema = Type.Object(
  {
    serviceAccounts: Type.Optional(
      Type.Array(Type.String(), { description: 'Service account of compute engine' }),
    ),
  },
  { ref: 'GceInstanceFilter', description: 'Message describing compute engine instance filter' },
)

export type GceInstanceFilter = Static<typeof GceInstanceFilterSchema>

export const ResourceFilterSchema = Type.Object(
  {
    gceInstanceFilter: Type.Optional(GceInstanceFilterSchema),
    inclusionLabels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'The label used for filter resource',
      }),
    ),
    resourceIdPatterns: Type.Optional(
      Type.Array(Type.String(), { description: 'The id pattern for filter resource' }),
    ),
    scopes: Type.Optional(
      Type.Array(Type.String(), { description: 'The scopes of evaluation resource' }),
    ),
  },
  { ref: 'ResourceFilter', description: 'Message describing resource filters' },
)

export type ResourceFilter = Static<typeof ResourceFilterSchema>

export const ResourceStatusSchema = Type.Object(
  {
    rulesNewerVersions: Type.Optional(
      Type.Array(Type.String(), { description: 'the new version of rule id if exists' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('ACTIVE'),
          Type.Literal('DELETING'),
        ],
        { description: 'State of the resource' },
      ),
    ),
  },
  { ref: 'ResourceStatus', description: 'Message describing resource status' },
)

export type ResourceStatus = Static<typeof ResourceStatusSchema>

export const EvaluationSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Output only. [Output only] Create time stamp', readOnly: true }),
    ),
    description: Type.Optional(Type.String({ description: 'Description of the Evaluation' })),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'Labels as key value pairs' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "name of resource names have the form 'projects/{project_id}/locations/{location_id}/evaluations/{evaluation_id}'",
      }),
    ),
    resourceFilter: Type.Optional(ResourceFilterSchema),
    resourceStatus: Type.Optional(ResourceStatusSchema),
    ruleNames: Type.Optional(Type.Array(Type.String(), { description: 'the name of the rule' })),
    ruleVersions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. [Output only] The updated rule ids if exist.',
        readOnly: true,
      }),
    ),
    schedule: Type.Optional(
      Type.String({
        description: 'crontab format schedule for scheduled evaluation, example: 0 */3 * * *',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. [Output only] Update time stamp', readOnly: true }),
    ),
  },
  { ref: 'Evaluation', description: 'Message describing Evaluation object' },
)

export type Evaluation = Static<typeof EvaluationSchema>

export const ExecutionSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({ description: 'Output only. [Output only] End time stamp', readOnly: true }),
    ),
    evaluationId: Type.Optional(
      Type.String({ description: 'Output only. [Output only] Evaluation ID', readOnly: true }),
    ),
    inventoryTime: Type.Optional(
      Type.String({
        description: 'Output only. [Output only] Inventory time stamp',
        readOnly: true,
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'Labels as key value pairs' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of execution resource. The format is projects/{project}/locations/{location}/evaluations/{evaluation}/executions/{execution}',
      }),
    ),
    runType: Type.Optional(
      Type.Union(
        [Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('ONE_TIME'), Type.Literal('SCHEDULED')],
        {
          description:
            'type represent whether the execution executed directly by user or scheduled according evaluation.schedule field.',
        },
      ),
    ),
    startTime: Type.Optional(
      Type.String({ description: 'Output only. [Output only] Start time stamp', readOnly: true }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('RUNNING'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
        ],
        { description: 'Output only. [Output only] State', readOnly: true },
      ),
    ),
  },
  { ref: 'Execution', description: 'Message describing Execution object' },
)

export type Execution = Static<typeof ExecutionSchema>

export const ResourceSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'the name of the resource' })),
    serviceAccount: Type.Optional(
      Type.String({ description: 'the service account accosiate with resource' }),
    ),
    type: Type.Optional(Type.String({ description: 'the type of reresource' })),
  },
  { ref: 'Resource', description: 'Message represent resource in execution result' },
)

export type Resource = Static<typeof ResourceSchema>

export const ViolationDetailsSchema = Type.Object(
  {
    asset: Type.Optional(Type.String({ description: 'the name of asset' })),
    observed: Type.Optional(Type.Record(Type.String(), Type.String(), { description: 'observed' })),
    serviceAccount: Type.Optional(
      Type.String({ description: 'the service account associate with resource' }),
    ),
  },
  { ref: 'ViolationDetails', description: 'Message describing the violdation in execution result' },
)

export type ViolationDetails = Static<typeof ViolationDetailsSchema>

export const ExecutionResultSchema = Type.Object(
  {
    documentationUrl: Type.Optional(Type.String({ description: 'the document url of the rule' })),
    resource: Type.Optional(ResourceSchema),
    rule: Type.Optional(Type.String({ description: 'the rule which violate in execution' })),
    severity: Type.Optional(Type.String({ description: 'severity of violation' })),
    violationDetails: Type.Optional(ViolationDetailsSchema),
    violationMessage: Type.Optional(
      Type.String({ description: 'the violation message of an execution' }),
    ),
  },
  { ref: 'ExecutionResult', description: 'Message describing the result of an execution' },
)

export type ExecutionResult = Static<typeof ExecutionResultSchema>

export const SapDiscoveryResourceSchema = Type.Object(
  {
    relatedResources: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of resource URIs related to this resource.',
      }),
    ),
    resourceKind: Type.Optional(
      Type.String({ description: 'ComputeInstance, ComputeDisk, VPC, Bare Metal server, etc.' }),
    ),
    resourceState: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESOURCE_STATE_UNSPECIFIED'),
          Type.Literal('ADDED'),
          Type.Literal('UPDATED'),
          Type.Literal('REMOVED'),
          Type.Literal('REPLACED'),
          Type.Literal('MISSING'),
        ],
        { description: 'Indicates whether this is a new, updated, or missing resource.' },
      ),
    ),
    resourceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESOURCE_TYPE_UNSPECIFIED'),
          Type.Literal('COMPUTE'),
          Type.Literal('STORAGE'),
          Type.Literal('NETWORK'),
        ],
        { description: 'The type of this resource.' },
      ),
    ),
    resourceUri: Type.Optional(
      Type.String({ description: 'URI of the resource, includes project, location, and name.' }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Unix timestamp of when this resource last had its discovery data updated.',
      }),
    ),
  },
  { ref: 'SapDiscoveryResource', description: 'Message describing a resource.' },
)

export type SapDiscoveryResource = Static<typeof SapDiscoveryResourceSchema>

export const SapDiscoveryComponentSchema = Type.Object(
  {
    applicationType: Type.Optional(
      Type.String({ description: 'The component is a SAP application.' }),
    ),
    databaseType: Type.Optional(Type.String({ description: 'The component is a SAP database.' })),
    hostProject: Type.Optional(
      Type.String({ description: 'Pantheon Project in which the resources reside.' }),
    ),
    resources: Type.Optional(
      Type.Array(SapDiscoveryResourceSchema, { description: 'The resources in a component.' }),
    ),
    sid: Type.Optional(
      Type.String({
        description:
          'The sap identifier, used by the SAP software and helps differentiate systems for customers.',
      }),
    ),
  },
  { ref: 'SapDiscoveryComponent', description: 'Message describing the system component.' },
)

export type SapDiscoveryComponent = Static<typeof SapDiscoveryComponentSchema>

export const SapDiscoveryMetadataSchema = Type.Object(
  {
    customerRegion: Type.Optional(
      Type.String({
        description: "Customer region string for customer's use. Does not represent GCP region.",
      }),
    ),
    definedSystem: Type.Optional(
      Type.String({ description: 'Customer defined, something like "E-commerce pre prod"' }),
    ),
    environmentType: Type.Optional(
      Type.String({ description: 'Should be "prod", "QA", "dev", "staging", etc.' }),
    ),
    sapProduct: Type.Optional(Type.String({ description: 'This sap product name' })),
  },
  { ref: 'SapDiscoveryMetadata', description: 'Message describing SAP discovery system metadata' },
)

export type SapDiscoveryMetadata = Static<typeof SapDiscoveryMetadataSchema>

export const SapDiscoverySchema = Type.Object(
  {
    applicationLayer: Type.Optional(SapDiscoveryComponentSchema),
    databaseLayer: Type.Optional(SapDiscoveryComponentSchema),
    metadata: Type.Optional(SapDiscoveryMetadataSchema),
    systemId: Type.Optional(
      Type.String({
        description:
          'A combination of database SID, database instance URI and tenant DB name to make a unique identifier per-system.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Unix timestamp this system has been updated last.' }),
    ),
  },
  { ref: 'SapDiscovery', description: 'The schema of SAP system discovery data.' },
)

export type SapDiscovery = Static<typeof SapDiscoverySchema>

export const SapValidationValidationDetailSchema = Type.Object(
  {
    details: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'The pairs of metrics data: field name & field value.',
      }),
    ),
    sapValidationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SAP_VALIDATION_TYPE_UNSPECIFIED'),
          Type.Literal('SYSTEM'),
          Type.Literal('COROSYNC'),
          Type.Literal('PACEMAKER'),
          Type.Literal('HANA'),
          Type.Literal('NETWEAVER'),
        ],
        { description: 'The SAP system that the validation data is from.' },
      ),
    ),
  },
  {
    ref: 'SapValidationValidationDetail',
    description: 'Message describing the SAP validation metrics.',
  },
)

export type SapValidationValidationDetail = Static<typeof SapValidationValidationDetailSchema>

export const SapValidationSchema = Type.Object(
  {
    validationDetails: Type.Optional(
      Type.Array(SapValidationValidationDetailSchema, {
        description: 'A list of SAP validation metrics data.',
      }),
    ),
  },
  {
    ref: 'SapValidation',
    description:
      'A presentation of SAP workload insight. The schema of SAP workloads validation related data.',
  },
)

export type SapValidation = Static<typeof SapValidationSchema>

export const InsightSchema = Type.Object(
  {
    sapDiscovery: Type.Optional(SapDiscoverySchema),
    sapValidation: Type.Optional(SapValidationSchema),
    sentTime: Type.Optional(
      Type.String({ description: 'Output only. [Output only] Create time stamp', readOnly: true }),
    ),
  },
  { ref: 'Insight', description: 'A presentation of host resource usage where the workload runs.' },
)

export type Insight = Static<typeof InsightSchema>

export const ListEvaluationsResponseSchema = Type.Object(
  {
    evaluations: Type.Optional(
      Type.Array(EvaluationSchema, { description: 'The list of Evaluation' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'A token identifying a page of results the server should return.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { ref: 'ListEvaluationsResponse', description: 'Message for response to listing Evaluations' },
)

export type ListEvaluationsResponse = Static<typeof ListEvaluationsResponseSchema>

export const ListExecutionResultsResponseSchema = Type.Object(
  {
    executionResults: Type.Optional(
      Type.Array(ExecutionResultSchema, {
        description: 'The versions from the specified publisher.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    ref: 'ListExecutionResultsResponse',
    description: 'Message for response of list execution results',
  },
)

export type ListExecutionResultsResponse = Static<typeof ListExecutionResultsResponseSchema>

export const ListExecutionsResponseSchema = Type.Object(
  {
    executions: Type.Optional(
      Type.Array(ExecutionSchema, { description: 'The list of Execution' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'A token identifying a page of results the server should return.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { ref: 'ListExecutionsResponse', description: 'Message for response to listing Executions' },
)

export type ListExecutionsResponse = Static<typeof ListExecutionsResponseSchema>

export const LocationSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: Type.Optional(
      Type.String({
        description: 'The canonical id for this location. For example: `"us-east1"`.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata. For example the available capacity at the given location.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { ref: 'Location', description: 'A resource that represents Google Cloud Platform location.' },
)

export type Location = Static<typeof LocationSchema>

export const ListLocationsResponseSchema = Type.Object(
  {
    locations: Type.Optional(
      Type.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
  },
  {
    ref: 'ListLocationsResponse',
    description: 'The response message for Locations.ListLocations.',
  },
)

export type ListLocationsResponse = Static<typeof ListLocationsResponseSchema>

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

export const OperationSchema = Type.Object(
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
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const ListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'ListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type ListOperationsResponse = Static<typeof ListOperationsResponseSchema>

export const RuleSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'descrite rule in plain language' })),
    displayName: Type.Optional(Type.String({ description: 'the name display in UI' })),
    errorMessage: Type.Optional(Type.String({ description: 'the message template for rule' })),
    name: Type.Optional(Type.String({ description: 'rule name' })),
    primaryCategory: Type.Optional(Type.String({ description: 'the primary category' })),
    remediation: Type.Optional(Type.String({ description: 'the remediation for the rule' })),
    revisionId: Type.Optional(
      Type.String({ description: 'Output only. the version of the rule', readOnly: true }),
    ),
    secondaryCategory: Type.Optional(Type.String({ description: 'the secondary category' })),
    severity: Type.Optional(Type.String({ description: 'the severity of the rule' })),
    uri: Type.Optional(Type.String({ description: 'the docuement url for the rule' })),
  },
  { ref: 'Rule', description: 'Message represent a rule' },
)

export type Rule = Static<typeof RuleSchema>

export const ListRulesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description: 'A token identifying a page of results the server should return.',
      }),
    ),
    rules: Type.Optional(Type.Array(RuleSchema, { description: 'all rules in response' })),
  },
  { ref: 'ListRulesResponse', description: 'Mesesage of response of list rules' },
)

export type ListRulesResponse = Static<typeof ListRulesResponseSchema>

export const ScannedResourceSchema = Type.Object(
  { resource: Type.Optional(Type.String({ description: 'resource name' })) },
  { ref: 'ScannedResource', description: 'Message of scanned resource' },
)

export type ScannedResource = Static<typeof ScannedResourceSchema>

export const ListScannedResourcesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    scannedResources: Type.Optional(
      Type.Array(ScannedResourceSchema, { description: 'All scanned resources in response' }),
    ),
  },
  {
    ref: 'ListScannedResourcesResponse',
    description: 'Message for response to list scanned resources',
  },
)

export type ListScannedResourcesResponse = Static<typeof ListScannedResourcesResponseSchema>

export const OperationMetadataSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    requestedCancellation: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      }),
    ),
    statusMessage: Type.Optional(
      Type.String({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      }),
    ),
    target: Type.Optional(
      Type.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    verb: Type.Optional(
      Type.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'OperationMetadata',
    description: 'Represents the metadata of the long-running operation.',
  },
)

export type OperationMetadata = Static<typeof OperationMetadataSchema>

export const RunEvaluationRequestSchema = Type.Object(
  {
    execution: Type.Optional(ExecutionSchema),
    executionId: Type.Optional(
      Type.String({
        description:
          'Required. Id of the requesting object If auto-generating Id server-side, remove this field and execution_id from the method_signature of Create RPC',
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      }),
    ),
  },
  { ref: 'RunEvaluationRequest', description: 'Message for creating a Execution' },
)

export type RunEvaluationRequest = Static<typeof RunEvaluationRequestSchema>

export const WriteInsightRequestSchema = Type.Object(
  {
    insight: Type.Optional(InsightSchema),
    requestId: Type.Optional(
      Type.String({
        description:
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      }),
    ),
  },
  { ref: 'WriteInsightRequest', description: 'Request for sending the data insights.' },
)

export type WriteInsightRequest = Static<typeof WriteInsightRequestSchema>

export const WriteInsightResponseSchema = Type.Object(
  {},
  { ref: 'WriteInsightResponse', description: 'The response for write insights request.' },
)

export type WriteInsightResponse = Static<typeof WriteInsightResponseSchema>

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
