import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActiveBalancesSchema,
  ActivitySchema,
  ApiKeyHashDataSchema,
  ApiKeyPostResponseSchema,
  ApiKeySchema,
  BackupBucketPatchRequestSchema,
  BackupBucketPostRequestSchema,
  BackupBucketSchema,
  BackupConfigurationSchema,
  BackupEncryptionConfigSchema,
  BackupSchema,
  ByocConfigSchema,
  ByocCustomerAuthorizedAccessSchema,
  ByocInfrastructureDetailsSchema,
  ByocInfrastructureEnrollmentTokenSchema,
  ByocInfrastructurePrivateEndpointConfigSchema,
  ByocInfrastructureProgressSchema,
  ByocInfrastructureTagsResponseSchema,
  ByocInfrastructureTagsSchema,
  ByocInfrastructureValidationSchema,
  ByocRestrictedFactsSchema,
  ClickPipeFieldMappingSchema,
  ClickPipeMutateDestinationSchema,
  ClickPipePatchDestinationSchema,
  ClickPipePatchSourceSchema,
  ClickPipePostSourceSchema,
  ClickPipeScalingSchema,
  ClickPipeSchema,
  ClickPipeSchemaDiscoveryResponseSchema,
  ClickPipeSchemaDiscoverySourceSchema,
  ClickPipeSettingsPutRequestSchema,
  ClickPipeSettingsSchema,
  ClickPipesCdcScalingSchema,
  ClickPipesServiceContextSchema,
  ClickStackAlertChannelSchema,
  ClickStackAlertChannelsSchema,
  ClickStackAlertChartConfigSchema,
  ClickStackAlertResponseSchema,
  ClickStackCASLPermissionSchema,
  ClickStackDashboardContainerSchema,
  ClickStackDashboardResponseSchema,
  ClickStackFilterInputSchema,
  ClickStackFilterSchema,
  ClickStackRoleSchema,
  ClickStackSavedFilterValueSchema,
  ClickStackSavedSearchFilterSchema,
  ClickStackSavedSearchSchema,
  ClickStackSourceSchema,
  ClickStackTileInputSchema,
  ClickStackValidateDashboardResponseSchema,
  ClickStackValidateWebhookResponseSchema,
  ClickStackWebhookInputHeadersSchema,
  ClickStackWebhookInputQueryParamsSchema,
  ClickStackWebhookSchema,
  CreditBalancesSchema,
  CustomPrivateDnsMappingSchema,
  InferenceUsageCostSchema,
  InstancePrivateEndpointSchema,
  InstancePrivateEndpointsPatchSchema,
  InstanceTagsPatchSchema,
  InvitationSchema,
  IpAccessListEntrySchema,
  IpAccessListPatchSchema,
  JwtProviderSchema,
  MemberNotificationSettingsPatchResponseSchema,
  MemberSchema,
  NotificationSchema,
  NotificationSettingRuleSchema,
  NotificationSettingSchema,
  NotificationTypeSchema,
  OrganizationCloudRegionPrivateEndpointConfigSchema,
  OrganizationPrivateEndpointsPatchSchema,
  OrganizationQuotaSchema,
  OrganizationSchema,
  PgBouncerConfigSchema,
  PgConfigSchema,
  PgDeletionProtectionPropertySchema,
  PgHaTypeSchema,
  PgNamePropertySchema,
  PgPasswordSchema,
  PgPitrRestoreTargetPropertySchema,
  PgProviderSchema,
  PgRegionSchema,
  PgSizeSchema,
  PgStandbyCountSchema,
  PgTagsSchema,
  PgVersionSchema,
  PostgresBackupSchema,
  PostgresBlockingQuerySchema,
  PostgresInstanceConfigSchema,
  PostgresInstanceUpdateConfigResponseSchema,
  PostgresIpAccessListEntrySchema,
  PostgresIpAccessListPatchSchema,
  PostgresLogEntrySchema,
  PostgresMetricsSchema,
  PostgresPrivateEndpointSchema,
  PostgresPrivateEndpointVpcEndpointSchema,
  PostgresServiceListItemSchema,
  PostgresServicePasswordResourceSchema,
  PostgresServiceSchema,
  PostgresSlowQueryPatternDetailSchema,
  PostgresSlowQueryPatternSchema,
  PrivateEndpointConfigSchema,
  PrometheusDiscoveryTargetGroupSchema,
  PublicPreviewSchema,
  PublicQueryApiEndpointListItemSchema,
  PublicQueryApiEndpointSchema,
  PublicSavedQueryListItemSchema,
  PublicSavedQuerySchema,
  RBACPolicyCreateRequestSchema,
  RBACRoleSchema,
  ReplicaAwareRoutingSchema,
  ResourceTagsV1Schema,
  ReversePrivateEndpointSchema,
  ScalingScheduleEntryRequestSchema,
  ScalingScheduleSchema,
  ServiceClickhouseSettingDeleteResponseSchema,
  ServiceClickhouseSettingSchema,
  ServiceClickhouseSettingsListSchema,
  ServiceClickhouseSettingsMapSchema,
  ServiceClickhouseSettingsPatchResponseSchema,
  ServiceClickhouseSettingsSchemaSchema,
  ServiceEndpointChangeSchema,
  ServicePasswordPatchResponseSchema,
  ServicePostResponseSchema,
  ServiceProfileSchema,
  ServiceQueryAPIEndpointSchema,
  ServiceScalingPatchResponseSchema,
  ServiceSchema,
  SnapshotConfigurationSchema,
  SnapshotSchema,
  UdfAttachmentSchema,
  UdfCreateRequestSchema,
  UdfSchema,
  UdfUploadSessionSchema,
  UdfVersionCreateRequestSchema,
  UpgradeWindowSchema,
  UsageCostSchema,
  WhoamiSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Whoami: t.procedure
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': WhoamiSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Organizations: t.procedure
    .input(type({ 'limit?': 'number.integer >= 1', 'cursor?': 'string' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(OrganizationSchema).array(),
        'limit?': type('number.integer').describe(
          'Maximum number of results returned in this page.',
        ),
        'nextCursor?': type('string | null').describe(
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationId: t.procedure
    .input(type({ organizationId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': OrganizationSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationId: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        'name?': type('string').describe('Name of the organization.'),
        'privateEndpoints?': OrganizationPrivateEndpointsPatchSchema,
        'enableCoreDumps?': type('boolean').describe(
          'Whether crash reports (core dumps) collection is enabled for services in the organization. When disabled at the organization level, individual services cannot enable crash reports.',
        ),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': OrganizationSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPrometheus: t.procedure
    .input(type({ organizationId: 'string.uuid', 'filtered_metrics?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPrometheusDiscovery: t.procedure
    .input(type({ organizationId: 'string.uuid', 'filtered_metrics?': 'string' }))
    .output(type(PrometheusDiscoveryTargetGroupSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdRoles: t.procedure
    .input(
      type({ organizationId: 'string.uuid', 'limit?': 'number.integer >= 1', 'cursor?': 'string' }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(RBACRoleSchema).array(),
        'limit?': type('number.integer').describe(
          'Maximum number of results returned in this page.',
        ),
        'nextCursor?': type('string | null').describe(
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdRoles: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        name: type('string').describe('Name of the role'),
        actors: type('string[]').describe(
          'List of actor resource IDs to assign to this role (e.g., ["user/uuid", "apiKey/uuid"])',
        ),
        policies: type(RBACPolicyCreateRequestSchema)
          .array()
          .describe('List of policies to create for this role'),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': RBACRoleSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdRolesRoleId: t.procedure
    .input(type({ organizationId: 'string.uuid', roleId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': RBACRoleSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdRolesRoleId: t.procedure
    .input(type({ organizationId: 'string.uuid', roleId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdRolesRoleId: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        roleId: 'string.uuid',
        'name?': type('string').describe('New name for the role'),
        'actors?': type('string[]').describe(
          'New list of actor resource IDs (replaces existing actors)',
        ),
        'policies?': type(RBACPolicyCreateRequestSchema)
          .array()
          .describe('New list of policies (replaces existing policies)'),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': RBACRoleSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdQuotas: t.procedure
    .input(type({ organizationId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(OrganizationQuotaSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdQuotasQuotaCode: t.procedure
    .input(type({ organizationId: 'string.uuid', quotaCode: 'string' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': OrganizationQuotaSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServiceProfiles: t.procedure
    .input(
      type({ organizationId: 'string.uuid', 'region_id?': 'string', 'byoc_id?': 'string.uuid' }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(ServiceProfileSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPreviews: t.procedure
    .input(type({ organizationId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(PublicPreviewSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdPreviewsPreviewId: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        previewId: 'string',
        enabled: type('boolean').describe('Whether the preview feature should be on.'),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': PublicPreviewSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServices: t.procedure
    .input(type({ organizationId: 'string.uuid', 'filter?': 'string[]' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(ServiceSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServices: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Name of the service. Alphanumerical string with whitespaces up to 50 characters.',
          ),
        provider: type("'aws' | 'gcp' | 'azure'").describe('Cloud provider'),
        region: type
          .enumerated(
            'ap-northeast-1',
            'ap-northeast-2',
            'ap-south-1',
            'ap-southeast-1',
            'ap-southeast-2',
            'ca-central-1',
            'eu-central-1',
            'eu-west-1',
            'eu-west-2',
            'il-central-1',
            'us-east-1',
            'us-east-2',
            'us-west-2',
            'us-east1',
            'us-central1',
            'europe-west2',
            'europe-west4',
            'asia-southeast1',
            'asia-northeast1',
            'eastus',
            'eastus2',
            'westus3',
            'germanywestcentral',
            'centralus',
          )
          .describe('Service region.'),
        'tier?': type("'development' | 'production'").describe(
          "DEPRECATED for BASIC, SCALE and ENTERPRISE organization tiers. Use `minReplicaMemoryGb`, `maxReplicaMemoryGb`, and `numReplicas` instead. Tier of the service: 'development', 'production'. Production services scale, Development are fixed size. Azure services don't support Development tier",
        ),
        ipAccessList: type(IpAccessListEntrySchema)
          .array()
          .describe('List of IP addresses allowed to access the service'),
        'minTotalMemoryGb?': type('number >= 24 & number <= 1068 & number % 12').describe(
          "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `minReplicaMemoryGb` instead. Minimum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and greater than or equal to 24. Always absent for horizontal-autoscaling services (replica count is variable).",
        ),
        'maxTotalMemoryGb?': type('number >= 24 & number <= 1068 & number % 12').describe(
          "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `maxReplicaMemoryGb` instead. Maximum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and lower than or equal to 360 for non paid services or 1068 for paid services. Always absent for horizontal-autoscaling services (replica count is variable).",
        ),
        'autoscalingMode?': type("'vertical' | 'horizontal'").describe(
          'Autoscaling mode. "vertical" (the default when omitted) runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory (minReplicaMemoryGb equal to maxReplicaMemoryGb). Horizontal requires the feature to be enabled for the organization.',
        ),
        'minReplicaMemoryGb?': type('number >= 8 & number <= 356 & number % 4').describe(
          'Minimum total memory of each replica during auto-scaling in Gb. A range in vertical autoscaling; equal to maxReplicaMemoryGb in horizontal (memory is fixed while the replica count scales). Must be a multiple of 4 and greater than or equal to 8.',
        ),
        'maxReplicaMemoryGb?': type('number >= 8 & number <= 356 & number % 4').describe(
          'Maximum total memory of each replica during auto-scaling in Gb. A range in vertical autoscaling; equal to minReplicaMemoryGb in horizontal (memory is fixed while the replica count scales). Must be a multiple of 4 and lower than or equal to 120* for non paid services or 356* for paid services.* - maximum replica size subject to cloud provider hardware availability in your selected region. ',
        ),
        'numReplicas?': type('number.integer >= 1 & number.integer <= 50').describe(
          'Fixed replica count for vertical autoscaling (autoscalingMode "vertical" or omitted). Mutually exclusive with minReplicas/maxReplicas.',
        ),
        'minReplicas?': type('number.integer >= 1 & number.integer <= 50').describe(
          'Minimum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with maxReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the organization, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
        ),
        'maxReplicas?': type('number.integer >= 1 & number.integer <= 50').describe(
          'Maximum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with minReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the organization, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
        ),
        'idleScaling?': type('boolean').describe(
          'When set to true the service is allowed to scale down to zero when idle. True by default.',
        ),
        'idleTimeoutMinutes?': type('number').describe(
          'Set minimum idling timeout (in minutes). Must be >= 5 minutes.',
        ),
        'isReadonly?': type('boolean').describe(
          'True if this service is read-only. It can only be read-only if a dataWarehouseId is provided.',
        ),
        'dataWarehouseId?': type('string').describe('Data warehouse containing this service'),
        'backupId?': type('string.uuid').describe(
          "Optional backup ID used as an initial state for the new service. When used the region and the tier of the new instance must be the same as the values of the original instance. If the backup is stored in your organization's own bucket, `backupEncryptionConfig` is required; it must be omitted otherwise.",
        ),
        'backupEncryptionConfig?': BackupEncryptionConfigSchema,
        'privateEndpointIds?': type('string[]').describe(
          'DEPRECATED. To associate the service with private endpoints, first create the service, then use the `Update Service Basic Details` endpoint with the `privateEndpointIds` field to modify private endpoints.',
        ),
        'privatePreviewTermsChecked?': type('boolean').describe(
          'Accept the private preview terms and conditions. It is only needed when creating the first service in the organization in case of a private preview',
        ),
        'releaseChannel?': type("'slow' | 'default' | 'fast'").describe(
          "Select fast if you want to get new ClickHouse releases as soon as they are available. You'll get new features faster, but with a higher risk of bugs. Select slow if you would like to defer releases to give yourself more time to test. This feature is only available for production services. default is the regular release channel.",
        ),
        'byocId?': type('string').describe(
          "This is the ID returned after setting up a region for Bring Your Own Cloud (BYOC). When the byocId parameter is specified, the minReplicaMemoryGb and maxReplicaMemoryGb parameters are required too. With a BYOC profile, both must equal that profile's memory size. Without a profile, equal values must be one of the following sizes: 48, 116, 172, 232. When BYOC vertical autoscaling is enabled for the organization (contact support), a minReplicaMemoryGb lower than maxReplicaMemoryGb, without a profile, creates a service that scales vertically between the two. Both values must be memory sizes listed by the serviceProfiles endpoint, and the service reports the profile 'v1-default'.",
        ),
        'hasTransparentDataEncryption?': type('boolean').describe(
          'True if the service should have the Transparent Data Encryption (TDE) enabled. TDE is only available for ENTERPRISE organizations tiers and can only be enabled at service creation.',
        ),
        'endpoints?': type(ServiceEndpointChangeSchema)
          .array()
          .describe('List of service endpoints to enable or disable'),
        'profile?': type('string').describe(
          "Custom instance profile. Profiles other than v1-default and v2-default are only available for ENTERPRISE and BYOC organization tiers. Standard values: 'v1-default', 'v2-default', 'v1-highmem-xs', 'v1-highmem-s', 'v1-highmem-m', 'v1-highmem-l', 'v1-highmem-xl'. 'v2-default' is Gen 2 hardware. BYOC services may instead use a dynamic BYOC profile configured for their infrastructure (e.g. 'v1-standard-byoc-4'); it requires byocId, and minReplicaMemoryGb and maxReplicaMemoryGb must both equal the profile's memory size. A BYOC service that scales vertically within a memory range has no BYOC profile and reports 'v1-default'. Use the serviceProfiles endpoint to list the profiles available to the organization. Creating a 'v2-default' service needs Gen 2 enabled for the organization and included in its plan (SCALE or ENTERPRISE) or settings, an AWS region where Gen 2 is available, and no byocId (BYOC infrastructure is not supported). Gen 2 services use a fixed size: minReplicaMemoryGb must equal maxReplicaMemoryGb and the replica count is fixed (numReplicas, or equal minReplicas and maxReplicas). Gen 2 services cannot idle: send idleScaling as false, since it defaults to true.",
        ),
        'complianceType?': type("'hipaa' | 'pci'").describe(
          'Type of regulatory compliance for service.',
        ),
        'tags?': type(type(ResourceTagsV1Schema).array())
          .and(type('unknown[] <= 50'))
          .describe('Tags associated with the service.'),
        'enableCoreDumps?': type('boolean').describe(
          'Enables the underlying infra for collecting core dumps. Default is enabled.',
        ),
        'deletionProtection?': type('boolean').describe(
          'When true, the service cannot be deleted: the delete endpoint returns 409 until deletion protection is turned off. Default is false. Setting it to true requires the `control-plane:service:delete` permission granted for all services in the organization (not service by service), in addition to `control-plane:organization:create-service`.',
        ),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ServicePostResponseSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceId: t.procedure
    .input(type({ organizationId: 'string.uuid', serviceId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ServiceSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceId: t.procedure
    .input(type({ organizationId: 'string.uuid', serviceId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceId: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Name of the service. Alphanumerical string with whitespaces up to 50 characters.',
          ),
        'ipAccessList?': IpAccessListPatchSchema,
        'privateEndpointIds?': InstancePrivateEndpointsPatchSchema,
        'releaseChannel?': type("'slow' | 'default' | 'fast'").describe(
          "Select fast if you want to get new ClickHouse releases as soon as they are available. You'll get new features faster, but with a higher risk of bugs. Select slow if you would like to defer releases to give yourself more time to test. This feature is only available for production services. default is the regular release channel. All services in a warehouse share one release channel, so changing it on one service changes it for all of them. Changing it through a secondary service also requires the `control-plane:service:manage` permission on the warehouse's primary service.",
        ),
        'endpoints?': type(ServiceEndpointChangeSchema)
          .array()
          .describe('List of service endpoints to change'),
        'transparentDataEncryptionKeyId?': type('string').describe('The id of the key to rotate'),
        'tags?': InstanceTagsPatchSchema,
        'enableCoreDumps?': type('boolean').describe(
          'If true, the underlying infra is enabled for collecting core dumps.',
        ),
        'deletionProtection?': type('boolean').describe(
          "When true, the service cannot be deleted: the delete endpoint returns 409 until deletion protection is turned off. Changing it in either direction requires the `control-plane:service:delete` permission on the service, in addition to `control-plane:service:manage`; sending the current value changes nothing and needs no extra permission. ClickStack services can't be updated through the API; manage their deletion protection in the console.",
        ),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ServiceSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfig: t.procedure
    .input(type({ organizationId: 'string.uuid', serviceId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': PrivateEndpointConfigSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpoint: t.procedure
    .input(type({ organizationId: 'string.uuid', serviceId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ServiceQueryAPIEndpointSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpoint: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        roles: type("'sql_console_read_only' | 'sql_console_admin'").array().describe('The roles'),
        openApiKeys: type('string[]').describe('The version of the service query endpoint'),
        'allowedOrigins?': type('string').describe(
          'The allowed origins as comma separated list of domains',
        ),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ServiceQueryAPIEndpointSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpoint: t.procedure
    .input(type({ organizationId: 'string.uuid', serviceId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdState: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        command: type("'start' | 'stop' | 'awake'").describe(
          "Command to change the state: 'start', 'stop', 'awake'.",
        ),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ServiceSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdScaling: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        'minTotalMemoryGb?': type('number >= 24 & number <= 1068 & number % 12').describe(
          "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `minReplicaMemoryGb` instead. Minimum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and greater than or equal to 24. Always absent for horizontal-autoscaling services (replica count is variable).",
        ),
        'maxTotalMemoryGb?': type('number >= 24 & number <= 1068 & number % 12').describe(
          "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `maxReplicaMemoryGb` instead. Maximum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and lower than or equal to 360 for non paid services or 1068 for paid services. Always absent for horizontal-autoscaling services (replica count is variable).",
        ),
        'numReplicas?': type('number.integer >= 1 & number.integer <= 50').describe(
          "Number of replicas for the service. The number of replicas must be between 1 and 50. Further restrictions may apply based on your organization's tier and its per-warehouse replica limit. It defaults to 1 for the BASIC tier and 3 for the SCALE and ENTERPRISE tiers.",
        ),
        'idleScaling?': type('boolean').describe(
          'When set to true the service is allowed to scale down to zero when idle. True by default.',
        ),
        'idleTimeoutMinutes?': type('number').describe(
          'Set minimum idling timeout (in minutes). Must be >= 5 minutes.',
        ),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ServiceSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdReplicaScaling: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        'minReplicaMemoryGb?': type('number >= 8 & number <= 356 & number % 4').describe(
          "Minimum auto-scaling memory in Gb for a single replica. Available only for 'production' services. Must be a multiple of 4 and greater than or equal to 8. A range in vertical autoscaling; equal to maxReplicaMemoryGb in horizontal.",
        ),
        'maxReplicaMemoryGb?': type('number >= 8 & number <= 356 & number % 4').describe(
          "Maximum auto-scaling memory in Gb for a single replica. Available only for 'production' services. Must be a multiple of 4 and lower than or equal to 120 for non paid services or 356 for paid services. A range in vertical autoscaling; equal to minReplicaMemoryGb in horizontal.",
        ),
        'autoscalingMode?': type("'vertical' | 'horizontal'").describe(
          'Target autoscaling mode. Omit to keep the service on its current mode. "vertical" runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory (minReplicaMemoryGb equal to maxReplicaMemoryGb). Switching to horizontal requires the feature to be enabled for the organization.',
        ),
        'numReplicas?': type('number.integer >= 1 & number.integer <= 50').describe(
          'Fixed replica count for vertical autoscaling (autoscalingMode "vertical"). Mutually exclusive with minReplicas/maxReplicas. When switching to vertical (autoscalingMode "vertical") with numReplicas and no memory, the service\'s stored baseline per-replica memory is kept as the new vertical range.',
        ),
        'minReplicas?': type('number.integer >= 1 & number.integer <= 50').describe(
          'Minimum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with maxReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the service, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
        ),
        'maxReplicas?': type('number.integer >= 1 & number.integer <= 50').describe(
          'Maximum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with minReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the service, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
        ),
        'idleScaling?': type('boolean').describe(
          'When set to true the service is allowed to scale down to zero when idle. True by default.',
        ),
        'idleTimeoutMinutes?': type('number').describe(
          'Set minimum idling timeout (in minutes). Must be >= 5 minutes.',
        ),
        'profile?': type('string').describe(
          "Custom instance profile. Omit to leave the current profile unchanged. Profiles other than v1-default and v2-default are only available for ENTERPRISE and BYOC organization tiers. Standard values: 'v1-default', 'v2-default', 'v1-highmem-xs', 'v1-highmem-s', 'v1-highmem-m', 'v1-highmem-l', 'v1-highmem-xl'. A BYOC profile (e.g. 'v1-standard-byoc-16') is a pin: minReplicaMemoryGb and maxReplicaMemoryGb must both be sent and equal that profile's memory size, and a memory range cannot be combined with it. To move a pinned BYOC service to a memory range, send the range without a profile, or with 'v1-default'. A non-BYOC custom profile other than v2-default cannot be combined with a memory change; send the profile alone to change only the name. The profile cannot switch a service between Gen 1 and Gen 2 hardware (to or from 'v2-default'): the request is rejected with a 400 error; contact support to move it. While a schedule entry is active the new profile is stored on the schedule base config and the running service keeps the entry profile until the window ends. Use the serviceProfiles endpoint to list the profiles available to the organization.",
        ),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ServiceScalingPatchResponseSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdPassword: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        'newPasswordHash?': type('string').describe(
          'Optional password hash. Used to avoid password transmission over network. If not provided a new password is generated and is provided in the response. Otherwise this hash is used. Algorithm: echo -n "yourpassword" | sha256sum | tr -d \'-\' | xxd -r -p | base64',
        ),
        'newDoubleSha1Hash?': type('string').describe(
          "Optional double SHA1 password hash for MySQL protocol. If newPasswordHash is not provided this key will be ignored and the generated password will be used. Algorithm: echo -n \"yourpassword\" | sha1sum | tr -d '-' | xxd -r -p | sha1sum | tr -d '-'",
        ),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ServicePasswordPatchResponseSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpoint: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        id: type('string').describe('Private endpoint identifier'),
        'description?': type('string').describe('Description of private endpoint'),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': InstancePrivateEndpointSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdPrometheus: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        'filtered_metrics?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdScalingSchedule: t.procedure
    .input(type({ organizationId: 'string.uuid', serviceId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ScalingScheduleSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdScalingSchedule: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        entries: type(ScalingScheduleEntryRequestSchema)
          .array()
          .describe('List of schedule entries. Pass an empty array to clear the schedule.'),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ScalingScheduleSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdScalingSchedule: t.procedure
    .input(type({ organizationId: 'string.uuid', serviceId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindow: t.procedure
    .input(type({ organizationId: 'string.uuid', serviceId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': UpgradeWindowSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindow: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        weekday: type('number.integer >= 0 & number.integer <= 6').describe(
          'Day of the week the upgrade window starts. 0 = Sunday, 1 = Monday, …, 6 = Saturday.',
        ),
        startHourUtc: type('0 | 6 | 12 | 18').describe(
          'UTC hour when the upgrade window starts. Must be one of 0, 6, 12, or 18. The upgrade window currently lasts 6 hours from this start time.',
        ),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': UpgradeWindowSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindow: t.procedure
    .input(type({ organizationId: 'string.uuid', serviceId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdJwtProviders: t.procedure
    .input(type({ organizationId: 'string.uuid', serviceId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(JwtProviderSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdJwtProviders: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        name: type('string')
          .and(/^[a-z0-9-]{1,59}$/)
          .narrow((data, ctx) => [...data].length <= 59 || ctx.mustBe('at most 59 characters'))
          .describe(
            'Name of the JWT provider, unique within the service. Lowercase letters, digits and hyphens, at most 59 characters. Cannot be one of, or start with one of followed by a hyphen: `cloud`, `clickhouse`, `ch`, `internal`, `system`, `default`.',
          ),
        issuer: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Expected `iss` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
          ),
        audience: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Expected `aud` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
          ),
        jwksUrl: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Public `https://` URL of the JSON Web Key Set used to verify token signatures, at most 256 characters. The key set must contain at least one supported signing key: RS256 (RSA), or on ClickHouse 26.8 and later also ES256, ES384 or ES512 (EC); it is fetched and validated when the provider is created or updated.',
          ),
        'rolesClaim?': type('string').describe(
          'Name of the token claim that lists the ClickHouse roles to grant the user. Printable ASCII without whitespace, at most 256 characters, and not a registered JWT claim (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`). Omit to configure no roles claim.',
        ),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': JwtProviderSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderName: t.procedure
    .input(
      type({ organizationId: 'string.uuid', serviceId: 'string.uuid', jwtProviderName: 'string' }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': JwtProviderSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderName: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        jwtProviderName: 'string',
        issuer: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Expected `iss` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
          ),
        audience: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Expected `aud` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
          ),
        jwksUrl: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Public `https://` URL of the JSON Web Key Set used to verify token signatures, at most 256 characters. The key set must contain at least one supported signing key: RS256 (RSA), or on ClickHouse 26.8 and later also ES256, ES384 or ES512 (EC); it is fetched and validated when the provider is created or updated.',
          ),
        'rolesClaim?': type('string').describe(
          'Name of the token claim that lists the ClickHouse roles to grant the user. Printable ASCII without whitespace, at most 256 characters, and not a registered JWT claim (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`). The request replaces the whole provider configuration, so omitting this field removes an existing roles claim.',
        ),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': JwtProviderSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderName: t.procedure
    .input(
      type({ organizationId: 'string.uuid', serviceId: 'string.uuid', jwtProviderName: 'string' }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettings: t.procedure
    .input(type({ organizationId: 'string.uuid', serviceId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ServiceClickhouseSettingsListSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettings: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        settings: ServiceClickhouseSettingsMapSchema,
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ServiceClickhouseSettingsPatchResponseSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchema: t.procedure
    .input(type({ organizationId: 'string.uuid', serviceId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ServiceClickhouseSettingsSchemaSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingName: t.procedure
    .input(type({ organizationId: 'string.uuid', serviceId: 'string.uuid', settingName: 'string' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ServiceClickhouseSettingSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingName: t.procedure
    .input(type({ organizationId: 'string.uuid', serviceId: 'string.uuid', settingName: 'string' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ServiceClickhouseSettingDeleteResponseSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdBackups: t.procedure
    .input(type({ organizationId: 'string.uuid', serviceId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(BackupSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupId: t.procedure
    .input(
      type({ organizationId: 'string.uuid', serviceId: 'string.uuid', backupId: 'string.uuid' }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': BackupSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdSnapshots: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        'limit?': 'number.integer >= 1',
        'cursor?': 'string',
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(SnapshotSchema).array(),
        'limit?': type('number.integer').describe(
          'Maximum number of results returned in this page.',
        ),
        'totalCount?': type('number.integer | null').describe(
          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
        ),
        'nextCursor?': type('string | null').describe(
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotId: t.procedure
    .input(
      type({ organizationId: 'string.uuid', serviceId: 'string.uuid', snapshotId: 'string.uuid' }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': SnapshotSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdBackupConfiguration: t.procedure
    .input(type({ organizationId: 'string.uuid', serviceId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': BackupConfigurationSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdBackupConfiguration: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        'backupPeriodInHours?': type('number | null').describe(
          'The interval in hours between each backup.',
        ),
        'backupRetentionPeriodInHours?': type('number | null').describe(
          'The minimum duration in hours for which the backups are available. Must be a whole number of days between 24 (1 day) and 1080 (45 days) — i.e. a multiple of 24.',
        ),
        'backupStartTime?': type('string | null').describe(
          'The time in HH:MM format for the backups to be performed (evaluated in UTC timezone). When defined the backup period resets to every 24 hours.',
        ),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': BackupConfigurationSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfiguration: t.procedure
    .input(type({ organizationId: 'string.uuid', serviceId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': SnapshotConfigurationSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfiguration: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        'enabled?': type('boolean').describe(
          'Whether scheduled snapshots are enabled for the service.',
        ),
        'gap?': type('number').describe(
          'Interval between snapshots, in minutes. One of 10, 20, 30, 60. Validated when an enabled configuration is saved; stored values are not re-validated on read.',
        ),
        'timeFrame?': type('number').describe(
          'Retention window the snapshots cover, in minutes. A whole number of days (a multiple of 1440), at least 1440; timeFrame / gap must not exceed 300 snapshots. Validated when an enabled configuration is saved; stored values are not re-validated on read.',
        ),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': SnapshotConfigurationSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRouting: t.procedure
    .input(type({ organizationId: 'string.uuid', serviceId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ReplicaAwareRoutingSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRouting: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        'httpEnabled?': type('boolean').describe(
          'Whether replica aware routing is enabled for HTTP connections. Omit to leave unchanged.',
        ),
        'nativeEnabled?': type('boolean').describe(
          'Whether replica aware routing is enabled for native protocol connections. Omit to leave unchanged.',
        ),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ReplicaAwareRoutingSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdBackupBucket: t.procedure
    .input(type({ organizationId: 'string.uuid', serviceId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': BackupBucketSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdBackupBucket: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        body: BackupBucketPostRequestSchema,
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': BackupBucketSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdBackupBucket: t.procedure
    .input(type({ organizationId: 'string.uuid', serviceId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdBackupBucket: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        body: BackupBucketPatchRequestSchema,
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': BackupBucketSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdKeys: t.procedure
    .input(
      type({ organizationId: 'string.uuid', 'limit?': 'number.integer >= 1', 'cursor?': 'string' }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(ApiKeySchema).array(),
        'limit?': type('number.integer').describe(
          'Maximum number of results returned in this page.',
        ),
        'totalCount?': type('number.integer | null').describe(
          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
        ),
        'nextCursor?': type('string | null').describe(
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdKeys: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        name: type('string').describe('Name of the key.'),
        'expireAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Timestamp the key expires. If not present, `null` or is empty the key never expires. ISO-8601.',
          ),
        'state?': type("'enabled' | 'disabled'").describe(
          "Initial state of the key: 'enabled', 'disabled'. If not provided the new key will be 'enabled'.",
        ),
        'hashData?': ApiKeyHashDataSchema,
        'roles?': type("'admin' | 'developer' | 'query_endpoints'")
          .array()
          .describe(
            'DEPRECATED. Use `assignedRoleIds` instead. List of roles assigned to the key. Contains at least 1 element.',
          ),
        'assignedRoleIds?': type('string.uuid[]').describe(
          'Array of role UUIDs to assign to the API key',
        ),
        'ipAccessList?': type(IpAccessListEntrySchema)
          .array()
          .describe('List of IP addresses allowed to access the API using this key'),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ApiKeyPostResponseSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdKeysKeyId: t.procedure
    .input(type({ organizationId: 'string.uuid', keyId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ApiKeySchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdKeysKeyId: t.procedure
    .input(type({ organizationId: 'string.uuid', keyId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdKeysKeyId: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        keyId: 'string.uuid',
        'name?': type('string').describe('Name of the key'),
        'roles?': type("'admin' | 'developer' | 'query_endpoints'")
          .array()
          .describe(
            'DEPRECATED. Use `assignedRoleIds` instead. List of roles assigned to the key.',
          ),
        'assignedRoleIds?': type('string.uuid[]').describe(
          'Array of role UUIDs to assign to the API key',
        ),
        'expireAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Timestamp the key expires. If `null` or is empty the key never expires. ISO-8601.',
          ),
        'state?': type("'enabled' | 'disabled'").describe(
          "State of the key: 'enabled', 'disabled'.",
        ),
        'ipAccessList?': type(IpAccessListEntrySchema)
          .array()
          .describe('List of IP addresses allowed to access the API using this key'),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ApiKeySchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdMembers: t.procedure
    .input(type({ organizationId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(MemberSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdMembersUserId: t.procedure
    .input(type({ organizationId: 'string.uuid', userId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': MemberSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdMembersUserId: t.procedure
    .input(type({ organizationId: 'string.uuid', userId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdMembersUserId: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        userId: 'string.uuid',
        'role?': type("'admin' | 'developer'").describe(
          'DEPRECATED. Use `assignedRoleIds` instead. Role of the member in the organization.',
        ),
        'assignedRoleIds?': type('string[]').describe('List of role IDs to assign to the member'),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': MemberSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdInvitations: t.procedure
    .input(type({ organizationId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(InvitationSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdInvitations: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        email: type('string.email').describe(
          'Email of the invited user. Only a user with this email can join using the invitation. The email is stored in a lowercase form.',
        ),
        'role?': type("'admin' | 'developer'").describe(
          'DEPRECATED. Use `assignedRoleIds` instead. Role to assign to the invited user in the organization.',
        ),
        'assignedRoleIds?': type('string[]').describe(
          'List of role IDs to assign to the invited user when they accept the invitation',
        ),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': InvitationSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdInvitationsInvitationId: t.procedure
    .input(type({ organizationId: 'string.uuid', invitationId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': InvitationSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdInvitationsInvitationId: t.procedure
    .input(type({ organizationId: 'string.uuid', invitationId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdActivities: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        'from_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(ActivitySchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdActivitiesActivityId: t.procedure
    .input(type({ organizationId: 'string.uuid', activityId: 'string' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ActivitySchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdNotifications: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        'limit?': 'number.integer >= 1 & number.integer <= 250',
        'cursor?': 'string',
        'severity?': 'string',
        'type?': 'string',
        'resource_id?': 'string',
        'resource_type?': 'string',
        'from_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(NotificationSchema).array(),
        'limit?': type('number.integer').describe(
          'Maximum number of results returned in this page.',
        ),
        'nextCursor?': type('string | null').describe(
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdNotificationTypes: t.procedure
    .input(type({ organizationId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(NotificationTypeSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdMembersUserIdNotificationSettings: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        userId: 'string.uuid',
        'limit?': 'number.integer >= 1 & number.integer <= 250',
        'cursor?': 'string',
        'type?': 'string',
        'resource_id?': 'string',
        'resource_type?': 'string',
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(NotificationSettingSchema).array(),
        'limit?': type('number.integer').describe(
          'Maximum number of results returned in this page.',
        ),
        'nextCursor?': type('string | null').describe(
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdMembersUserIdNotificationSettings: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        userId: 'string.uuid',
        rules: type(type(NotificationSettingRuleSchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .describe('Rules to apply. Every rule is applied, in the order given.'),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': MemberNotificationSettingsPatchResponseSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdUsageCost: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        from_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter?': 'string[]',
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': UsageCostSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdInferenceUsageCost: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        from_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': InferenceUsageCostSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdActiveBalances: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ActiveBalancesSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdCreditBalances: t.procedure
    .input(type({ organizationId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': CreditBalancesSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipes: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        'limit?': 'number.integer >= 1',
        'cursor?': 'string',
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(ClickPipeSchema).array(),
        'limit?': type('number.integer').describe(
          'Maximum number of results returned in this page.',
        ),
        'totalCount?': type('number.integer | null').describe(
          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
        ),
        'nextCursor?': type('string | null').describe(
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickpipes: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        name: type('string').describe('Name of the ClickPipe.'),
        source: ClickPipePostSourceSchema,
        destination: ClickPipeMutateDestinationSchema,
        'fieldMappings?': type(ClickPipeFieldMappingSchema)
          .array()
          .describe(
            'Field mappings of the ClickPipe. Note that all destination columns must be included in the mappings.',
          ),
        'scaling?': ClickPipeScalingSchema,
        'settings?': ClickPipeSettingsPutRequestSchema,
        'startPaused?': type('boolean').describe(
          'Create the ClickPipe in the Stopped state instead of starting ingestion immediately. Start it later with the state endpoint. Not supported for database ClickPipes.',
        ),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickPipeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesContext: t.procedure
    .input(type({ organizationId: 'string.uuid', serviceId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickPipesServiceContextSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeId: t.procedure
    .input(
      type({ organizationId: 'string.uuid', serviceId: 'string.uuid', clickPipeId: 'string.uuid' }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickPipeSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeId: t.procedure
    .input(
      type({ organizationId: 'string.uuid', serviceId: 'string.uuid', clickPipeId: 'string.uuid' }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeId: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickPipeId: 'string.uuid',
        'name?': type('string').describe('Name of the ClickPipe.'),
        'source?': ClickPipePatchSourceSchema,
        'destination?': ClickPipePatchDestinationSchema,
        'fieldMappings?': type(ClickPipeFieldMappingSchema)
          .array()
          .describe(
            'Field mappings of the ClickPipe. This will not update the table schema, only the ClickPipe configuration.',
          ),
        'settings?': ClickPipeSettingsPutRequestSchema,
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickPipeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettings: t.procedure
    .input(
      type({ organizationId: 'string.uuid', serviceId: 'string.uuid', clickPipeId: 'string.uuid' }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickPipeSettingsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettings: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickPipeId: 'string.uuid',
        'streaming_max_insert_wait_ms?': type(
          'number.integer >= 500 & number.integer <= 60000',
        ).describe(
          'Streaming max insert wait time. Configures the max wait period before inserting data into the ClickHouse.',
        ),
        'object_storage_concurrency?': type('number.integer >= 1 & number.integer <= 35').describe(
          'Object storage concurrency. Number of concurrent file processing threads',
        ),
        'object_storage_polling_interval_ms?': type(
          'number.integer >= 100 & number.integer <= 3600000',
        ).describe(
          'Object storage polling interval. Configures the refresh interval for querying continuous ingest for new object storage data',
        ),
        'object_storage_max_insert_bytes?': type(
          'number.integer >= 524288000 & number.integer <= 10737418240',
        ).describe('Max insert bytes. Number of bytes to process in a single insert batch'),
        'object_storage_max_file_count?': type(
          'number.integer >= 1 & number.integer <= 10000',
        ).describe('Max file count. Maximum number of files to process in a single insert batch'),
        'object_storage_max_file_size?': type(
          'number.integer >= 1048576 & number.integer <= 536870912000',
        ).describe(
          'Max file size. Files larger than this are skipped and not retried. Can only lower the limit. Private preview. Contact support to enable it for your organization.',
        ),
        'clickhouse_max_threads?': type('number.integer >= 0 & number.integer <= 64').describe(
          'Max threads. Maximum number of concurrent threads for file processing',
        ),
        'clickhouse_max_insert_threads?': type(
          'number.integer >= 0 & number.integer <= 16',
        ).describe('Max insert threads. Maximum number of concurrent insert threads'),
        'clickhouse_min_insert_block_size_bytes?': type(
          'number.integer >= 0 & number.integer <= 10737418240',
        ).describe('Min insert block size bytes. Minimum size of data block for insert (in bytes)'),
        'clickhouse_max_download_threads?': type(
          'number.integer >= 0 & number.integer <= 32',
        ).describe('Max download threads. Maximum number of concurrent download threads'),
        'clickhouse_parallel_distributed_insert_select?': type(
          'number.integer >= 0 & number.integer <= 2',
        ).describe(
          'Parallel distributed insert select. Only applies when object_storage_use_cluster_function is enabled. When disabled, this setting is ignored and the effective value is 0.',
        ),
        'kafka_read_committed?': type('boolean').describe(
          'Kafka Read Committed. Whether Kafka consumers read only committed messages',
        ),
        'object_storage_use_cluster_function?': type('boolean').describe(
          'use cluster function. Whether to use ClickHouse cluster function for distributed processing',
        ),
        'clickhouse_parallel_view_processing?': type('boolean').describe(
          'parallel view processing. Whether to enable pushing to attached views concurrently instead of sequentially',
        ),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickPipeSettingsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickpipesSchemaDiscovery: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        source: ClickPipeSchemaDiscoverySourceSchema,
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickPipeSchemaDiscoveryResponseSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdScaling: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickPipeId: 'string.uuid',
        'replicas?': type('number.integer >= 1 & number.integer <= 40').describe(
          'Number of replicas to scale to. Use to scale Kafka pipes.',
        ),
        'concurrency?': type('number.integer >= 0 & number.integer <= 34').describe(
          'Number of concurrency to scale to. Use to scale S3 pipes.',
        ),
        'replicaCpuMillicores?': type('number.integer >= 125 & number.integer <= 2000').describe(
          'CPU in millicores for each replica. Use to scale streaming pipes.',
        ),
        'replicaMemoryGb?': type('number >= 0.5 & number <= 8').describe(
          'Memory in GB for each replica. Use to scale streaming pipes.',
        ),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickPipeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdState: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickPipeId: 'string.uuid',
        command: type("'start' | 'stop' | 'resync'").describe(
          "Command to change the state: 'start', 'stop', 'resync'.",
        ),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickPipeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScaling: t.procedure
    .input(type({ organizationId: 'string.uuid', serviceId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickPipesCdcScalingSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScaling: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        'replicaCpuMillicores?': type(
          'number.integer >= 1000 & number.integer <= 32000 & number.integer % 1000',
        ).describe('CPU in millicores for DB ClickPipes.'),
        'replicaMemoryGb?': type('number >= 4 & number <= 128 & number % 4').describe(
          'Memory in GiB for DB ClickPipes. Must be 4× the CPU core count.',
        ),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickPipesCdcScalingSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboards: t.procedure
    .input(type({ organizationId: 'string.uuid', serviceId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(ClickStackDashboardResponseSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboards: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        name: type('string').describe('Dashboard name.'),
        tiles: type(ClickStackTileInputSchema)
          .array()
          .describe('List of tiles/charts to include in the dashboard.'),
        'tags?': type('string[]').describe('Tags for organizing and filtering dashboards.'),
        'filters?': type(ClickStackFilterInputSchema)
          .array()
          .describe(
            'Dropdown filters added to the dashboard. Each one broadcasts its selected value as a condition, acts as a variable which can be referenced in tile queries, or both.',
          ),
        'savedQuery?': type('string | null').describe(
          'Optional default dashboard query to persist on the dashboard.',
        ),
        'savedQueryLanguage?': type("'sql' | 'lucene' | null").describe(
          'Query language used by savedQuery.',
        ),
        'savedFilterValues?': type(ClickStackSavedFilterValueSchema)
          .array()
          .describe('Optional default dashboard filter values to persist on the dashboard.'),
        'containers?': type(ClickStackDashboardContainerSchema)
          .array()
          .describe(
            'Optional grouping containers. Each tile may join a container via tile.containerId, and a tab inside it via tile.tabId.',
          ),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackDashboardResponseSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardId:
    t.procedure
      .input(
        type({
          organizationId: 'string.uuid',
          serviceId: 'string.uuid',
          clickStackDashboardId: 'string',
        }),
      )
      .output(
        type({
          'status?': type('number').describe('HTTP status code.'),
          'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
          'result?': ClickStackDashboardResponseSchema,
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardId:
    t.procedure
      .input(
        type({
          organizationId: 'string.uuid',
          serviceId: 'string.uuid',
          clickStackDashboardId: 'string',
          name: type('string').describe('Dashboard name.'),
          tiles: type(ClickStackTileInputSchema)
            .array()
            .describe(
              'Full list of tiles for the dashboard. Existing tiles are matched by ID; tiles with an ID that does not match an existing tile will be assigned a new generated ID.',
            ),
          'tags?': type('string[]').describe('Tags for organizing and filtering dashboards.'),
          'filters?': type(ClickStackFilterSchema)
            .array()
            .describe(
              'Dropdown filters added to the dashboard. Each one broadcasts its selected value as a condition, acts as a variable which can be referenced in tile queries, or both.',
            ),
          'savedQuery?': type('string | null').describe(
            'Optional default dashboard query to persist on the dashboard.',
          ),
          'savedQueryLanguage?': type("'sql' | 'lucene' | null").describe(
            'Query language used by savedQuery.',
          ),
          'savedFilterValues?': type(ClickStackSavedFilterValueSchema)
            .array()
            .describe('Optional default dashboard filter values to persist on the dashboard.'),
          'containers?': type(ClickStackDashboardContainerSchema)
            .array()
            .describe(
              'Optional grouping containers. Each tile may join a container via tile.containerId, and a tab inside it via tile.tabId.',
            ),
        }),
      )
      .output(
        type({
          'status?': type('number').describe('HTTP status code.'),
          'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
          'result?': ClickStackDashboardResponseSchema,
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardId:
    t.procedure
      .input(
        type({
          organizationId: 'string.uuid',
          serviceId: 'string.uuid',
          clickStackDashboardId: 'string',
        }),
      )
      .output(
        type({
          'status?': type('number').describe('HTTP status code.'),
          'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsValidate: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        name: type('string').describe('Dashboard name.'),
        tiles: type(ClickStackTileInputSchema)
          .array()
          .describe('List of tiles/charts to include in the dashboard.'),
        'tags?': type('string[]').describe('Tags for organizing and filtering dashboards.'),
        'filters?': type(ClickStackFilterInputSchema)
          .array()
          .describe(
            'Dropdown filters added to the dashboard. Each one broadcasts its selected value as a condition, acts as a variable which can be referenced in tile queries, or both.',
          ),
        'savedQuery?': type('string | null').describe(
          'Optional default dashboard query to persist on the dashboard.',
        ),
        'savedQueryLanguage?': type("'sql' | 'lucene' | null").describe(
          'Query language used by savedQuery.',
        ),
        'savedFilterValues?': type(ClickStackSavedFilterValueSchema)
          .array()
          .describe('Optional default dashboard filter values to persist on the dashboard.'),
        'containers?': type(ClickStackDashboardContainerSchema)
          .array()
          .describe(
            'Optional grouping containers. Each tile may join a container via tile.containerId, and a tab inside it via tile.tabId.',
          ),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackValidateDashboardResponseSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlerts: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'tag?': type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
            ),
          ).array(),
        ).and(type('unknown[] <= 50')),
        'search?': type('string').narrow(
          (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
        ),
        'source?': type("'saved_search' | 'tile' | 'inline'").array(),
        'state?': type("'ALERT' | 'OK' | 'INSUFFICIENT_DATA' | 'DISABLED' | 'PENDING'").array(),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(ClickStackAlertResponseSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackAlerts: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        'dashboardId?': type('string | null').describe('Dashboard ID for tile-based alerts.'),
        'tileId?': type('string | null').describe(
          'Tile ID for tile-based alerts. Must be a line, stacked bar, or number type tile.',
        ),
        'savedSearchId?': type('string | null').describe(
          'Saved search ID for saved_search alerts.',
        ),
        'groupBy?': type('string | null').describe('Group-by key for saved search alerts.'),
        'chartConfig?': ClickStackAlertChartConfigSchema,
        threshold: type('number').describe(
          'Threshold value for triggering the alert. For between and not_between threshold types, this is the lower bound.',
        ),
        'thresholdMax?': type('number | null').describe(
          'Upper bound for between and not_between threshold types. Required when thresholdType is between or not_between, must be >= threshold.',
        ),
        interval: type("'30s' | '1m' | '5m' | '15m' | '30m' | '1h' | '6h' | '12h' | '1d'").describe(
          'Evaluation interval for the alert. `30s` requires the 30s alert interval feature to be enabled for your team. Anomaly alerts (detectionMode "anomaly") support only `5m`, `15m`, `30m`, and `1h`; other intervals are rejected with 400.',
        ),
        'scheduleOffsetMinutes?': type('number.integer | null').describe(
          'Offset from the interval boundary in minutes. For example, 2 with a 5m interval evaluates windows at :02, :07, :12, etc. (UTC).',
        ),
        'scheduleStartAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Absolute UTC start time anchor. Alert windows start from this timestamp and repeat every interval.',
          ),
        'source?': type("'saved_search' | 'tile' | 'inline'").describe(
          'Alert source type (tile-based or saved search).',
        ),
        thresholdType: type(
          "'above' | 'below' | 'above_exclusive' | 'below_or_equal' | 'equal' | 'not_equal' | 'between' | 'not_between'",
        ).describe('Threshold comparison direction.'),
        'channel?': ClickStackAlertChannelSchema,
        'channels?': ClickStackAlertChannelsSchema,
        'name?': type('string | null').describe(
          'Alert name template (Handlebars), rendered as the notification title. When omitted, a default title is generated from the display name, value and threshold.',
        ),
        'displayName?': type('string | null').describe(
          'Display name shown in the alerts list and in notification titles. Defaults to the name of the referenced saved search, dashboard tile, or inline chart when omitted or null.',
        ),
        'tags?': type('string[]').describe(
          'Tags for the alert. Defaults to the tags of the referenced saved search or dashboard when omitted or null; inline alerts have no parent to inherit from and default to an empty list.',
        ),
        'message?': type('string | null').describe('Alert message template.'),
        'note?': type('string | null').describe(
          'Freeform note for the alert. Supports markdown formatting.',
        ),
        'numConsecutiveWindows?': type('number.integer | null').describe(
          'Fire the alert only after its condition has been met for this many consecutive evaluation windows. While the condition is met but fewer than this many consecutive windows have violated, the alert is in the PENDING state.',
        ),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackAlertResponseSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackSources: t.procedure
    .input(type({ organizationId: 'string.uuid', serviceId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(ClickStackSourceSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackSources: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        body: ClickStackSourceSchema,
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackSourceSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceId: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackSourceId: 'string',
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackSourceSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceId: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackSourceId: 'string',
        body: ClickStackSourceSchema,
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackSourceSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceId:
    t.procedure
      .input(
        type({
          organizationId: 'string.uuid',
          serviceId: 'string.uuid',
          clickStackSourceId: 'string',
        }),
      )
      .output(
        type({
          'status?': type('number').describe('HTTP status code.'),
          'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertId: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackAlertId: 'string',
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackAlertResponseSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertId: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackAlertId: 'string',
        'dashboardId?': type('string | null').describe('Dashboard ID for tile-based alerts.'),
        'tileId?': type('string | null').describe(
          'Tile ID for tile-based alerts. Must be a line, stacked bar, or number type tile.',
        ),
        'savedSearchId?': type('string | null').describe(
          'Saved search ID for saved_search alerts.',
        ),
        'groupBy?': type('string | null').describe('Group-by key for saved search alerts.'),
        'chartConfig?': ClickStackAlertChartConfigSchema,
        threshold: type('number').describe(
          'Threshold value for triggering the alert. For between and not_between threshold types, this is the lower bound.',
        ),
        'thresholdMax?': type('number | null').describe(
          'Upper bound for between and not_between threshold types. Required when thresholdType is between or not_between, must be >= threshold.',
        ),
        interval: type("'30s' | '1m' | '5m' | '15m' | '30m' | '1h' | '6h' | '12h' | '1d'").describe(
          'Evaluation interval for the alert. `30s` requires the 30s alert interval feature to be enabled for your team. Anomaly alerts (detectionMode "anomaly") support only `5m`, `15m`, `30m`, and `1h`; other intervals are rejected with 400.',
        ),
        'scheduleOffsetMinutes?': type('number.integer | null').describe(
          'Offset from the interval boundary in minutes. For example, 2 with a 5m interval evaluates windows at :02, :07, :12, etc. (UTC).',
        ),
        'scheduleStartAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Absolute UTC start time anchor. Alert windows start from this timestamp and repeat every interval.',
          ),
        'source?': type("'saved_search' | 'tile' | 'inline'").describe(
          'Alert source type (tile-based or saved search).',
        ),
        thresholdType: type(
          "'above' | 'below' | 'above_exclusive' | 'below_or_equal' | 'equal' | 'not_equal' | 'between' | 'not_between'",
        ).describe('Threshold comparison direction.'),
        'channel?': ClickStackAlertChannelSchema,
        'channels?': ClickStackAlertChannelsSchema,
        'name?': type('string | null').describe(
          'Alert name template (Handlebars), rendered as the notification title. When omitted, a default title is generated from the display name, value and threshold.',
        ),
        'displayName?': type('string | null').describe(
          'Display name shown in the alerts list and in notification titles. Defaults to the name of the referenced saved search, dashboard tile, or inline chart when omitted or null.',
        ),
        'tags?': type('string[]').describe(
          'Tags for the alert. Defaults to the tags of the referenced saved search or dashboard when omitted or null; inline alerts have no parent to inherit from and default to an empty list.',
        ),
        'message?': type('string | null').describe('Alert message template.'),
        'note?': type('string | null').describe(
          'Freeform note for the alert. Supports markdown formatting.',
        ),
        'numConsecutiveWindows?': type('number.integer | null').describe(
          'Fire the alert only after its condition has been met for this many consecutive evaluation windows. While the condition is met but fewer than this many consecutive windows have violated, the alert is in the PENDING state.',
        ),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackAlertResponseSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertId: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackAlertId: 'string',
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilenced:
    t.procedure
      .input(
        type({
          organizationId: 'string.uuid',
          serviceId: 'string.uuid',
          clickStackAlertId: 'string',
          mutedUntil: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('ISO 8601 timestamp, in the future, until which the alert is silenced.'),
        }),
      )
      .output(
        type({
          'status?': type('number').describe('HTTP status code.'),
          'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
          'result?': ClickStackAlertResponseSchema,
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilenced:
    t.procedure
      .input(
        type({
          organizationId: 'string.uuid',
          serviceId: 'string.uuid',
          clickStackAlertId: 'string',
        }),
      )
      .output(
        type({
          'status?': type('number').describe('HTTP status code.'),
          'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooks: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(ClickStackWebhookSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooks: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        name: type('string').describe('Webhook name. Must be unique per service within the team.'),
        service: type("'slack' | 'incidentio' | 'generic'").describe('Webhook service type.'),
        url: type('string').describe('Webhook destination URL.'),
        'description?': type('string').describe('Webhook description, shown in the UI.'),
        'body?': type('string').describe(
          'Optional Handlebars request body template. Only for generic/incidentio; rejected for slack. Rejected with a 400 if it does not compile or calls a helper other than `eq` and the Handlebars built-ins.',
        ),
        'headers?': ClickStackWebhookInputHeadersSchema,
        'queryParams?': ClickStackWebhookInputQueryParamsSchema,
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackWebhookSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksValidate: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        name: type('string').describe('Webhook name. Must be unique per service within the team.'),
        service: type("'slack' | 'incidentio' | 'generic'").describe('Webhook service type.'),
        url: type('string').describe('Webhook destination URL.'),
        'description?': type('string').describe('Webhook description, shown in the UI.'),
        'body?': type('string').describe(
          'Optional Handlebars request body template. Only for generic/incidentio; rejected for slack. Rejected with a 400 if it does not compile or calls a helper other than `eq` and the Handlebars built-ins.',
        ),
        'headers?': ClickStackWebhookInputHeadersSchema,
        'queryParams?': ClickStackWebhookInputQueryParamsSchema,
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackValidateWebhookResponseSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookId:
    t.procedure
      .input(
        type({
          organizationId: 'string.uuid',
          serviceId: 'string.uuid',
          clickStackWebhookId: 'string',
          name: type('string').describe(
            'Webhook name. Must be unique per service within the team.',
          ),
          service: type("'slack' | 'incidentio' | 'generic'").describe('Webhook service type.'),
          url: type('string').describe('Webhook destination URL.'),
          'description?': type('string').describe('Webhook description, shown in the UI.'),
          'body?': type('string').describe(
            'Optional Handlebars request body template. Only for generic/incidentio; rejected for slack. Rejected with a 400 if it does not compile or calls a helper other than `eq` and the Handlebars built-ins.',
          ),
          'headers?': ClickStackWebhookInputHeadersSchema,
          'queryParams?': ClickStackWebhookInputQueryParamsSchema,
        }),
      )
      .output(
        type({
          'status?': type('number').describe('HTTP status code.'),
          'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
          'result?': ClickStackWebhookSchema,
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookId:
    t.procedure
      .input(
        type({
          organizationId: 'string.uuid',
          serviceId: 'string.uuid',
          clickStackWebhookId: 'string',
        }),
      )
      .output(
        type({
          'status?': type('number').describe('HTTP status code.'),
          'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackRoles: t.procedure
    .input(type({ organizationId: 'string.uuid', serviceId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(ClickStackRoleSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackRoles: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        name: type('string').describe(
          'Role name. Must be unique within the team and not collide with a predefined role.',
        ),
        'description?': type('string').describe('Human-readable role description.'),
        permissions: type(ClickStackCASLPermissionSchema)
          .array()
          .describe('The CASL permissions to grant to the role.'),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackRoleSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleId: t.procedure
    .input(
      type({ organizationId: 'string.uuid', serviceId: 'string.uuid', clickStackRoleId: 'string' }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackRoleSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleId: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        clickStackRoleId: 'string',
        'name?': type('string').describe('New role name. Omit to leave the name unchanged.'),
        'description?': type('string').describe('New role description.'),
        permissions: type(ClickStackCASLPermissionSchema)
          .array()
          .describe('The replacement set of CASL permissions for the role.'),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackRoleSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleId: t.procedure
    .input(
      type({ organizationId: 'string.uuid', serviceId: 'string.uuid', clickStackRoleId: 'string' }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearches: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(ClickStackSavedSearchSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearches: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        name: type('string').describe('Display name for the saved search.'),
        sourceId: type('string').describe('ID of the source to query. Must belong to the team.'),
        'select?': type('string').describe(
          'Comma-separated list of column expressions to display. Empty uses the source default.',
        ),
        'where?': type('string').describe(
          'Row filter expression. The language is controlled by whereLanguage.',
        ),
        'whereLanguage?': type("'lucene' | 'sql'").describe('Language used for the where filter.'),
        'orderBy?': type('string').describe('ORDER BY expression. Empty uses the source default.'),
        'tags?': type('string[]').describe('Tags used to organize saved searches.'),
        'filters?': type(ClickStackSavedSearchFilterSchema)
          .array()
          .describe('Structured pinned filters applied to the search.'),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ClickStackSavedSearchSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchId:
    t.procedure
      .input(
        type({
          organizationId: 'string.uuid',
          serviceId: 'string.uuid',
          clickStackSavedSearchId: 'string',
        }),
      )
      .output(
        type({
          'status?': type('number').describe('HTTP status code.'),
          'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
          'result?': ClickStackSavedSearchSchema,
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchId:
    t.procedure
      .input(
        type({
          organizationId: 'string.uuid',
          serviceId: 'string.uuid',
          clickStackSavedSearchId: 'string',
          name: type('string').describe('Display name for the saved search.'),
          sourceId: type('string').describe('ID of the source to query. Must belong to the team.'),
          'select?': type('string').describe(
            'Comma-separated list of column expressions to display. Empty uses the source default.',
          ),
          'where?': type('string').describe(
            'Row filter expression. The language is controlled by whereLanguage.',
          ),
          'whereLanguage?': type("'lucene' | 'sql'").describe(
            'Language used for the where filter.',
          ),
          'orderBy?': type('string').describe(
            'ORDER BY expression. Empty uses the source default.',
          ),
          'tags?': type('string[]').describe('Tags used to organize saved searches.'),
          'filters?': type(ClickStackSavedSearchFilterSchema)
            .array()
            .describe('Structured pinned filters applied to the search.'),
        }),
      )
      .output(
        type({
          'status?': type('number').describe('HTTP status code.'),
          'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
          'result?': ClickStackSavedSearchSchema,
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchId:
    t.procedure
      .input(
        type({
          organizationId: 'string.uuid',
          serviceId: 'string.uuid',
          clickStackSavedSearchId: 'string',
        }),
      )
      .output(
        type({
          'status?': type('number').describe('HTTP status code.'),
          'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1OrganizationsOrganizationIdPostgres: t.procedure
    .input(type({ organizationId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(PostgresServiceListItemSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdPostgres: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        name: PgNamePropertySchema,
        provider: PgProviderSchema,
        region: PgRegionSchema,
        'postgresVersion?': PgVersionSchema,
        size: PgSizeSchema,
        'haType?': PgHaTypeSchema,
        'standbyCount?': PgStandbyCountSchema,
        'tags?': PgTagsSchema,
        'ipAccessList?': type(PostgresIpAccessListEntrySchema)
          .array()
          .describe(
            'IPv4 TCP access rules to apply when creating the service. Omit to allow all IPv4 and IPv6 addresses on Postgres (5432) and PgBouncer (6432). Provide an empty list to block public access. When provided, only these rules are allowed; include separate rules for each required port.',
          ),
        'pgConfig?': PgConfigSchema,
        'pgBouncerConfig?': PgBouncerConfigSchema,
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': PostgresServiceSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPrometheus: t.procedure
    .input(type({ organizationId: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresId: t.procedure
    .input(type({ organizationId: 'string.uuid', postgresId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': PostgresServiceSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdPostgresPostgresId: t.procedure
    .input(type({ organizationId: 'string.uuid', postgresId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdPostgresPostgresId: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        postgresId: 'string.uuid',
        'ipAccessList?': PostgresIpAccessListPatchSchema,
        'name?': PgNamePropertySchema,
        'size?': PgSizeSchema,
        'haType?': PgHaTypeSchema,
        'standbyCount?': PgStandbyCountSchema,
        'tags?': PgTagsSchema,
        'deletionProtection?': PgDeletionProtectionPropertySchema,
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': PostgresServiceSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificates: t.procedure
    .input(type({ organizationId: 'string.uuid', postgresId: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdPostgresPostgresIdRestoredService: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        postgresId: 'string.uuid',
        name: PgNamePropertySchema,
        restoreTarget: PgPitrRestoreTargetPropertySchema,
        'pgConfig?': PgConfigSchema,
        'pgBouncerConfig?': PgBouncerConfigSchema,
        'tags?': PgTagsSchema,
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': PostgresServiceSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdPostgresPostgresIdPassword: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        postgresId: 'string.uuid',
        'password?': PgPasswordSchema,
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': PostgresServicePasswordResourceSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdPostgresPostgresIdState: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        postgresId: 'string.uuid',
        'command?': type("'restart' | 'promote' | 'switchover'").describe(
          'Postgres status, which initiates a process.',
        ),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': PostgresServiceSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdPostgresPostgresIdReadReplica: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        postgresId: 'string.uuid',
        name: PgNamePropertySchema,
        'pgConfig?': PgConfigSchema,
        'pgBouncerConfig?': PgBouncerConfigSchema,
        'tags?': PgTagsSchema,
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': PostgresServiceSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdConfig: t.procedure
    .input(type({ organizationId: 'string.uuid', postgresId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': PostgresInstanceConfigSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdPostgresPostgresIdConfig: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        postgresId: 'string.uuid',
        pgConfig: PgConfigSchema,
        pgBouncerConfig: PgBouncerConfigSchema,
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': PostgresInstanceUpdateConfigResponseSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdPostgresPostgresIdConfig: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        postgresId: 'string.uuid',
        pgConfig: PgConfigSchema,
        pgBouncerConfig: PgBouncerConfigSchema,
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': PostgresInstanceUpdateConfigResponseSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdPrometheus: t.procedure
    .input(type({ organizationId: 'string.uuid', postgresId: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdMetrics: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        postgresId: 'string.uuid',
        from_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        to_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'bucket_size_seconds?': 'number.integer >= 1',
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': PostgresMetricsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint: t.procedure
    .input(type({ organizationId: 'string.uuid', postgresId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': PostgresPrivateEndpointSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        postgresId: 'string.uuid',
        'supportedRegions?': type('string[]')
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'AWS region IDs, other than the service region, from which VPC endpoints can connect, such as `us-west-2`. The service region is always supported and must not be listed. Requires cross-region private endpoints to be enabled for the organization.',
          ),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': PostgresPrivateEndpointSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint: t.procedure
    .input(type({ organizationId: 'string.uuid', postgresId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        postgresId: 'string.uuid',
        'allowedVpcEndpoints?': type(type(PostgresPrivateEndpointVpcEndpointSchema).array())
          .and(type('unknown[] <= 50'))
          .describe(
            'Full replacement of the approved VPC endpoints: endpoints not listed are no longer allowed to connect. Each endpoint ID must be unique.',
          ),
        'supportedRegions?': type('string[]')
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'Full replacement of the supported regions. AWS region IDs, other than the service region, from which VPC endpoints can connect, such as `us-west-2`. The service region is always supported and must not be listed. Requires cross-region private endpoints to be enabled for the organization.',
          ),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': PostgresPrivateEndpointSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdBackups: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        postgresId: 'string.uuid',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'cursor?': 'string',
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(PostgresBackupSchema).array(),
        'limit?': type('number.integer').describe(
          'Maximum number of results returned in this page.',
        ),
        'totalCount?': type('number.integer | null').describe(
          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
        ),
        'nextCursor?': type('string | null').describe(
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatterns: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        postgresId: 'string.uuid',
        from_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        to_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'db_name?': 'string',
        'db_user?': 'string',
        'db_operation?': 'string',
        'app?': 'string',
        'sort_by?':
          "'total_duration' | 'avg_duration' | 'call_count' | 'total_blks_read' | 'total_cpu_time' | 'error_count' | 'max_duration' | 'p50_duration' | 'p95_duration' | 'p99_duration' | 'total_rows' | 'total_shared_blks_hit' | 'total_wal_bytes'",
        'sort_order?': "'asc' | 'desc'",
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(PostgresSlowQueryPatternSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryId: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        postgresId: 'string.uuid',
        queryId: 'string',
        db_name: 'string',
        db_user: 'string',
        db_operation: 'string',
        'app?': 'string',
        'timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': PostgresSlowQueryPatternDetailSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueries: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        postgresId: 'string.uuid',
        from_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        to_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'db_name?': 'string',
        'db_user?': 'string',
        'app?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 2000',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(PostgresBlockingQuerySchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdLogs: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        postgresId: 'string.uuid',
        from_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        to_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'body_contains?': 'string',
        'severity?':
          "'DEBUG' | 'LOG' | 'INFO' | 'NOTICE' | 'WARNING' | 'ERROR' | 'FATAL' | 'PANIC'",
        'sort_order?': "'asc' | 'desc'",
        'limit?': 'number.integer >= 1 & number.integer <= 2000',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(PostgresLogEntrySchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPrivateEndpointConfig: t.procedure
    .input(type({ organizationId: 'string.uuid', cloud_provider: 'string', region_id: 'string' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': OrganizationCloudRegionPrivateEndpointConfigSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdByocInfrastructure: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        regionId: type
          .enumerated(
            'ap-northeast-1',
            'ap-northeast-2',
            'ap-south-1',
            'ap-southeast-1',
            'ap-southeast-2',
            'ca-central-1',
            'eu-central-1',
            'eu-west-1',
            'eu-west-2',
            'il-central-1',
            'us-east-1',
            'us-east-2',
            'us-west-2',
            'us-east1',
            'us-central1',
            'europe-west2',
            'europe-west4',
            'asia-southeast1',
            'asia-northeast1',
            'eastus',
            'eastus2',
            'westus3',
            'germanywestcentral',
            'centralus',
          )
          .describe('Region in which the BYOC infrastructure will be located'),
        accountId: type('string').describe(
          'Cloud account ID the BYOC infrastructure is configured for: AWS account ID, GCP project ID, or Azure subscription ID',
        ),
        'availabilityZoneSuffixes?': type("'a' | 'b' | 'c' | 'd' | 'e' | 'f'")
          .array()
          .describe('List of availability zone suffixes'),
        'vpcCidrRange?': type('string').describe(
          'CIDR range for the ClickHouse-managed VPC. Mutually exclusive with the BYO-VPC fields (`vpcId`, `privateSubnetIds`, `publicSubnetIds`)',
        ),
        'externalId?': type('string').describe(
          'AWS only: ExternalID baked into the ClickHouse management role trust policy in your account',
        ),
        'tenantId?': type('string').describe(
          'Azure only (required for Azure regions): Entra tenant ID of the subscription',
        ),
        'servicePrincipalClientId?': type('string').describe(
          'Azure only (required for Azure regions): client ID of the service principal ClickHouse uses to manage the infrastructure',
        ),
        'vpcId?': type('string').describe(
          'BYO-VPC only (AWS and GCP): ID or network name of the customer-provided VPC to deploy into. Requires `privateSubnetIds`',
        ),
        'privateSubnetIds?': type('string[]').describe(
          'BYO-VPC only: private subnet IDs or names (1-6 entries on AWS, exactly one on GCP)',
        ),
        'publicSubnetIds?': type('string[]').describe(
          'AWS BYO-VPC only: public subnet IDs (at most 6 entries)',
        ),
        'gcpPodCidrRangeNames?': type('string[]').describe(
          'GCP BYO-VPC only: secondary IP range names on the subnet to use for pod IPs. Omitted: all secondary ranges are used',
        ),
        'gcpSharedVpcHostProjectId?': type('string').describe(
          'GCP BYO-VPC only: Shared VPC host project owning the VPC and subnet, when different from `accountId`',
        ),
        'tags?': ByocInfrastructureTagsSchema,
        'accessModel?': type('string').describe(
          'How ClickHouse reaches the infrastructure. `standard` (default) provisions it through a management role in your account; `restricted` registers a cluster you own, reached only through the connector you install. `restricted` is AWS only and requires `restrictedFacts`',
        ),
        'restrictedFacts?': ByocRestrictedFactsSchema,
        'displayName?': type('string').describe('Human readable name for infrastructure'),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ByocConfigSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdByocInfrastructureValidate: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        regionId: type
          .enumerated(
            'ap-northeast-1',
            'ap-northeast-2',
            'ap-south-1',
            'ap-southeast-1',
            'ap-southeast-2',
            'ca-central-1',
            'eu-central-1',
            'eu-west-1',
            'eu-west-2',
            'il-central-1',
            'us-east-1',
            'us-east-2',
            'us-west-2',
            'us-east1',
            'us-central1',
            'europe-west2',
            'europe-west4',
            'asia-southeast1',
            'asia-northeast1',
            'eastus',
            'eastus2',
            'westus3',
            'germanywestcentral',
            'centralus',
          )
          .describe('Region in which the BYOC infrastructure will be located'),
        accountId: type('string').describe(
          'Cloud account ID the BYOC infrastructure is configured for: AWS account ID, GCP project ID, or Azure subscription ID',
        ),
        'availabilityZoneSuffixes?': type("'a' | 'b' | 'c' | 'd' | 'e' | 'f'")
          .array()
          .describe('List of availability zone suffixes'),
        'vpcCidrRange?': type('string').describe(
          'CIDR range for the ClickHouse-managed VPC. Mutually exclusive with the BYO-VPC fields (`vpcId`, `privateSubnetIds`, `publicSubnetIds`)',
        ),
        'externalId?': type('string').describe(
          'AWS only: ExternalID baked into the ClickHouse management role trust policy in your account',
        ),
        'tenantId?': type('string').describe(
          'Azure only (required for Azure regions): Entra tenant ID of the subscription',
        ),
        'servicePrincipalClientId?': type('string').describe(
          'Azure only (required for Azure regions): client ID of the service principal ClickHouse uses to manage the infrastructure',
        ),
        'vpcId?': type('string').describe(
          'BYO-VPC only (AWS and GCP): ID or network name of the customer-provided VPC to deploy into. Requires `privateSubnetIds`',
        ),
        'privateSubnetIds?': type('string[]').describe(
          'BYO-VPC only: private subnet IDs or names (1-6 entries on AWS, exactly one on GCP)',
        ),
        'publicSubnetIds?': type('string[]').describe(
          'AWS BYO-VPC only: public subnet IDs (at most 6 entries)',
        ),
        'gcpPodCidrRangeNames?': type('string[]').describe(
          'GCP BYO-VPC only: secondary IP range names on the subnet to use for pod IPs. Omitted: all secondary ranges are used',
        ),
        'gcpSharedVpcHostProjectId?': type('string').describe(
          'GCP BYO-VPC only: Shared VPC host project owning the VPC and subnet, when different from `accountId`',
        ),
        'tags?': ByocInfrastructureTagsSchema,
        'accessModel?': type('string').describe(
          'How ClickHouse reaches the infrastructure. `standard` (default) provisions it through a management role in your account; `restricted` registers a cluster you own, reached only through the connector you install. `restricted` is AWS only and requires `restrictedFacts`',
        ),
        'restrictedFacts?': ByocRestrictedFactsSchema,
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ByocInfrastructureValidationSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdEnrollmentToken:
    t.procedure
      .input(
        type({
          organizationId: 'string.uuid',
          byocInfrastructureId: 'string.uuid',
          'ttlSeconds?': type('number.integer >= 3600 & number.integer <= 86400').describe(
            'Lifetime of the token in seconds: whole minutes between 3600 and 86400. Omitted: four hours',
          ),
        }),
      )
      .output(
        type({
          'status?': type('number').describe('HTTP status code.'),
          'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
          'result?': ByocInfrastructureEnrollmentTokenSchema,
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureId: t.procedure
    .input(type({ organizationId: 'string.uuid', byocInfrastructureId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ByocInfrastructureDetailsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureId: t.procedure
    .input(type({ organizationId: 'string.uuid', byocInfrastructureId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureId: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        byocInfrastructureId: 'string.uuid',
        'displayName?': type('string').describe('Human readable name for infrastructure object'),
        'enablePrivateLink?': type('boolean').describe(
          'Enable or disable private link connectivity on the infrastructure. Disabling is rejected while any service in the organization has active private endpoints',
        ),
        'gcpPscSubnetId?': type('string').describe(
          'GCP BYO-VPC only: customer-provided Private Service Connect NAT subnet name required to enable private link. Only accepted together with `enablePrivateLink: true`',
        ),
        'enablePrivateLoadBalancer?': type('boolean').describe(
          'Enable or disable the private (internal) load balancer of the infrastructure',
        ),
        'enablePublicLoadBalancer?': type('boolean').describe(
          'Enable or disable the public (internet-facing) load balancer of the infrastructure',
        ),
        'tags?': ByocInfrastructureTagsSchema,
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ByocConfigSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgress: t.procedure
    .input(type({ organizationId: 'string.uuid', byocInfrastructureId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ByocInfrastructureProgressSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTags: t.procedure
    .input(type({ organizationId: 'string.uuid', byocInfrastructureId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ByocInfrastructureTagsResponseSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfig:
    t.procedure
      .input(type({ organizationId: 'string.uuid', byocInfrastructureId: 'string.uuid' }))
      .output(
        type({
          'status?': type('number').describe('HTTP status code.'),
          'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
          'result?': ByocInfrastructurePrivateEndpointConfigSchema,
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccess:
    t.procedure
      .input(type({ organizationId: 'string.uuid', byocInfrastructureId: 'string.uuid' }))
      .output(
        type({
          'status?': type('number').describe('HTTP status code.'),
          'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
          'result?': ByocCustomerAuthorizedAccessSchema,
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccess:
    t.procedure
      .input(
        type({
          organizationId: 'string.uuid',
          byocInfrastructureId: 'string.uuid',
          mode: type('string').describe(
            'When ClickHouse personnel may access the infrastructure. Current values: always, never, window. New values may be added over time. `always` allows access, `never` denies it, and `window` allows it during a single time window described by `startTimestamp` and `durationSeconds`',
          ),
          'startTimestamp?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'Start of the access window. ISO-8601. Required when `mode` is `window`, not allowed otherwise',
          ),
          'durationSeconds?': type('number.integer').describe(
            'Length of the access window in seconds, from 1 to 172800 (48 hours). Required when `mode` is `window`, not allowed otherwise',
          ),
        }),
      )
      .output(
        type({
          'status?': type('number').describe('HTTP status code.'),
          'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
          'result?': ByocCustomerAuthorizedAccessSchema,
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpoints: t.procedure
    .input(type({ organizationId: 'string.uuid', serviceId: 'string.uuid' }))
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': type(ReversePrivateEndpointSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpoints: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        serviceId: 'string.uuid',
        description: type('string').describe(
          'Reverse private endpoint description. Maximum length is 255 characters.',
        ),
        type: type(
          "'VPC_ENDPOINT_SERVICE' | 'VPC_RESOURCE' | 'MSK_MULTI_VPC' | 'GCP_PSC_SERVICE_ATTACHMENT'",
        ).describe('Reverse private endpoint type.'),
        'vpcEndpointServiceName?': type('string').describe('VPC endpoint service name.'),
        'vpcResourceConfigurationId?': type('string').describe(
          'VPC resource configuration ID. Required for VPC_RESOURCE type.',
        ),
        'vpcResourceShareArn?': type('string').describe(
          'VPC resource share ARN. Required for VPC_RESOURCE type.',
        ),
        'mskClusterArn?': type('string').describe(
          'MSK cluster ARN. Required for MSK_MULTI_VPC type.',
        ),
        'mskAuthentication?': type("'SASL_IAM' | 'SASL_SCRAM'").describe(
          'MSK cluster authentication type. Required for MSK_MULTI_VPC type.',
        ),
        'gcpServiceAttachment?': type('string').describe(
          'Private Preview. GCP PSC service attachment URI. Required for GCP_PSC_SERVICE_ATTACHMENT type. Format: projects/{project}/regions/{region}/serviceAttachments/{name}.',
        ),
        'customPrivateDnsMappings?': type(CustomPrivateDnsMappingSchema)
          .array()
          .describe(
            'Optional private DNS names for Reverse Private Endpoint. Can be used as data source destination address. Must be unique across the ClickHouse service.\nGenerally available for Google Private Service Connect (PSC). For AWS PrivateLink (VPC endpoint service and VPC resource), available in Private Preview; contact ClickHouse support to enable it for your service. Not supported for MSK multi-VPC.\nSupports exact names and leading wildcard names such as *.example.com',
          ),
      }),
    )
    .output(
      type({
        'status?': type('number').describe('HTTP status code.'),
        'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        'result?': ReversePrivateEndpointSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointId:
    t.procedure
      .input(
        type({
          organizationId: 'string.uuid',
          serviceId: 'string.uuid',
          reversePrivateEndpointId: 'string.uuid',
        }),
      )
      .output(
        type({
          'status?': type('number').describe('HTTP status code.'),
          'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
          'result?': ReversePrivateEndpointSchema,
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointId:
    t.procedure
      .input(
        type({
          organizationId: 'string.uuid',
          serviceId: 'string.uuid',
          reversePrivateEndpointId: 'string.uuid',
        }),
      )
      .output(
        type({
          'status?': type('number').describe('HTTP status code.'),
          'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointId:
    t.procedure
      .input(
        type({
          organizationId: 'string.uuid',
          serviceId: 'string.uuid',
          reversePrivateEndpointId: 'string.uuid',
          'customPrivateDnsMappings?': type(CustomPrivateDnsMappingSchema)
            .array()
            .describe(
              'Optional private DNS names for Reverse Private Endpoint. Can be used as data source destination address. Must be unique across the ClickHouse service.\nGenerally available for Google Private Service Connect (PSC). For AWS PrivateLink (VPC endpoint service and VPC resource), available in Private Preview; contact ClickHouse support to enable it for your service. Not supported for MSK multi-VPC.\nSupports exact names and leading wildcard names such as *.example.com',
            ),
        }),
      )
      .output(
        type({
          'status?': type('number').describe('HTTP status code.'),
          'requestId?': type('string.uuid').describe('Unique id assigned to every request. UUIDv4'),
          'result?': ReversePrivateEndpointSchema,
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpoints: t.procedure
    .input(
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
        'cursor?': type('string').describe('Cursor returned as `nextCursor` on the previous page.'),
        'limit?': type('number.integer > 0 & number.integer <= 100').describe(
          'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
        ),
      }),
    )
    .output(
      type({
        result: type(PublicQueryApiEndpointListItemSchema)
          .array()
          .describe('Active Query API endpoints for the service.'),
        limit: type('number.integer').describe('Maximum number of results returned in this page.'),
        totalCount: type('number.integer | null').describe(
          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
        ),
        nextCursor: type('string | null').describe(
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        ),
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpoints: t.procedure
    .input(
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
        name: type('string')
          .and(/\S/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Name of the Query API endpoint.'),
        sql: type('string')
          .and(/\S/)
          .narrow(
            (data, ctx) => [...data].length <= 4194304 || ctx.mustBe('at most 4194304 characters'),
          )
          .describe('SQL executed by the endpoint.'),
        database: type('string').and(/\S/).describe('Database used by the Query API endpoint.'),
        'parameters?': type({ '[string]': 'string' }).describe('Default query parameters.'),
        apiKeyIds: type(
          type(
            type('string.uuid').and(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .describe('API key IDs allowed to call the endpoint.'),
        roles: type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .describe('Database roles used by the endpoint.'),
        'allowedOrigins?': type('string[]').describe(
          'Origins allowed by the endpoint CORS policy.',
        ),
      }),
    )
    .output(
      type({
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        result: PublicQueryApiEndpointSchema,
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointId: t.procedure
    .input(
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
        endpointId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested Query API endpoint.'),
      }),
    )
    .output(
      type({
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        result: PublicQueryApiEndpointSchema,
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointId: t.procedure
    .input(
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
        endpointId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested Query API endpoint.'),
        name: type('string')
          .and(/\S/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Name of the Query API endpoint.'),
        sql: type('string')
          .and(/\S/)
          .narrow(
            (data, ctx) => [...data].length <= 4194304 || ctx.mustBe('at most 4194304 characters'),
          )
          .describe('SQL executed by the endpoint.'),
        database: type('string').and(/\S/).describe('Database used by the Query API endpoint.'),
        'parameters?': type({ '[string]': 'string' }).describe('Default query parameters.'),
        apiKeyIds: type(
          type(
            type('string.uuid').and(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .describe('API key IDs allowed to call the endpoint.'),
        roles: type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .describe('Database roles used by the endpoint.'),
        'allowedOrigins?': type('string[]').describe(
          'Origins allowed by the endpoint CORS policy.',
        ),
      }),
    )
    .output(
      type({
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        result: PublicQueryApiEndpointSchema,
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointId: t.procedure
    .input(
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
        endpointId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested Query API endpoint.'),
      }),
    )
    .output(
      type({
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdSavedQueries: t.procedure
    .input(
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
        'cursor?': type('string').describe('Cursor returned as `nextCursor` on the previous page.'),
        'limit?': type('number.integer > 0 & number.integer <= 100').describe(
          'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
        ),
      }),
    )
    .output(
      type({
        result: type(PublicSavedQueryListItemSchema)
          .array()
          .describe('Saved queries for the service.'),
        limit: type('number.integer').describe('Maximum number of results returned in this page.'),
        totalCount: type('number.integer | null').describe(
          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
        ),
        nextCursor: type('string | null').describe(
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        ),
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdSavedQueries: t.procedure
    .input(
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Name of the saved query.'),
        sql: type('string')
          .narrow(
            (data, ctx) => [...data].length <= 4194304 || ctx.mustBe('at most 4194304 characters'),
          )
          .describe('Saved SQL query.'),
        database: type('string').describe('Database used by the saved query.'),
        'parameters?': type({ '[string]': 'string' }).describe('Default query parameters.'),
      }),
    )
    .output(
      type({
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        result: PublicSavedQuerySchema,
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryId: t.procedure
    .input(
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
        queryId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested saved query.'),
      }),
    )
    .output(
      type({
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        result: PublicSavedQuerySchema,
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryId: t.procedure
    .input(
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
        queryId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested saved query.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Name of the saved query.'),
        sql: type('string')
          .narrow(
            (data, ctx) => [...data].length <= 4194304 || ctx.mustBe('at most 4194304 characters'),
          )
          .describe('Saved SQL query.'),
        database: type('string').describe('Database used by the saved query.'),
        'parameters?': type({ '[string]': 'string' }).describe('Default query parameters.'),
      }),
    )
    .output(
      type({
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        result: PublicSavedQuerySchema,
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryId: t.procedure
    .input(
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
        queryId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested saved query.'),
      }),
    )
    .output(
      type({
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdUdfUploadsUrl: t.procedure
    .input(
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
      }),
    )
    .output(
      type({
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        result: UdfUploadSessionSchema,
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdUdfs: t.procedure
    .input(
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        'cursor?': type('string').describe('Cursor returned as `nextCursor` on the previous page.'),
        'limit?': type('number.integer > 0 & number.integer <= 100').describe(
          'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
        ),
      }),
    )
    .output(
      type({
        result: type(UdfSchema).array().describe('Latest version of each UDF in the organization.'),
        limit: type('number.integer').describe('Maximum number of results returned in this page.'),
        totalCount: type('number.integer | null').describe(
          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
        ),
        nextCursor: type('string | null').describe(
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        ),
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdUdfs: t.procedure
    .input(
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        body: UdfCreateRequestSchema,
      }),
    )
    .output(
      type({
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        result: UdfSchema,
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdUdfsFunctionName: t.procedure
    .input(
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        functionName: type('string')
          .and(/^[A-Za-z][A-Za-z0-9_]*$/)
          .describe('Name of the UDF.'),
      }),
    )
    .output(
      type({
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        result: UdfSchema,
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdUdfsFunctionName: t.procedure
    .input(
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        functionName: type('string')
          .and(/^[A-Za-z][A-Za-z0-9_]*$/)
          .describe('Name of the UDF.'),
      }),
    )
    .output(
      type({
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdUdfsFunctionNameAttachments: t.procedure
    .input(
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        functionName: type('string')
          .and(/^[A-Za-z][A-Za-z0-9_]*$/)
          .describe('Name of the UDF.'),
        'cursor?': type('string').describe('Cursor returned as `nextCursor` on the previous page.'),
        'limit?': type('number.integer > 0 & number.integer <= 100').describe(
          'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
        ),
      }),
    )
    .output(
      type({
        result: type(UdfAttachmentSchema)
          .array()
          .describe('Current service attachments for the UDF in this page.'),
        limit: type('number.integer').describe('Maximum number of results returned in this page.'),
        totalCount: type('number.integer | null').describe(
          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
        ),
        nextCursor: type('string | null').describe(
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        ),
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceId: t.procedure
    .input(
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        functionName: type('string')
          .and(/^[A-Za-z][A-Za-z0-9_]*$/)
          .describe('Name of the UDF.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
      }),
    )
    .output(
      type({
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        result: UdfAttachmentSchema,
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceId: t.procedure
    .input(
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        functionName: type('string')
          .and(/^[A-Za-z][A-Za-z0-9_]*$/)
          .describe('Name of the UDF.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
        'version?': type('number.integer > 0').describe(
          'Version to attach. When omitted, the latest ready version is attached.',
        ),
      }),
    )
    .output(
      type({
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        result: UdfAttachmentSchema,
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceId: t.procedure
    .input(
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        functionName: type('string')
          .and(/^[A-Za-z][A-Za-z0-9_]*$/)
          .describe('Name of the UDF.'),
        serviceId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested service.'),
      }),
    )
    .output(
      type({
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdUdfsFunctionNameVersions: t.procedure
    .input(
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        functionName: type('string')
          .and(/^[A-Za-z][A-Za-z0-9_]*$/)
          .describe('Name of the UDF.'),
        'cursor?': type('string').describe('Cursor returned as `nextCursor` on the previous page.'),
        'limit?': type('number.integer > 0 & number.integer <= 100').describe(
          'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
        ),
      }),
    )
    .output(
      type({
        result: type(UdfSchema).array().describe('Versions of the UDF in this page.'),
        limit: type('number.integer').describe('Maximum number of results returned in this page.'),
        totalCount: type('number.integer | null').describe(
          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
        ),
        nextCursor: type('string | null').describe(
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        ),
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdUdfsFunctionNameVersions: t.procedure
    .input(
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        functionName: type('string')
          .and(/^[A-Za-z][A-Za-z0-9_]*$/)
          .describe('Name of the UDF.'),
        body: UdfVersionCreateRequestSchema,
      }),
    )
    .output(
      type({
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        result: UdfSchema,
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdUdfsFunctionNameVersionsVersion: t.procedure
    .input(
      type({
        organizationId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('ID of the requested organization.'),
        functionName: type('string')
          .and(/^[A-Za-z][A-Za-z0-9_]*$/)
          .describe('Name of the UDF.'),
        version: type('number.integer > 0').describe('Version number of the UDF.'),
      }),
    )
    .output(
      type({
        status: type('number.integer').describe('HTTP status code.'),
        requestId: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .describe('Unique id assigned to every request. UUIDv4'),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
