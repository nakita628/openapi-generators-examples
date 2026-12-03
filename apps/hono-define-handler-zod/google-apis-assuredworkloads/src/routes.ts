import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationRequestSchema = z
  .object({
    comment: z
      .string()
      .meta({
        description:
          'Required. Business justification explaining the need for violation acknowledgement',
      })
      .exactOptional(),
    nonCompliantOrgPolicy: z
      .string()
      .meta({
        description:
          'Optional. This field is deprecated and will be removed in future version of the API. Name of the OrgPolicy which was modified with non-compliant change and resulted in this violation. Format: projects/{project_number}/policies/{constraint_name} folders/{folder_id}/policies/{constraint_name} organizations/{organization_id}/policies/{constraint_name}',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for acknowledging the violation Next Id: 4' })

export type GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationRequest = z.infer<
  typeof GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationRequestSchema
>

export const GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationResponseSchema = z
  .object({})
  .meta({ description: 'Response for violation acknowledgement' })

export type GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationResponse = z.infer<
  typeof GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationResponseSchema
>

export const GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponseSchema = z
  .object({
    blockers: z
      .array(z.string())
      .meta({
        description:
          'A list of blockers that should be addressed before moving the source project or project-based workload to the destination folder-based workload.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A response that includes the analysis of the hypothetical resource move.' })

export type GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponse = z.infer<
  typeof GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponseSchema
>

export const GoogleCloudAssuredworkloadsV1beta1ViolationExceptionContextSchema = z
  .object({
    acknowledgementTime: z
      .string()
      .meta({ description: 'Timestamp when the violation was acknowledged.' })
      .exactOptional(),
    comment: z
      .string()
      .meta({
        description:
          'Business justification provided towards the acknowledgement of the violation.',
      })
      .exactOptional(),
    principalEmail: z
      .string()
      .meta({
        description:
          'Email address of the user (or service account) who acknowledged the violation.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Violation exception detail. Next Id: 5' })

export type GoogleCloudAssuredworkloadsV1beta1ViolationExceptionContext = z.infer<
  typeof GoogleCloudAssuredworkloadsV1beta1ViolationExceptionContextSchema
>

export const GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsConsoleSchema = z
  .object({
    additionalLinks: z
      .array(z.string())
      .meta({ description: 'Additional urls for more information about steps' })
      .exactOptional(),
    consoleUris: z
      .array(z.string())
      .meta({ description: 'Link to console page where violations can be resolved' })
      .exactOptional(),
    steps: z
      .array(z.string())
      .meta({ description: 'Steps to resolve violation via cloud console' })
      .exactOptional(),
  })
  .meta({ description: 'Remediation instructions to resolve violation via cloud console' })

export type GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsConsole = z.infer<
  typeof GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsConsoleSchema
>

export const GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsGcloudSchema = z
  .object({
    additionalLinks: z
      .array(z.string())
      .meta({ description: 'Additional urls for more information about steps' })
      .exactOptional(),
    gcloudCommands: z
      .array(z.string())
      .meta({ description: 'Gcloud command to resolve violation' })
      .exactOptional(),
    steps: z
      .array(z.string())
      .meta({ description: 'Steps to resolve violation via gcloud cli' })
      .exactOptional(),
  })
  .meta({ description: 'Remediation instructions to resolve violation via gcloud cli' })

export type GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsGcloud = z.infer<
  typeof GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsGcloudSchema
>

export const GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsSchema = z
  .object({
    consoleInstructions:
      GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsConsoleSchema.meta({
        description: 'Remediation instructions to resolve violation via cloud console',
      }).exactOptional(),
    gcloudInstructions:
      GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsGcloudSchema.meta({
        description: 'Remediation instructions to resolve violation via gcloud cli',
      }).exactOptional(),
  })
  .meta({ description: 'Instructions to remediate violation' })

export type GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructions = z.infer<
  typeof GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsSchema
>

export const GoogleCloudAssuredworkloadsV1beta1ViolationRemediationSchema = z
  .object({
    compliantValues: z
      .array(z.string())
      .meta({
        description:
          'Values that can resolve the violation For example: for list org policy violations, this will either be the list of allowed or denied values',
      })
      .exactOptional(),
    instructions: GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsSchema.meta({
      description: 'Required. Remediation instructions to resolve violations',
    }).exactOptional(),
    remediationType: z
      .enum([
        'REMEDIATION_TYPE_UNSPECIFIED',
        'REMEDIATION_BOOLEAN_ORG_POLICY_VIOLATION',
        'REMEDIATION_LIST_ALLOWED_VALUES_ORG_POLICY_VIOLATION',
        'REMEDIATION_LIST_DENIED_VALUES_ORG_POLICY_VIOLATION',
        'REMEDIATION_RESTRICT_CMEK_CRYPTO_KEY_PROJECTS_ORG_POLICY_VIOLATION',
      ])
      .meta({
        description:
          'Output only. Reemediation type based on the type of org policy values violated',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents remediation guidance to resolve compliance violation for AssuredWorkload',
  })

export type GoogleCloudAssuredworkloadsV1beta1ViolationRemediation = z.infer<
  typeof GoogleCloudAssuredworkloadsV1beta1ViolationRemediationSchema
>

export const GoogleCloudAssuredworkloadsV1beta1ViolationSchema = z
  .object({
    acknowledged: z
      .boolean()
      .meta({ description: 'A boolean that indicates if the violation is acknowledged' })
      .exactOptional(),
    acknowledgementTime: z
      .string()
      .meta({
        description:
          'Optional. Timestamp when this violation was acknowledged first. Check exception_contexts to find the last time the violation was acknowledged when there are more than one violations. This field will be absent when acknowledged field is marked as false.',
      })
      .exactOptional(),
    auditLogLink: z
      .string()
      .meta({
        description:
          'Output only. Immutable. Audit Log Link for violated resource Format: https://console.cloud.google.com/logs/query;query={logName}{protoPayload.resourceName}{timeRange}{folder}',
        readOnly: true,
      })
      .exactOptional(),
    beginTime: z
      .string()
      .meta({
        description: 'Output only. Time of the event which triggered the Violation.',
        readOnly: true,
      })
      .exactOptional(),
    category: z
      .string()
      .meta({
        description:
          'Output only. Category under which this violation is mapped. e.g. Location, Service Usage, Access, Encryption, etc.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Output only. Description for the Violation. e.g. OrgPolicy gcp.resourceLocations has non compliant value.',
        readOnly: true,
      })
      .exactOptional(),
    exceptionAuditLogLink: z
      .string()
      .meta({
        description:
          'Output only. Immutable. Audit Log link to find business justification provided for violation exception. Format: https://console.cloud.google.com/logs/query;query={logName}{protoPayload.resourceName}{protoPayload.methodName}{timeRange}{organization}',
        readOnly: true,
      })
      .exactOptional(),
    exceptionContexts: z
      .array(GoogleCloudAssuredworkloadsV1beta1ViolationExceptionContextSchema)
      .meta({
        description: 'Output only. List of all the exception detail added for the violation.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Immutable. Name of the Violation. Format: organizations/{organization}/locations/{location}/workloads/{workload_id}/violations/{violations_id}',
        readOnly: true,
      })
      .exactOptional(),
    nonCompliantOrgPolicy: z
      .string()
      .meta({
        description:
          'Output only. Immutable. Name of the OrgPolicy which was modified with non-compliant change and resulted this violation. Format: projects/{project_number}/policies/{constraint_name} folders/{folder_id}/policies/{constraint_name} organizations/{organization_id}/policies/{constraint_name}',
        readOnly: true,
      })
      .exactOptional(),
    orgPolicyConstraint: z
      .string()
      .meta({
        description:
          'Output only. Immutable. The org-policy-constraint that was incorrectly changed, which resulted in this violation.',
        readOnly: true,
      })
      .exactOptional(),
    remediation: GoogleCloudAssuredworkloadsV1beta1ViolationRemediationSchema.meta({
      description: 'Output only. Compliance violation remediation',
      readOnly: true,
    }).exactOptional(),
    resolveTime: z
      .string()
      .meta({
        description:
          'Output only. Time of the event which fixed the Violation. If the violation is ACTIVE this will be empty.',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'RESOLVED', 'UNRESOLVED', 'EXCEPTION'])
      .meta({ description: 'Output only. State of the violation', readOnly: true })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The last time when the Violation record was updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Workload monitoring Violation. Next Id: 22' })

export type GoogleCloudAssuredworkloadsV1beta1Violation = z.infer<
  typeof GoogleCloudAssuredworkloadsV1beta1ViolationSchema
>

export const GoogleCloudAssuredworkloadsV1beta1ListViolationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The next page token. Returns empty if reached the last page.' })
      .exactOptional(),
    violations: z
      .array(GoogleCloudAssuredworkloadsV1beta1ViolationSchema)
      .meta({ description: 'List of Violations under a Workload.' })
      .exactOptional(),
  })
  .meta({ description: 'Response of ListViolations endpoint.' })

export type GoogleCloudAssuredworkloadsV1beta1ListViolationsResponse = z.infer<
  typeof GoogleCloudAssuredworkloadsV1beta1ListViolationsResponseSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema = z
  .object({
    nextRotationTime: z
      .string()
      .meta({
        description:
          'Required. Input only. Immutable. The time at which the Key Management Service will automatically create a new version of the crypto key and mark it as the primary.',
      })
      .exactOptional(),
    rotationPeriod: z
      .string()
      .meta({
        description:
          'Required. Input only. Immutable. [next_rotation_time] will be advanced by this period when the Key Management Service automatically rotates a key. Must be at least 24 hours and at most 876,000 hours.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Settings specific to the Key Management Service.' })

export type GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettings = z.infer<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema = z
  .object({
    kmsSettings: GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema.meta({
      description: 'Input only. Immutable. Settings used to create a CMEK crypto key.',
    }).exactOptional(),
  })
  .meta({ description: 'Settings specific to resources needed for CJIS.' })

export type GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettings = z.infer<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema = z
  .object({
    acknowledgedViolationCount: z
      .int32()
      .meta({ description: 'Count of active Violations which are acknowledged in the Workload.' })
      .exactOptional(),
    activeViolationCount: z
      .int32()
      .meta({ description: "Count of active Violations which haven't been acknowledged." })
      .exactOptional(),
  })
  .meta({ description: 'Represents the Compliance Status of this workload' })

export type GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatus = z.infer<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponseSchema = z
  .object({
    ekmProvisioningErrorDomain: z
      .enum([
        'EKM_PROVISIONING_ERROR_DOMAIN_UNSPECIFIED',
        'UNSPECIFIED_ERROR',
        'GOOGLE_SERVER_ERROR',
        'EXTERNAL_USER_ERROR',
        'EXTERNAL_PARTNER_ERROR',
        'TIMEOUT_ERROR',
      ])
      .meta({ description: 'Indicates Ekm provisioning error if any.' })
      .exactOptional(),
    ekmProvisioningErrorMapping: z
      .enum([
        'EKM_PROVISIONING_ERROR_MAPPING_UNSPECIFIED',
        'INVALID_SERVICE_ACCOUNT',
        'MISSING_METRICS_SCOPE_ADMIN_PERMISSION',
        'MISSING_EKM_CONNECTION_ADMIN_PERMISSION',
      ])
      .meta({ description: 'Detailed error message if Ekm provisioning fails' })
      .exactOptional(),
    ekmProvisioningState: z
      .enum([
        'EKM_PROVISIONING_STATE_UNSPECIFIED',
        'EKM_PROVISIONING_STATE_PENDING',
        'EKM_PROVISIONING_STATE_FAILED',
        'EKM_PROVISIONING_STATE_COMPLETED',
      ])
      .meta({ description: 'Indicates Ekm enrollment Provisioning of a given workload.' })
      .exactOptional(),
  })
  .meta({ description: 'External key management systems(EKM) Provisioning response' })

export type GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponse = z.infer<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponseSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettingsSchema = z
  .object({
    kmsSettings: GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema.meta({
      description: 'Input only. Immutable. Settings used to create a CMEK crypto key.',
    }).exactOptional(),
  })
  .meta({ description: 'Settings specific to resources needed for FedRAMP High.' })

export type GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettings = z.infer<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettingsSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettingsSchema = z
  .object({
    kmsSettings: GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema.meta({
      description: 'Input only. Immutable. Settings used to create a CMEK crypto key.',
    }).exactOptional(),
  })
  .meta({ description: 'Settings specific to resources needed for FedRAMP Moderate.' })

export type GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettings = z.infer<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettingsSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadIL4SettingsSchema = z
  .object({
    kmsSettings: GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema.meta({
      description: 'Input only. Immutable. Settings used to create a CMEK crypto key.',
    }).exactOptional(),
  })
  .meta({ description: 'Settings specific to resources needed for IL4.' })

export type GoogleCloudAssuredworkloadsV1beta1WorkloadIL4Settings = z.infer<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadIL4SettingsSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettingsSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'User-assigned resource display name. If not empty it will be used to create a resource with the specified name.',
      })
      .exactOptional(),
    resourceId: z
      .string()
      .meta({
        description:
          "Resource identifier. For a project this represents project_id. If the project is already taken, the workload creation will fail. For KeyRing, this represents the keyring_id. For a folder, don't set this value as folder_id is assigned by Google.",
      })
      .exactOptional(),
    resourceType: z
      .enum([
        'RESOURCE_TYPE_UNSPECIFIED',
        'CONSUMER_PROJECT',
        'CONSUMER_FOLDER',
        'ENCRYPTION_KEYS_PROJECT',
        'KEYRING',
      ])
      .meta({
        description:
          'Indicates the type of resource. This field should be specified to correspond the id to the right project type (CONSUMER_PROJECT or ENCRYPTION_KEYS_PROJECT)',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represent the custom settings for the resources to be created.' })

export type GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettings = z.infer<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettingsSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfoSchema = z
  .object({
    resourceId: z
      .string()
      .meta({ description: 'Resource identifier. For a project this represents project_number.' })
      .exactOptional(),
    resourceType: z
      .enum([
        'RESOURCE_TYPE_UNSPECIFIED',
        'CONSUMER_PROJECT',
        'CONSUMER_FOLDER',
        'ENCRYPTION_KEYS_PROJECT',
        'KEYRING',
      ])
      .meta({ description: 'Indicates the type of resource.' })
      .exactOptional(),
  })
  .meta({ description: 'Represent the resources that are children of this Workload.' })

export type GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfo = z.infer<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfoSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponseSchema = z
  .object({
    setupErrors: z
      .array(
        z.enum([
          'SETUP_ERROR_UNSPECIFIED',
          'ERROR_INVALID_BASE_SETUP',
          'ERROR_MISSING_EXTERNAL_SIGNING_KEY',
          'ERROR_NOT_ALL_SERVICES_ENROLLED',
          'ERROR_SETUP_CHECK_FAILED',
        ]),
      )
      .meta({ description: 'Indicates SAA enrollment setup error if any.' })
      .exactOptional(),
    setupStatus: z
      .enum(['SETUP_STATE_UNSPECIFIED', 'STATUS_PENDING', 'STATUS_COMPLETE'])
      .meta({ description: 'Indicates SAA enrollment status of a given workload.' })
      .exactOptional(),
  })
  .meta({ description: 'Signed Access Approvals (SAA) enrollment response.' })

export type GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponse = z.infer<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponseSchema
>

export const GoogleCloudAssuredworkloadsV1beta1WorkloadSchema = z
  .object({
    billingAccount: z
      .string()
      .meta({
        description:
          'Optional. The billing account used for the resources which are direct children of workload. This billing account is initially associated with the resources created as part of Workload creation. After the initial creation of these resources, the customer can change the assigned billing account. The resource name has the form `billingAccounts/{billing_account_id}`. For example, `billingAccounts/012345-567890-ABCDEF`.',
      })
      .exactOptional(),
    cjisSettings: GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema.meta({
      description: 'Input only. Immutable. Settings specific to resources needed for CJIS.',
    }).exactOptional(),
    complianceRegime: z
      .enum([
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
      ])
      .meta({
        description: 'Required. Immutable. Compliance Regime associated with this workload.',
      })
      .exactOptional(),
    complianceStatus: GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema.meta({
      description: 'Output only. Count of active Violations in the Workload.',
      readOnly: true,
    }).exactOptional(),
    compliantButDisallowedServices: z
      .array(z.string())
      .meta({
        description:
          'Output only. Urls for services which are compliant for this Assured Workload, but which are currently disallowed by the ResourceUsageRestriction org policy. Invoke RestrictAllowedResources endpoint to allow your project developers to use these services in their environment."',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. Immutable. The Workload creation timestamp.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. The user-assigned display name of the Workload. When present it must be between 4 to 30 characters. Allowed characters are: lowercase and uppercase letters, numbers, hyphen, and spaces. Example: My Workload',
      })
      .exactOptional(),
    ekmProvisioningResponse:
      GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponseSchema.meta({
        description: 'Optional. Represents the Ekm Provisioning State of the given workload.',
      }).exactOptional(),
    enableSovereignControls: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates the sovereignty status of the given workload. Currently meant to be used by Europe/Canada customers.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'Optional. ETag of the workload, it is calculated on the basis of the Workload contents. It will be used in Update & Delete operations.',
      })
      .exactOptional(),
    fedrampHighSettings: GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettingsSchema.meta({
      description: 'Input only. Immutable. Settings specific to resources needed for FedRAMP High.',
    }).exactOptional(),
    fedrampModerateSettings:
      GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettingsSchema.meta({
        description:
          'Input only. Immutable. Settings specific to resources needed for FedRAMP Moderate.',
      }).exactOptional(),
    il4Settings: GoogleCloudAssuredworkloadsV1beta1WorkloadIL4SettingsSchema.meta({
      description: 'Input only. Immutable. Settings specific to resources needed for IL4.',
    }).exactOptional(),
    kajEnrollmentState: z
      .enum([
        'KAJ_ENROLLMENT_STATE_UNSPECIFIED',
        'KAJ_ENROLLMENT_STATE_PENDING',
        'KAJ_ENROLLMENT_STATE_COMPLETE',
      ])
      .meta({
        description: 'Output only. Represents the KAJ enrollment state of the given workload.',
        readOnly: true,
      })
      .exactOptional(),
    kmsSettings: GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema.meta({
      description:
        'Input only. Settings used to create a CMEK crypto key. When set, a project with a KMS CMEK key is provisioned. This field is deprecated as of Feb 28, 2022. In order to create a Keyring, callers should specify, ENCRYPTION_KEYS_PROJECT or KEYRING in ResourceSettings.resource_type field.',
    }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Optional. Labels applied to the workload.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Optional. The resource name of the workload. Format: organizations/{organization}/locations/{location}/workloads/{workload} Read-only.',
      })
      .exactOptional(),
    partner: z
      .enum([
        'PARTNER_UNSPECIFIED',
        'LOCAL_CONTROLS_BY_S3NS',
        'SOVEREIGN_CONTROLS_BY_T_SYSTEMS',
        'SOVEREIGN_CONTROLS_BY_SIA_MINSAIT',
        'SOVEREIGN_CONTROLS_BY_PSN',
      ])
      .meta({ description: 'Optional. Partner regime associated with this workload.' })
      .exactOptional(),
    provisionedResourcesParent: z
      .string()
      .meta({
        description:
          'Input only. The parent resource for the resources managed by this Assured Workload. May be either empty or a folder resource which is a child of the Workload parent. If not specified all resources are created under the parent organization. Format: folders/{folder_id}',
      })
      .exactOptional(),
    resourceSettings: z
      .array(GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettingsSchema)
      .meta({
        description:
          'Input only. Resource properties that are used to customize workload resources. These properties (such as custom project id) will be used to create workload resources if possible. This field is optional.',
      })
      .exactOptional(),
    resources: z
      .array(GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfoSchema)
      .meta({
        description:
          'Output only. The resources associated with this workload. These resources will be created when creating the workload. If any of the projects already exist, the workload creation will fail. Always read only.',
        readOnly: true,
      })
      .exactOptional(),
    saaEnrollmentResponse:
      GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponseSchema.meta({
        description:
          'Output only. Represents the SAA enrollment response of the given workload. SAA enrollment response is queried during GetWorkload call. In failure cases, user friendly error message is shown in SAA details page.',
        readOnly: true,
      }).exactOptional(),
    violationNotificationsEnabled: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates whether the e-mail notification for a violation is enabled for a workload. This value will be by default True, and if not present will be considered as true. This should only be updated via updateWorkload call. Any Changes to this field during the createWorkload call will not be honored. This will always be true while creating the workload.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A Workload object for managing highly regulated workloads of cloud customers.',
  })

export type GoogleCloudAssuredworkloadsV1beta1Workload = z.infer<
  typeof GoogleCloudAssuredworkloadsV1beta1WorkloadSchema
>

export const GoogleCloudAssuredworkloadsV1beta1ListWorkloadsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The next page token. Return empty if reached the last page.' })
      .exactOptional(),
    workloads: z
      .array(GoogleCloudAssuredworkloadsV1beta1WorkloadSchema)
      .meta({ description: 'List of Workloads under a given parent.' })
      .exactOptional(),
  })
  .meta({ description: 'Response of ListWorkloads endpoint.' })

export type GoogleCloudAssuredworkloadsV1beta1ListWorkloadsResponse = z.infer<
  typeof GoogleCloudAssuredworkloadsV1beta1ListWorkloadsResponseSchema
>

export const GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesRequestSchema = z
  .object({
    restrictionType: z
      .enum([
        'RESTRICTION_TYPE_UNSPECIFIED',
        'ALLOW_ALL_GCP_RESOURCES',
        'ALLOW_COMPLIANT_RESOURCES',
        'APPEND_COMPLIANT_RESOURCES',
      ])
      .meta({
        description:
          'Required. The type of restriction for using gcp products in the Workload environment.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Request for restricting list of available resources in Workload environment.',
  })

export type GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesRequest = z.infer<
  typeof GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesRequestSchema
>

export const GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesResponseSchema = z
  .object({})
  .meta({ description: 'Response for restricting the list of allowed resources.' })

export type GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesResponse = z.infer<
  typeof GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesResponseSchema
>

export const GoogleRpcStatusSchema = z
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

export type GoogleRpcStatus = z.infer<typeof GoogleRpcStatusSchema>

export const GoogleLongrunningOperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: GoogleRpcStatusSchema.meta({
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

export type GoogleLongrunningOperation = z.infer<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(GoogleLongrunningOperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type GoogleLongrunningListOperationsResponse = z.infer<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type GoogleProtobufEmpty = z.infer<typeof GoogleProtobufEmptySchema>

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

export const getV1beta1NameHandler = defineHandler({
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
  response: GoogleCloudAssuredworkloadsV1beta1ViolationSchema,
})

export const deleteV1beta1NameHandler = defineHandler({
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
    etag: z.string().exactOptional(),
  }),
  response: GoogleProtobufEmptySchema,
})

export const patchV1beta1NameHandler = defineHandler({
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
    updateMask: z.string().exactOptional(),
  }),
  json: GoogleCloudAssuredworkloadsV1beta1WorkloadSchema,
  response: GoogleCloudAssuredworkloadsV1beta1WorkloadSchema,
})

export const getV1beta1NameOperationsHandler = defineHandler({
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
  response: GoogleLongrunningListOperationsResponseSchema,
})

export const postV1beta1NameAcknowledgeHandler = defineHandler({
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
  json: GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationRequestSchema,
  response: GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationResponseSchema,
})

export const postV1beta1NameRestrictAllowedResourcesHandler = defineHandler({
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
  json: GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesRequestSchema,
  response: GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesResponseSchema,
})

export const getV1beta1ParentViolationsHandler = defineHandler({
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
    'interval.endTime': z.string().exactOptional(),
    'interval.startTime': z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudAssuredworkloadsV1beta1ListViolationsResponseSchema,
})

export const getV1beta1ParentWorkloadsHandler = defineHandler({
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
  response: GoogleCloudAssuredworkloadsV1beta1ListWorkloadsResponseSchema,
})

export const postV1beta1ParentWorkloadsHandler = defineHandler({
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
    externalId: z.string().exactOptional(),
  }),
  json: GoogleCloudAssuredworkloadsV1beta1WorkloadSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1beta1ProjectTargetAnalyzeWorkloadMoveHandler = defineHandler({
  param: z.object({ project: z.string(), target: z.string() }),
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
    source: z.string().exactOptional(),
  }),
  response: GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponseSchema,
})

export const getV1beta1SourceTargetAnalyzeWorkloadMoveHandler = defineHandler({
  param: z.object({ source: z.string(), target: z.string() }),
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
    project: z.string().exactOptional(),
  }),
  response: GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponseSchema,
})
