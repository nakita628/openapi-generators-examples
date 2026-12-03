import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationRequestSchema = Schema.Struct({
  comment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Business justification explaining the need for violation acknowledgement',
    }),
  ),
  nonCompliantOrgPolicy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. This field is deprecated and will be removed in future version of the API. Name of the OrgPolicy which was modified with non-compliant change and resulted in this violation. Format: projects/{project_number}/policies/{constraint_name} folders/{folder_id}/policies/{constraint_name} organizations/{organization_id}/policies/{constraint_name}',
    }),
  ),
}).annotate({ description: 'Request for acknowledging the violation Next Id: 4' })

export type GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationRequest = Schema.Schema.Type<
  typeof GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationRequestSchema
>

export const GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationResponseSchema = Schema.Struct(
  {},
).annotate({ description: 'Response for violation acknowledgement' })

export type GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationResponse = Schema.Schema.Type<
  typeof GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationResponseSchema
>

export const GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponseSchema = Schema.Struct({
  blockers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of blockers that should be addressed before moving the source project or project-based workload to the destination folder-based workload.',
    }),
  ),
}).annotate({
  description: 'A response that includes the analysis of the hypothetical resource move.',
})

export type GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponse = Schema.Schema.Type<
  typeof GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponseSchema
>

export const GoogleCloudAssuredworkloadsV1beta1ViolationExceptionContextSchema = Schema.Struct({
  acknowledgementTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timestamp when the violation was acknowledged.' }),
  ),
  comment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Business justification provided towards the acknowledgement of the violation.',
    }),
  ),
  principalEmail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Email address of the user (or service account) who acknowledged the violation.',
    }),
  ),
}).annotate({ description: 'Violation exception detail. Next Id: 5' })

export type GoogleCloudAssuredworkloadsV1beta1ViolationExceptionContext = Schema.Schema.Type<
  typeof GoogleCloudAssuredworkloadsV1beta1ViolationExceptionContextSchema
>

export const GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsConsoleSchema =
  Schema.Struct({
    additionalLinks: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Additional urls for more information about steps',
      }),
    ),
    consoleUris: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Link to console page where violations can be resolved',
      }),
    ),
    steps: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Steps to resolve violation via cloud console',
      }),
    ),
  }).annotate({ description: 'Remediation instructions to resolve violation via cloud console' })

export type GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsConsole =
  Schema.Schema.Type<
    typeof GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsConsoleSchema
  >

export const GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsGcloudSchema =
  Schema.Struct({
    additionalLinks: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Additional urls for more information about steps',
      }),
    ),
    gcloudCommands: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'Gcloud command to resolve violation' }),
    ),
    steps: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Steps to resolve violation via gcloud cli',
      }),
    ),
  }).annotate({ description: 'Remediation instructions to resolve violation via gcloud cli' })

export type GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsGcloud =
  Schema.Schema.Type<
    typeof GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsGcloudSchema
  >

export const GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsSchema =
  Schema.Struct({
    consoleInstructions: Schema.optionalKey(
      GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsConsoleSchema.annotate({
        description: 'Remediation instructions to resolve violation via cloud console',
      }),
    ),
    gcloudInstructions: Schema.optionalKey(
      GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsGcloudSchema.annotate({
        description: 'Remediation instructions to resolve violation via gcloud cli',
      }),
    ),
  }).annotate({ description: 'Instructions to remediate violation' })

export type GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructions = Schema.Schema.Type<
  typeof GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsSchema
>

export const GoogleCloudAssuredworkloadsV1beta1ViolationRemediationSchema = Schema.Struct({
  compliantValues: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Values that can resolve the violation For example: for list org policy violations, this will either be the list of allowed or denied values',
    }),
  ),
  instructions: Schema.optionalKey(
    GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsSchema.annotate({
      description: 'Required. Remediation instructions to resolve violations',
    }),
  ),
  remediationType: Schema.optionalKey(
    Schema.Literals([
      'REMEDIATION_TYPE_UNSPECIFIED',
      'REMEDIATION_BOOLEAN_ORG_POLICY_VIOLATION',
      'REMEDIATION_LIST_ALLOWED_VALUES_ORG_POLICY_VIOLATION',
      'REMEDIATION_LIST_DENIED_VALUES_ORG_POLICY_VIOLATION',
      'REMEDIATION_RESTRICT_CMEK_CRYPTO_KEY_PROJECTS_ORG_POLICY_VIOLATION',
    ]).annotate({
      description: 'Output only. Reemediation type based on the type of org policy values violated',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Represents remediation guidance to resolve compliance violation for AssuredWorkload',
})

export type GoogleCloudAssuredworkloadsV1beta1ViolationRemediation = Schema.Schema.Type<
  typeof GoogleCloudAssuredworkloadsV1beta1ViolationRemediationSchema
>

export const GoogleCloudAssuredworkloadsV1beta1ViolationSchema = Schema.Struct({
  acknowledged: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean that indicates if the violation is acknowledged',
    }),
  ),
  acknowledgementTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Timestamp when this violation was acknowledged first. Check exception_contexts to find the last time the violation was acknowledged when there are more than one violations. This field will be absent when acknowledged field is marked as false.',
    }),
  ),
  auditLogLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Immutable. Audit Log Link for violated resource Format: https://console.cloud.google.com/logs/query;query={logName}{protoPayload.resourceName}{timeRange}{folder}',
      readOnly: true,
    }),
  ),
  beginTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time of the event which triggered the Violation.',
      readOnly: true,
    }),
  ),
  category: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Category under which this violation is mapped. e.g. Location, Service Usage, Access, Encryption, etc.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Description for the Violation. e.g. OrgPolicy gcp.resourceLocations has non compliant value.',
      readOnly: true,
    }),
  ),
  exceptionAuditLogLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Immutable. Audit Log link to find business justification provided for violation exception. Format: https://console.cloud.google.com/logs/query;query={logName}{protoPayload.resourceName}{protoPayload.methodName}{timeRange}{organization}',
      readOnly: true,
    }),
  ),
  exceptionContexts: Schema.optionalKey(
    Schema.Array(GoogleCloudAssuredworkloadsV1beta1ViolationExceptionContextSchema).annotate({
      description: 'Output only. List of all the exception detail added for the violation.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Immutable. Name of the Violation. Format: organizations/{organization}/locations/{location}/workloads/{workload_id}/violations/{violations_id}',
      readOnly: true,
    }),
  ),
  nonCompliantOrgPolicy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Immutable. Name of the OrgPolicy which was modified with non-compliant change and resulted this violation. Format: projects/{project_number}/policies/{constraint_name} folders/{folder_id}/policies/{constraint_name} organizations/{organization_id}/policies/{constraint_name}',
      readOnly: true,
    }),
  ),
  orgPolicyConstraint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Immutable. The org-policy-constraint that was incorrectly changed, which resulted in this violation.',
      readOnly: true,
    }),
  ),
  remediation: Schema.optionalKey(
    GoogleCloudAssuredworkloadsV1beta1ViolationRemediationSchema.annotate({
      description: 'Output only. Compliance violation remediation',
      readOnly: true,
    }),
  ),
  resolveTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Time of the event which fixed the Violation. If the violation is ACTIVE this will be empty.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'RESOLVED', 'UNRESOLVED', 'EXCEPTION']).annotate({
      description: 'Output only. State of the violation',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The last time when the Violation record was updated.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Workload monitoring Violation. Next Id: 22' })

export type GoogleCloudAssuredworkloadsV1beta1Violation = Schema.Schema.Type<
  typeof GoogleCloudAssuredworkloadsV1beta1ViolationSchema
>

export const GoogleCloudAssuredworkloadsV1beta1ListViolationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The next page token. Returns empty if reached the last page.',
    }),
  ),
  violations: Schema.optionalKey(
    Schema.Array(GoogleCloudAssuredworkloadsV1beta1ViolationSchema).annotate({
      description: 'List of Violations under a Workload.',
    }),
  ),
}).annotate({ description: 'Response of ListViolations endpoint.' })

export type GoogleCloudAssuredworkloadsV1beta1ListViolationsResponse = Schema.Schema.Type<
  typeof GoogleCloudAssuredworkloadsV1beta1ListViolationsResponseSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema = Schema.Struct({
  nextRotationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Input only. Immutable. The time at which the Key Management Service will automatically create a new version of the crypto key and mark it as the primary.',
    }),
  ),
  rotationPeriod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Input only. Immutable. [next_rotation_time] will be advanced by this period when the Key Management Service automatically rotates a key. Must be at least 24 hours and at most 876,000 hours.',
    }),
  ),
}).annotate({ description: 'Settings specific to the Key Management Service.' })

export type GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettings = Schema.Schema.Type<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema = Schema.Struct({
  kmsSettings: Schema.optionalKey(
    GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema.annotate({
      description: 'Input only. Immutable. Settings used to create a CMEK crypto key.',
    }),
  ),
}).annotate({ description: 'Settings specific to resources needed for CJIS.' })

export type GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettings = Schema.Schema.Type<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema = Schema.Struct({
  acknowledgedViolationCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Count of active Violations which are acknowledged in the Workload.',
    }),
  ),
  activeViolationCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: "Count of active Violations which haven't been acknowledged.",
    }),
  ),
}).annotate({ description: 'Represents the Compliance Status of this workload' })

export type GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatus = Schema.Schema.Type<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponseSchema =
  Schema.Struct({
    ekmProvisioningErrorDomain: Schema.optionalKey(
      Schema.Literals([
        'EKM_PROVISIONING_ERROR_DOMAIN_UNSPECIFIED',
        'UNSPECIFIED_ERROR',
        'GOOGLE_SERVER_ERROR',
        'EXTERNAL_USER_ERROR',
        'EXTERNAL_PARTNER_ERROR',
        'TIMEOUT_ERROR',
      ]).annotate({ description: 'Indicates Ekm provisioning error if any.' }),
    ),
    ekmProvisioningErrorMapping: Schema.optionalKey(
      Schema.Literals([
        'EKM_PROVISIONING_ERROR_MAPPING_UNSPECIFIED',
        'INVALID_SERVICE_ACCOUNT',
        'MISSING_METRICS_SCOPE_ADMIN_PERMISSION',
        'MISSING_EKM_CONNECTION_ADMIN_PERMISSION',
      ]).annotate({ description: 'Detailed error message if Ekm provisioning fails' }),
    ),
    ekmProvisioningState: Schema.optionalKey(
      Schema.Literals([
        'EKM_PROVISIONING_STATE_UNSPECIFIED',
        'EKM_PROVISIONING_STATE_PENDING',
        'EKM_PROVISIONING_STATE_FAILED',
        'EKM_PROVISIONING_STATE_COMPLETED',
      ]).annotate({ description: 'Indicates Ekm enrollment Provisioning of a given workload.' }),
    ),
  }).annotate({ description: 'External key management systems(EKM) Provisioning response' })

export type GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponse = Schema.Schema.Type<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponseSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettingsSchema = Schema.Struct({
  kmsSettings: Schema.optionalKey(
    GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema.annotate({
      description: 'Input only. Immutable. Settings used to create a CMEK crypto key.',
    }),
  ),
}).annotate({ description: 'Settings specific to resources needed for FedRAMP High.' })

export type GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettings = Schema.Schema.Type<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettingsSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettingsSchema =
  Schema.Struct({
    kmsSettings: Schema.optionalKey(
      GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema.annotate({
        description: 'Input only. Immutable. Settings used to create a CMEK crypto key.',
      }),
    ),
  }).annotate({ description: 'Settings specific to resources needed for FedRAMP Moderate.' })

export type GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettings = Schema.Schema.Type<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettingsSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadIL4SettingsSchema = Schema.Struct({
  kmsSettings: Schema.optionalKey(
    GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema.annotate({
      description: 'Input only. Immutable. Settings used to create a CMEK crypto key.',
    }),
  ),
}).annotate({ description: 'Settings specific to resources needed for IL4.' })

export type GoogleCloudAssuredworkloadsV1beta1WorkloadIL4Settings = Schema.Schema.Type<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadIL4SettingsSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettingsSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User-assigned resource display name. If not empty it will be used to create a resource with the specified name.',
    }),
  ),
  resourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Resource identifier. For a project this represents project_id. If the project is already taken, the workload creation will fail. For KeyRing, this represents the keyring_id. For a folder, don't set this value as folder_id is assigned by Google.",
    }),
  ),
  resourceType: Schema.optionalKey(
    Schema.Literals([
      'RESOURCE_TYPE_UNSPECIFIED',
      'CONSUMER_PROJECT',
      'CONSUMER_FOLDER',
      'ENCRYPTION_KEYS_PROJECT',
      'KEYRING',
    ]).annotate({
      description:
        'Indicates the type of resource. This field should be specified to correspond the id to the right project type (CONSUMER_PROJECT or ENCRYPTION_KEYS_PROJECT)',
    }),
  ),
}).annotate({ description: 'Represent the custom settings for the resources to be created.' })

export type GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettings = Schema.Schema.Type<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettingsSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfoSchema = Schema.Struct({
  resourceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Resource identifier. For a project this represents project_number.',
    }),
  ),
  resourceType: Schema.optionalKey(
    Schema.Literals([
      'RESOURCE_TYPE_UNSPECIFIED',
      'CONSUMER_PROJECT',
      'CONSUMER_FOLDER',
      'ENCRYPTION_KEYS_PROJECT',
      'KEYRING',
    ]).annotate({ description: 'Indicates the type of resource.' }),
  ),
}).annotate({ description: 'Represent the resources that are children of this Workload.' })

export type GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfo = Schema.Schema.Type<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfoSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponseSchema = Schema.Struct({
  setupErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'SETUP_ERROR_UNSPECIFIED',
        'ERROR_INVALID_BASE_SETUP',
        'ERROR_MISSING_EXTERNAL_SIGNING_KEY',
        'ERROR_NOT_ALL_SERVICES_ENROLLED',
        'ERROR_SETUP_CHECK_FAILED',
      ]),
    ).annotate({ description: 'Indicates SAA enrollment setup error if any.' }),
  ),
  setupStatus: Schema.optionalKey(
    Schema.Literals(['SETUP_STATE_UNSPECIFIED', 'STATUS_PENDING', 'STATUS_COMPLETE']).annotate({
      description: 'Indicates SAA enrollment status of a given workload.',
    }),
  ),
}).annotate({ description: 'Signed Access Approvals (SAA) enrollment response.' })

export type GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponse = Schema.Schema.Type<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponseSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadSchema = Schema.Struct({
  billingAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The billing account used for the resources which are direct children of workload. This billing account is initially associated with the resources created as part of Workload creation. After the initial creation of these resources, the customer can change the assigned billing account. The resource name has the form `billingAccounts/{billing_account_id}`. For example, `billingAccounts/012345-567890-ABCDEF`.',
    }),
  ),
  cjisSettings: Schema.optionalKey(
    GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema.annotate({
      description: 'Input only. Immutable. Settings specific to resources needed for CJIS.',
    }),
  ),
  complianceRegime: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Required. Immutable. Compliance Regime associated with this workload.',
    }),
  ),
  complianceStatus: Schema.optionalKey(
    GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema.annotate({
      description: 'Output only. Count of active Violations in the Workload.',
      readOnly: true,
    }),
  ),
  compliantButDisallowedServices: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. Urls for services which are compliant for this Assured Workload, but which are currently disallowed by the ResourceUsageRestriction org policy. Invoke RestrictAllowedResources endpoint to allow your project developers to use these services in their environment."',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Immutable. The Workload creation timestamp.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The user-assigned display name of the Workload. When present it must be between 4 to 30 characters. Allowed characters are: lowercase and uppercase letters, numbers, hyphen, and spaces. Example: My Workload',
    }),
  ),
  ekmProvisioningResponse: Schema.optionalKey(
    GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponseSchema.annotate({
      description: 'Optional. Represents the Ekm Provisioning State of the given workload.',
    }),
  ),
  enableSovereignControls: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates the sovereignty status of the given workload. Currently meant to be used by Europe/Canada customers.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. ETag of the workload, it is calculated on the basis of the Workload contents. It will be used in Update & Delete operations.',
    }),
  ),
  fedrampHighSettings: Schema.optionalKey(
    GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettingsSchema.annotate({
      description: 'Input only. Immutable. Settings specific to resources needed for FedRAMP High.',
    }),
  ),
  fedrampModerateSettings: Schema.optionalKey(
    GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettingsSchema.annotate({
      description:
        'Input only. Immutable. Settings specific to resources needed for FedRAMP Moderate.',
    }),
  ),
  il4Settings: Schema.optionalKey(
    GoogleCloudAssuredworkloadsV1beta1WorkloadIL4SettingsSchema.annotate({
      description: 'Input only. Immutable. Settings specific to resources needed for IL4.',
    }),
  ),
  kajEnrollmentState: Schema.optionalKey(
    Schema.Literals([
      'KAJ_ENROLLMENT_STATE_UNSPECIFIED',
      'KAJ_ENROLLMENT_STATE_PENDING',
      'KAJ_ENROLLMENT_STATE_COMPLETE',
    ]).annotate({
      description: 'Output only. Represents the KAJ enrollment state of the given workload.',
      readOnly: true,
    }),
  ),
  kmsSettings: Schema.optionalKey(
    GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema.annotate({
      description:
        'Input only. Settings used to create a CMEK crypto key. When set, a project with a KMS CMEK key is provisioned. This field is deprecated as of Feb 28, 2022. In order to create a Keyring, callers should specify, ENCRYPTION_KEYS_PROJECT or KEYRING in ResourceSettings.resource_type field.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Optional. Labels applied to the workload.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The resource name of the workload. Format: organizations/{organization}/locations/{location}/workloads/{workload} Read-only.',
    }),
  ),
  partner: Schema.optionalKey(
    Schema.Literals([
      'PARTNER_UNSPECIFIED',
      'LOCAL_CONTROLS_BY_S3NS',
      'SOVEREIGN_CONTROLS_BY_T_SYSTEMS',
      'SOVEREIGN_CONTROLS_BY_SIA_MINSAIT',
      'SOVEREIGN_CONTROLS_BY_PSN',
    ]).annotate({ description: 'Optional. Partner regime associated with this workload.' }),
  ),
  provisionedResourcesParent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Input only. The parent resource for the resources managed by this Assured Workload. May be either empty or a folder resource which is a child of the Workload parent. If not specified all resources are created under the parent organization. Format: folders/{folder_id}',
    }),
  ),
  resourceSettings: Schema.optionalKey(
    Schema.Array(GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettingsSchema).annotate({
      description:
        'Input only. Resource properties that are used to customize workload resources. These properties (such as custom project id) will be used to create workload resources if possible. This field is optional.',
    }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfoSchema).annotate({
      description:
        'Output only. The resources associated with this workload. These resources will be created when creating the workload. If any of the projects already exist, the workload creation will fail. Always read only.',
      readOnly: true,
    }),
  ),
  saaEnrollmentResponse: Schema.optionalKey(
    GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponseSchema.annotate({
      description:
        'Output only. Represents the SAA enrollment response of the given workload. SAA enrollment response is queried during GetWorkload call. In failure cases, user friendly error message is shown in SAA details page.',
      readOnly: true,
    }),
  ),
  violationNotificationsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates whether the e-mail notification for a violation is enabled for a workload. This value will be by default True, and if not present will be considered as true. This should only be updated via updateWorkload call. Any Changes to this field during the createWorkload call will not be honored. This will always be true while creating the workload.',
    }),
  ),
}).annotate({
  description: 'A Workload object for managing highly regulated workloads of cloud customers.',
})

export type GoogleCloudAssuredworkloadsV1beta1Workload = Schema.Schema.Type<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadSchema
>

export const GoogleCloudAssuredworkloadsV1beta1ListWorkloadsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The next page token. Return empty if reached the last page.',
    }),
  ),
  workloads: Schema.optionalKey(
    Schema.Array(GoogleCloudAssuredworkloadsV1beta1WorkloadSchema).annotate({
      description: 'List of Workloads under a given parent.',
    }),
  ),
}).annotate({ description: 'Response of ListWorkloads endpoint.' })

export type GoogleCloudAssuredworkloadsV1beta1ListWorkloadsResponse = Schema.Schema.Type<
  typeof GoogleCloudAssuredworkloadsV1beta1ListWorkloadsResponseSchema
>

export const GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesRequestSchema =
  Schema.Struct({
    restrictionType: Schema.optionalKey(
      Schema.Literals([
        'RESTRICTION_TYPE_UNSPECIFIED',
        'ALLOW_ALL_GCP_RESOURCES',
        'ALLOW_COMPLIANT_RESOURCES',
        'APPEND_COMPLIANT_RESOURCES',
      ]).annotate({
        description:
          'Required. The type of restriction for using gcp products in the Workload environment.',
      }),
    ),
  }).annotate({
    description: 'Request for restricting list of available resources in Workload environment.',
  })

export type GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesRequest = Schema.Schema.Type<
  typeof GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesRequestSchema
>

export const GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesResponseSchema =
  Schema.Struct({}).annotate({
    description: 'Response for restricting the list of allowed resources.',
  })

export type GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesResponse = Schema.Schema.Type<
  typeof GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesResponseSchema
>

export const GoogleRpcStatusSchema = Schema.Struct({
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

export type GoogleRpcStatus = Schema.Schema.Type<typeof GoogleRpcStatusSchema>

export const GoogleLongrunningOperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({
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

export type GoogleLongrunningOperation = Schema.Schema.Type<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(GoogleLongrunningOperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Operations.ListOperations.' })

export type GoogleLongrunningListOperationsResponse = Schema.Schema.Type<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type GoogleProtobufEmpty = Schema.Schema.Type<typeof GoogleProtobufEmptySchema>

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

export const getV1beta1NameHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GoogleCloudAssuredworkloadsV1beta1ViolationSchema),
})

export const deleteV1beta1NameHandler = defineHandler({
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
      etag: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const patchV1beta1NameHandler = defineHandler({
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
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudAssuredworkloadsV1beta1WorkloadSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudAssuredworkloadsV1beta1WorkloadSchema),
})

export const getV1beta1NameOperationsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GoogleLongrunningListOperationsResponseSchema),
})

export const postV1beta1NameAcknowledgeHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(
    GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationResponseSchema,
  ),
})

export const postV1beta1NameRestrictAllowedResourcesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(
    GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesResponseSchema,
  ),
})

export const getV1beta1ParentViolationsHandler = defineHandler({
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
      'interval.endTime': Schema.optionalKey(Schema.String),
      'interval.startTime': Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(
    GoogleCloudAssuredworkloadsV1beta1ListViolationsResponseSchema,
  ),
})

export const getV1beta1ParentWorkloadsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(
    GoogleCloudAssuredworkloadsV1beta1ListWorkloadsResponseSchema,
  ),
})

export const postV1beta1ParentWorkloadsHandler = defineHandler({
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
      externalId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudAssuredworkloadsV1beta1WorkloadSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1beta1ProjectTargetAnalyzeWorkloadMoveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, target: Schema.String }),
  ),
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
      source: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponseSchema,
  ),
})

export const getV1beta1SourceTargetAnalyzeWorkloadMoveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ source: Schema.String, target: Schema.String })),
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
      project: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponseSchema,
  ),
})
