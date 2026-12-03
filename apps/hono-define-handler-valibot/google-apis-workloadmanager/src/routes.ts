import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CancelOperationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request message for Operations.CancelOperation.'),
)

export type CancelOperationRequest = v.InferOutput<typeof CancelOperationRequestSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const GceInstanceFilterSchema = v.pipe(
  v.partial(
    v.object({
      serviceAccounts: v.pipe(
        v.array(v.string()),
        v.description('Service account of compute engine'),
      ),
    }),
  ),
  v.description('Message describing compute engine instance filter'),
)

export type GceInstanceFilter = v.InferOutput<typeof GceInstanceFilterSchema>

export const ResourceFilterSchema = v.pipe(
  v.partial(
    v.object({
      gceInstanceFilter: v.pipe(
        GceInstanceFilterSchema,
        v.description('Filter compute engine resource'),
      ),
      inclusionLabels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('The label used for filter resource'),
      ),
      resourceIdPatterns: v.pipe(
        v.array(v.string()),
        v.description('The id pattern for filter resource'),
      ),
      scopes: v.pipe(v.array(v.string()), v.description('The scopes of evaluation resource')),
    }),
  ),
  v.description('Message describing resource filters'),
)

export type ResourceFilter = v.InferOutput<typeof ResourceFilterSchema>

export const ResourceStatusSchema = v.pipe(
  v.partial(
    v.object({
      rulesNewerVersions: v.pipe(
        v.array(v.string()),
        v.description('the new version of rule id if exists'),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'DELETING']),
        v.description('State of the resource'),
      ),
    }),
  ),
  v.description('Message describing resource status'),
)

export type ResourceStatus = v.InferOutput<typeof ResourceStatusSchema>

export const EvaluationSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. [Output only] Create time stamp'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(v.string(), v.description('Description of the Evaluation')),
      labels: v.pipe(v.record(v.string(), v.string()), v.description('Labels as key value pairs')),
      name: v.pipe(
        v.string(),
        v.description(
          "name of resource names have the form 'projects/{project_id}/locations/{location_id}/evaluations/{evaluation_id}'",
        ),
      ),
      resourceFilter: v.pipe(ResourceFilterSchema, v.description('annotations as key value pairs')),
      resourceStatus: v.pipe(
        ResourceStatusSchema,
        v.description('Output only. [Output only] The updated rule ids if exist.'),
        v.metadata({ readOnly: true }),
      ),
      ruleNames: v.pipe(v.array(v.string()), v.description('the name of the rule')),
      ruleVersions: v.pipe(
        v.array(v.string()),
        v.description('Output only. [Output only] The updated rule ids if exist.'),
        v.metadata({ readOnly: true }),
      ),
      schedule: v.pipe(
        v.string(),
        v.description('crontab format schedule for scheduled evaluation, example: 0 */3 * * *'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. [Output only] Update time stamp'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Message describing Evaluation object'),
)

export type Evaluation = v.InferOutput<typeof EvaluationSchema>

export const ExecutionSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description('Output only. [Output only] End time stamp'),
        v.metadata({ readOnly: true }),
      ),
      evaluationId: v.pipe(
        v.string(),
        v.description('Output only. [Output only] Evaluation ID'),
        v.metadata({ readOnly: true }),
      ),
      inventoryTime: v.pipe(
        v.string(),
        v.description('Output only. [Output only] Inventory time stamp'),
        v.metadata({ readOnly: true }),
      ),
      labels: v.pipe(v.record(v.string(), v.string()), v.description('Labels as key value pairs')),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of execution resource. The format is projects/{project}/locations/{location}/evaluations/{evaluation}/executions/{execution}',
        ),
      ),
      runType: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'ONE_TIME', 'SCHEDULED']),
        v.description(
          'type represent whether the execution executed directly by user or scheduled according evaluation.schedule field.',
        ),
      ),
      startTime: v.pipe(
        v.string(),
        v.description('Output only. [Output only] Start time stamp'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'RUNNING', 'SUCCEEDED', 'FAILED']),
        v.description('Output only. [Output only] State'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Message describing Execution object'),
)

export type Execution = v.InferOutput<typeof ExecutionSchema>

export const ResourceSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('the name of the resource')),
      serviceAccount: v.pipe(
        v.string(),
        v.description('the service account accosiate with resource'),
      ),
      type: v.pipe(v.string(), v.description('the type of reresource')),
    }),
  ),
  v.description('Message represent resource in execution result'),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const ViolationDetailsSchema = v.pipe(
  v.partial(
    v.object({
      asset: v.pipe(v.string(), v.description('the name of asset')),
      observed: v.pipe(v.record(v.string(), v.string()), v.description('observed')),
      serviceAccount: v.pipe(
        v.string(),
        v.description('the service account associate with resource'),
      ),
    }),
  ),
  v.description('Message describing the violdation in execution result'),
)

export type ViolationDetails = v.InferOutput<typeof ViolationDetailsSchema>

export const ExecutionResultSchema = v.pipe(
  v.partial(
    v.object({
      documentationUrl: v.pipe(v.string(), v.description('the document url of the rule')),
      resource: v.pipe(ResourceSchema, v.description('the violate resource')),
      rule: v.pipe(v.string(), v.description('the rule which violate in execution')),
      severity: v.pipe(v.string(), v.description('severity of violation')),
      violationDetails: v.pipe(
        ViolationDetailsSchema,
        v.description('the details of violation in result'),
      ),
      violationMessage: v.pipe(v.string(), v.description('the violation message of an execution')),
    }),
  ),
  v.description('Message describing the result of an execution'),
)

export type ExecutionResult = v.InferOutput<typeof ExecutionResultSchema>

export const SapDiscoveryResourceSchema = v.pipe(
  v.partial(
    v.object({
      relatedResources: v.pipe(
        v.array(v.string()),
        v.description('A list of resource URIs related to this resource.'),
      ),
      resourceKind: v.pipe(
        v.string(),
        v.description('ComputeInstance, ComputeDisk, VPC, Bare Metal server, etc.'),
      ),
      resourceState: v.pipe(
        v.picklist([
          'RESOURCE_STATE_UNSPECIFIED',
          'ADDED',
          'UPDATED',
          'REMOVED',
          'REPLACED',
          'MISSING',
        ]),
        v.description('Indicates whether this is a new, updated, or missing resource.'),
      ),
      resourceType: v.pipe(
        v.picklist(['RESOURCE_TYPE_UNSPECIFIED', 'COMPUTE', 'STORAGE', 'NETWORK']),
        v.description('The type of this resource.'),
      ),
      resourceUri: v.pipe(
        v.string(),
        v.description('URI of the resource, includes project, location, and name.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Unix timestamp of when this resource last had its discovery data updated.'),
      ),
    }),
  ),
  v.description('Message describing a resource.'),
)

export type SapDiscoveryResource = v.InferOutput<typeof SapDiscoveryResourceSchema>

export const SapDiscoveryComponentSchema = v.pipe(
  v.partial(
    v.object({
      applicationType: v.pipe(v.string(), v.description('The component is a SAP application.')),
      databaseType: v.pipe(v.string(), v.description('The component is a SAP database.')),
      hostProject: v.pipe(
        v.string(),
        v.description('Pantheon Project in which the resources reside.'),
      ),
      resources: v.pipe(
        v.array(SapDiscoveryResourceSchema),
        v.description('The resources in a component.'),
      ),
      sid: v.pipe(
        v.string(),
        v.description(
          'The sap identifier, used by the SAP software and helps differentiate systems for customers.',
        ),
      ),
    }),
  ),
  v.description('Message describing the system component.'),
)

export type SapDiscoveryComponent = v.InferOutput<typeof SapDiscoveryComponentSchema>

export const SapDiscoveryMetadataSchema = v.pipe(
  v.partial(
    v.object({
      customerRegion: v.pipe(
        v.string(),
        v.description("Customer region string for customer's use. Does not represent GCP region."),
      ),
      definedSystem: v.pipe(
        v.string(),
        v.description('Customer defined, something like "E-commerce pre prod"'),
      ),
      environmentType: v.pipe(
        v.string(),
        v.description('Should be "prod", "QA", "dev", "staging", etc.'),
      ),
      sapProduct: v.pipe(v.string(), v.description('This sap product name')),
    }),
  ),
  v.description('Message describing SAP discovery system metadata'),
)

export type SapDiscoveryMetadata = v.InferOutput<typeof SapDiscoveryMetadataSchema>

export const SapDiscoverySchema = v.pipe(
  v.partial(
    v.object({
      applicationLayer: v.pipe(
        SapDiscoveryComponentSchema,
        v.description('An SAP system may run without an application layer.'),
      ),
      databaseLayer: v.pipe(
        SapDiscoveryComponentSchema,
        v.description('An SAP System must have a database.'),
      ),
      metadata: v.pipe(
        SapDiscoveryMetadataSchema,
        v.description('The metadata for SAP system discovery data.'),
      ),
      systemId: v.pipe(
        v.string(),
        v.description(
          'A combination of database SID, database instance URI and tenant DB name to make a unique identifier per-system.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Unix timestamp this system has been updated last.'),
      ),
    }),
  ),
  v.description('The schema of SAP system discovery data.'),
)

export type SapDiscovery = v.InferOutput<typeof SapDiscoverySchema>

export const SapValidationValidationDetailSchema = v.pipe(
  v.partial(
    v.object({
      details: v.pipe(
        v.record(v.string(), v.string()),
        v.description('The pairs of metrics data: field name & field value.'),
      ),
      sapValidationType: v.pipe(
        v.picklist([
          'SAP_VALIDATION_TYPE_UNSPECIFIED',
          'SYSTEM',
          'COROSYNC',
          'PACEMAKER',
          'HANA',
          'NETWEAVER',
        ]),
        v.description('The SAP system that the validation data is from.'),
      ),
    }),
  ),
  v.description('Message describing the SAP validation metrics.'),
)

export type SapValidationValidationDetail = v.InferOutput<
  typeof SapValidationValidationDetailSchema
>

export const SapValidationSchema = v.pipe(
  v.partial(
    v.object({
      validationDetails: v.pipe(
        v.array(SapValidationValidationDetailSchema),
        v.description('A list of SAP validation metrics data.'),
      ),
    }),
  ),
  v.description(
    'A presentation of SAP workload insight. The schema of SAP workloads validation related data.',
  ),
)

export type SapValidation = v.InferOutput<typeof SapValidationSchema>

export const InsightSchema = v.pipe(
  v.partial(
    v.object({
      sapDiscovery: v.pipe(
        SapDiscoverySchema,
        v.description(
          'The insights data for sap system discovery. This is a copy of SAP System proto and should get updated whenever that one changes.',
        ),
      ),
      sapValidation: v.pipe(
        SapValidationSchema,
        v.description('The insights data for the sap workload validation.'),
      ),
      sentTime: v.pipe(
        v.string(),
        v.description('Output only. [Output only] Create time stamp'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A presentation of host resource usage where the workload runs.'),
)

export type Insight = v.InferOutput<typeof InsightSchema>

export const ListEvaluationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      evaluations: v.pipe(v.array(EvaluationSchema), v.description('The list of Evaluation')),
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token identifying a page of results the server should return.'),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('Message for response to listing Evaluations'),
)

export type ListEvaluationsResponse = v.InferOutput<typeof ListEvaluationsResponseSchema>

export const ListExecutionResultsResponseSchema = v.pipe(
  v.partial(
    v.object({
      executionResults: v.pipe(
        v.array(ExecutionResultSchema),
        v.description('The versions from the specified publisher.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('Message for response of list execution results'),
)

export type ListExecutionResultsResponse = v.InferOutput<typeof ListExecutionResultsResponseSchema>

export const ListExecutionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      executions: v.pipe(v.array(ExecutionSchema), v.description('The list of Execution')),
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token identifying a page of results the server should return.'),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('Message for response to listing Executions'),
)

export type ListExecutionsResponse = v.InferOutput<typeof ListExecutionsResponseSchema>

export const LocationSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
        ),
      ),
      locationId: v.pipe(
        v.string(),
        v.description('The canonical id for this location. For example: `"us-east1"`.'),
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
          'Service-specific metadata. For example the available capacity at the given location.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
        ),
      ),
    }),
  ),
  v.description('A resource that represents Google Cloud Platform location.'),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const ListLocationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      locations: v.pipe(
        v.array(LocationSchema),
        v.description('A list of locations that matches the specified filter in the request.'),
      ),
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
    }),
  ),
  v.description('The response message for Locations.ListLocations.'),
)

export type ListLocationsResponse = v.InferOutput<typeof ListLocationsResponseSchema>

export const StatusSchema = v.pipe(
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

export type Status = v.InferOutput<typeof StatusSchema>

export const OperationSchema = v.pipe(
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
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const ListOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
      operations: v.pipe(
        v.array(OperationSchema),
        v.description('A list of operations that matches the specified filter in the request.'),
      ),
    }),
  ),
  v.description('The response message for Operations.ListOperations.'),
)

export type ListOperationsResponse = v.InferOutput<typeof ListOperationsResponseSchema>

export const RuleSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('descrite rule in plain language')),
      displayName: v.pipe(v.string(), v.description('the name display in UI')),
      errorMessage: v.pipe(v.string(), v.description('the message template for rule')),
      name: v.pipe(v.string(), v.description('rule name')),
      primaryCategory: v.pipe(v.string(), v.description('the primary category')),
      remediation: v.pipe(v.string(), v.description('the remediation for the rule')),
      revisionId: v.pipe(
        v.string(),
        v.description('Output only. the version of the rule'),
        v.metadata({ readOnly: true }),
      ),
      secondaryCategory: v.pipe(v.string(), v.description('the secondary category')),
      severity: v.pipe(v.string(), v.description('the severity of the rule')),
      uri: v.pipe(v.string(), v.description('the docuement url for the rule')),
    }),
  ),
  v.description('Message represent a rule'),
)

export type Rule = v.InferOutput<typeof RuleSchema>

export const ListRulesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token identifying a page of results the server should return.'),
      ),
      rules: v.pipe(v.array(RuleSchema), v.description('all rules in response')),
    }),
  ),
  v.description('Mesesage of response of list rules'),
)

export type ListRulesResponse = v.InferOutput<typeof ListRulesResponseSchema>

export const ScannedResourceSchema = v.pipe(
  v.partial(v.object({ resource: v.pipe(v.string(), v.description('resource name')) })),
  v.description('Message of scanned resource'),
)

export type ScannedResource = v.InferOutput<typeof ScannedResourceSchema>

export const ListScannedResourcesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      scannedResources: v.pipe(
        v.array(ScannedResourceSchema),
        v.description('All scanned resources in response'),
      ),
    }),
  ),
  v.description('Message for response to list scanned resources'),
)

export type ListScannedResourcesResponse = v.InferOutput<typeof ListScannedResourcesResponseSchema>

export const OperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      apiVersion: v.pipe(
        v.string(),
        v.description('Output only. API version used to start the operation.'),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time the operation was created.'),
        v.metadata({ readOnly: true }),
      ),
      endTime: v.pipe(
        v.string(),
        v.description('Output only. The time the operation finished running.'),
        v.metadata({ readOnly: true }),
      ),
      requestedCancellation: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      statusMessage: v.pipe(
        v.string(),
        v.description('Output only. Human-readable status of the operation, if any.'),
        v.metadata({ readOnly: true }),
      ),
      target: v.pipe(
        v.string(),
        v.description('Output only. Server-defined resource path for the target of the operation.'),
        v.metadata({ readOnly: true }),
      ),
      verb: v.pipe(
        v.string(),
        v.description('Output only. Name of the verb executed by the operation.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Represents the metadata of the long-running operation.'),
)

export type OperationMetadata = v.InferOutput<typeof OperationMetadataSchema>

export const RunEvaluationRequestSchema = v.pipe(
  v.partial(
    v.object({
      execution: v.pipe(ExecutionSchema, v.description('Required. The resource being created')),
      executionId: v.pipe(
        v.string(),
        v.description(
          'Required. Id of the requesting object If auto-generating Id server-side, remove this field and execution_id from the method_signature of Create RPC',
        ),
      ),
      requestId: v.pipe(
        v.string(),
        v.description(
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
        ),
      ),
    }),
  ),
  v.description('Message for creating a Execution'),
)

export type RunEvaluationRequest = v.InferOutput<typeof RunEvaluationRequestSchema>

export const WriteInsightRequestSchema = v.pipe(
  v.partial(
    v.object({
      insight: v.pipe(InsightSchema, v.description('Required. The metrics data details.')),
      requestId: v.pipe(
        v.string(),
        v.description(
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
        ),
      ),
    }),
  ),
  v.description('Request for sending the data insights.'),
)

export type WriteInsightRequest = v.InferOutput<typeof WriteInsightRequestSchema>

export const WriteInsightResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The response for write insights request.'),
)

export type WriteInsightResponse = v.InferOutput<typeof WriteInsightResponseSchema>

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

export const postV1LocationInsightsWriteInsightHandler = defineHandler({
  param: v.object({ location: v.string() }),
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
  json: WriteInsightRequestSchema,
  response: WriteInsightResponseSchema,
})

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
  response: OperationSchema,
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
    }),
  ),
  response: EmptySchema,
})

export const postV1NameExecutionsRunHandler = defineHandler({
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
  json: RunEvaluationRequestSchema,
  response: OperationSchema,
})

export const getV1NameLocationsHandler = defineHandler({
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
  response: ListLocationsResponseSchema,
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
  response: ListOperationsResponseSchema,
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
  json: CancelOperationRequestSchema,
  response: EmptySchema,
})

export const getV1ParentEvaluationsHandler = defineHandler({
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
      filter: v.string(),
      orderBy: v.string(),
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
  response: ListEvaluationsResponseSchema,
})

export const postV1ParentEvaluationsHandler = defineHandler({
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
      evaluationId: v.string(),
      requestId: v.string(),
    }),
  ),
  json: EvaluationSchema,
  response: OperationSchema,
})

export const getV1ParentExecutionsHandler = defineHandler({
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
      filter: v.string(),
      orderBy: v.string(),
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
  response: ListExecutionsResponseSchema,
})

export const getV1ParentResultsHandler = defineHandler({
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
  response: ListExecutionResultsResponseSchema,
})

export const getV1ParentRulesHandler = defineHandler({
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
  response: ListRulesResponseSchema,
})

export const getV1ParentScannedResourcesHandler = defineHandler({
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
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      rule: v.string(),
    }),
  ),
  response: ListScannedResourcesResponseSchema,
})
