import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CancelOperationRequestSchema = type({}).describe(
  'The request message for Operations.CancelOperation.',
)

export type CancelOperationRequest = typeof CancelOperationRequestSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const GceInstanceFilterSchema = type({
  'serviceAccounts?': type('string[]').describe('Service account of compute engine'),
}).describe('Message describing compute engine instance filter')

export type GceInstanceFilter = typeof GceInstanceFilterSchema.infer

export const ResourceFilterSchema = type({
  'gceInstanceFilter?': GceInstanceFilterSchema.describe('Filter compute engine resource'),
  'inclusionLabels?': type({ '[string]': 'string' }).describe('The label used for filter resource'),
  'resourceIdPatterns?': type('string[]').describe('The id pattern for filter resource'),
  'scopes?': type('string[]').describe('The scopes of evaluation resource'),
}).describe('Message describing resource filters')

export type ResourceFilter = typeof ResourceFilterSchema.infer

export const ResourceStatusSchema = type({
  'rulesNewerVersions?': type('string[]').describe('the new version of rule id if exists'),
  'state?': type("'STATE_UNSPECIFIED' | 'CREATING' | 'ACTIVE' | 'DELETING'").describe(
    'State of the resource',
  ),
}).describe('Message describing resource status')

export type ResourceStatus = typeof ResourceStatusSchema.infer

export const EvaluationSchema = type({
  'createTime?': type('string').describe('Output only. [Output only] Create time stamp'),
  'description?': type('string').describe('Description of the Evaluation'),
  'labels?': type({ '[string]': 'string' }).describe('Labels as key value pairs'),
  'name?': type('string').describe(
    "name of resource names have the form 'projects/{project_id}/locations/{location_id}/evaluations/{evaluation_id}'",
  ),
  'resourceFilter?': ResourceFilterSchema.describe('annotations as key value pairs'),
  'resourceStatus?': ResourceStatusSchema.describe(
    'Output only. [Output only] The updated rule ids if exist.',
  ),
  'ruleNames?': type('string[]').describe('the name of the rule'),
  'ruleVersions?': type('string[]').describe(
    'Output only. [Output only] The updated rule ids if exist.',
  ),
  'schedule?': type('string').describe(
    'crontab format schedule for scheduled evaluation, example: 0 */3 * * *',
  ),
  'updateTime?': type('string').describe('Output only. [Output only] Update time stamp'),
}).describe('Message describing Evaluation object')

export type Evaluation = typeof EvaluationSchema.infer

export const ExecutionSchema = type({
  'endTime?': type('string').describe('Output only. [Output only] End time stamp'),
  'evaluationId?': type('string').describe('Output only. [Output only] Evaluation ID'),
  'inventoryTime?': type('string').describe('Output only. [Output only] Inventory time stamp'),
  'labels?': type({ '[string]': 'string' }).describe('Labels as key value pairs'),
  'name?': type('string').describe(
    'The name of execution resource. The format is projects/{project}/locations/{location}/evaluations/{evaluation}/executions/{execution}',
  ),
  'runType?': type("'TYPE_UNSPECIFIED' | 'ONE_TIME' | 'SCHEDULED'").describe(
    'type represent whether the execution executed directly by user or scheduled according evaluation.schedule field.',
  ),
  'startTime?': type('string').describe('Output only. [Output only] Start time stamp'),
  'state?': type("'STATE_UNSPECIFIED' | 'RUNNING' | 'SUCCEEDED' | 'FAILED'").describe(
    'Output only. [Output only] State',
  ),
}).describe('Message describing Execution object')

export type Execution = typeof ExecutionSchema.infer

export const ResourceSchema = type({
  'name?': type('string').describe('the name of the resource'),
  'serviceAccount?': type('string').describe('the service account accosiate with resource'),
  'type?': type('string').describe('the type of reresource'),
}).describe('Message represent resource in execution result')

export type Resource = typeof ResourceSchema.infer

export const ViolationDetailsSchema = type({
  'asset?': type('string').describe('the name of asset'),
  'observed?': type({ '[string]': 'string' }).describe('observed'),
  'serviceAccount?': type('string').describe('the service account associate with resource'),
}).describe('Message describing the violdation in execution result')

export type ViolationDetails = typeof ViolationDetailsSchema.infer

export const ExecutionResultSchema = type({
  'documentationUrl?': type('string').describe('the document url of the rule'),
  'resource?': ResourceSchema.describe('the violate resource'),
  'rule?': type('string').describe('the rule which violate in execution'),
  'severity?': type('string').describe('severity of violation'),
  'violationDetails?': ViolationDetailsSchema.describe('the details of violation in result'),
  'violationMessage?': type('string').describe('the violation message of an execution'),
}).describe('Message describing the result of an execution')

export type ExecutionResult = typeof ExecutionResultSchema.infer

export const SapDiscoveryResourceSchema = type({
  'relatedResources?': type('string[]').describe(
    'A list of resource URIs related to this resource.',
  ),
  'resourceKind?': type('string').describe(
    'ComputeInstance, ComputeDisk, VPC, Bare Metal server, etc.',
  ),
  'resourceState?': type(
    "'RESOURCE_STATE_UNSPECIFIED' | 'ADDED' | 'UPDATED' | 'REMOVED' | 'REPLACED' | 'MISSING'",
  ).describe('Indicates whether this is a new, updated, or missing resource.'),
  'resourceType?': type("'RESOURCE_TYPE_UNSPECIFIED' | 'COMPUTE' | 'STORAGE' | 'NETWORK'").describe(
    'The type of this resource.',
  ),
  'resourceUri?': type('string').describe(
    'URI of the resource, includes project, location, and name.',
  ),
  'updateTime?': type('string').describe(
    'Unix timestamp of when this resource last had its discovery data updated.',
  ),
}).describe('Message describing a resource.')

export type SapDiscoveryResource = typeof SapDiscoveryResourceSchema.infer

export const SapDiscoveryComponentSchema = type({
  'applicationType?': type('string').describe('The component is a SAP application.'),
  'databaseType?': type('string').describe('The component is a SAP database.'),
  'hostProject?': type('string').describe('Pantheon Project in which the resources reside.'),
  'resources?': type(SapDiscoveryResourceSchema).array().describe('The resources in a component.'),
  'sid?': type('string').describe(
    'The sap identifier, used by the SAP software and helps differentiate systems for customers.',
  ),
}).describe('Message describing the system component.')

export type SapDiscoveryComponent = typeof SapDiscoveryComponentSchema.infer

export const SapDiscoveryMetadataSchema = type({
  'customerRegion?': type('string').describe(
    "Customer region string for customer's use. Does not represent GCP region.",
  ),
  'definedSystem?': type('string').describe(
    'Customer defined, something like "E-commerce pre prod"',
  ),
  'environmentType?': type('string').describe('Should be "prod", "QA", "dev", "staging", etc.'),
  'sapProduct?': type('string').describe('This sap product name'),
}).describe('Message describing SAP discovery system metadata')

export type SapDiscoveryMetadata = typeof SapDiscoveryMetadataSchema.infer

export const SapDiscoverySchema = type({
  'applicationLayer?': SapDiscoveryComponentSchema.describe(
    'An SAP system may run without an application layer.',
  ),
  'databaseLayer?': SapDiscoveryComponentSchema.describe('An SAP System must have a database.'),
  'metadata?': SapDiscoveryMetadataSchema.describe('The metadata for SAP system discovery data.'),
  'systemId?': type('string').describe(
    'A combination of database SID, database instance URI and tenant DB name to make a unique identifier per-system.',
  ),
  'updateTime?': type('string').describe('Unix timestamp this system has been updated last.'),
}).describe('The schema of SAP system discovery data.')

export type SapDiscovery = typeof SapDiscoverySchema.infer

export const SapValidationValidationDetailSchema = type({
  'details?': type({ '[string]': 'string' }).describe(
    'The pairs of metrics data: field name & field value.',
  ),
  'sapValidationType?': type(
    "'SAP_VALIDATION_TYPE_UNSPECIFIED' | 'SYSTEM' | 'COROSYNC' | 'PACEMAKER' | 'HANA' | 'NETWEAVER'",
  ).describe('The SAP system that the validation data is from.'),
}).describe('Message describing the SAP validation metrics.')

export type SapValidationValidationDetail = typeof SapValidationValidationDetailSchema.infer

export const SapValidationSchema = type({
  'validationDetails?': type(SapValidationValidationDetailSchema)
    .array()
    .describe('A list of SAP validation metrics data.'),
}).describe(
  'A presentation of SAP workload insight. The schema of SAP workloads validation related data.',
)

export type SapValidation = typeof SapValidationSchema.infer

export const InsightSchema = type({
  'sapDiscovery?': SapDiscoverySchema.describe(
    'The insights data for sap system discovery. This is a copy of SAP System proto and should get updated whenever that one changes.',
  ),
  'sapValidation?': SapValidationSchema.describe(
    'The insights data for the sap workload validation.',
  ),
  'sentTime?': type('string').describe('Output only. [Output only] Create time stamp'),
}).describe('A presentation of host resource usage where the workload runs.')

export type Insight = typeof InsightSchema.infer

export const ListEvaluationsResponseSchema = type({
  'evaluations?': type(EvaluationSchema).array().describe('The list of Evaluation'),
  'nextPageToken?': type('string').describe(
    'A token identifying a page of results the server should return.',
  ),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('Message for response to listing Evaluations')

export type ListEvaluationsResponse = typeof ListEvaluationsResponseSchema.infer

export const ListExecutionResultsResponseSchema = type({
  'executionResults?': type(ExecutionResultSchema)
    .array()
    .describe('The versions from the specified publisher.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('Message for response of list execution results')

export type ListExecutionResultsResponse = typeof ListExecutionResultsResponseSchema.infer

export const ListExecutionsResponseSchema = type({
  'executions?': type(ExecutionSchema).array().describe('The list of Execution'),
  'nextPageToken?': type('string').describe(
    'A token identifying a page of results the server should return.',
  ),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('Message for response to listing Executions')

export type ListExecutionsResponse = typeof ListExecutionsResponseSchema.infer

export const LocationSchema = type({
  'displayName?': type('string').describe(
    'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
  ),
  'locationId?': type('string').describe(
    'The canonical id for this location. For example: `"us-east1"`.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata. For example the available capacity at the given location.',
  ),
  'name?': type('string').describe(
    'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
  ),
}).describe('A resource that represents Google Cloud Platform location.')

export type Location = typeof LocationSchema.infer

export const ListLocationsResponseSchema = type({
  'locations?': type(LocationSchema)
    .array()
    .describe('A list of locations that matches the specified filter in the request.'),
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
}).describe('The response message for Locations.ListLocations.')

export type ListLocationsResponse = typeof ListLocationsResponseSchema.infer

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
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const OperationSchema = type({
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
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type Operation = typeof OperationSchema.infer

export const ListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(OperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type ListOperationsResponse = typeof ListOperationsResponseSchema.infer

export const RuleSchema = type({
  'description?': type('string').describe('descrite rule in plain language'),
  'displayName?': type('string').describe('the name display in UI'),
  'errorMessage?': type('string').describe('the message template for rule'),
  'name?': type('string').describe('rule name'),
  'primaryCategory?': type('string').describe('the primary category'),
  'remediation?': type('string').describe('the remediation for the rule'),
  'revisionId?': type('string').describe('Output only. the version of the rule'),
  'secondaryCategory?': type('string').describe('the secondary category'),
  'severity?': type('string').describe('the severity of the rule'),
  'uri?': type('string').describe('the docuement url for the rule'),
}).describe('Message represent a rule')

export type Rule = typeof RuleSchema.infer

export const ListRulesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token identifying a page of results the server should return.',
  ),
  'rules?': type(RuleSchema).array().describe('all rules in response'),
}).describe('Mesesage of response of list rules')

export type ListRulesResponse = typeof ListRulesResponseSchema.infer

export const ScannedResourceSchema = type({
  'resource?': type('string').describe('resource name'),
}).describe('Message of scanned resource')

export type ScannedResource = typeof ScannedResourceSchema.infer

export const ListScannedResourcesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'scannedResources?': type(ScannedResourceSchema)
    .array()
    .describe('All scanned resources in response'),
}).describe('Message for response to list scanned resources')

export type ListScannedResourcesResponse = typeof ListScannedResourcesResponseSchema.infer

export const OperationMetadataSchema = type({
  'apiVersion?': type('string').describe('Output only. API version used to start the operation.'),
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
  'requestedCancellation?': type('boolean').describe(
    'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
  ),
  'statusMessage?': type('string').describe(
    'Output only. Human-readable status of the operation, if any.',
  ),
  'target?': type('string').describe(
    'Output only. Server-defined resource path for the target of the operation.',
  ),
  'verb?': type('string').describe('Output only. Name of the verb executed by the operation.'),
}).describe('Represents the metadata of the long-running operation.')

export type OperationMetadata = typeof OperationMetadataSchema.infer

export const RunEvaluationRequestSchema = type({
  'execution?': ExecutionSchema.describe('Required. The resource being created'),
  'executionId?': type('string').describe(
    'Required. Id of the requesting object If auto-generating Id server-side, remove this field and execution_id from the method_signature of Create RPC',
  ),
  'requestId?': type('string').describe(
    'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
  ),
}).describe('Message for creating a Execution')

export type RunEvaluationRequest = typeof RunEvaluationRequestSchema.infer

export const WriteInsightRequestSchema = type({
  'insight?': InsightSchema.describe('Required. The metrics data details.'),
  'requestId?': type('string').describe(
    'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
  ),
}).describe('Request for sending the data insights.')

export type WriteInsightRequest = typeof WriteInsightRequestSchema.infer

export const WriteInsightResponseSchema = type({}).describe(
  'The response for write insights request.',
)

export type WriteInsightResponse = typeof WriteInsightResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  param: { '~standard': type({ location: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': WriteInsightRequestSchema['~standard'] },
  response: { '~standard': WriteInsightResponseSchema['~standard'] },
})

export const getV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1NameExecutionsRunHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RunEvaluationRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1NameLocationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLocationsResponseSchema['~standard'] },
})

export const getV1NameOperationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListOperationsResponseSchema['~standard'] },
})

export const postV1NameCancelHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CancelOperationRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getV1ParentEvaluationsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListEvaluationsResponseSchema['~standard'] },
})

export const postV1ParentEvaluationsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'evaluationId?': 'string',
      'requestId?': 'string',
    })['~standard'],
  },
  json: { '~standard': EvaluationSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1ParentExecutionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListExecutionsResponseSchema['~standard'] },
})

export const getV1ParentResultsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListExecutionResultsResponseSchema['~standard'] },
})

export const getV1ParentRulesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListRulesResponseSchema['~standard'] },
})

export const getV1ParentScannedResourcesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'rule?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListScannedResourcesResponseSchema['~standard'] },
})
