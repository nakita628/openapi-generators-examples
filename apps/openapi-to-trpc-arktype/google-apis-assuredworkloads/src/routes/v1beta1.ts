import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationResponseSchema,
  GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponseSchema,
  GoogleCloudAssuredworkloadsV1beta1ListViolationsResponseSchema,
  GoogleCloudAssuredworkloadsV1beta1ListWorkloadsResponseSchema,
  GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesResponseSchema,
  GoogleCloudAssuredworkloadsV1beta1ViolationSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponseSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettingsSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettingsSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadIL4SettingsSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfoSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettingsSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponseSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleProtobufEmptySchema,
} from '../components'

const t = initTRPC.create()

export const v1beta1Router = t.router({
  getV1beta1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(GoogleCloudAssuredworkloadsV1beta1ViolationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'etag?': 'string',
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1beta1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'updateMask?': 'string',
        'billingAccount?': type('string').describe(
          'Optional. The billing account used for the resources which are direct children of workload. This billing account is initially associated with the resources created as part of Workload creation. After the initial creation of these resources, the customer can change the assigned billing account. The resource name has the form `billingAccounts/{billing_account_id}`. For example, `billingAccounts/012345-567890-ABCDEF`.',
        ),
        'cjisSettings?': GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema.describe(
          'Input only. Immutable. Settings specific to resources needed for CJIS.',
        ),
        'complianceRegime?': type(
          "'COMPLIANCE_REGIME_UNSPECIFIED' | 'IL4' | 'CJIS' | 'FEDRAMP_HIGH' | 'FEDRAMP_MODERATE' | 'US_REGIONAL_ACCESS' | 'HIPAA' | 'HITRUST' | 'EU_REGIONS_AND_SUPPORT' | 'CA_REGIONS_AND_SUPPORT' | 'ITAR' | 'AU_REGIONS_AND_US_SUPPORT' | 'ASSURED_WORKLOADS_FOR_PARTNERS' | 'ISR_REGIONS' | 'ISR_REGIONS_AND_SUPPORT' | 'CA_PROTECTED_B'",
        ).describe('Required. Immutable. Compliance Regime associated with this workload.'),
        'complianceStatus?':
          GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema.describe(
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
        'labels?': type({ '[string]': 'string' }).describe(
          'Optional. Labels applied to the workload.',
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
      }),
    )
    .output(GoogleCloudAssuredworkloadsV1beta1WorkloadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1NameOperations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleLongrunningListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameAcknowledge: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'comment?': type('string').describe(
          'Required. Business justification explaining the need for violation acknowledgement',
        ),
        'nonCompliantOrgPolicy?': type('string').describe(
          'Optional. This field is deprecated and will be removed in future version of the API. Name of the OrgPolicy which was modified with non-compliant change and resulted in this violation. Format: projects/{project_number}/policies/{constraint_name} folders/{folder_id}/policies/{constraint_name} organizations/{organization_id}/policies/{constraint_name}',
        ),
      }),
    )
    .output(GoogleCloudAssuredworkloadsV1beta1AcknowledgeViolationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameRestrictAllowedResources: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'restrictionType?': type(
          "'RESTRICTION_TYPE_UNSPECIFIED' | 'ALLOW_ALL_GCP_RESOURCES' | 'ALLOW_COMPLIANT_RESOURCES' | 'APPEND_COMPLIANT_RESOURCES'",
        ).describe(
          'Required. The type of restriction for using gcp products in the Workload environment.',
        ),
      }),
    )
    .output(GoogleCloudAssuredworkloadsV1beta1RestrictAllowedResourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentViolations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'interval.endTime?': 'string',
        'interval.startTime?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudAssuredworkloadsV1beta1ListViolationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentWorkloads: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudAssuredworkloadsV1beta1ListWorkloadsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentWorkloads: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'externalId?': 'string',
        'billingAccount?': type('string').describe(
          'Optional. The billing account used for the resources which are direct children of workload. This billing account is initially associated with the resources created as part of Workload creation. After the initial creation of these resources, the customer can change the assigned billing account. The resource name has the form `billingAccounts/{billing_account_id}`. For example, `billingAccounts/012345-567890-ABCDEF`.',
        ),
        'cjisSettings?': GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema.describe(
          'Input only. Immutable. Settings specific to resources needed for CJIS.',
        ),
        'complianceRegime?': type(
          "'COMPLIANCE_REGIME_UNSPECIFIED' | 'IL4' | 'CJIS' | 'FEDRAMP_HIGH' | 'FEDRAMP_MODERATE' | 'US_REGIONAL_ACCESS' | 'HIPAA' | 'HITRUST' | 'EU_REGIONS_AND_SUPPORT' | 'CA_REGIONS_AND_SUPPORT' | 'ITAR' | 'AU_REGIONS_AND_US_SUPPORT' | 'ASSURED_WORKLOADS_FOR_PARTNERS' | 'ISR_REGIONS' | 'ISR_REGIONS_AND_SUPPORT' | 'CA_PROTECTED_B'",
        ).describe('Required. Immutable. Compliance Regime associated with this workload.'),
        'complianceStatus?':
          GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema.describe(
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
        'labels?': type({ '[string]': 'string' }).describe(
          'Optional. Labels applied to the workload.',
        ),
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
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ProjectTargetAnalyzeWorkloadMove: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        target: 'string',
        'source?': 'string',
      }),
    )
    .output(GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1SourceTargetAnalyzeWorkloadMove: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        source: 'string',
        target: 'string',
        'project?': 'string',
      }),
    )
    .output(GoogleCloudAssuredworkloadsV1beta1AnalyzeWorkloadMoveResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
