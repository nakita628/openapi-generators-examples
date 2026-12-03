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

export const GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationRequestSchema = Type.Object(
  {
    comment: Type.Optional(
      Type.String({
        description:
          'Required. Business justification explaining the need for violation acknowledgement',
      }),
    ),
    nonCompliantOrgPolicy: Type.Optional(
      Type.String({
        description:
          'Optional. This field is deprecated and will be removed in future version of the API. Name of the OrgPolicy which was modified with non-compliant change and resulted in this violation. Format: projects/{project_number}/policies/{constraint_name} folders/{folder_id}/policies/{constraint_name} organizations/{organization_id}/policies/{constraint_name}',
      }),
    ),
  },
  {
    ref: 'GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationRequest',
    description: 'Request for acknowledging the violation Next Id: 4',
  },
)

export type GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationRequest = Static<
  typeof GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationRequestSchema
>

export const GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationResponse',
    description: 'Response for violation acknowledgement',
  },
)

export type GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationResponse = Static<
  typeof GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationResponseSchema
>

export const GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponseSchema = Type.Object(
  {
    blockers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of blockers that should be addressed before moving the source project or project-based workload to the destination folder-based workload.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponse',
    description: 'A response that includes the analysis of the hypothetical resource move.',
  },
)

export type GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponse = Static<
  typeof GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponseSchema
>

export const GoogleCloudAssuredworkloadsV1beta1ViolationExceptionContextSchema = Type.Object(
  {
    acknowledgementTime: Type.Optional(
      Type.String({ description: 'Timestamp when the violation was acknowledged.' }),
    ),
    comment: Type.Optional(
      Type.String({
        description:
          'Business justification provided towards the acknowledgement of the violation.',
      }),
    ),
    principalEmail: Type.Optional(
      Type.String({
        description:
          'Email address of the user (or service account) who acknowledged the violation.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudAssuredworkloadsV1beta1ViolationExceptionContext',
    description: 'Violation exception detail. Next Id: 5',
  },
)

export type GoogleCloudAssuredworkloadsV1beta1ViolationExceptionContext = Static<
  typeof GoogleCloudAssuredworkloadsV1beta1ViolationExceptionContextSchema
>

export const GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsConsoleSchema =
  Type.Object(
    {
      additionalLinks: Type.Optional(
        Type.Array(Type.String(), {
          description: 'Additional urls for more information about steps',
        }),
      ),
      consoleUris: Type.Optional(
        Type.Array(Type.String(), {
          description: 'Link to console page where violations can be resolved',
        }),
      ),
      steps: Type.Optional(
        Type.Array(Type.String(), { description: 'Steps to resolve violation via cloud console' }),
      ),
    },
    {
      ref: 'GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsConsole',
      description: 'Remediation instructions to resolve violation via cloud console',
    },
  )

export type GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsConsole = Static<
  typeof GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsConsoleSchema
>

export const GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsGcloudSchema =
  Type.Object(
    {
      additionalLinks: Type.Optional(
        Type.Array(Type.String(), {
          description: 'Additional urls for more information about steps',
        }),
      ),
      gcloudCommands: Type.Optional(
        Type.Array(Type.String(), { description: 'Gcloud command to resolve violation' }),
      ),
      steps: Type.Optional(
        Type.Array(Type.String(), { description: 'Steps to resolve violation via gcloud cli' }),
      ),
    },
    {
      ref: 'GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsGcloud',
      description: 'Remediation instructions to resolve violation via gcloud cli',
    },
  )

export type GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsGcloud = Static<
  typeof GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsGcloudSchema
>

export const GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsSchema = Type.Object(
  {
    consoleInstructions: Type.Optional(
      GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsConsoleSchema,
    ),
    gcloudInstructions: Type.Optional(
      GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsGcloudSchema,
    ),
  },
  {
    ref: 'GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructions',
    description: 'Instructions to remediate violation',
  },
)

export type GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructions = Static<
  typeof GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsSchema
>

export const GoogleCloudAssuredworkloadsV1beta1ViolationRemediationSchema = Type.Object(
  {
    compliantValues: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Values that can resolve the violation For example: for list org policy violations, this will either be the list of allowed or denied values',
      }),
    ),
    instructions: Type.Optional(
      GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsSchema,
    ),
    remediationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('REMEDIATION_TYPE_UNSPECIFIED'),
          Type.Literal('REMEDIATION_BOOLEAN_ORG_POLICY_VIOLATION'),
          Type.Literal('REMEDIATION_LIST_ALLOWED_VALUES_ORG_POLICY_VIOLATION'),
          Type.Literal('REMEDIATION_LIST_DENIED_VALUES_ORG_POLICY_VIOLATION'),
          Type.Literal('REMEDIATION_RESTRICT_CMEK_CRYPTO_KEY_PROJECTS_ORG_POLICY_VIOLATION'),
        ],
        {
          description:
            'Output only. Reemediation type based on the type of org policy values violated',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudAssuredworkloadsV1beta1ViolationRemediation',
    description:
      'Represents remediation guidance to resolve compliance violation for AssuredWorkload',
  },
)

export type GoogleCloudAssuredworkloadsV1beta1ViolationRemediation = Static<
  typeof GoogleCloudAssuredworkloadsV1beta1ViolationRemediationSchema
>

export const GoogleCloudAssuredworkloadsV1beta1ViolationSchema = Type.Object(
  {
    acknowledged: Type.Optional(
      Type.Boolean({ description: 'A boolean that indicates if the violation is acknowledged' }),
    ),
    acknowledgementTime: Type.Optional(
      Type.String({
        description:
          'Optional. Timestamp when this violation was acknowledged first. Check exception_contexts to find the last time the violation was acknowledged when there are more than one violations. This field will be absent when acknowledged field is marked as false.',
      }),
    ),
    auditLogLink: Type.Optional(
      Type.String({
        description:
          'Output only. Immutable. Audit Log Link for violated resource Format: https://console.cloud.google.com/logs/query;query={logName}{protoPayload.resourceName}{timeRange}{folder}',
        readOnly: true,
      }),
    ),
    beginTime: Type.Optional(
      Type.String({
        description: 'Output only. Time of the event which triggered the Violation.',
        readOnly: true,
      }),
    ),
    category: Type.Optional(
      Type.String({
        description:
          'Output only. Category under which this violation is mapped. e.g. Location, Service Usage, Access, Encryption, etc.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Output only. Description for the Violation. e.g. OrgPolicy gcp.resourceLocations has non compliant value.',
        readOnly: true,
      }),
    ),
    exceptionAuditLogLink: Type.Optional(
      Type.String({
        description:
          'Output only. Immutable. Audit Log link to find business justification provided for violation exception. Format: https://console.cloud.google.com/logs/query;query={logName}{protoPayload.resourceName}{protoPayload.methodName}{timeRange}{organization}',
        readOnly: true,
      }),
    ),
    exceptionContexts: Type.Optional(
      Type.Array(GoogleCloudAssuredworkloadsV1beta1ViolationExceptionContextSchema, {
        description: 'Output only. List of all the exception detail added for the violation.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Immutable. Name of the Violation. Format: organizations/{organization}/locations/{location}/workloads/{workload_id}/violations/{violations_id}',
        readOnly: true,
      }),
    ),
    nonCompliantOrgPolicy: Type.Optional(
      Type.String({
        description:
          'Output only. Immutable. Name of the OrgPolicy which was modified with non-compliant change and resulted this violation. Format: projects/{project_number}/policies/{constraint_name} folders/{folder_id}/policies/{constraint_name} organizations/{organization_id}/policies/{constraint_name}',
        readOnly: true,
      }),
    ),
    orgPolicyConstraint: Type.Optional(
      Type.String({
        description:
          'Output only. Immutable. The org-policy-constraint that was incorrectly changed, which resulted in this violation.',
        readOnly: true,
      }),
    ),
    remediation: Type.Optional(GoogleCloudAssuredworkloadsV1beta1ViolationRemediationSchema),
    resolveTime: Type.Optional(
      Type.String({
        description:
          'Output only. Time of the event which fixed the Violation. If the violation is ACTIVE this will be empty.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('RESOLVED'),
          Type.Literal('UNRESOLVED'),
          Type.Literal('EXCEPTION'),
        ],
        { description: 'Output only. State of the violation', readOnly: true },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The last time when the Violation record was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudAssuredworkloadsV1beta1Violation',
    description: 'Workload monitoring Violation. Next Id: 22',
  },
)

export type GoogleCloudAssuredworkloadsV1beta1Violation = Static<
  typeof GoogleCloudAssuredworkloadsV1beta1ViolationSchema
>

export const GoogleCloudAssuredworkloadsV1beta1ListViolationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The next page token. Returns empty if reached the last page.' }),
    ),
    violations: Type.Optional(
      Type.Array(GoogleCloudAssuredworkloadsV1beta1ViolationSchema, {
        description: 'List of Violations under a Workload.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudAssuredworkloadsV1beta1ListViolationsResponse',
    description: 'Response of ListViolations endpoint.',
  },
)

export type GoogleCloudAssuredworkloadsV1beta1ListViolationsResponse = Static<
  typeof GoogleCloudAssuredworkloadsV1beta1ListViolationsResponseSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema = Type.Object(
  {
    nextRotationTime: Type.Optional(
      Type.String({
        description:
          'Required. Input only. Immutable. The time at which the Key Management Service will automatically create a new version of the crypto key and mark it as the primary.',
      }),
    ),
    rotationPeriod: Type.Optional(
      Type.String({
        description:
          'Required. Input only. Immutable. [next_rotation_time] will be advanced by this period when the Key Management Service automatically rotates a key. Must be at least 24 hours and at most 876,000 hours.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettings',
    description: 'Settings specific to the Key Management Service.',
  },
)

export type GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettings = Static<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema = Type.Object(
  { kmsSettings: Type.Optional(GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema) },
  {
    ref: 'GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettings',
    description: 'Settings specific to resources needed for CJIS.',
  },
)

export type GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettings = Static<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema = Type.Object(
  {
    acknowledgedViolationCount: Type.Optional(
      Type.Integer({
        description: 'Count of active Violations which are acknowledged in the Workload.',
      }),
    ),
    activeViolationCount: Type.Optional(
      Type.Integer({ description: "Count of active Violations which haven't been acknowledged." }),
    ),
  },
  {
    ref: 'GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatus',
    description: 'Represents the Compliance Status of this workload',
  },
)

export type GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatus = Static<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponseSchema = Type.Object(
  {
    ekmProvisioningErrorDomain: Type.Optional(
      Type.Union(
        [
          Type.Literal('EKM_PROVISIONING_ERROR_DOMAIN_UNSPECIFIED'),
          Type.Literal('UNSPECIFIED_ERROR'),
          Type.Literal('GOOGLE_SERVER_ERROR'),
          Type.Literal('EXTERNAL_USER_ERROR'),
          Type.Literal('EXTERNAL_PARTNER_ERROR'),
          Type.Literal('TIMEOUT_ERROR'),
        ],
        { description: 'Indicates Ekm provisioning error if any.' },
      ),
    ),
    ekmProvisioningErrorMapping: Type.Optional(
      Type.Union(
        [
          Type.Literal('EKM_PROVISIONING_ERROR_MAPPING_UNSPECIFIED'),
          Type.Literal('INVALID_SERVICE_ACCOUNT'),
          Type.Literal('MISSING_METRICS_SCOPE_ADMIN_PERMISSION'),
          Type.Literal('MISSING_EKM_CONNECTION_ADMIN_PERMISSION'),
        ],
        { description: 'Detailed error message if Ekm provisioning fails' },
      ),
    ),
    ekmProvisioningState: Type.Optional(
      Type.Union(
        [
          Type.Literal('EKM_PROVISIONING_STATE_UNSPECIFIED'),
          Type.Literal('EKM_PROVISIONING_STATE_PENDING'),
          Type.Literal('EKM_PROVISIONING_STATE_FAILED'),
          Type.Literal('EKM_PROVISIONING_STATE_COMPLETED'),
        ],
        { description: 'Indicates Ekm enrollment Provisioning of a given workload.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponse',
    description: 'External key management systems(EKM) Provisioning response',
  },
)

export type GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponse = Static<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponseSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettingsSchema = Type.Object(
  { kmsSettings: Type.Optional(GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema) },
  {
    ref: 'GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettings',
    description: 'Settings specific to resources needed for FedRAMP High.',
  },
)

export type GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettings = Static<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettingsSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettingsSchema = Type.Object(
  { kmsSettings: Type.Optional(GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema) },
  {
    ref: 'GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettings',
    description: 'Settings specific to resources needed for FedRAMP Moderate.',
  },
)

export type GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettings = Static<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettingsSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadIL4SettingsSchema = Type.Object(
  { kmsSettings: Type.Optional(GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema) },
  {
    ref: 'GoogleCloudAssuredworkloadsV1beta1WorkloadIL4Settings',
    description: 'Settings specific to resources needed for IL4.',
  },
)

export type GoogleCloudAssuredworkloadsV1beta1WorkloadIL4Settings = Static<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadIL4SettingsSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettingsSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'User-assigned resource display name. If not empty it will be used to create a resource with the specified name.',
      }),
    ),
    resourceId: Type.Optional(
      Type.String({
        description:
          "Resource identifier. For a project this represents project_id. If the project is already taken, the workload creation will fail. For KeyRing, this represents the keyring_id. For a folder, don't set this value as folder_id is assigned by Google.",
      }),
    ),
    resourceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESOURCE_TYPE_UNSPECIFIED'),
          Type.Literal('CONSUMER_PROJECT'),
          Type.Literal('CONSUMER_FOLDER'),
          Type.Literal('ENCRYPTION_KEYS_PROJECT'),
          Type.Literal('KEYRING'),
        ],
        {
          description:
            'Indicates the type of resource. This field should be specified to correspond the id to the right project type (CONSUMER_PROJECT or ENCRYPTION_KEYS_PROJECT)',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettings',
    description: 'Represent the custom settings for the resources to be created.',
  },
)

export type GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettings = Static<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettingsSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfoSchema = Type.Object(
  {
    resourceId: Type.Optional(
      Type.String({
        description: 'Resource identifier. For a project this represents project_number.',
      }),
    ),
    resourceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESOURCE_TYPE_UNSPECIFIED'),
          Type.Literal('CONSUMER_PROJECT'),
          Type.Literal('CONSUMER_FOLDER'),
          Type.Literal('ENCRYPTION_KEYS_PROJECT'),
          Type.Literal('KEYRING'),
        ],
        { description: 'Indicates the type of resource.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfo',
    description: 'Represent the resources that are children of this Workload.',
  },
)

export type GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfo = Static<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfoSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponseSchema = Type.Object(
  {
    setupErrors: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('SETUP_ERROR_UNSPECIFIED'),
          Type.Literal('ERROR_INVALID_BASE_SETUP'),
          Type.Literal('ERROR_MISSING_EXTERNAL_SIGNING_KEY'),
          Type.Literal('ERROR_NOT_ALL_SERVICES_ENROLLED'),
          Type.Literal('ERROR_SETUP_CHECK_FAILED'),
        ]),
        { description: 'Indicates SAA enrollment setup error if any.' },
      ),
    ),
    setupStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('SETUP_STATE_UNSPECIFIED'),
          Type.Literal('STATUS_PENDING'),
          Type.Literal('STATUS_COMPLETE'),
        ],
        { description: 'Indicates SAA enrollment status of a given workload.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponse',
    description: 'Signed Access Approvals (SAA) enrollment response.',
  },
)

export type GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponse = Static<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponseSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadSchema = Type.Object(
  {
    billingAccount: Type.Optional(
      Type.String({
        description:
          'Optional. The billing account used for the resources which are direct children of workload. This billing account is initially associated with the resources created as part of Workload creation. After the initial creation of these resources, the customer can change the assigned billing account. The resource name has the form `billingAccounts/{billing_account_id}`. For example, `billingAccounts/012345-567890-ABCDEF`.',
      }),
    ),
    cjisSettings: Type.Optional(GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema),
    complianceRegime: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPLIANCE_REGIME_UNSPECIFIED'),
          Type.Literal('IL4'),
          Type.Literal('CJIS'),
          Type.Literal('FEDRAMP_HIGH'),
          Type.Literal('FEDRAMP_MODERATE'),
          Type.Literal('US_REGIONAL_ACCESS'),
          Type.Literal('HIPAA'),
          Type.Literal('HITRUST'),
          Type.Literal('EU_REGIONS_AND_SUPPORT'),
          Type.Literal('CA_REGIONS_AND_SUPPORT'),
          Type.Literal('ITAR'),
          Type.Literal('AU_REGIONS_AND_US_SUPPORT'),
          Type.Literal('ASSURED_WORKLOADS_FOR_PARTNERS'),
          Type.Literal('ISR_REGIONS'),
          Type.Literal('ISR_REGIONS_AND_SUPPORT'),
          Type.Literal('CA_PROTECTED_B'),
        ],
        { description: 'Required. Immutable. Compliance Regime associated with this workload.' },
      ),
    ),
    complianceStatus: Type.Optional(
      GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema,
    ),
    compliantButDisallowedServices: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. Urls for services which are compliant for this Assured Workload, but which are currently disallowed by the ResourceUsageRestriction org policy. Invoke RestrictAllowedResources endpoint to allow your project developers to use these services in their environment."',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Immutable. The Workload creation timestamp.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The user-assigned display name of the Workload. When present it must be between 4 to 30 characters. Allowed characters are: lowercase and uppercase letters, numbers, hyphen, and spaces. Example: My Workload',
      }),
    ),
    ekmProvisioningResponse: Type.Optional(
      GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponseSchema,
    ),
    enableSovereignControls: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates the sovereignty status of the given workload. Currently meant to be used by Europe/Canada customers.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Optional. ETag of the workload, it is calculated on the basis of the Workload contents. It will be used in Update & Delete operations.',
      }),
    ),
    fedrampHighSettings: Type.Optional(
      GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettingsSchema,
    ),
    fedrampModerateSettings: Type.Optional(
      GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettingsSchema,
    ),
    il4Settings: Type.Optional(GoogleCloudAssuredworkloadsV1beta1WorkloadIL4SettingsSchema),
    kajEnrollmentState: Type.Optional(
      Type.Union(
        [
          Type.Literal('KAJ_ENROLLMENT_STATE_UNSPECIFIED'),
          Type.Literal('KAJ_ENROLLMENT_STATE_PENDING'),
          Type.Literal('KAJ_ENROLLMENT_STATE_COMPLETE'),
        ],
        {
          description: 'Output only. Represents the KAJ enrollment state of the given workload.',
          readOnly: true,
        },
      ),
    ),
    kmsSettings: Type.Optional(GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Optional. Labels applied to the workload.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Optional. The resource name of the workload. Format: organizations/{organization}/locations/{location}/workloads/{workload} Read-only.',
      }),
    ),
    partner: Type.Optional(
      Type.Union(
        [
          Type.Literal('PARTNER_UNSPECIFIED'),
          Type.Literal('LOCAL_CONTROLS_BY_S3NS'),
          Type.Literal('SOVEREIGN_CONTROLS_BY_T_SYSTEMS'),
          Type.Literal('SOVEREIGN_CONTROLS_BY_SIA_MINSAIT'),
          Type.Literal('SOVEREIGN_CONTROLS_BY_PSN'),
        ],
        { description: 'Optional. Partner regime associated with this workload.' },
      ),
    ),
    provisionedResourcesParent: Type.Optional(
      Type.String({
        description:
          'Input only. The parent resource for the resources managed by this Assured Workload. May be either empty or a folder resource which is a child of the Workload parent. If not specified all resources are created under the parent organization. Format: folders/{folder_id}',
      }),
    ),
    resourceSettings: Type.Optional(
      Type.Array(GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettingsSchema, {
        description:
          'Input only. Resource properties that are used to customize workload resources. These properties (such as custom project id) will be used to create workload resources if possible. This field is optional.',
      }),
    ),
    resources: Type.Optional(
      Type.Array(GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfoSchema, {
        description:
          'Output only. The resources associated with this workload. These resources will be created when creating the workload. If any of the projects already exist, the workload creation will fail. Always read only.',
        readOnly: true,
      }),
    ),
    saaEnrollmentResponse: Type.Optional(
      GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponseSchema,
    ),
    violationNotificationsEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates whether the e-mail notification for a violation is enabled for a workload. This value will be by default True, and if not present will be considered as true. This should only be updated via updateWorkload call. Any Changes to this field during the createWorkload call will not be honored. This will always be true while creating the workload.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudAssuredworkloadsV1beta1Workload',
    description: 'A Workload object for managing highly regulated workloads of cloud customers.',
  },
)

export type GoogleCloudAssuredworkloadsV1beta1Workload = Static<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadSchema
>

export const GoogleCloudAssuredworkloadsV1beta1ListWorkloadsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The next page token. Return empty if reached the last page.' }),
    ),
    workloads: Type.Optional(
      Type.Array(GoogleCloudAssuredworkloadsV1beta1WorkloadSchema, {
        description: 'List of Workloads under a given parent.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudAssuredworkloadsV1beta1ListWorkloadsResponse',
    description: 'Response of ListWorkloads endpoint.',
  },
)

export type GoogleCloudAssuredworkloadsV1beta1ListWorkloadsResponse = Static<
  typeof GoogleCloudAssuredworkloadsV1beta1ListWorkloadsResponseSchema
>

export const GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesRequestSchema = Type.Object(
  {
    restrictionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESTRICTION_TYPE_UNSPECIFIED'),
          Type.Literal('ALLOW_ALL_GCP_RESOURCES'),
          Type.Literal('ALLOW_COMPLIANT_RESOURCES'),
          Type.Literal('APPEND_COMPLIANT_RESOURCES'),
        ],
        {
          description:
            'Required. The type of restriction for using gcp products in the Workload environment.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesRequest',
    description: 'Request for restricting list of available resources in Workload environment.',
  },
)

export type GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesRequest = Static<
  typeof GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesRequestSchema
>

export const GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesResponse',
    description: 'Response for restricting the list of allowed resources.',
  },
)

export type GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesResponse = Static<
  typeof GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesResponseSchema
>

export const GoogleRpcStatusSchema = Type.Object(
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
    ref: 'GoogleRpcStatus',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type GoogleRpcStatus = Static<typeof GoogleRpcStatusSchema>

export const GoogleLongrunningOperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(GoogleRpcStatusSchema),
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
    ref: 'GoogleLongrunningOperation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type GoogleLongrunningOperation = Static<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(GoogleLongrunningOperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'GoogleLongrunningListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type GoogleLongrunningListOperationsResponse = Static<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = Type.Object(
  {},
  {
    ref: 'GoogleProtobufEmpty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type GoogleProtobufEmpty = Static<typeof GoogleProtobufEmptySchema>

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
