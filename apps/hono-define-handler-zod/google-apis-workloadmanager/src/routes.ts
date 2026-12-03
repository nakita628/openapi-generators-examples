import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CancelOperationRequestSchema = z
  .object({})
  .meta({ description: 'The request message for Operations.CancelOperation.' })

export type CancelOperationRequest = z.infer<typeof CancelOperationRequestSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const GceInstanceFilterSchema = z
  .object({
    serviceAccounts: z
      .array(z.string())
      .meta({ description: 'Service account of compute engine' })
      .exactOptional(),
  })
  .meta({ description: 'Message describing compute engine instance filter' })

export type GceInstanceFilter = z.infer<typeof GceInstanceFilterSchema>

export const ResourceFilterSchema = z
  .object({
    gceInstanceFilter: GceInstanceFilterSchema.meta({
      description: 'Filter compute engine resource',
    }).exactOptional(),
    inclusionLabels: z
      .record(z.string(), z.string())
      .meta({ description: 'The label used for filter resource' })
      .exactOptional(),
    resourceIdPatterns: z
      .array(z.string())
      .meta({ description: 'The id pattern for filter resource' })
      .exactOptional(),
    scopes: z
      .array(z.string())
      .meta({ description: 'The scopes of evaluation resource' })
      .exactOptional(),
  })
  .meta({ description: 'Message describing resource filters' })

export type ResourceFilter = z.infer<typeof ResourceFilterSchema>

export const ResourceStatusSchema = z
  .object({
    rulesNewerVersions: z
      .array(z.string())
      .meta({ description: 'the new version of rule id if exists' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'DELETING'])
      .meta({ description: 'State of the resource' })
      .exactOptional(),
  })
  .meta({ description: 'Message describing resource status' })

export type ResourceStatus = z.infer<typeof ResourceStatusSchema>

export const EvaluationSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. [Output only] Create time stamp', readOnly: true })
      .exactOptional(),
    description: z.string().meta({ description: 'Description of the Evaluation' }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Labels as key value pairs' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "name of resource names have the form 'projects/{project_id}/locations/{location_id}/evaluations/{evaluation_id}'",
      })
      .exactOptional(),
    resourceFilter: ResourceFilterSchema.meta({
      description: 'annotations as key value pairs',
    }).exactOptional(),
    resourceStatus: ResourceStatusSchema.meta({
      description: 'Output only. [Output only] The updated rule ids if exist.',
      readOnly: true,
    }).exactOptional(),
    ruleNames: z.array(z.string()).meta({ description: 'the name of the rule' }).exactOptional(),
    ruleVersions: z
      .array(z.string())
      .meta({
        description: 'Output only. [Output only] The updated rule ids if exist.',
        readOnly: true,
      })
      .exactOptional(),
    schedule: z
      .string()
      .meta({
        description: 'crontab format schedule for scheduled evaluation, example: 0 */3 * * *',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. [Output only] Update time stamp', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Message describing Evaluation object' })

export type Evaluation = z.infer<typeof EvaluationSchema>

export const ExecutionSchema = z
  .object({
    endTime: z
      .string()
      .meta({ description: 'Output only. [Output only] End time stamp', readOnly: true })
      .exactOptional(),
    evaluationId: z
      .string()
      .meta({ description: 'Output only. [Output only] Evaluation ID', readOnly: true })
      .exactOptional(),
    inventoryTime: z
      .string()
      .meta({ description: 'Output only. [Output only] Inventory time stamp', readOnly: true })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Labels as key value pairs' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of execution resource. The format is projects/{project}/locations/{location}/evaluations/{evaluation}/executions/{execution}',
      })
      .exactOptional(),
    runType: z
      .enum(['TYPE_UNSPECIFIED', 'ONE_TIME', 'SCHEDULED'])
      .meta({
        description:
          'type represent whether the execution executed directly by user or scheduled according evaluation.schedule field.',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Output only. [Output only] Start time stamp', readOnly: true })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'RUNNING', 'SUCCEEDED', 'FAILED'])
      .meta({ description: 'Output only. [Output only] State', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Message describing Execution object' })

export type Execution = z.infer<typeof ExecutionSchema>

export const ResourceSchema = z
  .object({
    name: z.string().meta({ description: 'the name of the resource' }).exactOptional(),
    serviceAccount: z
      .string()
      .meta({ description: 'the service account accosiate with resource' })
      .exactOptional(),
    type: z.string().meta({ description: 'the type of reresource' }).exactOptional(),
  })
  .meta({ description: 'Message represent resource in execution result' })

export type Resource = z.infer<typeof ResourceSchema>

export const ViolationDetailsSchema = z
  .object({
    asset: z.string().meta({ description: 'the name of asset' }).exactOptional(),
    observed: z.record(z.string(), z.string()).meta({ description: 'observed' }).exactOptional(),
    serviceAccount: z
      .string()
      .meta({ description: 'the service account associate with resource' })
      .exactOptional(),
  })
  .meta({ description: 'Message describing the violdation in execution result' })

export type ViolationDetails = z.infer<typeof ViolationDetailsSchema>

export const ExecutionResultSchema = z
  .object({
    documentationUrl: z
      .string()
      .meta({ description: 'the document url of the rule' })
      .exactOptional(),
    resource: ResourceSchema.meta({ description: 'the violate resource' }).exactOptional(),
    rule: z.string().meta({ description: 'the rule which violate in execution' }).exactOptional(),
    severity: z.string().meta({ description: 'severity of violation' }).exactOptional(),
    violationDetails: ViolationDetailsSchema.meta({
      description: 'the details of violation in result',
    }).exactOptional(),
    violationMessage: z
      .string()
      .meta({ description: 'the violation message of an execution' })
      .exactOptional(),
  })
  .meta({ description: 'Message describing the result of an execution' })

export type ExecutionResult = z.infer<typeof ExecutionResultSchema>

export const SapDiscoveryResourceSchema = z
  .object({
    relatedResources: z
      .array(z.string())
      .meta({ description: 'A list of resource URIs related to this resource.' })
      .exactOptional(),
    resourceKind: z
      .string()
      .meta({ description: 'ComputeInstance, ComputeDisk, VPC, Bare Metal server, etc.' })
      .exactOptional(),
    resourceState: z
      .enum(['RESOURCE_STATE_UNSPECIFIED', 'ADDED', 'UPDATED', 'REMOVED', 'REPLACED', 'MISSING'])
      .meta({ description: 'Indicates whether this is a new, updated, or missing resource.' })
      .exactOptional(),
    resourceType: z
      .enum(['RESOURCE_TYPE_UNSPECIFIED', 'COMPUTE', 'STORAGE', 'NETWORK'])
      .meta({ description: 'The type of this resource.' })
      .exactOptional(),
    resourceUri: z
      .string()
      .meta({ description: 'URI of the resource, includes project, location, and name.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Unix timestamp of when this resource last had its discovery data updated.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Message describing a resource.' })

export type SapDiscoveryResource = z.infer<typeof SapDiscoveryResourceSchema>

export const SapDiscoveryComponentSchema = z
  .object({
    applicationType: z
      .string()
      .meta({ description: 'The component is a SAP application.' })
      .exactOptional(),
    databaseType: z
      .string()
      .meta({ description: 'The component is a SAP database.' })
      .exactOptional(),
    hostProject: z
      .string()
      .meta({ description: 'Pantheon Project in which the resources reside.' })
      .exactOptional(),
    resources: z
      .array(SapDiscoveryResourceSchema)
      .meta({ description: 'The resources in a component.' })
      .exactOptional(),
    sid: z
      .string()
      .meta({
        description:
          'The sap identifier, used by the SAP software and helps differentiate systems for customers.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Message describing the system component.' })

export type SapDiscoveryComponent = z.infer<typeof SapDiscoveryComponentSchema>

export const SapDiscoveryMetadataSchema = z
  .object({
    customerRegion: z
      .string()
      .meta({
        description: "Customer region string for customer's use. Does not represent GCP region.",
      })
      .exactOptional(),
    definedSystem: z
      .string()
      .meta({ description: 'Customer defined, something like "E-commerce pre prod"' })
      .exactOptional(),
    environmentType: z
      .string()
      .meta({ description: 'Should be "prod", "QA", "dev", "staging", etc.' })
      .exactOptional(),
    sapProduct: z.string().meta({ description: 'This sap product name' }).exactOptional(),
  })
  .meta({ description: 'Message describing SAP discovery system metadata' })

export type SapDiscoveryMetadata = z.infer<typeof SapDiscoveryMetadataSchema>

export const SapDiscoverySchema = z
  .object({
    applicationLayer: SapDiscoveryComponentSchema.meta({
      description: 'An SAP system may run without an application layer.',
    }).exactOptional(),
    databaseLayer: SapDiscoveryComponentSchema.meta({
      description: 'An SAP System must have a database.',
    }).exactOptional(),
    metadata: SapDiscoveryMetadataSchema.meta({
      description: 'The metadata for SAP system discovery data.',
    }).exactOptional(),
    systemId: z
      .string()
      .meta({
        description:
          'A combination of database SID, database instance URI and tenant DB name to make a unique identifier per-system.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Unix timestamp this system has been updated last.' })
      .exactOptional(),
  })
  .meta({ description: 'The schema of SAP system discovery data.' })

export type SapDiscovery = z.infer<typeof SapDiscoverySchema>

export const SapValidationValidationDetailSchema = z
  .object({
    details: z
      .record(z.string(), z.string())
      .meta({ description: 'The pairs of metrics data: field name & field value.' })
      .exactOptional(),
    sapValidationType: z
      .enum([
        'SAP_VALIDATION_TYPE_UNSPECIFIED',
        'SYSTEM',
        'COROSYNC',
        'PACEMAKER',
        'HANA',
        'NETWEAVER',
      ])
      .meta({ description: 'The SAP system that the validation data is from.' })
      .exactOptional(),
  })
  .meta({ description: 'Message describing the SAP validation metrics.' })

export type SapValidationValidationDetail = z.infer<typeof SapValidationValidationDetailSchema>

export const SapValidationSchema = z
  .object({
    validationDetails: z
      .array(SapValidationValidationDetailSchema)
      .meta({ description: 'A list of SAP validation metrics data.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A presentation of SAP workload insight. The schema of SAP workloads validation related data.',
  })

export type SapValidation = z.infer<typeof SapValidationSchema>

export const InsightSchema = z
  .object({
    sapDiscovery: SapDiscoverySchema.meta({
      description:
        'The insights data for sap system discovery. This is a copy of SAP System proto and should get updated whenever that one changes.',
    }).exactOptional(),
    sapValidation: SapValidationSchema.meta({
      description: 'The insights data for the sap workload validation.',
    }).exactOptional(),
    sentTime: z
      .string()
      .meta({ description: 'Output only. [Output only] Create time stamp', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A presentation of host resource usage where the workload runs.' })

export type Insight = z.infer<typeof InsightSchema>

export const ListEvaluationsResponseSchema = z
  .object({
    evaluations: z
      .array(EvaluationSchema)
      .meta({ description: 'The list of Evaluation' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'A token identifying a page of results the server should return.' })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Message for response to listing Evaluations' })

export type ListEvaluationsResponse = z.infer<typeof ListEvaluationsResponseSchema>

export const ListExecutionResultsResponseSchema = z
  .object({
    executionResults: z
      .array(ExecutionResultSchema)
      .meta({ description: 'The versions from the specified publisher.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Message for response of list execution results' })

export type ListExecutionResultsResponse = z.infer<typeof ListExecutionResultsResponseSchema>

export const ListExecutionsResponseSchema = z
  .object({
    executions: z
      .array(ExecutionSchema)
      .meta({ description: 'The list of Execution' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'A token identifying a page of results the server should return.' })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Message for response to listing Executions' })

export type ListExecutionsResponse = z.infer<typeof ListExecutionsResponseSchema>

export const LocationSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      })
      .exactOptional(),
    locationId: z
      .string()
      .meta({ description: 'The canonical id for this location. For example: `"us-east1"`.' })
      .exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'A resource that represents Google Cloud Platform location.' })

export type Location = z.infer<typeof LocationSchema>

export const ListLocationsResponseSchema = z
  .object({
    locations: z
      .array(LocationSchema)
      .meta({
        description: 'A list of locations that matches the specified filter in the request.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Locations.ListLocations.' })

export type ListLocationsResponse = z.infer<typeof ListLocationsResponseSchema>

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

export const OperationSchema = z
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

export type Operation = z.infer<typeof OperationSchema>

export const ListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(OperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = z.infer<typeof ListOperationsResponseSchema>

export const RuleSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'descrite rule in plain language' })
      .exactOptional(),
    displayName: z.string().meta({ description: 'the name display in UI' }).exactOptional(),
    errorMessage: z.string().meta({ description: 'the message template for rule' }).exactOptional(),
    name: z.string().meta({ description: 'rule name' }).exactOptional(),
    primaryCategory: z.string().meta({ description: 'the primary category' }).exactOptional(),
    remediation: z.string().meta({ description: 'the remediation for the rule' }).exactOptional(),
    revisionId: z
      .string()
      .meta({ description: 'Output only. the version of the rule', readOnly: true })
      .exactOptional(),
    secondaryCategory: z.string().meta({ description: 'the secondary category' }).exactOptional(),
    severity: z.string().meta({ description: 'the severity of the rule' }).exactOptional(),
    uri: z.string().meta({ description: 'the docuement url for the rule' }).exactOptional(),
  })
  .meta({ description: 'Message represent a rule' })

export type Rule = z.infer<typeof RuleSchema>

export const ListRulesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'A token identifying a page of results the server should return.' })
      .exactOptional(),
    rules: z.array(RuleSchema).meta({ description: 'all rules in response' }).exactOptional(),
  })
  .meta({ description: 'Mesesage of response of list rules' })

export type ListRulesResponse = z.infer<typeof ListRulesResponseSchema>

export const ScannedResourceSchema = z
  .object({ resource: z.string().meta({ description: 'resource name' }).exactOptional() })
  .meta({ description: 'Message of scanned resource' })

export type ScannedResource = z.infer<typeof ScannedResourceSchema>

export const ListScannedResourcesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    scannedResources: z
      .array(ScannedResourceSchema)
      .meta({ description: 'All scanned resources in response' })
      .exactOptional(),
  })
  .meta({ description: 'Message for response to list scanned resources' })

export type ListScannedResourcesResponse = z.infer<typeof ListScannedResourcesResponseSchema>

export const OperationMetadataSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      })
      .exactOptional(),
    requestedCancellation: z
      .boolean()
      .meta({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      })
      .exactOptional(),
    statusMessage: z
      .string()
      .meta({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      })
      .exactOptional(),
    target: z
      .string()
      .meta({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      })
      .exactOptional(),
    verb: z
      .string()
      .meta({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the metadata of the long-running operation.' })

export type OperationMetadata = z.infer<typeof OperationMetadataSchema>

export const RunEvaluationRequestSchema = z
  .object({
    execution: ExecutionSchema.meta({
      description: 'Required. The resource being created',
    }).exactOptional(),
    executionId: z
      .string()
      .meta({
        description:
          'Required. Id of the requesting object If auto-generating Id server-side, remove this field and execution_id from the method_signature of Create RPC',
      })
      .exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Message for creating a Execution' })

export type RunEvaluationRequest = z.infer<typeof RunEvaluationRequestSchema>

export const WriteInsightRequestSchema = z
  .object({
    insight: InsightSchema.meta({
      description: 'Required. The metrics data details.',
    }).exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for sending the data insights.' })

export type WriteInsightRequest = z.infer<typeof WriteInsightRequestSchema>

export const WriteInsightResponseSchema = z
  .object({})
  .meta({ description: 'The response for write insights request.' })

export type WriteInsightResponse = z.infer<typeof WriteInsightResponseSchema>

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

export const postV1LocationInsightsWriteInsightHandler = defineHandler({
  param: z.object({ location: z.string() }),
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
  json: WriteInsightRequestSchema,
  response: WriteInsightResponseSchema,
})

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
  response: OperationSchema,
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
  }),
  response: EmptySchema,
})

export const postV1NameExecutionsRunHandler = defineHandler({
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
  json: RunEvaluationRequestSchema,
  response: OperationSchema,
})

export const getV1NameLocationsHandler = defineHandler({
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
  response: ListLocationsResponseSchema,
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
  response: ListOperationsResponseSchema,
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
  json: CancelOperationRequestSchema,
  response: EmptySchema,
})

export const getV1ParentEvaluationsHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListEvaluationsResponseSchema,
})

export const postV1ParentEvaluationsHandler = defineHandler({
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
    evaluationId: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
  }),
  json: EvaluationSchema,
  response: OperationSchema,
})

export const getV1ParentExecutionsHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListExecutionsResponseSchema,
})

export const getV1ParentResultsHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListExecutionResultsResponseSchema,
})

export const getV1ParentRulesHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListRulesResponseSchema,
})

export const getV1ParentScannedResourcesHandler = defineHandler({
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    rule: z.string().exactOptional(),
  }),
  response: ListScannedResourcesResponseSchema,
})
