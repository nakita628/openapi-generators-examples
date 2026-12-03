import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationRequestSchema = type({
  'comment?': type('string').describe(
    'Required. Business justification explaining the need for violation acknowledgement',
  ),
  'nonCompliantOrgPolicy?': type('string').describe(
    'Optional. This field is deprecated and will be removed in future version of the API. Name of the OrgPolicy which was modified with non-compliant change and resulted in this violation. Format: projects/{project_number}/policies/{constraint_name} folders/{folder_id}/policies/{constraint_name} organizations/{organization_id}/policies/{constraint_name}',
  ),
}).describe('Request for acknowledging the violation Next Id: 4')

export type GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationRequest =
  typeof GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationRequestSchema.infer

export const GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationResponseSchema = type(
  {},
).describe('Response for violation acknowledgement')

export type GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationResponse =
  typeof GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationResponseSchema.infer

export const GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponseSchema = type({
  'blockers?': type('string[]').describe(
    'A list of blockers that should be addressed before moving the source project or project-based workload to the destination folder-based workload.',
  ),
}).describe('A response that includes the analysis of the hypothetical resource move.')

export type GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponse =
  typeof GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponseSchema.infer

export const GoogleCloudAssuredworkloadsV1beta1ViolationExceptionContextSchema = type({
  'acknowledgementTime?': type('string').describe('Timestamp when the violation was acknowledged.'),
  'comment?': type('string').describe(
    'Business justification provided towards the acknowledgement of the violation.',
  ),
  'principalEmail?': type('string').describe(
    'Email address of the user (or service account) who acknowledged the violation.',
  ),
}).describe('Violation exception detail. Next Id: 5')

export type GoogleCloudAssuredworkloadsV1beta1ViolationExceptionContext =
  typeof GoogleCloudAssuredworkloadsV1beta1ViolationExceptionContextSchema.infer

export const GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsConsoleSchema = type(
  {
    'additionalLinks?': type('string[]').describe(
      'Additional urls for more information about steps',
    ),
    'consoleUris?': type('string[]').describe(
      'Link to console page where violations can be resolved',
    ),
    'steps?': type('string[]').describe('Steps to resolve violation via cloud console'),
  },
).describe('Remediation instructions to resolve violation via cloud console')

export type GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsConsole =
  typeof GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsConsoleSchema.infer

export const GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsGcloudSchema = type({
  'additionalLinks?': type('string[]').describe('Additional urls for more information about steps'),
  'gcloudCommands?': type('string[]').describe('Gcloud command to resolve violation'),
  'steps?': type('string[]').describe('Steps to resolve violation via gcloud cli'),
}).describe('Remediation instructions to resolve violation via gcloud cli')

export type GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsGcloud =
  typeof GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsGcloudSchema.infer

export const GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsSchema = type({
  'consoleInstructions?':
    GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsConsoleSchema.describe(
      'Remediation instructions to resolve violation via cloud console',
    ),
  'gcloudInstructions?':
    GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsGcloudSchema.describe(
      'Remediation instructions to resolve violation via gcloud cli',
    ),
}).describe('Instructions to remediate violation')

export type GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructions =
  typeof GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsSchema.infer

export const GoogleCloudAssuredworkloadsV1beta1ViolationRemediationSchema = type({
  'compliantValues?': type('string[]').describe(
    'Values that can resolve the violation For example: for list org policy violations, this will either be the list of allowed or denied values',
  ),
  'instructions?':
    GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsSchema.describe(
      'Required. Remediation instructions to resolve violations',
    ),
  'remediationType?': type(
    "'REMEDIATION_TYPE_UNSPECIFIED' | 'REMEDIATION_BOOLEAN_ORG_POLICY_VIOLATION' | 'REMEDIATION_LIST_ALLOWED_VALUES_ORG_POLICY_VIOLATION' | 'REMEDIATION_LIST_DENIED_VALUES_ORG_POLICY_VIOLATION' | 'REMEDIATION_RESTRICT_CMEK_CRYPTO_KEY_PROJECTS_ORG_POLICY_VIOLATION'",
  ).describe('Output only. Reemediation type based on the type of org policy values violated'),
}).describe('Represents remediation guidance to resolve compliance violation for AssuredWorkload')

export type GoogleCloudAssuredworkloadsV1beta1ViolationRemediation =
  typeof GoogleCloudAssuredworkloadsV1beta1ViolationRemediationSchema.infer

export const GoogleCloudAssuredworkloadsV1beta1ViolationSchema = type({
  'acknowledged?': type('boolean').describe(
    'A boolean that indicates if the violation is acknowledged',
  ),
  'acknowledgementTime?': type('string').describe(
    'Optional. Timestamp when this violation was acknowledged first. Check exception_contexts to find the last time the violation was acknowledged when there are more than one violations. This field will be absent when acknowledged field is marked as false.',
  ),
  'auditLogLink?': type('string').describe(
    'Output only. Immutable. Audit Log Link for violated resource Format: https://console.cloud.google.com/logs/query;query={logName}{protoPayload.resourceName}{timeRange}{folder}',
  ),
  'beginTime?': type('string').describe(
    'Output only. Time of the event which triggered the Violation.',
  ),
  'category?': type('string').describe(
    'Output only. Category under which this violation is mapped. e.g. Location, Service Usage, Access, Encryption, etc.',
  ),
  'description?': type('string').describe(
    'Output only. Description for the Violation. e.g. OrgPolicy gcp.resourceLocations has non compliant value.',
  ),
  'exceptionAuditLogLink?': type('string').describe(
    'Output only. Immutable. Audit Log link to find business justification provided for violation exception. Format: https://console.cloud.google.com/logs/query;query={logName}{protoPayload.resourceName}{protoPayload.methodName}{timeRange}{organization}',
  ),
  'exceptionContexts?': type(GoogleCloudAssuredworkloadsV1beta1ViolationExceptionContextSchema)
    .array()
    .describe('Output only. List of all the exception detail added for the violation.'),
  'name?': type('string').describe(
    'Output only. Immutable. Name of the Violation. Format: organizations/{organization}/locations/{location}/workloads/{workload_id}/violations/{violations_id}',
  ),
  'nonCompliantOrgPolicy?': type('string').describe(
    'Output only. Immutable. Name of the OrgPolicy which was modified with non-compliant change and resulted this violation. Format: projects/{project_number}/policies/{constraint_name} folders/{folder_id}/policies/{constraint_name} organizations/{organization_id}/policies/{constraint_name}',
  ),
  'orgPolicyConstraint?': type('string').describe(
    'Output only. Immutable. The org-policy-constraint that was incorrectly changed, which resulted in this violation.',
  ),
  'remediation?': GoogleCloudAssuredworkloadsV1beta1ViolationRemediationSchema.describe(
    'Output only. Compliance violation remediation',
  ),
  'resolveTime?': type('string').describe(
    'Output only. Time of the event which fixed the Violation. If the violation is ACTIVE this will be empty.',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'RESOLVED' | 'UNRESOLVED' | 'EXCEPTION'").describe(
    'Output only. State of the violation',
  ),
  'updateTime?': type('string').describe(
    'Output only. The last time when the Violation record was updated.',
  ),
}).describe('Workload monitoring Violation. Next Id: 22')

export type GoogleCloudAssuredworkloadsV1beta1Violation =
  typeof GoogleCloudAssuredworkloadsV1beta1ViolationSchema.infer

export const GoogleCloudAssuredworkloadsV1beta1ListViolationsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'The next page token. Returns empty if reached the last page.',
  ),
  'violations?': type(GoogleCloudAssuredworkloadsV1beta1ViolationSchema)
    .array()
    .describe('List of Violations under a Workload.'),
}).describe('Response of ListViolations endpoint.')

export type GoogleCloudAssuredworkloadsV1beta1ListViolationsResponse =
  typeof GoogleCloudAssuredworkloadsV1beta1ListViolationsResponseSchema.infer

export const GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema = type({
  'nextRotationTime?': type('string').describe(
    'Required. Input only. Immutable. The time at which the Key Management Service will automatically create a new version of the crypto key and mark it as the primary.',
  ),
  'rotationPeriod?': type('string').describe(
    'Required. Input only. Immutable. [next_rotation_time] will be advanced by this period when the Key Management Service automatically rotates a key. Must be at least 24 hours and at most 876,000 hours.',
  ),
}).describe('Settings specific to the Key Management Service.')

export type GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettings =
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema.infer

export const GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema = type({
  'kmsSettings?': GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema.describe(
    'Input only. Immutable. Settings used to create a CMEK crypto key.',
  ),
}).describe('Settings specific to resources needed for CJIS.')

export type GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettings =
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema.infer

export const GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema = type({
  'acknowledgedViolationCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Count of active Violations which are acknowledged in the Workload.'),
  'activeViolationCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe("Count of active Violations which haven't been acknowledged."),
}).describe('Represents the Compliance Status of this workload')

export type GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatus =
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema.infer

export const GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponseSchema = type({
  'ekmProvisioningErrorDomain?': type(
    "'EKM_PROVISIONING_ERROR_DOMAIN_UNSPECIFIED' | 'UNSPECIFIED_ERROR' | 'GOOGLE_SERVER_ERROR' | 'EXTERNAL_USER_ERROR' | 'EXTERNAL_PARTNER_ERROR' | 'TIMEOUT_ERROR'",
  ).describe('Indicates Ekm provisioning error if any.'),
  'ekmProvisioningErrorMapping?': type(
    "'EKM_PROVISIONING_ERROR_MAPPING_UNSPECIFIED' | 'INVALID_SERVICE_ACCOUNT' | 'MISSING_METRICS_SCOPE_ADMIN_PERMISSION' | 'MISSING_EKM_CONNECTION_ADMIN_PERMISSION'",
  ).describe('Detailed error message if Ekm provisioning fails'),
  'ekmProvisioningState?': type(
    "'EKM_PROVISIONING_STATE_UNSPECIFIED' | 'EKM_PROVISIONING_STATE_PENDING' | 'EKM_PROVISIONING_STATE_FAILED' | 'EKM_PROVISIONING_STATE_COMPLETED'",
  ).describe('Indicates Ekm enrollment Provisioning of a given workload.'),
}).describe('External key management systems(EKM) Provisioning response')

export type GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponse =
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponseSchema.infer

export const GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettingsSchema = type({
  'kmsSettings?': GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema.describe(
    'Input only. Immutable. Settings used to create a CMEK crypto key.',
  ),
}).describe('Settings specific to resources needed for FedRAMP High.')

export type GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettings =
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettingsSchema.infer

export const GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettingsSchema = type({
  'kmsSettings?': GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema.describe(
    'Input only. Immutable. Settings used to create a CMEK crypto key.',
  ),
}).describe('Settings specific to resources needed for FedRAMP Moderate.')

export type GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettings =
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettingsSchema.infer

export const GoogleCloudAssuredworkloadsV1beta1WorkloadIL4SettingsSchema = type({
  'kmsSettings?': GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema.describe(
    'Input only. Immutable. Settings used to create a CMEK crypto key.',
  ),
}).describe('Settings specific to resources needed for IL4.')

export type GoogleCloudAssuredworkloadsV1beta1WorkloadIL4Settings =
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadIL4SettingsSchema.infer

export const GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettingsSchema = type({
  'displayName?': type('string').describe(
    'User-assigned resource display name. If not empty it will be used to create a resource with the specified name.',
  ),
  'resourceId?': type('string').describe(
    "Resource identifier. For a project this represents project_id. If the project is already taken, the workload creation will fail. For KeyRing, this represents the keyring_id. For a folder, don't set this value as folder_id is assigned by Google.",
  ),
  'resourceType?': type(
    "'RESOURCE_TYPE_UNSPECIFIED' | 'CONSUMER_PROJECT' | 'CONSUMER_FOLDER' | 'ENCRYPTION_KEYS_PROJECT' | 'KEYRING'",
  ).describe(
    'Indicates the type of resource. This field should be specified to correspond the id to the right project type (CONSUMER_PROJECT or ENCRYPTION_KEYS_PROJECT)',
  ),
}).describe('Represent the custom settings for the resources to be created.')

export type GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettings =
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettingsSchema.infer

export const GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfoSchema = type({
  'resourceId?': type('string').describe(
    'Resource identifier. For a project this represents project_number.',
  ),
  'resourceType?': type(
    "'RESOURCE_TYPE_UNSPECIFIED' | 'CONSUMER_PROJECT' | 'CONSUMER_FOLDER' | 'ENCRYPTION_KEYS_PROJECT' | 'KEYRING'",
  ).describe('Indicates the type of resource.'),
}).describe('Represent the resources that are children of this Workload.')

export type GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfo =
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfoSchema.infer

export const GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponseSchema = type({
  'setupErrors?': type(
    "'SETUP_ERROR_UNSPECIFIED' | 'ERROR_INVALID_BASE_SETUP' | 'ERROR_MISSING_EXTERNAL_SIGNING_KEY' | 'ERROR_NOT_ALL_SERVICES_ENROLLED' | 'ERROR_SETUP_CHECK_FAILED'",
  )
    .array()
    .describe('Indicates SAA enrollment setup error if any.'),
  'setupStatus?': type("'SETUP_STATE_UNSPECIFIED' | 'STATUS_PENDING' | 'STATUS_COMPLETE'").describe(
    'Indicates SAA enrollment status of a given workload.',
  ),
}).describe('Signed Access Approvals (SAA) enrollment response.')

export type GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponse =
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponseSchema.infer

export const GoogleCloudAssuredworkloadsV1beta1WorkloadSchema = type({
  'billingAccount?': type('string').describe(
    'Optional. The billing account used for the resources which are direct children of workload. This billing account is initially associated with the resources created as part of Workload creation. After the initial creation of these resources, the customer can change the assigned billing account. The resource name has the form `billingAccounts/{billing_account_id}`. For example, `billingAccounts/012345-567890-ABCDEF`.',
  ),
  'cjisSettings?': GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema.describe(
    'Input only. Immutable. Settings specific to resources needed for CJIS.',
  ),
  'complianceRegime?': type(
    "'COMPLIANCE_REGIME_UNSPECIFIED' | 'IL4' | 'CJIS' | 'FEDRAMP_HIGH' | 'FEDRAMP_MODERATE' | 'US_REGIONAL_ACCESS' | 'HIPAA' | 'HITRUST' | 'EU_REGIONS_AND_SUPPORT' | 'CA_REGIONS_AND_SUPPORT' | 'ITAR' | 'AU_REGIONS_AND_US_SUPPORT' | 'ASSURED_WORKLOADS_FOR_PARTNERS' | 'ISR_REGIONS' | 'ISR_REGIONS_AND_SUPPORT' | 'CA_PROTECTED_B'",
  ).describe('Required. Immutable. Compliance Regime associated with this workload.'),
  'complianceStatus?': GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema.describe(
    'Output only. Count of active Violations in the Workload.',
  ),
  'compliantButDisallowedServices?': type('string[]').describe(
    'Output only. Urls for services which are compliant for this Assured Workload, but which are currently disallowed by the ResourceUsageRestriction org policy. Invoke RestrictAllowedResources endpoint to allow your project developers to use these services in their environment."',
  ),
  'createTime?': type('string').describe(
    'Output only. Immutable. The Workload creation timestamp.',
  ),
  'displayName?': type('string').describe(
    'Required. The user-assigned display name of the Workload. When present it must be between 4 to 30 characters. Allowed characters are: lowercase and uppercase letters, numbers, hyphen, and spaces. Example: My Workload',
  ),
  'ekmProvisioningResponse?':
    GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponseSchema.describe(
      'Optional. Represents the Ekm Provisioning State of the given workload.',
    ),
  'enableSovereignControls?': type('boolean').describe(
    'Optional. Indicates the sovereignty status of the given workload. Currently meant to be used by Europe/Canada customers.',
  ),
  'etag?': type('string').describe(
    'Optional. ETag of the workload, it is calculated on the basis of the Workload contents. It will be used in Update & Delete operations.',
  ),
  'fedrampHighSettings?':
    GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettingsSchema.describe(
      'Input only. Immutable. Settings specific to resources needed for FedRAMP High.',
    ),
  'fedrampModerateSettings?':
    GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettingsSchema.describe(
      'Input only. Immutable. Settings specific to resources needed for FedRAMP Moderate.',
    ),
  'il4Settings?': GoogleCloudAssuredworkloadsV1beta1WorkloadIL4SettingsSchema.describe(
    'Input only. Immutable. Settings specific to resources needed for IL4.',
  ),
  'kajEnrollmentState?': type(
    "'KAJ_ENROLLMENT_STATE_UNSPECIFIED' | 'KAJ_ENROLLMENT_STATE_PENDING' | 'KAJ_ENROLLMENT_STATE_COMPLETE'",
  ).describe('Output only. Represents the KAJ enrollment state of the given workload.'),
  'kmsSettings?': GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema.describe(
    'Input only. Settings used to create a CMEK crypto key. When set, a project with a KMS CMEK key is provisioned. This field is deprecated as of Feb 28, 2022. In order to create a Keyring, callers should specify, ENCRYPTION_KEYS_PROJECT or KEYRING in ResourceSettings.resource_type field.',
  ),
  'labels?': type({ '[string]': 'string' }).describe('Optional. Labels applied to the workload.'),
  'name?': type('string').describe(
    'Optional. The resource name of the workload. Format: organizations/{organization}/locations/{location}/workloads/{workload} Read-only.',
  ),
  'partner?': type(
    "'PARTNER_UNSPECIFIED' | 'LOCAL_CONTROLS_BY_S3NS' | 'SOVEREIGN_CONTROLS_BY_T_SYSTEMS' | 'SOVEREIGN_CONTROLS_BY_SIA_MINSAIT' | 'SOVEREIGN_CONTROLS_BY_PSN'",
  ).describe('Optional. Partner regime associated with this workload.'),
  'provisionedResourcesParent?': type('string').describe(
    'Input only. The parent resource for the resources managed by this Assured Workload. May be either empty or a folder resource which is a child of the Workload parent. If not specified all resources are created under the parent organization. Format: folders/{folder_id}',
  ),
  'resourceSettings?': type(GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettingsSchema)
    .array()
    .describe(
      'Input only. Resource properties that are used to customize workload resources. These properties (such as custom project id) will be used to create workload resources if possible. This field is optional.',
    ),
  'resources?': type(GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfoSchema)
    .array()
    .describe(
      'Output only. The resources associated with this workload. These resources will be created when creating the workload. If any of the projects already exist, the workload creation will fail. Always read only.',
    ),
  'saaEnrollmentResponse?':
    GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponseSchema.describe(
      'Output only. Represents the SAA enrollment response of the given workload. SAA enrollment response is queried during GetWorkload call. In failure cases, user friendly error message is shown in SAA details page.',
    ),
  'violationNotificationsEnabled?': type('boolean').describe(
    'Optional. Indicates whether the e-mail notification for a violation is enabled for a workload. This value will be by default True, and if not present will be considered as true. This should only be updated via updateWorkload call. Any Changes to this field during the createWorkload call will not be honored. This will always be true while creating the workload.',
  ),
}).describe('A Workload object for managing highly regulated workloads of cloud customers.')

export type GoogleCloudAssuredworkloadsV1beta1Workload =
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadSchema.infer

export const GoogleCloudAssuredworkloadsV1beta1ListWorkloadsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'The next page token. Return empty if reached the last page.',
  ),
  'workloads?': type(GoogleCloudAssuredworkloadsV1beta1WorkloadSchema)
    .array()
    .describe('List of Workloads under a given parent.'),
}).describe('Response of ListWorkloads endpoint.')

export type GoogleCloudAssuredworkloadsV1beta1ListWorkloadsResponse =
  typeof GoogleCloudAssuredworkloadsV1beta1ListWorkloadsResponseSchema.infer

export const GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesRequestSchema = type({
  'restrictionType?': type(
    "'RESTRICTION_TYPE_UNSPECIFIED' | 'ALLOW_ALL_GCP_RESOURCES' | 'ALLOW_COMPLIANT_RESOURCES' | 'APPEND_COMPLIANT_RESOURCES'",
  ).describe(
    'Required. The type of restriction for using gcp products in the Workload environment.',
  ),
}).describe('Request for restricting list of available resources in Workload environment.')

export type GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesRequest =
  typeof GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesRequestSchema.infer

export const GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesResponseSchema = type(
  {},
).describe('Response for restricting the list of allowed resources.')

export type GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesResponse =
  typeof GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesResponseSchema.infer

export const GoogleRpcStatusSchema = type({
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

export type GoogleRpcStatus = typeof GoogleRpcStatusSchema.infer

export const GoogleLongrunningOperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': GoogleRpcStatusSchema.describe(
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

export type GoogleLongrunningOperation = typeof GoogleLongrunningOperationSchema.infer

export const GoogleLongrunningListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(GoogleLongrunningOperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type GoogleLongrunningListOperationsResponse =
  typeof GoogleLongrunningListOperationsResponseSchema.infer

export const GoogleProtobufEmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type GoogleProtobufEmpty = typeof GoogleProtobufEmptySchema.infer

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

export const getV1beta1NameHandler = defineHandler({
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
  response: { '~standard': GoogleCloudAssuredworkloadsV1beta1ViolationSchema['~standard'] },
})

export const deleteV1beta1NameHandler = defineHandler({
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
      'etag?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const patchV1beta1NameHandler = defineHandler({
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
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudAssuredworkloadsV1beta1WorkloadSchema['~standard'] },
  response: { '~standard': GoogleCloudAssuredworkloadsV1beta1WorkloadSchema['~standard'] },
})

export const getV1beta1NameOperationsHandler = defineHandler({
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
  response: { '~standard': GoogleLongrunningListOperationsResponseSchema['~standard'] },
})

export const postV1beta1NameAcknowledgeHandler = defineHandler({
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
  json: {
    '~standard': GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationRequestSchema['~standard'],
  },
  response: {
    '~standard': GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationResponseSchema['~standard'],
  },
})

export const postV1beta1NameRestrictAllowedResourcesHandler = defineHandler({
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
  json: {
    '~standard':
      GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesRequestSchema['~standard'],
  },
  response: {
    '~standard':
      GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesResponseSchema['~standard'],
  },
})

export const getV1beta1ParentViolationsHandler = defineHandler({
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
      'interval.endTime?': 'string',
      'interval.startTime?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudAssuredworkloadsV1beta1ListViolationsResponseSchema['~standard'],
  },
})

export const getV1beta1ParentWorkloadsHandler = defineHandler({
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
  response: {
    '~standard': GoogleCloudAssuredworkloadsV1beta1ListWorkloadsResponseSchema['~standard'],
  },
})

export const postV1beta1ParentWorkloadsHandler = defineHandler({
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
      'externalId?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudAssuredworkloadsV1beta1WorkloadSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1beta1ProjectTargetAnalyzeWorkloadMoveHandler = defineHandler({
  param: { '~standard': type({ project: 'string', target: 'string' })['~standard'] },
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
      'source?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponseSchema['~standard'],
  },
})

export const getV1beta1SourceTargetAnalyzeWorkloadMoveHandler = defineHandler({
  param: { '~standard': type({ source: 'string', target: 'string' })['~standard'] },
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
      'project?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponseSchema['~standard'],
  },
})
