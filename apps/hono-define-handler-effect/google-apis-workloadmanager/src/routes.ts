import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const CancelOperationRequestSchema = Schema.Struct({}).annotate({
  description: 'The request message for Operations.CancelOperation.',
})

export type CancelOperationRequest = Schema.Schema.Type<typeof CancelOperationRequestSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const GceInstanceFilterSchema = Schema.Struct({
  serviceAccounts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Service account of compute engine' }),
  ),
}).annotate({ description: 'Message describing compute engine instance filter' })

export type GceInstanceFilter = Schema.Schema.Type<typeof GceInstanceFilterSchema>

export const ResourceFilterSchema = Schema.Struct({
  gceInstanceFilter: Schema.optionalKey(
    GceInstanceFilterSchema.annotate({ description: 'Filter compute engine resource' }),
  ),
  inclusionLabels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The label used for filter resource',
    }),
  ),
  resourceIdPatterns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The id pattern for filter resource' }),
  ),
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The scopes of evaluation resource' }),
  ),
}).annotate({ description: 'Message describing resource filters' })

export type ResourceFilter = Schema.Schema.Type<typeof ResourceFilterSchema>

export const ResourceStatusSchema = Schema.Struct({
  rulesNewerVersions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'the new version of rule id if exists' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'DELETING']).annotate({
      description: 'State of the resource',
    }),
  ),
}).annotate({ description: 'Message describing resource status' })

export type ResourceStatus = Schema.Schema.Type<typeof ResourceStatusSchema>

export const EvaluationSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. [Output only] Create time stamp',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the Evaluation' }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Labels as key value pairs',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "name of resource names have the form 'projects/{project_id}/locations/{location_id}/evaluations/{evaluation_id}'",
    }),
  ),
  resourceFilter: Schema.optionalKey(
    ResourceFilterSchema.annotate({ description: 'annotations as key value pairs' }),
  ),
  resourceStatus: Schema.optionalKey(
    ResourceStatusSchema.annotate({
      description: 'Output only. [Output only] The updated rule ids if exist.',
      readOnly: true,
    }),
  ),
  ruleNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'the name of the rule' }),
  ),
  ruleVersions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. [Output only] The updated rule ids if exist.',
      readOnly: true,
    }),
  ),
  schedule: Schema.optionalKey(
    Schema.String.annotate({
      description: 'crontab format schedule for scheduled evaluation, example: 0 */3 * * *',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. [Output only] Update time stamp',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Message describing Evaluation object' })

export type Evaluation = Schema.Schema.Type<typeof EvaluationSchema>

export const ExecutionSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. [Output only] End time stamp',
      readOnly: true,
    }),
  ),
  evaluationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. [Output only] Evaluation ID',
      readOnly: true,
    }),
  ),
  inventoryTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. [Output only] Inventory time stamp',
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Labels as key value pairs',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of execution resource. The format is projects/{project}/locations/{location}/evaluations/{evaluation}/executions/{execution}',
    }),
  ),
  runType: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'ONE_TIME', 'SCHEDULED']).annotate({
      description:
        'type represent whether the execution executed directly by user or scheduled according evaluation.schedule field.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. [Output only] Start time stamp',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'RUNNING', 'SUCCEEDED', 'FAILED']).annotate({
      description: 'Output only. [Output only] State',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Message describing Execution object' })

export type Execution = Schema.Schema.Type<typeof ExecutionSchema>

export const ResourceSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'the name of the resource' })),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({ description: 'the service account accosiate with resource' }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'the type of reresource' })),
}).annotate({ description: 'Message represent resource in execution result' })

export type Resource = Schema.Schema.Type<typeof ResourceSchema>

export const ViolationDetailsSchema = Schema.Struct({
  asset: Schema.optionalKey(Schema.String.annotate({ description: 'the name of asset' })),
  observed: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({ description: 'observed' }),
  ),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({ description: 'the service account associate with resource' }),
  ),
}).annotate({ description: 'Message describing the violdation in execution result' })

export type ViolationDetails = Schema.Schema.Type<typeof ViolationDetailsSchema>

export const ExecutionResultSchema = Schema.Struct({
  documentationUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'the document url of the rule' }),
  ),
  resource: Schema.optionalKey(ResourceSchema.annotate({ description: 'the violate resource' })),
  rule: Schema.optionalKey(
    Schema.String.annotate({ description: 'the rule which violate in execution' }),
  ),
  severity: Schema.optionalKey(Schema.String.annotate({ description: 'severity of violation' })),
  violationDetails: Schema.optionalKey(
    ViolationDetailsSchema.annotate({ description: 'the details of violation in result' }),
  ),
  violationMessage: Schema.optionalKey(
    Schema.String.annotate({ description: 'the violation message of an execution' }),
  ),
}).annotate({ description: 'Message describing the result of an execution' })

export type ExecutionResult = Schema.Schema.Type<typeof ExecutionResultSchema>

export const SapDiscoveryResourceSchema = Schema.Struct({
  relatedResources: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of resource URIs related to this resource.',
    }),
  ),
  resourceKind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ComputeInstance, ComputeDisk, VPC, Bare Metal server, etc.',
    }),
  ),
  resourceState: Schema.optionalKey(
    Schema.Literals([
      'RESOURCE_STATE_UNSPECIFIED',
      'ADDED',
      'UPDATED',
      'REMOVED',
      'REPLACED',
      'MISSING',
    ]).annotate({ description: 'Indicates whether this is a new, updated, or missing resource.' }),
  ),
  resourceType: Schema.optionalKey(
    Schema.Literals(['RESOURCE_TYPE_UNSPECIFIED', 'COMPUTE', 'STORAGE', 'NETWORK']).annotate({
      description: 'The type of this resource.',
    }),
  ),
  resourceUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URI of the resource, includes project, location, and name.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unix timestamp of when this resource last had its discovery data updated.',
    }),
  ),
}).annotate({ description: 'Message describing a resource.' })

export type SapDiscoveryResource = Schema.Schema.Type<typeof SapDiscoveryResourceSchema>

export const SapDiscoveryComponentSchema = Schema.Struct({
  applicationType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The component is a SAP application.' }),
  ),
  databaseType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The component is a SAP database.' }),
  ),
  hostProject: Schema.optionalKey(
    Schema.String.annotate({ description: 'Pantheon Project in which the resources reside.' }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(SapDiscoveryResourceSchema).annotate({
      description: 'The resources in a component.',
    }),
  ),
  sid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sap identifier, used by the SAP software and helps differentiate systems for customers.',
    }),
  ),
}).annotate({ description: 'Message describing the system component.' })

export type SapDiscoveryComponent = Schema.Schema.Type<typeof SapDiscoveryComponentSchema>

export const SapDiscoveryMetadataSchema = Schema.Struct({
  customerRegion: Schema.optionalKey(
    Schema.String.annotate({
      description: "Customer region string for customer's use. Does not represent GCP region.",
    }),
  ),
  definedSystem: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Customer defined, something like "E-commerce pre prod"',
    }),
  ),
  environmentType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Should be "prod", "QA", "dev", "staging", etc.' }),
  ),
  sapProduct: Schema.optionalKey(Schema.String.annotate({ description: 'This sap product name' })),
}).annotate({ description: 'Message describing SAP discovery system metadata' })

export type SapDiscoveryMetadata = Schema.Schema.Type<typeof SapDiscoveryMetadataSchema>

export const SapDiscoverySchema = Schema.Struct({
  applicationLayer: Schema.optionalKey(
    SapDiscoveryComponentSchema.annotate({
      description: 'An SAP system may run without an application layer.',
    }),
  ),
  databaseLayer: Schema.optionalKey(
    SapDiscoveryComponentSchema.annotate({ description: 'An SAP System must have a database.' }),
  ),
  metadata: Schema.optionalKey(
    SapDiscoveryMetadataSchema.annotate({
      description: 'The metadata for SAP system discovery data.',
    }),
  ),
  systemId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A combination of database SID, database instance URI and tenant DB name to make a unique identifier per-system.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unix timestamp this system has been updated last.' }),
  ),
}).annotate({ description: 'The schema of SAP system discovery data.' })

export type SapDiscovery = Schema.Schema.Type<typeof SapDiscoverySchema>

export const SapValidationValidationDetailSchema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The pairs of metrics data: field name & field value.',
    }),
  ),
  sapValidationType: Schema.optionalKey(
    Schema.Literals([
      'SAP_VALIDATION_TYPE_UNSPECIFIED',
      'SYSTEM',
      'COROSYNC',
      'PACEMAKER',
      'HANA',
      'NETWEAVER',
    ]).annotate({ description: 'The SAP system that the validation data is from.' }),
  ),
}).annotate({ description: 'Message describing the SAP validation metrics.' })

export type SapValidationValidationDetail = Schema.Schema.Type<
  typeof SapValidationValidationDetailSchema
>

export const SapValidationSchema = Schema.Struct({
  validationDetails: Schema.optionalKey(
    Schema.Array(SapValidationValidationDetailSchema).annotate({
      description: 'A list of SAP validation metrics data.',
    }),
  ),
}).annotate({
  description:
    'A presentation of SAP workload insight. The schema of SAP workloads validation related data.',
})

export type SapValidation = Schema.Schema.Type<typeof SapValidationSchema>

export const InsightSchema = Schema.Struct({
  sapDiscovery: Schema.optionalKey(
    SapDiscoverySchema.annotate({
      description:
        'The insights data for sap system discovery. This is a copy of SAP System proto and should get updated whenever that one changes.',
    }),
  ),
  sapValidation: Schema.optionalKey(
    SapValidationSchema.annotate({
      description: 'The insights data for the sap workload validation.',
    }),
  ),
  sentTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. [Output only] Create time stamp',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A presentation of host resource usage where the workload runs.' })

export type Insight = Schema.Schema.Type<typeof InsightSchema>

export const ListEvaluationsResponseSchema = Schema.Struct({
  evaluations: Schema.optionalKey(
    Schema.Array(EvaluationSchema).annotate({ description: 'The list of Evaluation' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A token identifying a page of results the server should return.',
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'Message for response to listing Evaluations' })

export type ListEvaluationsResponse = Schema.Schema.Type<typeof ListEvaluationsResponseSchema>

export const ListExecutionResultsResponseSchema = Schema.Struct({
  executionResults: Schema.optionalKey(
    Schema.Array(ExecutionResultSchema).annotate({
      description: 'The versions from the specified publisher.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
}).annotate({ description: 'Message for response of list execution results' })

export type ListExecutionResultsResponse = Schema.Schema.Type<
  typeof ListExecutionResultsResponseSchema
>

export const ListExecutionsResponseSchema = Schema.Struct({
  executions: Schema.optionalKey(
    Schema.Array(ExecutionSchema).annotate({ description: 'The list of Execution' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A token identifying a page of results the server should return.',
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'Message for response to listing Executions' })

export type ListExecutionsResponse = Schema.Schema.Type<typeof ListExecutionsResponseSchema>

export const LocationSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The canonical id for this location. For example: `"us-east1"`.',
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
        'Service-specific metadata. For example the available capacity at the given location.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
    }),
  ),
}).annotate({ description: 'A resource that represents Google Cloud Platform location.' })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const ListLocationsResponseSchema = Schema.Struct({
  locations: Schema.optionalKey(
    Schema.Array(LocationSchema).annotate({
      description: 'A list of locations that matches the specified filter in the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
}).annotate({ description: 'The response message for Locations.ListLocations.' })

export type ListLocationsResponse = Schema.Schema.Type<typeof ListLocationsResponseSchema>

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

export const OperationSchema = Schema.Struct({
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

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const ListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(OperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = Schema.Schema.Type<typeof ListOperationsResponseSchema>

export const RuleSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'descrite rule in plain language' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'the name display in UI' }),
  ),
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({ description: 'the message template for rule' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'rule name' })),
  primaryCategory: Schema.optionalKey(
    Schema.String.annotate({ description: 'the primary category' }),
  ),
  remediation: Schema.optionalKey(
    Schema.String.annotate({ description: 'the remediation for the rule' }),
  ),
  revisionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. the version of the rule', readOnly: true }),
  ),
  secondaryCategory: Schema.optionalKey(
    Schema.String.annotate({ description: 'the secondary category' }),
  ),
  severity: Schema.optionalKey(Schema.String.annotate({ description: 'the severity of the rule' })),
  uri: Schema.optionalKey(
    Schema.String.annotate({ description: 'the docuement url for the rule' }),
  ),
}).annotate({ description: 'Message represent a rule' })

export type Rule = Schema.Schema.Type<typeof RuleSchema>

export const ListRulesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A token identifying a page of results the server should return.',
    }),
  ),
  rules: Schema.optionalKey(
    Schema.Array(RuleSchema).annotate({ description: 'all rules in response' }),
  ),
}).annotate({ description: 'Mesesage of response of list rules' })

export type ListRulesResponse = Schema.Schema.Type<typeof ListRulesResponseSchema>

export const ScannedResourceSchema = Schema.Struct({
  resource: Schema.optionalKey(Schema.String.annotate({ description: 'resource name' })),
}).annotate({ description: 'Message of scanned resource' })

export type ScannedResource = Schema.Schema.Type<typeof ScannedResourceSchema>

export const ListScannedResourcesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  scannedResources: Schema.optionalKey(
    Schema.Array(ScannedResourceSchema).annotate({
      description: 'All scanned resources in response',
    }),
  ),
}).annotate({ description: 'Message for response to list scanned resources' })

export type ListScannedResourcesResponse = Schema.Schema.Type<
  typeof ListScannedResourcesResponseSchema
>

export const OperationMetadataSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. API version used to start the operation.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation was created.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation finished running.',
      readOnly: true,
    }),
  ),
  requestedCancellation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
      readOnly: true,
    }),
  ),
  statusMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Human-readable status of the operation, if any.',
      readOnly: true,
    }),
  ),
  target: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Server-defined resource path for the target of the operation.',
      readOnly: true,
    }),
  ),
  verb: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Name of the verb executed by the operation.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Represents the metadata of the long-running operation.' })

export type OperationMetadata = Schema.Schema.Type<typeof OperationMetadataSchema>

export const RunEvaluationRequestSchema = Schema.Struct({
  execution: Schema.optionalKey(
    ExecutionSchema.annotate({ description: 'Required. The resource being created' }),
  ),
  executionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Id of the requesting object If auto-generating Id server-side, remove this field and execution_id from the method_signature of Create RPC',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
    }),
  ),
}).annotate({ description: 'Message for creating a Execution' })

export type RunEvaluationRequest = Schema.Schema.Type<typeof RunEvaluationRequestSchema>

export const WriteInsightRequestSchema = Schema.Struct({
  insight: Schema.optionalKey(
    InsightSchema.annotate({ description: 'Required. The metrics data details.' }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
    }),
  ),
}).annotate({ description: 'Request for sending the data insights.' })

export type WriteInsightRequest = Schema.Schema.Type<typeof WriteInsightRequestSchema>

export const WriteInsightResponseSchema = Schema.Struct({}).annotate({
  description: 'The response for write insights request.',
})

export type WriteInsightResponse = Schema.Schema.Type<typeof WriteInsightResponseSchema>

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ location: Schema.String })),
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
  json: Schema.toStandardSchemaV1(WriteInsightRequestSchema),
  response: Schema.toStandardSchemaV1(WriteInsightResponseSchema),
})

export const getV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV1NameExecutionsRunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  json: Schema.toStandardSchemaV1(RunEvaluationRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1NameLocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListLocationsResponseSchema),
})

export const getV1NameOperationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListOperationsResponseSchema),
})

export const postV1NameCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  json: Schema.toStandardSchemaV1(CancelOperationRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getV1ParentEvaluationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListEvaluationsResponseSchema),
})

export const postV1ParentEvaluationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      evaluationId: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EvaluationSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1ParentExecutionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListExecutionsResponseSchema),
})

export const getV1ParentResultsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListExecutionResultsResponseSchema),
})

export const getV1ParentRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListRulesResponseSchema),
})

export const getV1ParentScannedResourcesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      rule: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListScannedResourcesResponseSchema),
})
