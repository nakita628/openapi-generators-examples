import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DiagnosticSchema = type({
  'field?': type('string').describe(
    'JsonPath expression on the resource that if non empty, indicates that this field needs to be extracted as a diagnostic.',
  ),
  'level?': type("'UNKNOWN' | 'INFORMATION' | 'WARNING' | 'ERROR'").describe(
    'Level to record this diagnostic.',
  ),
})

export type Diagnostic = typeof DiagnosticSchema.infer

export const PollingOptionsSchema = type({
  'diagnostics?': type(DiagnosticSchema)
    .array()
    .describe(
      'An array of diagnostics to be collected by Deployment Manager, these diagnostics will be displayed to the user.',
    ),
  'failCondition?': type('string').describe(
    'JsonPath expression that determines if the request failed.',
  ),
  'finishCondition?': type('string').describe(
    'JsonPath expression that determines if the request is completed.',
  ),
  'pollingLink?': type('string').describe(
    'JsonPath expression that evaluates to string, it indicates where to poll.',
  ),
  'targetLink?': type('string').describe(
    'JsonPath expression, after polling is completed, indicates where to fetch the resource.',
  ),
})

export type PollingOptions = typeof PollingOptionsSchema.infer

export const AsyncOptionsSchema = type({
  'methodMatch?': type('string').describe('Method regex where this policy will apply.'),
  'pollingOptions?': PollingOptionsSchema.describe(
    'Deployment manager will poll instances for this API resource setting a RUNNING state, and blocking until polling conditions tell whether the resource is completed or failed.',
  ),
}).describe('Async options that determine when a resource should finish.')

export type AsyncOptions = typeof AsyncOptionsSchema.infer

export const AuditLogConfigSchema = type({
  'exemptedMembers?': type('string[]').describe(
    'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
  ),
  'logType?': type("'LOG_TYPE_UNSPECIFIED' | 'ADMIN_READ' | 'DATA_WRITE' | 'DATA_READ'").describe(
    'The log type that this config enables.',
  ),
}).describe(
  'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
)

export type AuditLogConfig = typeof AuditLogConfigSchema.infer

export const AuditConfigSchema = type({
  'auditLogConfigs?': type(AuditLogConfigSchema)
    .array()
    .describe('The configuration for logging of each type of permission.'),
  'service?': type('string').describe(
    'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
  ),
}).describe(
  'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
)

export type AuditConfig = typeof AuditConfigSchema.infer

export const InputMappingSchema = type({
  'fieldName?': type('string').describe('The name of the field that is going to be injected.'),
  'location?': type("'UNKNOWN' | 'PATH' | 'QUERY' | 'BODY' | 'HEADER'").describe(
    'The location where this mapping applies.',
  ),
  'methodMatch?': type('string').describe(
    'Regex to evaluate on method to decide if input applies.',
  ),
  'value?': type('string').describe('A jsonPath expression to select an element.'),
}).describe(
  "InputMapping creates a 'virtual' property that will be injected into the properties before sending the request to the underlying API.",
)

export type InputMapping = typeof InputMappingSchema.infer

export const ValidationOptionsSchema = type({
  'schemaValidation?': type("'UNKNOWN' | 'IGNORE' | 'IGNORE_WITH_WARNINGS' | 'FAIL'").describe(
    'Customize how deployment manager will validate the resource against schema errors.',
  ),
  'undeclaredProperties?': type(
    "'UNKNOWN' | 'INCLUDE' | 'IGNORE' | 'INCLUDE_WITH_WARNINGS' | 'IGNORE_WITH_WARNINGS' | 'FAIL'",
  ).describe('Specify what to do with extra properties when executing a request.'),
}).describe('Options for how to validate and process properties on a resource.')

export type ValidationOptions = typeof ValidationOptionsSchema.infer

export const OptionsSchema = type({
  'asyncOptions?': type(AsyncOptionsSchema)
    .array()
    .describe('Options regarding how to thread async requests.'),
  'inputMappings?': type(InputMappingSchema)
    .array()
    .describe('The mappings that apply for requests.'),
  'validationOptions?': ValidationOptionsSchema.describe(
    'Options for how to validate and process properties on a resource.',
  ),
  'virtualProperties?': type('string').describe(
    'Additional properties block described as a jsonSchema, these properties will never be part of the json payload, but they can be consumed by InputMappings, this must be a valid json schema draft-04. The properties specified here will be decouple in a different section. This schema will be merged to the schema validation, and properties here will be extracted From the payload and consumed explicitly by InputMappings. ex: field1: type: string field2: type: number',
  ),
}).describe('Options allows customized resource handling by Deployment Manager.')

export type Options = typeof OptionsSchema.infer

export const CollectionOverrideSchema = type({
  'collection?': type('string').describe(
    'The collection that identifies this resource within its service.',
  ),
  'options?': OptionsSchema.describe('The options to apply to this resource-level override'),
}).describe(
  'CollectionOverride allows resource handling overrides for specific resources within a BaseType',
)

export type CollectionOverride = typeof CollectionOverrideSchema.infer

export const BasicAuthSchema = type({ 'password?': 'string', 'user?': 'string' }).describe(
  'Basic Auth used as a credential.',
)

export type BasicAuth = typeof BasicAuthSchema.infer

export const ServiceAccountSchema = type({
  'email?': type('string').describe(
    'The IAM service account email address like test@myproject.iam.gserviceaccount.com',
  ),
}).describe('Service Account used as a credential.')

export type ServiceAccount = typeof ServiceAccountSchema.infer

export const CredentialSchema = type({
  'basicAuth?': BasicAuthSchema.describe('Basic Auth Credential, only used by TypeProvider.'),
  'serviceAccount?': ServiceAccountSchema.describe(
    'Service Account Credential, only used by Deployment.',
  ),
  'useProjectDefault?': type('boolean').describe(
    'Specify to use the project default credential, only supported by Deployment.',
  ),
}).describe(
  'The credential used by Deployment Manager and TypeProvider. Only one of the options is permitted.',
)

export type Credential = typeof CredentialSchema.infer

export const BaseTypeSchema = type({
  'collectionOverrides?': type(CollectionOverrideSchema)
    .array()
    .describe('Allows resource handling overrides for specific collections'),
  'credential?': CredentialSchema.describe('Credential used when interacting with this type.'),
  'descriptorUrl?': type('string').describe('Descriptor Url for the this type.'),
  'options?': OptionsSchema.describe(
    'Options to apply when handling any resources in this service.',
  ),
}).describe('BaseType that describes a service-backed Type.')

export type BaseType = typeof BaseTypeSchema.infer

export const ExprSchema = type({
  'description?': type('string').describe(
    'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
  ),
  'expression?': type('string').describe(
    'Textual representation of an expression in Common Expression Language syntax.',
  ),
  'location?': type('string').describe(
    'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
  ),
  'title?': type('string').describe(
    'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
  ),
}).describe(
  'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
)

export type Expr = typeof ExprSchema.infer

export const BindingSchema = type({
  'condition?': ExprSchema.describe(
    'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
  'members?': type('string[]').describe(
    'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
  ),
  'role?': type('string').describe(
    'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
  ),
}).describe('Associates `members`, or principals, with a `role`.')

export type Binding = typeof BindingSchema.infer

export const CompositeTypeLabelEntrySchema = type({
  'key?': type('string').describe('Key of the label'),
  'value?': type('string').describe('Value of the label'),
}).describe('Label object for CompositeTypes')

export type CompositeTypeLabelEntry = typeof CompositeTypeLabelEntrySchema.infer

export const OperationSchema = type({
  'clientOperationId?': type('string').describe(
    '[Output Only] The value of `requestId` if you provided it in the request. Not present otherwise.',
  ),
  'creationTimestamp?': type('string').describe('[Deprecated] This field is deprecated.'),
  'description?': type('string').describe(
    '[Output Only] A textual description of the operation, which is set when the operation is created.',
  ),
  'endTime?': type('string').describe(
    '[Output Only] The time that this operation was completed. This value is in RFC3339 text format.',
  ),
  'error?': type({
    'errors?': type(
      type({
        'code?': type('string').describe('[Output Only] The error type identifier for this error.'),
        'location?': type('string').describe(
          '[Output Only] Indicates the field in the request that caused the error. This property is optional.',
        ),
        'message?': type('string').describe(
          '[Output Only] An optional, human-readable error message.',
        ),
      }),
    )
      .array()
      .describe('[Output Only] The array of errors encountered while processing this operation.'),
  }).describe(
    '[Output Only] If errors are generated during processing of the operation, this field will be populated.',
  ),
  'httpErrorMessage?': type('string').describe(
    '[Output Only] If the operation fails, this field contains the HTTP error message that was returned, such as `NOT FOUND`.',
  ),
  'httpErrorStatusCode?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    '[Output Only] If the operation fails, this field contains the HTTP error status code that was returned. For example, a `404` means the resource was not found.',
  ),
  'id?': type('string').describe(
    '[Output Only] The unique identifier for the operation. This identifier is defined by the server.',
  ),
  'insertTime?': type('string').describe(
    '[Output Only] The time that this operation was requested. This value is in RFC3339 text format.',
  ),
  'kind?': type('string').describe(
    '[Output Only] Type of the resource. Always `compute#operation` for Operation resources.',
  ),
  'name?': type('string').describe('[Output Only] Name of the operation.'),
  'operationGroupId?': type('string').describe(
    '[Output Only] An ID that represents a group of operations, such as when a group of operations results from a `bulkInsert` API request.',
  ),
  'operationType?': type('string').describe(
    '[Output Only] The type of operation, such as `insert`, `update`, or `delete`, and so on.',
  ),
  'progress?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '[Output Only] An optional progress indicator that ranges from 0 to 100. There is no requirement that this be linear or support any granularity of operations. This should not be used to guess when the operation will be complete. This number should monotonically increase as the operation progresses.',
  ),
  'region?': type('string').describe(
    '[Output Only] The URL of the region where the operation resides. Only applicable when performing regional operations.',
  ),
  'selfLink?': type('string').describe('[Output Only] Server-defined URL for the resource.'),
  'startTime?': type('string').describe(
    '[Output Only] The time that this operation was started by the server. This value is in RFC3339 text format.',
  ),
  'status?': type("'PENDING' | 'RUNNING' | 'DONE'").describe(
    '[Output Only] The status of the operation, which can be one of the following: `PENDING`, `RUNNING`, or `DONE`.',
  ),
  'statusMessage?': type('string').describe(
    '[Output Only] An optional textual description of the current status of the operation.',
  ),
  'targetId?': type('string').describe(
    '[Output Only] The unique target ID, which identifies a specific incarnation of the target resource.',
  ),
  'targetLink?': type('string').describe(
    '[Output Only] The URL of the resource that the operation modifies. For operations related to creating a snapshot, this points to the persistent disk that the snapshot was created from.',
  ),
  'user?': type('string').describe(
    '[Output Only] User who requested the operation, for example: `user@example.com`.',
  ),
  'warnings?': type(
    type({
      'code?': type
        .enumerated(
          'DEPRECATED_RESOURCE_USED',
          'NO_RESULTS_ON_PAGE',
          'UNREACHABLE',
          'NEXT_HOP_ADDRESS_NOT_ASSIGNED',
          'NEXT_HOP_INSTANCE_NOT_FOUND',
          'NEXT_HOP_INSTANCE_NOT_ON_NETWORK',
          'NEXT_HOP_CANNOT_IP_FORWARD',
          'NEXT_HOP_NOT_RUNNING',
          'INJECTED_KERNELS_DEPRECATED',
          'REQUIRED_TOS_AGREEMENT',
          'DISK_SIZE_LARGER_THAN_IMAGE_SIZE',
          'RESOURCE_NOT_DELETED',
          'SINGLE_INSTANCE_PROPERTY_TEMPLATE',
          'NOT_CRITICAL_ERROR',
          'CLEANUP_FAILED',
          'FIELD_VALUE_OVERRIDEN',
          'RESOURCE_IN_USE_BY_OTHER_RESOURCE_WARNING',
          'MISSING_TYPE_DEPENDENCY',
          'EXTERNAL_API_WARNING',
          'SCHEMA_VALIDATION_IGNORED',
          'UNDECLARED_PROPERTIES',
          'EXPERIMENTAL_TYPE_USED',
          'DEPRECATED_TYPE_USED',
          'PARTIAL_SUCCESS',
          'LARGE_DEPLOYMENT_WARNING',
          'NEXT_HOP_INSTANCE_HAS_NO_IPV6_INTERFACE',
          'INVALID_HEALTH_CHECK_FOR_DYNAMIC_WIEGHTED_LB',
        )
        .describe(
          '[Output Only] A warning code, if applicable. For example, Compute Engine returns NO_RESULTS_ON_PAGE if there are no results in the response.',
        ),
      'data?': type(
        type({
          'key?': type('string').describe(
            '[Output Only] A key that provides more detail on the warning being returned. For example, for warnings where there are no results in a list request for a particular zone, this key might be scope and the key value might be the zone name. Other examples might be a key indicating a deprecated resource and a suggested replacement, or a warning about invalid network settings (for example, if an instance attempts to perform IP forwarding but is not enabled for IP forwarding).',
          ),
          'value?': type('string').describe(
            '[Output Only] A warning data value corresponding to the key.',
          ),
        }),
      )
        .array()
        .describe(
          '[Output Only] Metadata about this warning in key: value format. For example: "data": [ { "key": "scope", "value": "zones/us-east1-d" } ',
        ),
      'message?': type('string').describe(
        '[Output Only] A human-readable description of the warning code.',
      ),
    }),
  )
    .array()
    .describe(
      '[Output Only] If warning messages are generated during processing of the operation, this field will be populated.',
    ),
  'zone?': type('string').describe(
    '[Output Only] The URL of the zone where the operation resides. Only applicable when performing per-zone operations.',
  ),
}).describe(
  'Represents an Operation resource. Google Compute Engine has three Operation resources: * [Global](/compute/docs/reference/rest/{$api_version}/globalOperations) * [Regional](/compute/docs/reference/rest/{$api_version}/regionOperations) * [Zonal](/compute/docs/reference/rest/{$api_version}/zoneOperations) You can use an operation resource to manage asynchronous API requests. For more information, read Handling API responses. Operations can be global, regional or zonal. - For global operations, use the `globalOperations` resource. - For regional operations, use the `regionOperations` resource. - For zonal operations, use the `zonalOperations` resource. For more information, read Global, Regional, and Zonal Resources.',
)

export type Operation = typeof OperationSchema.infer

export const ImportFileSchema = type({
  'content?': type('string').describe('The contents of the file.'),
  'name?': type('string').describe('The name of the file.'),
})

export type ImportFile = typeof ImportFileSchema.infer

export const TemplateContentsSchema = type({
  'imports?': type(ImportFileSchema)
    .array()
    .describe('Import files referenced by the main template.'),
  'interpreter?': type("'UNKNOWN_INTERPRETER' | 'PYTHON' | 'JINJA'").describe(
    'Which interpreter (python or jinja) should be used during expansion.',
  ),
  'mainTemplate?': type('string').describe('The filename of the mainTemplate'),
  'schema?': type('string').describe('The contents of the template schema.'),
  'template?': type('string').describe('The contents of the main template file.'),
}).describe('Files that make up the template contents of a template type.')

export type TemplateContents = typeof TemplateContentsSchema.infer

export const CompositeTypeSchema = type({
  'description?': type('string').describe(
    'An optional textual description of the resource; provided by the client when the resource is created.',
  ),
  'id?': 'string',
  'insertTime?': type('string').describe('Output only. Creation timestamp in RFC3339 text format.'),
  'labels?': type(CompositeTypeLabelEntrySchema)
    .array()
    .describe(
      'Map of labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
    ),
  'name?': type('string').describe(
    'Name of the composite type, must follow the expression: `[a-z]([-a-z0-9_.]{0,61}[a-z0-9])?`.',
  ),
  'operation?': OperationSchema.describe(
    'Output only. The Operation that most recently ran, or is currently running, on this composite type.',
  ),
  'selfLink?': type('string').describe('Output only. Server defined URL for the resource.'),
  'status?': "'UNKNOWN_STATUS' | 'DEPRECATED' | 'EXPERIMENTAL' | 'SUPPORTED'",
  'templateContents?': TemplateContentsSchema.describe('Files for the template type.'),
}).describe('Holds the composite type.')

export type CompositeType = typeof CompositeTypeSchema.infer

export const CompositeTypesListResponseSchema = type({
  'compositeTypes?': type(CompositeTypeSchema)
    .array()
    .describe('Output only. A list of resource composite types supported by Deployment Manager.'),
  'nextPageToken?': type('string').describe('A token used to continue a truncated list request.'),
}).describe('A response that returns all Composite Types supported by Deployment Manager')

export type CompositeTypesListResponse = typeof CompositeTypesListResponseSchema.infer

export const ConfigFileSchema = type({
  'content?': type('string').describe('The contents of the file.'),
})

export type ConfigFile = typeof ConfigFileSchema.infer

export const DeploymentLabelEntrySchema = type({
  'key?': type('string').describe('Key of the label'),
  'value?': type('string').describe('Value of the label'),
}).describe('Label object for Deployments')

export type DeploymentLabelEntry = typeof DeploymentLabelEntrySchema.infer

export const TargetConfigurationSchema = type({
  'config?': ConfigFileSchema.describe('The configuration to use for this deployment.'),
  'imports?': type(ImportFileSchema)
    .array()
    .describe(
      'Specifies any files to import for this configuration. This can be used to import templates or other files. For example, you might import a text file in order to use the file in a template.',
    ),
})

export type TargetConfiguration = typeof TargetConfigurationSchema.infer

export const DeploymentUpdateLabelEntrySchema = type({
  'key?': type('string').describe('Key of the label'),
  'value?': type('string').describe('Value of the label'),
}).describe('Label object for DeploymentUpdate')

export type DeploymentUpdateLabelEntry = typeof DeploymentUpdateLabelEntrySchema.infer

export const DeploymentUpdateSchema = type({
  'description?': type('string').describe(
    'Output only. An optional user-provided description of the deployment after the current update has been applied.',
  ),
  'labels?': type(DeploymentUpdateLabelEntrySchema)
    .array()
    .describe(
      'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
    ),
  'manifest?': type('string').describe(
    'Output only. URL of the manifest representing the update configuration of this deployment.',
  ),
})

export type DeploymentUpdate = typeof DeploymentUpdateSchema.infer

export const DeploymentSchema = type({
  'description?': type('string').describe(
    'An optional user-provided description of the deployment.',
  ),
  'fingerprint?': type('string').describe(
    'Provides a fingerprint to use in requests to modify a deployment, such as `update()`, `stop()`, and `cancelPreview()` requests. A fingerprint is a randomly generated value that must be provided with `update()`, `stop()`, and `cancelPreview()` requests to perform optimistic locking. This ensures optimistic concurrency so that only one request happens at a time. The fingerprint is initially generated by Deployment Manager and changes after every request to modify data. To get the latest fingerprint value, perform a `get()` request to a deployment.',
  ),
  'id?': 'string',
  'insertTime?': type('string').describe('Output only. Creation timestamp in RFC3339 text format.'),
  'labels?': type(DeploymentLabelEntrySchema)
    .array()
    .describe(
      'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
    ),
  'manifest?': type('string').describe(
    'Output only. URL of the manifest representing the last manifest that was successfully deployed. If no manifest has been successfully deployed, this field will be absent.',
  ),
  'name?': type('string').describe(
    'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
  ),
  'operation?': OperationSchema.describe(
    'Output only. The Operation that most recently ran, or is currently running, on this deployment.',
  ),
  'selfLink?': type('string').describe('Output only. Server defined URL for the resource.'),
  'target?': TargetConfigurationSchema.describe(
    '[Input Only] The parameters that define your deployment, including the deployment configuration and relevant templates.',
  ),
  'update?': DeploymentUpdateSchema.describe(
    'Output only. If Deployment Manager is currently updating or previewing an update to this deployment, the updated configuration appears here.',
  ),
  'updateTime?': type('string').describe('Output only. Update timestamp in RFC3339 text format.'),
})

export type Deployment = typeof DeploymentSchema.infer

export const DeploymentsCancelPreviewRequestSchema = type({
  'fingerprint?': type('string').describe(
    'Specifies a fingerprint for `cancelPreview()` requests. A fingerprint is a randomly generated value that must be provided in `cancelPreview()` requests to perform optimistic locking. This ensures optimistic concurrency so that the deployment does not have conflicting requests (e.g. if someone attempts to make a new update request while another user attempts to cancel a preview, this would prevent one of the requests). The fingerprint is initially generated by Deployment Manager and changes after every request to modify a deployment. To get the latest fingerprint value, perform a `get()` request on the deployment.',
  ),
})

export type DeploymentsCancelPreviewRequest = typeof DeploymentsCancelPreviewRequestSchema.infer

export const DeploymentsListResponseSchema = type({
  'deployments?': type(DeploymentSchema)
    .array()
    .describe('Output only. The deployments contained in this response.'),
  'nextPageToken?': type('string').describe(
    'Output only. A token used to continue a truncated list request.',
  ),
}).describe(
  'A response containing a partial list of deployments and a page token used to build the next request if the request has been truncated.',
)

export type DeploymentsListResponse = typeof DeploymentsListResponseSchema.infer

export const DeploymentsStopRequestSchema = type({
  'fingerprint?': type('string').describe(
    'Specifies a fingerprint for `stop()` requests. A fingerprint is a randomly generated value that must be provided in `stop()` requests to perform optimistic locking. This ensures optimistic concurrency so that the deployment does not have conflicting requests (e.g. if someone attempts to make a new update request while another user attempts to stop an ongoing update request, this would prevent a collision). The fingerprint is initially generated by Deployment Manager and changes after every request to modify a deployment. To get the latest fingerprint value, perform a `get()` request on the deployment.',
  ),
})

export type DeploymentsStopRequest = typeof DeploymentsStopRequestSchema.infer

export const PolicySchema = type({
  'auditConfigs?': type(AuditConfigSchema)
    .array()
    .describe('Specifies cloud audit logging configuration for this policy.'),
  'bindings?': type(BindingSchema)
    .array()
    .describe(
      'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
    ),
  'etag?': type('string').describe(
    '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
  ),
  'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
}).describe(
  'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
)

export type Policy = typeof PolicySchema.infer

export const GlobalSetPolicyRequestSchema = type({
  'bindings?': type(BindingSchema)
    .array()
    .describe(
      "Flatten Policy to create a backward compatible wire-format. Deprecated. Use 'policy' to specify bindings.",
    ),
  'etag?': type('string').describe(
    "Flatten Policy to create a backward compatible wire-format. Deprecated. Use 'policy' to specify the etag.",
  ),
  'policy?': PolicySchema.describe(
    "REQUIRED: The complete policy to be applied to the 'resource'. The size of the policy is limited to a few 10s of KB. An empty policy is in general a valid policy but certain services (like Projects) might reject them.",
  ),
})

export type GlobalSetPolicyRequest = typeof GlobalSetPolicyRequestSchema.infer

export const ManifestSchema = type({
  'config?': ConfigFileSchema.describe('Output only. The YAML configuration for this manifest.'),
  'expandedConfig?': type('string').describe(
    'Output only. The fully-expanded configuration file, including any templates and references.',
  ),
  'id?': 'string',
  'imports?': type(ImportFileSchema)
    .array()
    .describe('Output only. The imported files for this manifest.'),
  'insertTime?': type('string').describe('Output only. Creation timestamp in RFC3339 text format.'),
  'layout?': type('string').describe('Output only. The YAML layout for this manifest.'),
  'manifestSizeBytes?': type('string').describe(
    'Output only. The computed size of the fully expanded manifest.',
  ),
  'manifestSizeLimitBytes?': type('string').describe(
    'Output only. The size limit for expanded manifests in the project.',
  ),
  'name?': type('string').describe('Output only. The name of the manifest.'),
  'selfLink?': type('string').describe('Output only. Self link for the manifest.'),
})

export type Manifest = typeof ManifestSchema.infer

export const ManifestsListResponseSchema = type({
  'manifests?': type(ManifestSchema)
    .array()
    .describe('Output only. Manifests contained in this list response.'),
  'nextPageToken?': type('string').describe(
    'Output only. A token used to continue a truncated list request.',
  ),
}).describe(
  'A response containing a partial list of manifests and a page token used to build the next request if the request has been truncated.',
)

export type ManifestsListResponse = typeof ManifestsListResponseSchema.infer

export const OperationsListResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Output only. A token used to continue a truncated list request.',
  ),
  'operations?': type(OperationSchema)
    .array()
    .describe('Output only. Operations contained in this list response.'),
}).describe(
  'A response containing a partial list of operations and a page token used to build the next request if the request has been truncated.',
)

export type OperationsListResponse = typeof OperationsListResponseSchema.infer

export const ResourceAccessControlSchema = type({
  'gcpIamPolicy?': type('string').describe('The GCP IAM Policy to set on the resource.'),
}).describe('The access controls set on the resource.')

export type ResourceAccessControl = typeof ResourceAccessControlSchema.infer

export const ResourceUpdateSchema = type({
  'accessControl?': ResourceAccessControlSchema.describe(
    'The Access Control Policy to set on this resource after updating the resource itself.',
  ),
  'error?': type({
    'errors?': type(
      type({
        'code?': type('string').describe('[Output Only] The error type identifier for this error.'),
        'location?': type('string').describe(
          '[Output Only] Indicates the field in the request that caused the error. This property is optional.',
        ),
        'message?': type('string').describe(
          '[Output Only] An optional, human-readable error message.',
        ),
      }),
    )
      .array()
      .describe('[Output Only] The array of errors encountered while processing this operation.'),
  }).describe(
    'Output only. If errors are generated during update of the resource, this field will be populated.',
  ),
  'finalProperties?': type('string').describe(
    'Output only. The expanded properties of the resource with reference values expanded. Returned as serialized YAML.',
  ),
  'intent?': type(
    "'CREATE_OR_ACQUIRE' | 'DELETE' | 'ACQUIRE' | 'UPDATE' | 'ABANDON' | 'CREATE'",
  ).describe('Output only. The intent of the resource: `PREVIEW`, `UPDATE`, or `CANCEL`.'),
  'manifest?': type('string').describe(
    'Output only. URL of the manifest representing the update configuration of this resource.',
  ),
  'properties?': type('string').describe(
    'Output only. The set of updated properties for this resource, before references are expanded. Returned as serialized YAML.',
  ),
  'state?': type("'PENDING' | 'IN_PROGRESS' | 'IN_PREVIEW' | 'FAILED' | 'ABORTED'").describe(
    'Output only. The state of the resource.',
  ),
  'warnings?': type(
    type({
      'code?': type
        .enumerated(
          'DEPRECATED_RESOURCE_USED',
          'NO_RESULTS_ON_PAGE',
          'UNREACHABLE',
          'NEXT_HOP_ADDRESS_NOT_ASSIGNED',
          'NEXT_HOP_INSTANCE_NOT_FOUND',
          'NEXT_HOP_INSTANCE_NOT_ON_NETWORK',
          'NEXT_HOP_CANNOT_IP_FORWARD',
          'NEXT_HOP_NOT_RUNNING',
          'INJECTED_KERNELS_DEPRECATED',
          'REQUIRED_TOS_AGREEMENT',
          'DISK_SIZE_LARGER_THAN_IMAGE_SIZE',
          'RESOURCE_NOT_DELETED',
          'SINGLE_INSTANCE_PROPERTY_TEMPLATE',
          'NOT_CRITICAL_ERROR',
          'CLEANUP_FAILED',
          'FIELD_VALUE_OVERRIDEN',
          'RESOURCE_IN_USE_BY_OTHER_RESOURCE_WARNING',
          'MISSING_TYPE_DEPENDENCY',
          'EXTERNAL_API_WARNING',
          'SCHEMA_VALIDATION_IGNORED',
          'UNDECLARED_PROPERTIES',
          'EXPERIMENTAL_TYPE_USED',
          'DEPRECATED_TYPE_USED',
          'PARTIAL_SUCCESS',
          'LARGE_DEPLOYMENT_WARNING',
          'NEXT_HOP_INSTANCE_HAS_NO_IPV6_INTERFACE',
          'INVALID_HEALTH_CHECK_FOR_DYNAMIC_WIEGHTED_LB',
        )
        .describe(
          '[Output Only] A warning code, if applicable. For example, Compute Engine returns NO_RESULTS_ON_PAGE if there are no results in the response.',
        ),
      'data?': type(
        type({
          'key?': type('string').describe(
            '[Output Only] A key that provides more detail on the warning being returned. For example, for warnings where there are no results in a list request for a particular zone, this key might be scope and the key value might be the zone name. Other examples might be a key indicating a deprecated resource and a suggested replacement, or a warning about invalid network settings (for example, if an instance attempts to perform IP forwarding but is not enabled for IP forwarding).',
          ),
          'value?': type('string').describe(
            '[Output Only] A warning data value corresponding to the key.',
          ),
        }),
      )
        .array()
        .describe(
          '[Output Only] Metadata about this warning in key: value format. For example: "data": [ { "key": "scope", "value": "zones/us-east1-d" } ',
        ),
      'message?': type('string').describe(
        '[Output Only] A human-readable description of the warning code.',
      ),
    }),
  )
    .array()
    .describe(
      'Output only. If warning messages are generated during processing of this resource, this field will be populated.',
    ),
})

export type ResourceUpdate = typeof ResourceUpdateSchema.infer

export const ResourceSchema = type({
  'accessControl?': ResourceAccessControlSchema.describe(
    'The Access Control Policy set on this resource.',
  ),
  'finalProperties?': type('string').describe(
    'Output only. The evaluated properties of the resource with references expanded. Returned as serialized YAML.',
  ),
  'id?': 'string',
  'insertTime?': type('string').describe('Output only. Creation timestamp in RFC3339 text format.'),
  'manifest?': type('string').describe(
    'Output only. URL of the manifest representing the current configuration of this resource.',
  ),
  'name?': type('string').describe(
    'Output only. The name of the resource as it appears in the YAML config.',
  ),
  'properties?': type('string').describe(
    'Output only. The current properties of the resource before any references have been filled in. Returned as serialized YAML.',
  ),
  'type?': type('string').describe(
    'Output only. The type of the resource, for example `compute.v1.instance`, or `cloudfunctions.v1beta1.function`.',
  ),
  'update?': ResourceUpdateSchema.describe(
    'Output only. If Deployment Manager is currently updating or previewing an update to this resource, the updated configuration appears here.',
  ),
  'updateTime?': type('string').describe('Output only. Update timestamp in RFC3339 text format.'),
  'url?': type('string').describe('Output only. The URL of the actual resource.'),
  'warnings?': type(
    type({
      'code?': type
        .enumerated(
          'DEPRECATED_RESOURCE_USED',
          'NO_RESULTS_ON_PAGE',
          'UNREACHABLE',
          'NEXT_HOP_ADDRESS_NOT_ASSIGNED',
          'NEXT_HOP_INSTANCE_NOT_FOUND',
          'NEXT_HOP_INSTANCE_NOT_ON_NETWORK',
          'NEXT_HOP_CANNOT_IP_FORWARD',
          'NEXT_HOP_NOT_RUNNING',
          'INJECTED_KERNELS_DEPRECATED',
          'REQUIRED_TOS_AGREEMENT',
          'DISK_SIZE_LARGER_THAN_IMAGE_SIZE',
          'RESOURCE_NOT_DELETED',
          'SINGLE_INSTANCE_PROPERTY_TEMPLATE',
          'NOT_CRITICAL_ERROR',
          'CLEANUP_FAILED',
          'FIELD_VALUE_OVERRIDEN',
          'RESOURCE_IN_USE_BY_OTHER_RESOURCE_WARNING',
          'MISSING_TYPE_DEPENDENCY',
          'EXTERNAL_API_WARNING',
          'SCHEMA_VALIDATION_IGNORED',
          'UNDECLARED_PROPERTIES',
          'EXPERIMENTAL_TYPE_USED',
          'DEPRECATED_TYPE_USED',
          'PARTIAL_SUCCESS',
          'LARGE_DEPLOYMENT_WARNING',
          'NEXT_HOP_INSTANCE_HAS_NO_IPV6_INTERFACE',
          'INVALID_HEALTH_CHECK_FOR_DYNAMIC_WIEGHTED_LB',
        )
        .describe(
          '[Output Only] A warning code, if applicable. For example, Compute Engine returns NO_RESULTS_ON_PAGE if there are no results in the response.',
        ),
      'data?': type(
        type({
          'key?': type('string').describe(
            '[Output Only] A key that provides more detail on the warning being returned. For example, for warnings where there are no results in a list request for a particular zone, this key might be scope and the key value might be the zone name. Other examples might be a key indicating a deprecated resource and a suggested replacement, or a warning about invalid network settings (for example, if an instance attempts to perform IP forwarding but is not enabled for IP forwarding).',
          ),
          'value?': type('string').describe(
            '[Output Only] A warning data value corresponding to the key.',
          ),
        }),
      )
        .array()
        .describe(
          '[Output Only] Metadata about this warning in key: value format. For example: "data": [ { "key": "scope", "value": "zones/us-east1-d" } ',
        ),
      'message?': type('string').describe(
        '[Output Only] A human-readable description of the warning code.',
      ),
    }),
  )
    .array()
    .describe(
      'Output only. If warning messages are generated during processing of this resource, this field will be populated.',
    ),
})

export type Resource = typeof ResourceSchema.infer

export const ResourcesListResponseSchema = type({
  'nextPageToken?': type('string').describe('A token used to continue a truncated list request.'),
  'resources?': type(ResourceSchema).array().describe('Resources contained in this list response.'),
}).describe(
  'A response containing a partial list of resources and a page token used to build the next request if the request has been truncated.',
)

export type ResourcesListResponse = typeof ResourcesListResponseSchema.infer

export const TestPermissionsRequestSchema = type({
  'permissions?': type('string[]').describe(
    "The set of permissions to check for the 'resource'. Permissions with wildcards (such as '*' or 'storage.*') are not allowed.",
  ),
})

export type TestPermissionsRequest = typeof TestPermissionsRequestSchema.infer

export const TestPermissionsResponseSchema = type({
  'permissions?': type('string[]').describe(
    'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
  ),
})

export type TestPermissionsResponse = typeof TestPermissionsResponseSchema.infer

export const TypeLabelEntrySchema = type({
  'key?': type('string').describe('Key of the label'),
  'value?': type('string').describe('Value of the label'),
}).describe('Label object for Types')

export type TypeLabelEntry = typeof TypeLabelEntrySchema.infer

export const TypeSchema = type({
  'base?': BaseTypeSchema.describe('Base Type (configurable service) that backs this Type.'),
  'description?': type('string').describe(
    'An optional textual description of the resource; provided by the client when the resource is created.',
  ),
  'id?': 'string',
  'insertTime?': type('string').describe('Output only. Creation timestamp in RFC3339 text format.'),
  'labels?': type(TypeLabelEntrySchema)
    .array()
    .describe(
      'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
    ),
  'name?': type('string').describe('Name of the type.'),
  'operation?': OperationSchema.describe(
    'Output only. The Operation that most recently ran, or is currently running, on this type.',
  ),
  'selfLink?': type('string').describe('Output only. Server defined URL for the resource.'),
}).describe('A resource type supported by Deployment Manager.')

export type Type = typeof TypeSchema.infer

export const TypeInfoSchemaInfoSchema = type({
  'input?': type('string').describe(
    'The properties that this composite type or base type collection accept as input, represented as a json blob, format is: JSON Schema Draft V4',
  ),
  'output?': type('string').describe(
    'The properties that this composite type or base type collection exposes as output, these properties can be used for references, represented as json blob, format is: JSON Schema Draft V4',
  ),
})

export type TypeInfoSchemaInfo = typeof TypeInfoSchemaInfoSchema.infer

export const TypeInfoSchema = type({
  'description?': type('string').describe('The description of the type.'),
  'documentationLink?': type('string').describe(
    'For swagger 2.0 externalDocs field will be used. For swagger 1.2 this field will be empty.',
  ),
  'kind?': type('string').describe(
    'Output only. Type of the output. Always `deploymentManager#TypeInfo` for TypeInfo.',
  ),
  'name?': type('string').describe('The base type or composite type name.'),
  'schema?': TypeInfoSchemaInfoSchema.describe(
    'For base types with a collection, we return a schema and documentation link For template types, we return only a schema',
  ),
  'selfLink?': type('string').describe('Output only. Self link for the type provider.'),
  'title?': type('string').describe('The title on the API descriptor URL provided.'),
}).describe(
  'Type Information. Contains detailed information about a composite type, base type, or base type with specific collection.',
)

export type TypeInfo = typeof TypeInfoSchema.infer

export const TypeProviderLabelEntrySchema = type({
  'key?': type('string').describe('Key of the label'),
  'value?': type('string').describe('Value of the label'),
}).describe('Label object for TypeProviders')

export type TypeProviderLabelEntry = typeof TypeProviderLabelEntrySchema.infer

export const TypeProviderSchema = type({
  'collectionOverrides?': type(CollectionOverrideSchema)
    .array()
    .describe('Allows resource handling overrides for specific collections'),
  'credential?': CredentialSchema.describe('Credential used when interacting with this type.'),
  'customCertificateAuthorityRoots?': type('string[]').describe(
    'List of up to 2 custom certificate authority roots to use for TLS authentication when making calls on behalf of this type provider. If set, TLS authentication will exclusively use these roots instead of relying on publicly trusted certificate authorities when validating TLS certificate authenticity. The certificates must be in base64-encoded PEM format. The maximum size of each certificate must not exceed 10KB.',
  ),
  'description?': type('string').describe(
    'An optional textual description of the resource; provided by the client when the resource is created.',
  ),
  'descriptorUrl?': type('string').describe('Descriptor Url for the this type provider.'),
  'id?': type('string').describe(
    'Output only. Unique identifier for the resource defined by the server.',
  ),
  'insertTime?': type('string').describe('Output only. Creation timestamp in RFC3339 text format.'),
  'labels?': type(TypeProviderLabelEntrySchema)
    .array()
    .describe(
      'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`',
    ),
  'name?': type('string').describe(
    'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
  ),
  'operation?': OperationSchema.describe(
    'Output only. The Operation that most recently ran, or is currently running, on this type provider.',
  ),
  'options?': OptionsSchema.describe(
    'Options to apply when handling any resources in this service.',
  ),
  'selfLink?': type('string').describe('Output only. Self link for the type provider.'),
}).describe('A type provider that describes a service-backed Type.')

export type TypeProvider = typeof TypeProviderSchema.infer

export const TypeProvidersListResponseSchema = type({
  'nextPageToken?': type('string').describe('A token used to continue a truncated list request.'),
  'typeProviders?': type(TypeProviderSchema)
    .array()
    .describe('Output only. A list of resource type providers supported by Deployment Manager.'),
}).describe('A response that returns all Type Providers supported by Deployment Manager')

export type TypeProvidersListResponse = typeof TypeProvidersListResponseSchema.infer

export const TypeProvidersListTypesResponseSchema = type({
  'nextPageToken?': type('string').describe('A token used to continue a truncated list request.'),
  'types?': type(TypeInfoSchema).array().describe('Output only. A list of resource type info.'),
})

export type TypeProvidersListTypesResponse = typeof TypeProvidersListTypesResponseSchema.infer

export const TypesListResponseSchema = type({
  'nextPageToken?': type('string').describe('A token used to continue a truncated list request.'),
  'types?': type(TypeSchema)
    .array()
    .describe('Output only. A list of resource types supported by Deployment Manager.'),
}).describe('A response that returns all Types supported by Deployment Manager')

export type TypesListResponse = typeof TypesListResponseSchema.infer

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
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud services and see the email address of your Google Account',
        'https://www.googleapis.com/auth/ndev.cloudman':
          'View and manage your Google Cloud Platform management resources and deployment status information',
        'https://www.googleapis.com/auth/ndev.cloudman.readonly':
          'View your Google Cloud Platform management resources and deployment status information',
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
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud services and see the email address of your Google Account',
        'https://www.googleapis.com/auth/ndev.cloudman':
          'View and manage your Google Cloud Platform management resources and deployment status information',
        'https://www.googleapis.com/auth/ndev.cloudman.readonly':
          'View your Google Cloud Platform management resources and deployment status information',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesHandler = defineHandler({
  param: { '~standard': type({ project: 'string' })['~standard'] },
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
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'orderBy?': 'string',
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': CompositeTypesListResponseSchema['~standard'] },
})

export const postDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesHandler = defineHandler({
  param: { '~standard': type({ project: 'string' })['~standard'] },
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
  json: { '~standard': CompositeTypeSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeHandler =
  defineHandler({
    param: { '~standard': type({ project: 'string', compositeType: 'string' })['~standard'] },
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
    response: { '~standard': CompositeTypeSchema['~standard'] },
  })

export const putDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeHandler =
  defineHandler({
    param: { '~standard': type({ project: 'string', compositeType: 'string' })['~standard'] },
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
    json: { '~standard': CompositeTypeSchema['~standard'] },
    response: { '~standard': OperationSchema['~standard'] },
  })

export const deleteDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeHandler =
  defineHandler({
    param: { '~standard': type({ project: 'string', compositeType: 'string' })['~standard'] },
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

export const patchDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeHandler =
  defineHandler({
    param: { '~standard': type({ project: 'string', compositeType: 'string' })['~standard'] },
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
    json: { '~standard': CompositeTypeSchema['~standard'] },
    response: { '~standard': OperationSchema['~standard'] },
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsHandler = defineHandler({
  param: { '~standard': type({ project: 'string' })['~standard'] },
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
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'orderBy?': 'string',
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeploymentsListResponseSchema['~standard'] },
})

export const postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsHandler = defineHandler({
  param: { '~standard': type({ project: 'string' })['~standard'] },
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
      'createPolicy?': "'CREATE_OR_ACQUIRE' | 'ACQUIRE' | 'CREATE'",
      'preview?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': DeploymentSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentHandler =
  defineHandler({
    param: { '~standard': type({ project: 'string', deployment: 'string' })['~standard'] },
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
    response: { '~standard': DeploymentSchema['~standard'] },
  })

export const putDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentHandler =
  defineHandler({
    param: { '~standard': type({ project: 'string', deployment: 'string' })['~standard'] },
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
        'createPolicy?': "'CREATE_OR_ACQUIRE' | 'ACQUIRE' | 'CREATE'",
        'deletePolicy?': "'DELETE' | 'ABANDON'",
        'preview?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    json: { '~standard': DeploymentSchema['~standard'] },
    response: { '~standard': OperationSchema['~standard'] },
  })

export const deleteDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentHandler =
  defineHandler({
    param: { '~standard': type({ project: 'string', deployment: 'string' })['~standard'] },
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
        'deletePolicy?': "'DELETE' | 'ABANDON'",
      })['~standard'],
    },
    response: { '~standard': OperationSchema['~standard'] },
  })

export const patchDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentHandler =
  defineHandler({
    param: { '~standard': type({ project: 'string', deployment: 'string' })['~standard'] },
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
        'createPolicy?': "'CREATE_OR_ACQUIRE' | 'ACQUIRE' | 'CREATE'",
        'deletePolicy?': "'DELETE' | 'ABANDON'",
        'preview?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    json: { '~standard': DeploymentSchema['~standard'] },
    response: { '~standard': OperationSchema['~standard'] },
  })

export const postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentCancelPreviewHandler =
  defineHandler({
    param: { '~standard': type({ project: 'string', deployment: 'string' })['~standard'] },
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
    json: { '~standard': DeploymentsCancelPreviewRequestSchema['~standard'] },
    response: { '~standard': OperationSchema['~standard'] },
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsHandler =
  defineHandler({
    param: { '~standard': type({ project: 'string', deployment: 'string' })['~standard'] },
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
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'orderBy?': 'string',
        'pageToken?': 'string',
      })['~standard'],
    },
    response: { '~standard': ManifestsListResponseSchema['~standard'] },
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsManifestHandler =
  defineHandler({
    param: {
      '~standard': type({ project: 'string', deployment: 'string', manifest: 'string' })[
        '~standard'
      ],
    },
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
    response: { '~standard': ManifestSchema['~standard'] },
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesHandler =
  defineHandler({
    param: { '~standard': type({ project: 'string', deployment: 'string' })['~standard'] },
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
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'orderBy?': 'string',
        'pageToken?': 'string',
      })['~standard'],
    },
    response: { '~standard': ResourcesListResponseSchema['~standard'] },
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesResourceHandler =
  defineHandler({
    param: {
      '~standard': type({ project: 'string', deployment: 'string', resource: 'string' })[
        '~standard'
      ],
    },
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
    response: { '~standard': ResourceSchema['~standard'] },
  })

export const postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentStopHandler =
  defineHandler({
    param: { '~standard': type({ project: 'string', deployment: 'string' })['~standard'] },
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
    json: { '~standard': DeploymentsStopRequestSchema['~standard'] },
    response: { '~standard': OperationSchema['~standard'] },
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceGetIamPolicyHandler =
  defineHandler({
    param: { '~standard': type({ project: 'string', resource: 'string' })['~standard'] },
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
        'optionsRequestedPolicyVersion?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    response: { '~standard': PolicySchema['~standard'] },
  })

export const postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceSetIamPolicyHandler =
  defineHandler({
    param: { '~standard': type({ project: 'string', resource: 'string' })['~standard'] },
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
    json: { '~standard': GlobalSetPolicyRequestSchema['~standard'] },
    response: { '~standard': PolicySchema['~standard'] },
  })

export const postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceTestIamPermissionsHandler =
  defineHandler({
    param: { '~standard': type({ project: 'string', resource: 'string' })['~standard'] },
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
    json: { '~standard': TestPermissionsRequestSchema['~standard'] },
    response: { '~standard': TestPermissionsResponseSchema['~standard'] },
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalOperationsHandler = defineHandler({
  param: { '~standard': type({ project: 'string' })['~standard'] },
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
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'orderBy?': 'string',
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationsListResponseSchema['~standard'] },
})

export const getDeploymentmanagerV2betaProjectsProjectGlobalOperationsOperationHandler =
  defineHandler({
    param: { '~standard': type({ project: 'string', operation: 'string' })['~standard'] },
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

export const getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersHandler = defineHandler({
  param: { '~standard': type({ project: 'string' })['~standard'] },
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
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'orderBy?': 'string',
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': TypeProvidersListResponseSchema['~standard'] },
})

export const postDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersHandler = defineHandler({
  param: { '~standard': type({ project: 'string' })['~standard'] },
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
  json: { '~standard': TypeProviderSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderHandler =
  defineHandler({
    param: { '~standard': type({ project: 'string', typeProvider: 'string' })['~standard'] },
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
    response: { '~standard': TypeProviderSchema['~standard'] },
  })

export const putDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderHandler =
  defineHandler({
    param: { '~standard': type({ project: 'string', typeProvider: 'string' })['~standard'] },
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
    json: { '~standard': TypeProviderSchema['~standard'] },
    response: { '~standard': OperationSchema['~standard'] },
  })

export const deleteDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderHandler =
  defineHandler({
    param: { '~standard': type({ project: 'string', typeProvider: 'string' })['~standard'] },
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

export const patchDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderHandler =
  defineHandler({
    param: { '~standard': type({ project: 'string', typeProvider: 'string' })['~standard'] },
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
    json: { '~standard': TypeProviderSchema['~standard'] },
    response: { '~standard': OperationSchema['~standard'] },
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesHandler =
  defineHandler({
    param: { '~standard': type({ project: 'string', typeProvider: 'string' })['~standard'] },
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
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'orderBy?': 'string',
        'pageToken?': 'string',
      })['~standard'],
    },
    response: { '~standard': TypeProvidersListTypesResponseSchema['~standard'] },
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesTypeHandler =
  defineHandler({
    param: {
      '~standard': type({ project: 'string', typeProvider: 'string', type: 'string' })['~standard'],
    },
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
    response: { '~standard': TypeInfoSchema['~standard'] },
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalTypesHandler = defineHandler({
  param: { '~standard': type({ project: 'string' })['~standard'] },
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
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'orderBy?': 'string',
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': TypesListResponseSchema['~standard'] },
})
