import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationRequestSchema = v.pipe(
  v.partial(
    v.object({
      comment: v.pipe(
        v.string(),
        v.description(
          'Required. Business justification explaining the need for violation acknowledgement',
        ),
      ),
      nonCompliantOrgPolicy: v.pipe(
        v.string(),
        v.description(
          'Optional. This field is deprecated and will be removed in future version of the API. Name of the OrgPolicy which was modified with non-compliant change and resulted in this violation. Format: projects/{project_number}/policies/{constraint_name} folders/{folder_id}/policies/{constraint_name} organizations/{organization_id}/policies/{constraint_name}',
        ),
      ),
    }),
  ),
  v.description('Request for acknowledging the violation Next Id: 4'),
)

export type GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationRequest = v.InferOutput<
  typeof GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationRequestSchema
>

export const GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response for violation acknowledgement'),
)

export type GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationResponse = v.InferOutput<
  typeof GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationResponseSchema
>

export const GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponseSchema = v.pipe(
  v.partial(
    v.object({
      blockers: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of blockers that should be addressed before moving the source project or project-based workload to the destination folder-based workload.',
        ),
      ),
    }),
  ),
  v.description('A response that includes the analysis of the hypothetical resource move.'),
)

export type GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponse = v.InferOutput<
  typeof GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponseSchema
>

export const GoogleCloudAssuredworkloadsV1beta1ViolationExceptionContextSchema = v.pipe(
  v.partial(
    v.object({
      acknowledgementTime: v.pipe(
        v.string(),
        v.description('Timestamp when the violation was acknowledged.'),
      ),
      comment: v.pipe(
        v.string(),
        v.description(
          'Business justification provided towards the acknowledgement of the violation.',
        ),
      ),
      principalEmail: v.pipe(
        v.string(),
        v.description(
          'Email address of the user (or service account) who acknowledged the violation.',
        ),
      ),
    }),
  ),
  v.description('Violation exception detail. Next Id: 5'),
)

export type GoogleCloudAssuredworkloadsV1beta1ViolationExceptionContext = v.InferOutput<
  typeof GoogleCloudAssuredworkloadsV1beta1ViolationExceptionContextSchema
>

export const GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsConsoleSchema =
  v.pipe(
    v.partial(
      v.object({
        additionalLinks: v.pipe(
          v.array(v.string()),
          v.description('Additional urls for more information about steps'),
        ),
        consoleUris: v.pipe(
          v.array(v.string()),
          v.description('Link to console page where violations can be resolved'),
        ),
        steps: v.pipe(
          v.array(v.string()),
          v.description('Steps to resolve violation via cloud console'),
        ),
      }),
    ),
    v.description('Remediation instructions to resolve violation via cloud console'),
  )

export type GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsConsole =
  v.InferOutput<
    typeof GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsConsoleSchema
  >

export const GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsGcloudSchema =
  v.pipe(
    v.partial(
      v.object({
        additionalLinks: v.pipe(
          v.array(v.string()),
          v.description('Additional urls for more information about steps'),
        ),
        gcloudCommands: v.pipe(
          v.array(v.string()),
          v.description('Gcloud command to resolve violation'),
        ),
        steps: v.pipe(
          v.array(v.string()),
          v.description('Steps to resolve violation via gcloud cli'),
        ),
      }),
    ),
    v.description('Remediation instructions to resolve violation via gcloud cli'),
  )

export type GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsGcloud =
  v.InferOutput<
    typeof GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsGcloudSchema
  >

export const GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsSchema = v.pipe(
  v.partial(
    v.object({
      consoleInstructions: v.pipe(
        GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsConsoleSchema,
        v.description('Remediation instructions to resolve violation via cloud console'),
      ),
      gcloudInstructions: v.pipe(
        GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsGcloudSchema,
        v.description('Remediation instructions to resolve violation via gcloud cli'),
      ),
    }),
  ),
  v.description('Instructions to remediate violation'),
)

export type GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructions = v.InferOutput<
  typeof GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsSchema
>

export const GoogleCloudAssuredworkloadsV1beta1ViolationRemediationSchema = v.pipe(
  v.partial(
    v.object({
      compliantValues: v.pipe(
        v.array(v.string()),
        v.description(
          'Values that can resolve the violation For example: for list org policy violations, this will either be the list of allowed or denied values',
        ),
      ),
      instructions: v.pipe(
        GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsSchema,
        v.description('Required. Remediation instructions to resolve violations'),
      ),
      remediationType: v.pipe(
        v.picklist([
          'REMEDIATION_TYPE_UNSPECIFIED',
          'REMEDIATION_BOOLEAN_ORG_POLICY_VIOLATION',
          'REMEDIATION_LIST_ALLOWED_VALUES_ORG_POLICY_VIOLATION',
          'REMEDIATION_LIST_DENIED_VALUES_ORG_POLICY_VIOLATION',
          'REMEDIATION_RESTRICT_CMEK_CRYPTO_KEY_PROJECTS_ORG_POLICY_VIOLATION',
        ]),
        v.description(
          'Output only. Reemediation type based on the type of org policy values violated',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents remediation guidance to resolve compliance violation for AssuredWorkload',
  ),
)

export type GoogleCloudAssuredworkloadsV1beta1ViolationRemediation = v.InferOutput<
  typeof GoogleCloudAssuredworkloadsV1beta1ViolationRemediationSchema
>

export const GoogleCloudAssuredworkloadsV1beta1ViolationSchema = v.pipe(
  v.partial(
    v.object({
      acknowledged: v.pipe(
        v.boolean(),
        v.description('A boolean that indicates if the violation is acknowledged'),
      ),
      acknowledgementTime: v.pipe(
        v.string(),
        v.description(
          'Optional. Timestamp when this violation was acknowledged first. Check exception_contexts to find the last time the violation was acknowledged when there are more than one violations. This field will be absent when acknowledged field is marked as false.',
        ),
      ),
      auditLogLink: v.pipe(
        v.string(),
        v.description(
          'Output only. Immutable. Audit Log Link for violated resource Format: https://console.cloud.google.com/logs/query;query={logName}{protoPayload.resourceName}{timeRange}{folder}',
        ),
        v.metadata({ readOnly: true }),
      ),
      beginTime: v.pipe(
        v.string(),
        v.description('Output only. Time of the event which triggered the Violation.'),
        v.metadata({ readOnly: true }),
      ),
      category: v.pipe(
        v.string(),
        v.description(
          'Output only. Category under which this violation is mapped. e.g. Location, Service Usage, Access, Encryption, etc.',
        ),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Output only. Description for the Violation. e.g. OrgPolicy gcp.resourceLocations has non compliant value.',
        ),
        v.metadata({ readOnly: true }),
      ),
      exceptionAuditLogLink: v.pipe(
        v.string(),
        v.description(
          'Output only. Immutable. Audit Log link to find business justification provided for violation exception. Format: https://console.cloud.google.com/logs/query;query={logName}{protoPayload.resourceName}{protoPayload.methodName}{timeRange}{organization}',
        ),
        v.metadata({ readOnly: true }),
      ),
      exceptionContexts: v.pipe(
        v.array(GoogleCloudAssuredworkloadsV1beta1ViolationExceptionContextSchema),
        v.description('Output only. List of all the exception detail added for the violation.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Immutable. Name of the Violation. Format: organizations/{organization}/locations/{location}/workloads/{workload_id}/violations/{violations_id}',
        ),
        v.metadata({ readOnly: true }),
      ),
      nonCompliantOrgPolicy: v.pipe(
        v.string(),
        v.description(
          'Output only. Immutable. Name of the OrgPolicy which was modified with non-compliant change and resulted this violation. Format: projects/{project_number}/policies/{constraint_name} folders/{folder_id}/policies/{constraint_name} organizations/{organization_id}/policies/{constraint_name}',
        ),
        v.metadata({ readOnly: true }),
      ),
      orgPolicyConstraint: v.pipe(
        v.string(),
        v.description(
          'Output only. Immutable. The org-policy-constraint that was incorrectly changed, which resulted in this violation.',
        ),
        v.metadata({ readOnly: true }),
      ),
      remediation: v.pipe(
        GoogleCloudAssuredworkloadsV1beta1ViolationRemediationSchema,
        v.description('Output only. Compliance violation remediation'),
        v.metadata({ readOnly: true }),
      ),
      resolveTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Time of the event which fixed the Violation. If the violation is ACTIVE this will be empty.',
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'RESOLVED', 'UNRESOLVED', 'EXCEPTION']),
        v.description('Output only. State of the violation'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The last time when the Violation record was updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Workload monitoring Violation. Next Id: 22'),
)

export type GoogleCloudAssuredworkloadsV1beta1Violation = v.InferOutput<
  typeof GoogleCloudAssuredworkloadsV1beta1ViolationSchema
>

export const GoogleCloudAssuredworkloadsV1beta1ListViolationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('The next page token. Returns empty if reached the last page.'),
      ),
      violations: v.pipe(
        v.array(GoogleCloudAssuredworkloadsV1beta1ViolationSchema),
        v.description('List of Violations under a Workload.'),
      ),
    }),
  ),
  v.description('Response of ListViolations endpoint.'),
)

export type GoogleCloudAssuredworkloadsV1beta1ListViolationsResponse = v.InferOutput<
  typeof GoogleCloudAssuredworkloadsV1beta1ListViolationsResponseSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema = v.pipe(
  v.partial(
    v.object({
      nextRotationTime: v.pipe(
        v.string(),
        v.description(
          'Required. Input only. Immutable. The time at which the Key Management Service will automatically create a new version of the crypto key and mark it as the primary.',
        ),
      ),
      rotationPeriod: v.pipe(
        v.string(),
        v.description(
          'Required. Input only. Immutable. [next_rotation_time] will be advanced by this period when the Key Management Service automatically rotates a key. Must be at least 24 hours and at most 876,000 hours.',
        ),
      ),
    }),
  ),
  v.description('Settings specific to the Key Management Service.'),
)

export type GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettings = v.InferOutput<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema = v.pipe(
  v.partial(
    v.object({
      kmsSettings: v.pipe(
        GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema,
        v.description('Input only. Immutable. Settings used to create a CMEK crypto key.'),
      ),
    }),
  ),
  v.description('Settings specific to resources needed for CJIS.'),
)

export type GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettings = v.InferOutput<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema = v.pipe(
  v.partial(
    v.object({
      acknowledgedViolationCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Count of active Violations which are acknowledged in the Workload.'),
      ),
      activeViolationCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description("Count of active Violations which haven't been acknowledged."),
      ),
    }),
  ),
  v.description('Represents the Compliance Status of this workload'),
)

export type GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatus = v.InferOutput<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponseSchema = v.pipe(
  v.partial(
    v.object({
      ekmProvisioningErrorDomain: v.pipe(
        v.picklist([
          'EKM_PROVISIONING_ERROR_DOMAIN_UNSPECIFIED',
          'UNSPECIFIED_ERROR',
          'GOOGLE_SERVER_ERROR',
          'EXTERNAL_USER_ERROR',
          'EXTERNAL_PARTNER_ERROR',
          'TIMEOUT_ERROR',
        ]),
        v.description('Indicates Ekm provisioning error if any.'),
      ),
      ekmProvisioningErrorMapping: v.pipe(
        v.picklist([
          'EKM_PROVISIONING_ERROR_MAPPING_UNSPECIFIED',
          'INVALID_SERVICE_ACCOUNT',
          'MISSING_METRICS_SCOPE_ADMIN_PERMISSION',
          'MISSING_EKM_CONNECTION_ADMIN_PERMISSION',
        ]),
        v.description('Detailed error message if Ekm provisioning fails'),
      ),
      ekmProvisioningState: v.pipe(
        v.picklist([
          'EKM_PROVISIONING_STATE_UNSPECIFIED',
          'EKM_PROVISIONING_STATE_PENDING',
          'EKM_PROVISIONING_STATE_FAILED',
          'EKM_PROVISIONING_STATE_COMPLETED',
        ]),
        v.description('Indicates Ekm enrollment Provisioning of a given workload.'),
      ),
    }),
  ),
  v.description('External key management systems(EKM) Provisioning response'),
)

export type GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponse = v.InferOutput<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponseSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettingsSchema = v.pipe(
  v.partial(
    v.object({
      kmsSettings: v.pipe(
        GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema,
        v.description('Input only. Immutable. Settings used to create a CMEK crypto key.'),
      ),
    }),
  ),
  v.description('Settings specific to resources needed for FedRAMP High.'),
)

export type GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettings = v.InferOutput<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettingsSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettingsSchema = v.pipe(
  v.partial(
    v.object({
      kmsSettings: v.pipe(
        GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema,
        v.description('Input only. Immutable. Settings used to create a CMEK crypto key.'),
      ),
    }),
  ),
  v.description('Settings specific to resources needed for FedRAMP Moderate.'),
)

export type GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettings = v.InferOutput<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettingsSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadIL4SettingsSchema = v.pipe(
  v.partial(
    v.object({
      kmsSettings: v.pipe(
        GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema,
        v.description('Input only. Immutable. Settings used to create a CMEK crypto key.'),
      ),
    }),
  ),
  v.description('Settings specific to resources needed for IL4.'),
)

export type GoogleCloudAssuredworkloadsV1beta1WorkloadIL4Settings = v.InferOutput<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadIL4SettingsSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettingsSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'User-assigned resource display name. If not empty it will be used to create a resource with the specified name.',
        ),
      ),
      resourceId: v.pipe(
        v.string(),
        v.description(
          "Resource identifier. For a project this represents project_id. If the project is already taken, the workload creation will fail. For KeyRing, this represents the keyring_id. For a folder, don't set this value as folder_id is assigned by Google.",
        ),
      ),
      resourceType: v.pipe(
        v.picklist([
          'RESOURCE_TYPE_UNSPECIFIED',
          'CONSUMER_PROJECT',
          'CONSUMER_FOLDER',
          'ENCRYPTION_KEYS_PROJECT',
          'KEYRING',
        ]),
        v.description(
          'Indicates the type of resource. This field should be specified to correspond the id to the right project type (CONSUMER_PROJECT or ENCRYPTION_KEYS_PROJECT)',
        ),
      ),
    }),
  ),
  v.description('Represent the custom settings for the resources to be created.'),
)

export type GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettings = v.InferOutput<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettingsSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfoSchema = v.pipe(
  v.partial(
    v.object({
      resourceId: v.pipe(
        v.string(),
        v.description('Resource identifier. For a project this represents project_number.'),
      ),
      resourceType: v.pipe(
        v.picklist([
          'RESOURCE_TYPE_UNSPECIFIED',
          'CONSUMER_PROJECT',
          'CONSUMER_FOLDER',
          'ENCRYPTION_KEYS_PROJECT',
          'KEYRING',
        ]),
        v.description('Indicates the type of resource.'),
      ),
    }),
  ),
  v.description('Represent the resources that are children of this Workload.'),
)

export type GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfo = v.InferOutput<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfoSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponseSchema = v.pipe(
  v.partial(
    v.object({
      setupErrors: v.pipe(
        v.array(
          v.picklist([
            'SETUP_ERROR_UNSPECIFIED',
            'ERROR_INVALID_BASE_SETUP',
            'ERROR_MISSING_EXTERNAL_SIGNING_KEY',
            'ERROR_NOT_ALL_SERVICES_ENROLLED',
            'ERROR_SETUP_CHECK_FAILED',
          ]),
        ),
        v.description('Indicates SAA enrollment setup error if any.'),
      ),
      setupStatus: v.pipe(
        v.picklist(['SETUP_STATE_UNSPECIFIED', 'STATUS_PENDING', 'STATUS_COMPLETE']),
        v.description('Indicates SAA enrollment status of a given workload.'),
      ),
    }),
  ),
  v.description('Signed Access Approvals (SAA) enrollment response.'),
)

export type GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponse = v.InferOutput<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponseSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadSchema = v.pipe(
  v.partial(
    v.object({
      billingAccount: v.pipe(
        v.string(),
        v.description(
          'Optional. The billing account used for the resources which are direct children of workload. This billing account is initially associated with the resources created as part of Workload creation. After the initial creation of these resources, the customer can change the assigned billing account. The resource name has the form `billingAccounts/{billing_account_id}`. For example, `billingAccounts/012345-567890-ABCDEF`.',
        ),
      ),
      cjisSettings: v.pipe(
        GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema,
        v.description('Input only. Immutable. Settings specific to resources needed for CJIS.'),
      ),
      complianceRegime: v.pipe(
        v.picklist([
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
        ]),
        v.description('Required. Immutable. Compliance Regime associated with this workload.'),
      ),
      complianceStatus: v.pipe(
        GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema,
        v.description('Output only. Count of active Violations in the Workload.'),
        v.metadata({ readOnly: true }),
      ),
      compliantButDisallowedServices: v.pipe(
        v.array(v.string()),
        v.description(
          'Output only. Urls for services which are compliant for this Assured Workload, but which are currently disallowed by the ResourceUsageRestriction org policy. Invoke RestrictAllowedResources endpoint to allow your project developers to use these services in their environment."',
        ),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Immutable. The Workload creation timestamp.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. The user-assigned display name of the Workload. When present it must be between 4 to 30 characters. Allowed characters are: lowercase and uppercase letters, numbers, hyphen, and spaces. Example: My Workload',
        ),
      ),
      ekmProvisioningResponse: v.pipe(
        GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponseSchema,
        v.description('Optional. Represents the Ekm Provisioning State of the given workload.'),
      ),
      enableSovereignControls: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Indicates the sovereignty status of the given workload. Currently meant to be used by Europe/Canada customers.',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'Optional. ETag of the workload, it is calculated on the basis of the Workload contents. It will be used in Update & Delete operations.',
        ),
      ),
      fedrampHighSettings: v.pipe(
        GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettingsSchema,
        v.description(
          'Input only. Immutable. Settings specific to resources needed for FedRAMP High.',
        ),
      ),
      fedrampModerateSettings: v.pipe(
        GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettingsSchema,
        v.description(
          'Input only. Immutable. Settings specific to resources needed for FedRAMP Moderate.',
        ),
      ),
      il4Settings: v.pipe(
        GoogleCloudAssuredworkloadsV1beta1WorkloadIL4SettingsSchema,
        v.description('Input only. Immutable. Settings specific to resources needed for IL4.'),
      ),
      kajEnrollmentState: v.pipe(
        v.picklist([
          'KAJ_ENROLLMENT_STATE_UNSPECIFIED',
          'KAJ_ENROLLMENT_STATE_PENDING',
          'KAJ_ENROLLMENT_STATE_COMPLETE',
        ]),
        v.description('Output only. Represents the KAJ enrollment state of the given workload.'),
        v.metadata({ readOnly: true }),
      ),
      kmsSettings: v.pipe(
        GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema,
        v.description(
          'Input only. Settings used to create a CMEK crypto key. When set, a project with a KMS CMEK key is provisioned. This field is deprecated as of Feb 28, 2022. In order to create a Keyring, callers should specify, ENCRYPTION_KEYS_PROJECT or KEYRING in ResourceSettings.resource_type field.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Optional. Labels applied to the workload.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Optional. The resource name of the workload. Format: organizations/{organization}/locations/{location}/workloads/{workload} Read-only.',
        ),
      ),
      partner: v.pipe(
        v.picklist([
          'PARTNER_UNSPECIFIED',
          'LOCAL_CONTROLS_BY_S3NS',
          'SOVEREIGN_CONTROLS_BY_T_SYSTEMS',
          'SOVEREIGN_CONTROLS_BY_SIA_MINSAIT',
          'SOVEREIGN_CONTROLS_BY_PSN',
        ]),
        v.description('Optional. Partner regime associated with this workload.'),
      ),
      provisionedResourcesParent: v.pipe(
        v.string(),
        v.description(
          'Input only. The parent resource for the resources managed by this Assured Workload. May be either empty or a folder resource which is a child of the Workload parent. If not specified all resources are created under the parent organization. Format: folders/{folder_id}',
        ),
      ),
      resourceSettings: v.pipe(
        v.array(GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettingsSchema),
        v.description(
          'Input only. Resource properties that are used to customize workload resources. These properties (such as custom project id) will be used to create workload resources if possible. This field is optional.',
        ),
      ),
      resources: v.pipe(
        v.array(GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfoSchema),
        v.description(
          'Output only. The resources associated with this workload. These resources will be created when creating the workload. If any of the projects already exist, the workload creation will fail. Always read only.',
        ),
        v.metadata({ readOnly: true }),
      ),
      saaEnrollmentResponse: v.pipe(
        GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponseSchema,
        v.description(
          'Output only. Represents the SAA enrollment response of the given workload. SAA enrollment response is queried during GetWorkload call. In failure cases, user friendly error message is shown in SAA details page.',
        ),
        v.metadata({ readOnly: true }),
      ),
      violationNotificationsEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Indicates whether the e-mail notification for a violation is enabled for a workload. This value will be by default True, and if not present will be considered as true. This should only be updated via updateWorkload call. Any Changes to this field during the createWorkload call will not be honored. This will always be true while creating the workload.',
        ),
      ),
    }),
  ),
  v.description('A Workload object for managing highly regulated workloads of cloud customers.'),
)

export type GoogleCloudAssuredworkloadsV1beta1Workload = v.InferOutput<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadSchema
>

export const GoogleCloudAssuredworkloadsV1beta1ListWorkloadsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('The next page token. Return empty if reached the last page.'),
      ),
      workloads: v.pipe(
        v.array(GoogleCloudAssuredworkloadsV1beta1WorkloadSchema),
        v.description('List of Workloads under a given parent.'),
      ),
    }),
  ),
  v.description('Response of ListWorkloads endpoint.'),
)

export type GoogleCloudAssuredworkloadsV1beta1ListWorkloadsResponse = v.InferOutput<
  typeof GoogleCloudAssuredworkloadsV1beta1ListWorkloadsResponseSchema
>

export const GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesRequestSchema = v.pipe(
  v.partial(
    v.object({
      restrictionType: v.pipe(
        v.picklist([
          'RESTRICTION_TYPE_UNSPECIFIED',
          'ALLOW_ALL_GCP_RESOURCES',
          'ALLOW_COMPLIANT_RESOURCES',
          'APPEND_COMPLIANT_RESOURCES',
        ]),
        v.description(
          'Required. The type of restriction for using gcp products in the Workload environment.',
        ),
      ),
    }),
  ),
  v.description('Request for restricting list of available resources in Workload environment.'),
)

export type GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesRequest = v.InferOutput<
  typeof GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesRequestSchema
>

export const GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response for restricting the list of allowed resources.'),
)

export type GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesResponse = v.InferOutput<
  typeof GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesResponseSchema
>

export const GoogleRpcStatusSchema = v.pipe(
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

export type GoogleRpcStatus = v.InferOutput<typeof GoogleRpcStatusSchema>

export const GoogleLongrunningOperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        GoogleRpcStatusSchema,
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

export type GoogleLongrunningOperation = v.InferOutput<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
      operations: v.pipe(
        v.array(GoogleLongrunningOperationSchema),
        v.description('A list of operations that matches the specified filter in the request.'),
      ),
    }),
  ),
  v.description('The response message for Operations.ListOperations.'),
)

export type GoogleLongrunningListOperationsResponse = v.InferOutput<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type GoogleProtobufEmpty = v.InferOutput<typeof GoogleProtobufEmptySchema>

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

export const getV1beta1NameHandler = defineHandler({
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
  response: GoogleCloudAssuredworkloadsV1beta1ViolationSchema,
})

export const deleteV1beta1NameHandler = defineHandler({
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
      etag: v.string(),
    }),
  ),
  response: GoogleProtobufEmptySchema,
})

export const patchV1beta1NameHandler = defineHandler({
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
      updateMask: v.string(),
    }),
  ),
  json: GoogleCloudAssuredworkloadsV1beta1WorkloadSchema,
  response: GoogleCloudAssuredworkloadsV1beta1WorkloadSchema,
})

export const getV1beta1NameOperationsHandler = defineHandler({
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
  response: GoogleLongrunningListOperationsResponseSchema,
})

export const postV1beta1NameAcknowledgeHandler = defineHandler({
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
  json: GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationRequestSchema,
  response: GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationResponseSchema,
})

export const postV1beta1NameRestrictAllowedResourcesHandler = defineHandler({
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
  json: GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesRequestSchema,
  response: GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesResponseSchema,
})

export const getV1beta1ParentViolationsHandler = defineHandler({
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
      'interval.endTime': v.string(),
      'interval.startTime': v.string(),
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
  response: GoogleCloudAssuredworkloadsV1beta1ListViolationsResponseSchema,
})

export const getV1beta1ParentWorkloadsHandler = defineHandler({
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
  response: GoogleCloudAssuredworkloadsV1beta1ListWorkloadsResponseSchema,
})

export const postV1beta1ParentWorkloadsHandler = defineHandler({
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
      externalId: v.string(),
    }),
  ),
  json: GoogleCloudAssuredworkloadsV1beta1WorkloadSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1beta1ProjectTargetAnalyzeWorkloadMoveHandler = defineHandler({
  param: v.object({ project: v.string(), target: v.string() }),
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
      source: v.string(),
    }),
  ),
  response: GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponseSchema,
})

export const getV1beta1SourceTargetAnalyzeWorkloadMoveHandler = defineHandler({
  param: v.object({ source: v.string(), target: v.string() }),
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
      project: v.string(),
    }),
  ),
  response: GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponseSchema,
})
