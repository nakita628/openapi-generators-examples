import { t } from 'elysia'

export const GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationRequestSchema = t.Object(
  {
    comment: t.Optional(
      t.String({
        description:
          'Required. Business justification explaining the need for violation acknowledgement',
      }),
    ),
    nonCompliantOrgPolicy: t.Optional(
      t.String({
        description:
          'Optional. This field is deprecated and will be removed in future version of the API. Name of the OrgPolicy which was modified with non-compliant change and resulted in this violation. Format: projects/{project_number}/policies/{constraint_name} folders/{folder_id}/policies/{constraint_name} organizations/{organization_id}/policies/{constraint_name}',
      }),
    ),
  },
  { description: 'Request for acknowledging the violation Next Id: 4' },
)

export const GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationResponseSchema = t.Object(
  {},
  { description: 'Response for violation acknowledgement' },
)

export const GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponseSchema = t.Object(
  {
    blockers: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of blockers that should be addressed before moving the source project or project-based workload to the destination folder-based workload.',
      }),
    ),
  },
  { description: 'A response that includes the analysis of the hypothetical resource move.' },
)

export const GoogleCloudAssuredworkloadsV1beta1ViolationExceptionContextSchema = t.Object(
  {
    acknowledgementTime: t.Optional(
      t.String({ description: 'Timestamp when the violation was acknowledged.' }),
    ),
    comment: t.Optional(
      t.String({
        description:
          'Business justification provided towards the acknowledgement of the violation.',
      }),
    ),
    principalEmail: t.Optional(
      t.String({
        description:
          'Email address of the user (or service account) who acknowledged the violation.',
      }),
    ),
  },
  { description: 'Violation exception detail. Next Id: 5' },
)

export const GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsConsoleSchema =
  t.Object(
    {
      additionalLinks: t.Optional(
        t.Array(t.String(), { description: 'Additional urls for more information about steps' }),
      ),
      consoleUris: t.Optional(
        t.Array(t.String(), {
          description: 'Link to console page where violations can be resolved',
        }),
      ),
      steps: t.Optional(
        t.Array(t.String(), { description: 'Steps to resolve violation via cloud console' }),
      ),
    },
    { description: 'Remediation instructions to resolve violation via cloud console' },
  )

export const GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsGcloudSchema =
  t.Object(
    {
      additionalLinks: t.Optional(
        t.Array(t.String(), { description: 'Additional urls for more information about steps' }),
      ),
      gcloudCommands: t.Optional(
        t.Array(t.String(), { description: 'Gcloud command to resolve violation' }),
      ),
      steps: t.Optional(
        t.Array(t.String(), { description: 'Steps to resolve violation via gcloud cli' }),
      ),
    },
    { description: 'Remediation instructions to resolve violation via gcloud cli' },
  )

export const GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsSchema = t.Object(
  {
    consoleInstructions: t.Optional(
      GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsConsoleSchema,
    ),
    gcloudInstructions: t.Optional(
      GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsGcloudSchema,
    ),
  },
  { description: 'Instructions to remediate violation' },
)

export const GoogleCloudAssuredworkloadsV1beta1ViolationRemediationSchema = t.Object(
  {
    compliantValues: t.Optional(
      t.Array(t.String(), {
        description:
          'Values that can resolve the violation For example: for list org policy violations, this will either be the list of allowed or denied values',
      }),
    ),
    instructions: t.Optional(
      GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsSchema,
    ),
    remediationType: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'REMEDIATION_TYPE_UNSPECIFIED',
          'REMEDIATION_BOOLEAN_ORG_POLICY_VIOLATION',
          'REMEDIATION_LIST_ALLOWED_VALUES_ORG_POLICY_VIOLATION',
          'REMEDIATION_LIST_DENIED_VALUES_ORG_POLICY_VIOLATION',
          'REMEDIATION_RESTRICT_CMEK_CRYPTO_KEY_PROJECTS_ORG_POLICY_VIOLATION',
        ],
        {
          description:
            'Output only. Reemediation type based on the type of org policy values violated',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Represents remediation guidance to resolve compliance violation for AssuredWorkload',
  },
)

export const GoogleCloudAssuredworkloadsV1beta1ViolationSchema = t.Object(
  {
    acknowledged: t.Optional(
      t.Boolean({ description: 'A boolean that indicates if the violation is acknowledged' }),
    ),
    acknowledgementTime: t.Optional(
      t.String({
        description:
          'Optional. Timestamp when this violation was acknowledged first. Check exception_contexts to find the last time the violation was acknowledged when there are more than one violations. This field will be absent when acknowledged field is marked as false.',
      }),
    ),
    auditLogLink: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Immutable. Audit Log Link for violated resource Format: https://console.cloud.google.com/logs/query;query={logName}{protoPayload.resourceName}{timeRange}{folder}',
        readOnly: true,
      }),
    ),
    beginTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time of the event which triggered the Violation.',
        readOnly: true,
      }),
    ),
    category: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Category under which this violation is mapped. e.g. Location, Service Usage, Access, Encryption, etc.',
        readOnly: true,
      }),
    ),
    description: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Description for the Violation. e.g. OrgPolicy gcp.resourceLocations has non compliant value.',
        readOnly: true,
      }),
    ),
    exceptionAuditLogLink: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Immutable. Audit Log link to find business justification provided for violation exception. Format: https://console.cloud.google.com/logs/query;query={logName}{protoPayload.resourceName}{protoPayload.methodName}{timeRange}{organization}',
        readOnly: true,
      }),
    ),
    exceptionContexts: t.ReadonlyOptional(
      t.Array(GoogleCloudAssuredworkloadsV1beta1ViolationExceptionContextSchema, {
        description: 'Output only. List of all the exception detail added for the violation.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Immutable. Name of the Violation. Format: organizations/{organization}/locations/{location}/workloads/{workload_id}/violations/{violations_id}',
        readOnly: true,
      }),
    ),
    nonCompliantOrgPolicy: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Immutable. Name of the OrgPolicy which was modified with non-compliant change and resulted this violation. Format: projects/{project_number}/policies/{constraint_name} folders/{folder_id}/policies/{constraint_name} organizations/{organization_id}/policies/{constraint_name}',
        readOnly: true,
      }),
    ),
    orgPolicyConstraint: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Immutable. The org-policy-constraint that was incorrectly changed, which resulted in this violation.',
        readOnly: true,
      }),
    ),
    remediation: t.ReadonlyOptional(GoogleCloudAssuredworkloadsV1beta1ViolationRemediationSchema),
    resolveTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Time of the event which fixed the Violation. If the violation is ACTIVE this will be empty.',
        readOnly: true,
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'RESOLVED', 'UNRESOLVED', 'EXCEPTION'], {
        description: 'Output only. State of the violation',
        readOnly: true,
        default: undefined,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The last time when the Violation record was updated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Workload monitoring Violation. Next Id: 22' },
)

export const GoogleCloudAssuredworkloadsV1beta1ListViolationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'The next page token. Returns empty if reached the last page.' }),
    ),
    violations: t.Optional(
      t.Array(GoogleCloudAssuredworkloadsV1beta1ViolationSchema, {
        description: 'List of Violations under a Workload.',
      }),
    ),
  },
  { description: 'Response of ListViolations endpoint.' },
)

export const GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema = t.Object(
  {
    nextRotationTime: t.Optional(
      t.String({
        description:
          'Required. Input only. Immutable. The time at which the Key Management Service will automatically create a new version of the crypto key and mark it as the primary.',
      }),
    ),
    rotationPeriod: t.Optional(
      t.String({
        description:
          'Required. Input only. Immutable. [next_rotation_time] will be advanced by this period when the Key Management Service automatically rotates a key. Must be at least 24 hours and at most 876,000 hours.',
      }),
    ),
  },
  { description: 'Settings specific to the Key Management Service.' },
)

export const GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema = t.Object(
  { kmsSettings: t.Optional(GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema) },
  { description: 'Settings specific to resources needed for CJIS.' },
)

export const GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema = t.Object(
  {
    acknowledgedViolationCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Count of active Violations which are acknowledged in the Workload.',
      }),
    ),
    activeViolationCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "Count of active Violations which haven't been acknowledged.",
      }),
    ),
  },
  { description: 'Represents the Compliance Status of this workload' },
)

export const GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponseSchema = t.Object(
  {
    ekmProvisioningErrorDomain: t.Optional(
      t.UnionEnum(
        [
          'EKM_PROVISIONING_ERROR_DOMAIN_UNSPECIFIED',
          'UNSPECIFIED_ERROR',
          'GOOGLE_SERVER_ERROR',
          'EXTERNAL_USER_ERROR',
          'EXTERNAL_PARTNER_ERROR',
          'TIMEOUT_ERROR',
        ],
        { description: 'Indicates Ekm provisioning error if any.', default: undefined },
      ),
    ),
    ekmProvisioningErrorMapping: t.Optional(
      t.UnionEnum(
        [
          'EKM_PROVISIONING_ERROR_MAPPING_UNSPECIFIED',
          'INVALID_SERVICE_ACCOUNT',
          'MISSING_METRICS_SCOPE_ADMIN_PERMISSION',
          'MISSING_EKM_CONNECTION_ADMIN_PERMISSION',
        ],
        { description: 'Detailed error message if Ekm provisioning fails', default: undefined },
      ),
    ),
    ekmProvisioningState: t.Optional(
      t.UnionEnum(
        [
          'EKM_PROVISIONING_STATE_UNSPECIFIED',
          'EKM_PROVISIONING_STATE_PENDING',
          'EKM_PROVISIONING_STATE_FAILED',
          'EKM_PROVISIONING_STATE_COMPLETED',
        ],
        {
          description: 'Indicates Ekm enrollment Provisioning of a given workload.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'External key management systems(EKM) Provisioning response' },
)

export const GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettingsSchema = t.Object(
  { kmsSettings: t.Optional(GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema) },
  { description: 'Settings specific to resources needed for FedRAMP High.' },
)

export const GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettingsSchema = t.Object(
  { kmsSettings: t.Optional(GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema) },
  { description: 'Settings specific to resources needed for FedRAMP Moderate.' },
)

export const GoogleCloudAssuredworkloadsV1beta1WorkloadIL4SettingsSchema = t.Object(
  { kmsSettings: t.Optional(GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema) },
  { description: 'Settings specific to resources needed for IL4.' },
)

export const GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettingsSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'User-assigned resource display name. If not empty it will be used to create a resource with the specified name.',
      }),
    ),
    resourceId: t.Optional(
      t.String({
        description:
          "Resource identifier. For a project this represents project_id. If the project is already taken, the workload creation will fail. For KeyRing, this represents the keyring_id. For a folder, don't set this value as folder_id is assigned by Google.",
      }),
    ),
    resourceType: t.Optional(
      t.UnionEnum(
        [
          'RESOURCE_TYPE_UNSPECIFIED',
          'CONSUMER_PROJECT',
          'CONSUMER_FOLDER',
          'ENCRYPTION_KEYS_PROJECT',
          'KEYRING',
        ],
        {
          description:
            'Indicates the type of resource. This field should be specified to correspond the id to the right project type (CONSUMER_PROJECT or ENCRYPTION_KEYS_PROJECT)',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Represent the custom settings for the resources to be created.' },
)

export const GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfoSchema = t.Object(
  {
    resourceId: t.Optional(
      t.String({
        description: 'Resource identifier. For a project this represents project_number.',
      }),
    ),
    resourceType: t.Optional(
      t.UnionEnum(
        [
          'RESOURCE_TYPE_UNSPECIFIED',
          'CONSUMER_PROJECT',
          'CONSUMER_FOLDER',
          'ENCRYPTION_KEYS_PROJECT',
          'KEYRING',
        ],
        { description: 'Indicates the type of resource.', default: undefined },
      ),
    ),
  },
  { description: 'Represent the resources that are children of this Workload.' },
)

export const GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponseSchema = t.Object(
  {
    setupErrors: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'SETUP_ERROR_UNSPECIFIED',
            'ERROR_INVALID_BASE_SETUP',
            'ERROR_MISSING_EXTERNAL_SIGNING_KEY',
            'ERROR_NOT_ALL_SERVICES_ENROLLED',
            'ERROR_SETUP_CHECK_FAILED',
          ],
          { default: undefined },
        ),
        { description: 'Indicates SAA enrollment setup error if any.' },
      ),
    ),
    setupStatus: t.Optional(
      t.UnionEnum(['SETUP_STATE_UNSPECIFIED', 'STATUS_PENDING', 'STATUS_COMPLETE'], {
        description: 'Indicates SAA enrollment status of a given workload.',
        default: undefined,
      }),
    ),
  },
  { description: 'Signed Access Approvals (SAA) enrollment response.' },
)

export const GoogleCloudAssuredworkloadsV1beta1WorkloadSchema = t.Object(
  {
    billingAccount: t.Optional(
      t.String({
        description:
          'Optional. The billing account used for the resources which are direct children of workload. This billing account is initially associated with the resources created as part of Workload creation. After the initial creation of these resources, the customer can change the assigned billing account. The resource name has the form `billingAccounts/{billing_account_id}`. For example, `billingAccounts/012345-567890-ABCDEF`.',
      }),
    ),
    cjisSettings: t.Optional(GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema),
    complianceRegime: t.Optional(
      t.UnionEnum(
        [
          'COMPLIANCE_REGIME_UNSPECIFIED',
          'IL4',
          'CJIS',
          'FEDRAMP_HIGH',
          'FEDRAMP_MODERATE',
          'US_REGIONAL_ACCESS',
          'HIPAA',
          'HITRUST',
          'EU_REGIONS_AND_SUPPORT',
          'CA_REGIONS_AND_SUPPORT',
          'ITAR',
          'AU_REGIONS_AND_US_SUPPORT',
          'ASSURED_WORKLOADS_FOR_PARTNERS',
          'ISR_REGIONS',
          'ISR_REGIONS_AND_SUPPORT',
          'CA_PROTECTED_B',
        ],
        {
          description: 'Required. Immutable. Compliance Regime associated with this workload.',
          default: undefined,
        },
      ),
    ),
    complianceStatus: t.ReadonlyOptional(
      GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema,
    ),
    compliantButDisallowedServices: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'Output only. Urls for services which are compliant for this Assured Workload, but which are currently disallowed by the ResourceUsageRestriction org policy. Invoke RestrictAllowedResources endpoint to allow your project developers to use these services in their environment."',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Immutable. The Workload creation timestamp.',
        readOnly: true,
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Required. The user-assigned display name of the Workload. When present it must be between 4 to 30 characters. Allowed characters are: lowercase and uppercase letters, numbers, hyphen, and spaces. Example: My Workload',
      }),
    ),
    ekmProvisioningResponse: t.Optional(
      GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponseSchema,
    ),
    enableSovereignControls: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates the sovereignty status of the given workload. Currently meant to be used by Europe/Canada customers.',
      }),
    ),
    etag: t.Optional(
      t.String({
        description:
          'Optional. ETag of the workload, it is calculated on the basis of the Workload contents. It will be used in Update & Delete operations.',
      }),
    ),
    fedrampHighSettings: t.Optional(
      GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettingsSchema,
    ),
    fedrampModerateSettings: t.Optional(
      GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettingsSchema,
    ),
    il4Settings: t.Optional(GoogleCloudAssuredworkloadsV1beta1WorkloadIL4SettingsSchema),
    kajEnrollmentState: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'KAJ_ENROLLMENT_STATE_UNSPECIFIED',
          'KAJ_ENROLLMENT_STATE_PENDING',
          'KAJ_ENROLLMENT_STATE_COMPLETE',
        ],
        {
          description: 'Output only. Represents the KAJ enrollment state of the given workload.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    kmsSettings: t.Optional(GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Optional. Labels applied to the workload.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Optional. The resource name of the workload. Format: organizations/{organization}/locations/{location}/workloads/{workload} Read-only.',
      }),
    ),
    partner: t.Optional(
      t.UnionEnum(
        [
          'PARTNER_UNSPECIFIED',
          'LOCAL_CONTROLS_BY_S3NS',
          'SOVEREIGN_CONTROLS_BY_T_SYSTEMS',
          'SOVEREIGN_CONTROLS_BY_SIA_MINSAIT',
          'SOVEREIGN_CONTROLS_BY_PSN',
        ],
        {
          description: 'Optional. Partner regime associated with this workload.',
          default: undefined,
        },
      ),
    ),
    provisionedResourcesParent: t.Optional(
      t.String({
        description:
          'Input only. The parent resource for the resources managed by this Assured Workload. May be either empty or a folder resource which is a child of the Workload parent. If not specified all resources are created under the parent organization. Format: folders/{folder_id}',
      }),
    ),
    resourceSettings: t.Optional(
      t.Array(GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettingsSchema, {
        description:
          'Input only. Resource properties that are used to customize workload resources. These properties (such as custom project id) will be used to create workload resources if possible. This field is optional.',
      }),
    ),
    resources: t.ReadonlyOptional(
      t.Array(GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfoSchema, {
        description:
          'Output only. The resources associated with this workload. These resources will be created when creating the workload. If any of the projects already exist, the workload creation will fail. Always read only.',
        readOnly: true,
      }),
    ),
    saaEnrollmentResponse: t.ReadonlyOptional(
      GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponseSchema,
    ),
    violationNotificationsEnabled: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates whether the e-mail notification for a violation is enabled for a workload. This value will be by default True, and if not present will be considered as true. This should only be updated via updateWorkload call. Any Changes to this field during the createWorkload call will not be honored. This will always be true while creating the workload.',
      }),
    ),
  },
  { description: 'A Workload object for managing highly regulated workloads of cloud customers.' },
)

export const GoogleCloudAssuredworkloadsV1beta1ListWorkloadsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'The next page token. Return empty if reached the last page.' }),
    ),
    workloads: t.Optional(
      t.Array(GoogleCloudAssuredworkloadsV1beta1WorkloadSchema, {
        description: 'List of Workloads under a given parent.',
      }),
    ),
  },
  { description: 'Response of ListWorkloads endpoint.' },
)

export const GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesRequestSchema = t.Object(
  {
    restrictionType: t.Optional(
      t.UnionEnum(
        [
          'RESTRICTION_TYPE_UNSPECIFIED',
          'ALLOW_ALL_GCP_RESOURCES',
          'ALLOW_COMPLIANT_RESOURCES',
          'APPEND_COMPLIANT_RESOURCES',
        ],
        {
          description:
            'Required. The type of restriction for using gcp products in the Workload environment.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Request for restricting list of available resources in Workload environment.' },
)

export const GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesResponseSchema = t.Object(
  {},
  { description: 'Response for restricting the list of allowed resources.' },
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
