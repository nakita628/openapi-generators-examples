import { t, type UnwrapSchema } from 'elysia'
import {
  ActiveBalancesSchema,
  ActivitySchema,
  ApiKeySchema,
  ApiKeyPostResponseSchema,
  BackupSchema,
  BackupBucketSchema,
  BackupConfigurationSchema,
  ByocConfigSchema,
  ByocCustomerAuthorizedAccessSchema,
  ByocInfrastructureDetailsSchema,
  ByocInfrastructureEnrollmentTokenSchema,
  ByocInfrastructurePrivateEndpointConfigSchema,
  ByocInfrastructureProgressSchema,
  ByocInfrastructureTagsResponseSchema,
  ByocInfrastructureValidationSchema,
  ClickPipeSchema,
  ClickPipeSchemaDiscoveryResponseSchema,
  ClickPipeSettingsSchema,
  ClickPipesCdcScalingSchema,
  ClickPipesServiceContextSchema,
  ClickStackAlertResponseSchema,
  ClickStackDashboardResponseSchema,
  ClickStackRoleSchema,
  ClickStackSavedSearchSchema,
  ClickStackSourceSchema,
  ClickStackValidateDashboardResponseSchema,
  ClickStackValidateWebhookResponseSchema,
  ClickStackWebhookSchema,
  CreditBalancesSchema,
  InferenceUsageCostSchema,
  InstancePrivateEndpointSchema,
  InvitationSchema,
  JwtProviderSchema,
  MemberSchema,
  MemberNotificationSettingsPatchResponseSchema,
  NotificationSchema,
  NotificationSettingSchema,
  NotificationTypeSchema,
  OrganizationSchema,
  OrganizationCloudRegionPrivateEndpointConfigSchema,
  OrganizationQuotaSchema,
  PostgresBackupSchema,
  PostgresBlockingQuerySchema,
  PostgresLogEntrySchema,
  PostgresMetricsSchema,
  PostgresPrivateEndpointSchema,
  PostgresServiceSchema,
  PostgresServiceListItemSchema,
  PostgresServicePasswordResourceSchema,
  PostgresSlowQueryPatternSchema,
  PostgresSlowQueryPatternDetailSchema,
  PrivateEndpointConfigSchema,
  PrometheusDiscoveryTargetGroupSchema,
  PublicPreviewSchema,
  PublicQueryApiEndpointSchema,
  PublicQueryApiEndpointListItemSchema,
  PublicSavedQuerySchema,
  PublicSavedQueryListItemSchema,
  RBACRoleSchema,
  ReplicaAwareRoutingSchema,
  ReversePrivateEndpointSchema,
  ScalingScheduleSchema,
  ServiceSchema,
  ServiceClickhouseSettingSchema,
  ServiceClickhouseSettingDeleteResponseSchema,
  ServiceClickhouseSettingsListSchema,
  ServiceClickhouseSettingsPatchResponseSchema,
  ServiceClickhouseSettingsSchemaSchema,
  ServicePasswordPatchResponseSchema,
  ServicePostResponseSchema,
  ServiceProfileSchema,
  ServiceQueryAPIEndpointSchema,
  ServiceScalingPatchResponseSchema,
  SnapshotSchema,
  SnapshotConfigurationSchema,
  UdfSchema,
  UdfAttachmentSchema,
  UdfUploadSessionSchema,
  UpgradeWindowSchema,
  UsageCostSchema,
  WhoamiSchema,
  PostgresInstanceConfigSchema,
  PostgresInstanceUpdateConfigResponseSchema,
} from '../../components/schemas'

export const V1Model = {
  whoamiGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(WhoamiSchema),
  }),
  whoamiGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  whoamiGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationGetListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 250 })),
    cursor: t.Optional(t.String()),
  }),
  organizationGetListResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(t.Array(OrganizationSchema)),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum number of results returned in this page.',
      }),
    ),
    nextCursor: t.Optional(
      t.Union([
        t.String({
          description:
            'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        }),
        t.Null(),
      ]),
    ),
  }),
  organizationGetListResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationGetListResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationGetParams: t.Object({ organizationId: t.String({ format: 'uuid' }) }),
  organizationGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(OrganizationSchema),
  }),
  organizationGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationUpdateParams: t.Object({ organizationId: t.String({ format: 'uuid' }) }),
  organizationUpdateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(OrganizationSchema),
  }),
  organizationUpdateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationUpdateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationPrometheusGetParams: t.Object({ organizationId: t.String({ format: 'uuid' }) }),
  organizationPrometheusGetQuery: t.Object({ filtered_metrics: t.Optional(t.String()) }),
  organizationPrometheusGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationPrometheusGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationPrometheusDiscoveryGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
  }),
  organizationPrometheusDiscoveryGetQuery: t.Object({ filtered_metrics: t.Optional(t.String()) }),
  organizationPrometheusDiscoveryGetResponse200: t.Array(PrometheusDiscoveryTargetGroupSchema),
  organizationPrometheusDiscoveryGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationPrometheusDiscoveryGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationRolesGetListParams: t.Object({ organizationId: t.String({ format: 'uuid' }) }),
  organizationRolesGetListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 250 })),
    cursor: t.Optional(t.String()),
  }),
  organizationRolesGetListResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(t.Array(RBACRoleSchema)),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum number of results returned in this page.',
      }),
    ),
    nextCursor: t.Optional(
      t.Union([
        t.String({
          description:
            'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        }),
        t.Null(),
      ]),
    ),
  }),
  organizationRolesGetListResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationRolesGetListResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationRolePostParams: t.Object({ organizationId: t.String({ format: 'uuid' }) }),
  organizationRolePostResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(RBACRoleSchema),
  }),
  organizationRolePostResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationRolePostResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationRoleGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    roleId: t.String({ format: 'uuid' }),
  }),
  organizationRoleGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(RBACRoleSchema),
  }),
  organizationRoleGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationRoleGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationRoleDeleteParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    roleId: t.String({ format: 'uuid' }),
  }),
  organizationRoleDeleteResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationRoleDeleteResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationRoleDeleteResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationRolePatchParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    roleId: t.String({ format: 'uuid' }),
  }),
  organizationRolePatchResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(RBACRoleSchema),
  }),
  organizationRolePatchResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationRolePatchResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationQuotasGetListParams: t.Object({ organizationId: t.String({ format: 'uuid' }) }),
  organizationQuotasGetListResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(t.Array(OrganizationQuotaSchema)),
  }),
  organizationQuotasGetListResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationQuotasGetListResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationQuotaGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    quotaCode: t.String(),
  }),
  organizationQuotaGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(OrganizationQuotaSchema),
  }),
  organizationQuotaGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationQuotaGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  serviceProfilesListParams: t.Object({ organizationId: t.String({ format: 'uuid' }) }),
  serviceProfilesListQuery: t.Object({
    region_id: t.Optional(t.String()),
    byoc_id: t.Optional(t.String({ format: 'uuid' })),
  }),
  serviceProfilesListResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(t.Array(ServiceProfileSchema)),
  }),
  serviceProfilesListResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  serviceProfilesListResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationPublicPreviewsGetListParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
  }),
  organizationPublicPreviewsGetListResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(t.Array(PublicPreviewSchema)),
  }),
  organizationPublicPreviewsGetListResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationPublicPreviewsGetListResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationPublicPreviewPatchParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    previewId: t.String(),
  }),
  organizationPublicPreviewPatchResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(PublicPreviewSchema),
  }),
  organizationPublicPreviewPatchResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationPublicPreviewPatchResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  instanceGetListParams: t.Object({ organizationId: t.String({ format: 'uuid' }) }),
  instanceGetListQuery: t.Object({ filter: t.Optional(t.Array(t.String())) }),
  instanceGetListResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(t.Array(ServiceSchema)),
  }),
  instanceGetListResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  instanceGetListResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  instanceCreateParams: t.Object({ organizationId: t.String({ format: 'uuid' }) }),
  instanceCreateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ServicePostResponseSchema),
  }),
  instanceCreateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  instanceCreateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  instanceGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  instanceGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ServiceSchema),
  }),
  instanceGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  instanceGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  instanceDeleteParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  instanceDeleteResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  instanceDeleteResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  instanceDeleteResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  instanceUpdateParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  instanceUpdateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ServiceSchema),
  }),
  instanceUpdateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  instanceUpdateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  instancePrivateEndpointConfigGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  instancePrivateEndpointConfigGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(PrivateEndpointConfigSchema),
  }),
  instancePrivateEndpointConfigGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  instancePrivateEndpointConfigGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  instanceQueryEndpointGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  instanceQueryEndpointGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ServiceQueryAPIEndpointSchema),
  }),
  instanceQueryEndpointGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  instanceQueryEndpointGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  instanceQueryEndpointUpsertParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  instanceQueryEndpointUpsertResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ServiceQueryAPIEndpointSchema),
  }),
  instanceQueryEndpointUpsertResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  instanceQueryEndpointUpsertResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  instanceQueryEndpointDeleteParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  instanceQueryEndpointDeleteResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  instanceQueryEndpointDeleteResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  instanceQueryEndpointDeleteResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  instanceStateUpdateParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  instanceStateUpdateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ServiceSchema),
  }),
  instanceStateUpdateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  instanceStateUpdateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  instanceScalingUpdateParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  instanceScalingUpdateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ServiceSchema),
  }),
  instanceScalingUpdateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  instanceScalingUpdateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  instanceReplicaScalingUpdateParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  instanceReplicaScalingUpdateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ServiceScalingPatchResponseSchema),
  }),
  instanceReplicaScalingUpdateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  instanceReplicaScalingUpdateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  instancePasswordUpdateParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  instancePasswordUpdateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ServicePasswordPatchResponseSchema),
  }),
  instancePasswordUpdateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  instancePasswordUpdateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  instancePrivateEndpointCreateParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  instancePrivateEndpointCreateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(InstancePrivateEndpointSchema),
  }),
  instancePrivateEndpointCreateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  instancePrivateEndpointCreateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  instancePrometheusGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  instancePrometheusGetQuery: t.Object({ filtered_metrics: t.Optional(t.String()) }),
  instancePrometheusGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  instancePrometheusGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  scalingScheduleGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  scalingScheduleGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ScalingScheduleSchema),
  }),
  scalingScheduleGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  scalingScheduleGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  scalingScheduleUpsertParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  scalingScheduleUpsertResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ScalingScheduleSchema),
  }),
  scalingScheduleUpsertResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  scalingScheduleUpsertResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  scalingScheduleDeleteParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  scalingScheduleDeleteResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  scalingScheduleDeleteResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  scalingScheduleDeleteResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  upgradeWindowGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  upgradeWindowGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(UpgradeWindowSchema),
  }),
  upgradeWindowGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  upgradeWindowGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  upgradeWindowUpdateParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  upgradeWindowUpdateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(UpgradeWindowSchema),
  }),
  upgradeWindowUpdateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  upgradeWindowUpdateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  upgradeWindowDeleteParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  upgradeWindowDeleteResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  upgradeWindowDeleteResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  upgradeWindowDeleteResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  jwtProviderGetListParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  jwtProviderGetListResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(t.Array(JwtProviderSchema)),
  }),
  jwtProviderGetListResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  jwtProviderGetListResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  jwtProviderCreateParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  jwtProviderCreateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(JwtProviderSchema),
  }),
  jwtProviderCreateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  jwtProviderCreateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  jwtProviderGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    jwtProviderName: t.String(),
  }),
  jwtProviderGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(JwtProviderSchema),
  }),
  jwtProviderGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  jwtProviderGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  jwtProviderUpdateParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    jwtProviderName: t.String(),
  }),
  jwtProviderUpdateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(JwtProviderSchema),
  }),
  jwtProviderUpdateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  jwtProviderUpdateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  jwtProviderDeleteParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    jwtProviderName: t.String(),
  }),
  jwtProviderDeleteResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  jwtProviderDeleteResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  jwtProviderDeleteResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  serviceClickhouseSettingsListGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  serviceClickhouseSettingsListGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ServiceClickhouseSettingsListSchema),
  }),
  serviceClickhouseSettingsListGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  serviceClickhouseSettingsListGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  serviceClickhouseSettingsUpdateParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  serviceClickhouseSettingsUpdateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ServiceClickhouseSettingsPatchResponseSchema),
  }),
  serviceClickhouseSettingsUpdateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  serviceClickhouseSettingsUpdateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  serviceClickhouseSettingsSchemaGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  serviceClickhouseSettingsSchemaGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ServiceClickhouseSettingsSchemaSchema),
  }),
  serviceClickhouseSettingsSchemaGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  serviceClickhouseSettingsSchemaGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  serviceClickhouseSettingGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    settingName: t.String(),
  }),
  serviceClickhouseSettingGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ServiceClickhouseSettingSchema),
  }),
  serviceClickhouseSettingGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  serviceClickhouseSettingGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  serviceClickhouseSettingDeleteParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    settingName: t.String(),
  }),
  serviceClickhouseSettingDeleteResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ServiceClickhouseSettingDeleteResponseSchema),
  }),
  serviceClickhouseSettingDeleteResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  serviceClickhouseSettingDeleteResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  backupGetListParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  backupGetListResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(t.Array(BackupSchema)),
  }),
  backupGetListResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  backupGetListResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  backupGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    backupId: t.String({ format: 'uuid' }),
  }),
  backupGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(BackupSchema),
  }),
  backupGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  backupGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  snapshotGetListParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  snapshotGetListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 250 })),
    cursor: t.Optional(t.String()),
  }),
  snapshotGetListResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(t.Array(SnapshotSchema)),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum number of results returned in this page.',
      }),
    ),
    totalCount: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
        }),
        t.Null(),
      ]),
    ),
    nextCursor: t.Optional(
      t.Union([
        t.String({
          description:
            'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        }),
        t.Null(),
      ]),
    ),
  }),
  snapshotGetListResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  snapshotGetListResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  snapshotGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    snapshotId: t.String({ format: 'uuid' }),
  }),
  snapshotGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(SnapshotSchema),
  }),
  snapshotGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  snapshotGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  backupConfigurationGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  backupConfigurationGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(BackupConfigurationSchema),
  }),
  backupConfigurationGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  backupConfigurationGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  backupConfigurationUpdateParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  backupConfigurationUpdateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(BackupConfigurationSchema),
  }),
  backupConfigurationUpdateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  backupConfigurationUpdateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  snapshotConfigurationGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  snapshotConfigurationGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(SnapshotConfigurationSchema),
  }),
  snapshotConfigurationGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  snapshotConfigurationGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  snapshotConfigurationUpdateParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  snapshotConfigurationUpdateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(SnapshotConfigurationSchema),
  }),
  snapshotConfigurationUpdateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  snapshotConfigurationUpdateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  replicaAwareRoutingGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  replicaAwareRoutingGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ReplicaAwareRoutingSchema),
  }),
  replicaAwareRoutingGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  replicaAwareRoutingGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  replicaAwareRoutingUpdateParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  replicaAwareRoutingUpdateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ReplicaAwareRoutingSchema),
  }),
  replicaAwareRoutingUpdateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  replicaAwareRoutingUpdateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  backupBucketGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  backupBucketGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(BackupBucketSchema),
  }),
  backupBucketGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  backupBucketGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  backupBucketCreateParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  backupBucketCreateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(BackupBucketSchema),
  }),
  backupBucketCreateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  backupBucketCreateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  backupBucketDeleteParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  backupBucketDeleteResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  backupBucketDeleteResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  backupBucketDeleteResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  backupBucketUpdateParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  backupBucketUpdateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(BackupBucketSchema),
  }),
  backupBucketUpdateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  backupBucketUpdateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  openapiKeyGetListParams: t.Object({ organizationId: t.String({ format: 'uuid' }) }),
  openapiKeyGetListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 250 })),
    cursor: t.Optional(t.String()),
  }),
  openapiKeyGetListResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(t.Array(ApiKeySchema)),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum number of results returned in this page.',
      }),
    ),
    totalCount: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
        }),
        t.Null(),
      ]),
    ),
    nextCursor: t.Optional(
      t.Union([
        t.String({
          description:
            'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        }),
        t.Null(),
      ]),
    ),
  }),
  openapiKeyGetListResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  openapiKeyGetListResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  openapiKeyCreateParams: t.Object({ organizationId: t.String({ format: 'uuid' }) }),
  openapiKeyCreateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ApiKeyPostResponseSchema),
  }),
  openapiKeyCreateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  openapiKeyCreateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  openapiKeyGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    keyId: t.String({ format: 'uuid' }),
  }),
  openapiKeyGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ApiKeySchema),
  }),
  openapiKeyGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  openapiKeyGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  openapiKeyDeleteParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    keyId: t.String({ format: 'uuid' }),
  }),
  openapiKeyDeleteResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  openapiKeyDeleteResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  openapiKeyDeleteResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  openapiKeyUpdateParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    keyId: t.String({ format: 'uuid' }),
  }),
  openapiKeyUpdateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ApiKeySchema),
  }),
  openapiKeyUpdateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  openapiKeyUpdateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  memberGetListParams: t.Object({ organizationId: t.String({ format: 'uuid' }) }),
  memberGetListResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(t.Array(MemberSchema)),
  }),
  memberGetListResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  memberGetListResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  memberGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    userId: t.String({ format: 'uuid' }),
  }),
  memberGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(MemberSchema),
  }),
  memberGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  memberGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  memberDeleteParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    userId: t.String({ format: 'uuid' }),
  }),
  memberDeleteResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  memberDeleteResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  memberDeleteResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  memberUpdateParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    userId: t.String({ format: 'uuid' }),
  }),
  memberUpdateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(MemberSchema),
  }),
  memberUpdateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  memberUpdateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  invitationGetListParams: t.Object({ organizationId: t.String({ format: 'uuid' }) }),
  invitationGetListResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(t.Array(InvitationSchema)),
  }),
  invitationGetListResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  invitationGetListResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  invitationCreateParams: t.Object({ organizationId: t.String({ format: 'uuid' }) }),
  invitationCreateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(InvitationSchema),
  }),
  invitationCreateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  invitationCreateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  invitationGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    invitationId: t.String({ format: 'uuid' }),
  }),
  invitationGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(InvitationSchema),
  }),
  invitationGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  invitationGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  invitationDeleteParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    invitationId: t.String({ format: 'uuid' }),
  }),
  invitationDeleteResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  invitationDeleteResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  invitationDeleteResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  activityGetListParams: t.Object({ organizationId: t.String({ format: 'uuid' }) }),
  activityGetListQuery: t.Object({
    from_date: t.Optional(t.Date()),
    to_date: t.Optional(t.Date()),
  }),
  activityGetListResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(t.Array(ActivitySchema)),
  }),
  activityGetListResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  activityGetListResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  activityGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    activityId: t.String(),
  }),
  activityGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ActivitySchema),
  }),
  activityGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  activityGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  notificationGetListParams: t.Object({ organizationId: t.String({ format: 'uuid' }) }),
  notificationGetListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 100 })),
    cursor: t.Optional(t.String()),
    severity: t.Optional(t.String({ example: 'warning' })),
    type: t.Optional(t.String()),
    resource_id: t.Optional(t.String()),
    resource_type: t.Optional(t.String({ example: 'service' })),
    from_date: t.Optional(t.Date({ example: '2026-10-01T00:00:00Z' })),
    to_date: t.Optional(t.Date({ example: '2026-10-08T00:00:00Z' })),
  }),
  notificationGetListResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(t.Array(NotificationSchema)),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum number of results returned in this page.',
      }),
    ),
    nextCursor: t.Optional(
      t.Union([
        t.String({
          description:
            'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        }),
        t.Null(),
      ]),
    ),
  }),
  notificationGetListResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  notificationGetListResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  notificationTypesGetListParams: t.Object({ organizationId: t.String({ format: 'uuid' }) }),
  notificationTypesGetListResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(t.Array(NotificationTypeSchema)),
  }),
  notificationTypesGetListResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  notificationTypesGetListResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  memberNotificationSettingsGetListParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    userId: t.String({ format: 'uuid' }),
  }),
  memberNotificationSettingsGetListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 100 })),
    cursor: t.Optional(t.String()),
    type: t.Optional(t.String({ example: 'service_backup_failed' })),
    resource_id: t.Optional(t.String()),
    resource_type: t.Optional(t.String({ example: 'service' })),
  }),
  memberNotificationSettingsGetListResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(t.Array(NotificationSettingSchema)),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum number of results returned in this page.',
      }),
    ),
    nextCursor: t.Optional(
      t.Union([
        t.String({
          description:
            'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        }),
        t.Null(),
      ]),
    ),
  }),
  memberNotificationSettingsGetListResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  memberNotificationSettingsGetListResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  memberNotificationSettingsUpdateParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    userId: t.String({ format: 'uuid' }),
  }),
  memberNotificationSettingsUpdateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(MemberNotificationSettingsPatchResponseSchema),
  }),
  memberNotificationSettingsUpdateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  memberNotificationSettingsUpdateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  usageCostGetParams: t.Object({ organizationId: t.String({ format: 'uuid' }) }),
  usageCostGetQuery: t.Object({
    from_date: t.Date(),
    to_date: t.Date(),
    filter: t.Optional(t.Array(t.String())),
  }),
  usageCostGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(UsageCostSchema),
  }),
  usageCostGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  usageCostGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  inferenceUsageCostGetParams: t.Object({ organizationId: t.String({ format: 'uuid' }) }),
  inferenceUsageCostGetQuery: t.Object({ from_date: t.Date(), to_date: t.Date() }),
  inferenceUsageCostGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(InferenceUsageCostSchema),
  }),
  inferenceUsageCostGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  inferenceUsageCostGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  activeBalancesGetParams: t.Object({ organizationId: t.String({ format: 'uuid' }) }),
  activeBalancesGetQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  activeBalancesGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ActiveBalancesSchema),
  }),
  activeBalancesGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  activeBalancesGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  creditBalancesGetParams: t.Object({ organizationId: t.String({ format: 'uuid' }) }),
  creditBalancesGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(CreditBalancesSchema),
  }),
  creditBalancesGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  creditBalancesGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeGetListParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  clickPipeGetListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
  }),
  clickPipeGetListResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(t.Array(ClickPipeSchema)),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum number of results returned in this page.',
      }),
    ),
    totalCount: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
        }),
        t.Null(),
      ]),
    ),
    nextCursor: t.Optional(
      t.Union([
        t.String({
          description:
            'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        }),
        t.Null(),
      ]),
    ),
  }),
  clickPipeGetListResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeGetListResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeCreateParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  clickPipeCreateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ClickPipeSchema),
  }),
  clickPipeCreateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeCreateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipesServiceContextGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  clickPipesServiceContextGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ClickPipesServiceContextSchema),
  }),
  clickPipesServiceContextGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipesServiceContextGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    clickPipeId: t.String({ format: 'uuid' }),
  }),
  clickPipeGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ClickPipeSchema),
  }),
  clickPipeGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeDeleteParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    clickPipeId: t.String({ format: 'uuid' }),
  }),
  clickPipeDeleteResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeDeleteResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeDeleteResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeUpdateParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    clickPipeId: t.String({ format: 'uuid' }),
  }),
  clickPipeUpdateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ClickPipeSchema),
  }),
  clickPipeUpdateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeUpdateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeSettingsGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    clickPipeId: t.String({ format: 'uuid' }),
  }),
  clickPipeSettingsGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ClickPipeSettingsSchema),
  }),
  clickPipeSettingsGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeSettingsGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeSettingsUpdateParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    clickPipeId: t.String({ format: 'uuid' }),
  }),
  clickPipeSettingsUpdateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ClickPipeSettingsSchema),
  }),
  clickPipeSettingsUpdateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeSettingsUpdateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeSchemaDiscoveryParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  clickPipeSchemaDiscoveryResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ClickPipeSchemaDiscoveryResponseSchema),
  }),
  clickPipeSchemaDiscoveryResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeSchemaDiscoveryResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeScalingUpdateParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    clickPipeId: t.String({ format: 'uuid' }),
  }),
  clickPipeScalingUpdateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ClickPipeSchema),
  }),
  clickPipeScalingUpdateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeScalingUpdateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeStateUpdateParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    clickPipeId: t.String({ format: 'uuid' }),
  }),
  clickPipeStateUpdateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ClickPipeSchema),
  }),
  clickPipeStateUpdateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeStateUpdateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeCdcScalingGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  clickPipeCdcScalingGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ClickPipesCdcScalingSchema),
  }),
  clickPipeCdcScalingGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeCdcScalingGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeCdcScalingUpdateParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  clickPipeCdcScalingUpdateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ClickPipesCdcScalingSchema),
  }),
  clickPipeCdcScalingUpdateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeCdcScalingUpdateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackListDashboardsParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  clickStackListDashboardsResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(t.Array(ClickStackDashboardResponseSchema)),
  }),
  clickStackListDashboardsResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackListDashboardsResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackCreateDashboardParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  clickStackCreateDashboardResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ClickStackDashboardResponseSchema),
  }),
  clickStackCreateDashboardResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackCreateDashboardResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackGetDashboardParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    clickStackDashboardId: t.String(),
  }),
  clickStackGetDashboardResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ClickStackDashboardResponseSchema),
  }),
  clickStackGetDashboardResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackGetDashboardResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackUpdateDashboardParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    clickStackDashboardId: t.String(),
  }),
  clickStackUpdateDashboardResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ClickStackDashboardResponseSchema),
  }),
  clickStackUpdateDashboardResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackUpdateDashboardResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackDeleteDashboardParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    clickStackDashboardId: t.String(),
  }),
  clickStackDeleteDashboardResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackDeleteDashboardResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackDeleteDashboardResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackValidateDashboardParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  clickStackValidateDashboardResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ClickStackValidateDashboardResponseSchema),
  }),
  clickStackValidateDashboardResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackValidateDashboardResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackListAlertsParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  clickStackListAlertsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 1000 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    tag: t.Optional(t.Array(t.String({ maxLength: 32 }), { maxItems: 50 })),
    search: t.Optional(t.String({ maxLength: 512 })),
    source: t.Optional(
      t.Array(t.UnionEnum(['saved_search', 'tile', 'inline'], { default: undefined })),
    ),
    state: t.Optional(
      t.Array(
        t.UnionEnum(['ALERT', 'OK', 'INSUFFICIENT_DATA', 'DISABLED', 'PENDING'], {
          default: undefined,
        }),
      ),
    ),
  }),
  clickStackListAlertsResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(t.Array(ClickStackAlertResponseSchema)),
  }),
  clickStackListAlertsResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackListAlertsResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackCreateAlertParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  clickStackCreateAlertResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ClickStackAlertResponseSchema),
  }),
  clickStackCreateAlertResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackCreateAlertResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackListSourcesParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  clickStackListSourcesResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(t.Array(ClickStackSourceSchema)),
  }),
  clickStackListSourcesResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackListSourcesResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackCreateSourceParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  clickStackCreateSourceResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ClickStackSourceSchema),
  }),
  clickStackCreateSourceResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackCreateSourceResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackGetSourceParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    clickStackSourceId: t.String(),
  }),
  clickStackGetSourceResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ClickStackSourceSchema),
  }),
  clickStackGetSourceResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackGetSourceResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackUpdateSourceParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    clickStackSourceId: t.String(),
  }),
  clickStackUpdateSourceResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ClickStackSourceSchema),
  }),
  clickStackUpdateSourceResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackUpdateSourceResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackDeleteSourceParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    clickStackSourceId: t.String(),
  }),
  clickStackDeleteSourceResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackDeleteSourceResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackDeleteSourceResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackGetAlertParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    clickStackAlertId: t.String(),
  }),
  clickStackGetAlertResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ClickStackAlertResponseSchema),
  }),
  clickStackGetAlertResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackGetAlertResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackUpdateAlertParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    clickStackAlertId: t.String(),
  }),
  clickStackUpdateAlertResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ClickStackAlertResponseSchema),
  }),
  clickStackUpdateAlertResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackUpdateAlertResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackDeleteAlertParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    clickStackAlertId: t.String(),
  }),
  clickStackDeleteAlertResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackDeleteAlertResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackDeleteAlertResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackSilenceAlertParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    clickStackAlertId: t.String(),
  }),
  clickStackSilenceAlertResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ClickStackAlertResponseSchema),
  }),
  clickStackSilenceAlertResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackSilenceAlertResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackUnsilenceAlertParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    clickStackAlertId: t.String(),
  }),
  clickStackUnsilenceAlertResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackUnsilenceAlertResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackUnsilenceAlertResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackListWebhooksParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  clickStackListWebhooksQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 1000 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  clickStackListWebhooksResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(t.Array(ClickStackWebhookSchema)),
  }),
  clickStackListWebhooksResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackListWebhooksResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackCreateWebhookParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  clickStackCreateWebhookResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ClickStackWebhookSchema),
  }),
  clickStackCreateWebhookResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackCreateWebhookResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackValidateWebhookParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  clickStackValidateWebhookResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ClickStackValidateWebhookResponseSchema),
  }),
  clickStackValidateWebhookResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackValidateWebhookResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackUpdateWebhookParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    clickStackWebhookId: t.String(),
  }),
  clickStackUpdateWebhookResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ClickStackWebhookSchema),
  }),
  clickStackUpdateWebhookResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackUpdateWebhookResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackDeleteWebhookParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    clickStackWebhookId: t.String(),
  }),
  clickStackDeleteWebhookResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackDeleteWebhookResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackDeleteWebhookResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackListRolesParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  clickStackListRolesResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(t.Array(ClickStackRoleSchema)),
  }),
  clickStackListRolesResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackListRolesResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackCreateRoleParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  clickStackCreateRoleResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ClickStackRoleSchema),
  }),
  clickStackCreateRoleResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackCreateRoleResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackGetRoleParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    clickStackRoleId: t.String(),
  }),
  clickStackGetRoleResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ClickStackRoleSchema),
  }),
  clickStackGetRoleResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackGetRoleResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackUpdateRoleParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    clickStackRoleId: t.String(),
  }),
  clickStackUpdateRoleResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ClickStackRoleSchema),
  }),
  clickStackUpdateRoleResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackUpdateRoleResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackDeleteRoleParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    clickStackRoleId: t.String(),
  }),
  clickStackDeleteRoleResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackDeleteRoleResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackDeleteRoleResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackListSavedSearchesParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  clickStackListSavedSearchesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 1000 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  clickStackListSavedSearchesResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(t.Array(ClickStackSavedSearchSchema)),
  }),
  clickStackListSavedSearchesResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackListSavedSearchesResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackCreateSavedSearchParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  clickStackCreateSavedSearchResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ClickStackSavedSearchSchema),
  }),
  clickStackCreateSavedSearchResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackCreateSavedSearchResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackGetSavedSearchParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    clickStackSavedSearchId: t.String(),
  }),
  clickStackGetSavedSearchResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ClickStackSavedSearchSchema),
  }),
  clickStackGetSavedSearchResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackGetSavedSearchResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackUpdateSavedSearchParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    clickStackSavedSearchId: t.String(),
  }),
  clickStackUpdateSavedSearchResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ClickStackSavedSearchSchema),
  }),
  clickStackUpdateSavedSearchResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackUpdateSavedSearchResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackDeleteSavedSearchParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    clickStackSavedSearchId: t.String(),
  }),
  clickStackDeleteSavedSearchResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackDeleteSavedSearchResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickStackDeleteSavedSearchResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresServiceGetListParams: t.Object({ organizationId: t.String({ format: 'uuid' }) }),
  postgresServiceGetListResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(t.Array(PostgresServiceListItemSchema)),
  }),
  postgresServiceGetListResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresServiceGetListResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresServiceCreateParams: t.Object({ organizationId: t.String({ format: 'uuid' }) }),
  postgresServiceCreateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(PostgresServiceSchema),
  }),
  postgresServiceCreateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresServiceCreateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresOrgPrometheusGetParams: t.Object({ organizationId: t.String({ format: 'uuid' }) }),
  postgresOrgPrometheusGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresOrgPrometheusGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresServiceGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    postgresId: t.String({ format: 'uuid' }),
  }),
  postgresServiceGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(PostgresServiceSchema),
  }),
  postgresServiceGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresServiceGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresServiceDeleteParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    postgresId: t.String({ format: 'uuid' }),
  }),
  postgresServiceDeleteResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresServiceDeleteResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresServiceDeleteResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresServicePatchParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    postgresId: t.String({ format: 'uuid' }),
  }),
  postgresServicePatchResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(PostgresServiceSchema),
  }),
  postgresServicePatchResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresServicePatchResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresServiceCertsGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    postgresId: t.String({ format: 'uuid' }),
  }),
  postgresServiceCertsGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresServiceCertsGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresInstanceRestoreParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    postgresId: t.String({ format: 'uuid' }),
  }),
  postgresInstanceRestoreResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(PostgresServiceSchema),
  }),
  postgresInstanceRestoreResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresInstanceRestoreResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresServiceSetPasswordParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    postgresId: t.String({ format: 'uuid' }),
  }),
  postgresServiceSetPasswordResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(PostgresServicePasswordResourceSchema),
  }),
  postgresServiceSetPasswordResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresServiceSetPasswordResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresServicePatchStateParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    postgresId: t.String({ format: 'uuid' }),
  }),
  postgresServicePatchStateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(PostgresServiceSchema),
  }),
  postgresServicePatchStateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresServicePatchStateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresInstanceCreateReadReplicaParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    postgresId: t.String({ format: 'uuid' }),
  }),
  postgresInstanceCreateReadReplicaResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(PostgresServiceSchema),
  }),
  postgresInstanceCreateReadReplicaResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresInstanceCreateReadReplicaResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresInstanceConfigGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    postgresId: t.String({ format: 'uuid' }),
  }),
  postgresInstanceConfigGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(PostgresInstanceConfigSchema),
  }),
  postgresInstanceConfigGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresInstanceConfigGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresInstanceConfigPostParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    postgresId: t.String({ format: 'uuid' }),
  }),
  postgresInstanceConfigPostResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(PostgresInstanceUpdateConfigResponseSchema),
  }),
  postgresInstanceConfigPostResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresInstanceConfigPostResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresInstanceConfigPatchParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    postgresId: t.String({ format: 'uuid' }),
  }),
  postgresInstanceConfigPatchResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(PostgresInstanceUpdateConfigResponseSchema),
  }),
  postgresInstanceConfigPatchResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresInstanceConfigPatchResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresInstancePrometheusGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    postgresId: t.String({ format: 'uuid' }),
  }),
  postgresInstancePrometheusGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresInstancePrometheusGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresInstanceMetricsGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    postgresId: t.String({ format: 'uuid' }),
  }),
  postgresInstanceMetricsGetQuery: t.Object({
    from_date: t.Date(),
    to_date: t.Date(),
    bucket_size_seconds: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  postgresInstanceMetricsGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(PostgresMetricsSchema),
  }),
  postgresInstanceMetricsGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresInstanceMetricsGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresPrivateEndpointGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    postgresId: t.String({ format: 'uuid' }),
  }),
  postgresPrivateEndpointGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(PostgresPrivateEndpointSchema),
  }),
  postgresPrivateEndpointGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresPrivateEndpointGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresPrivateEndpointPostParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    postgresId: t.String({ format: 'uuid' }),
  }),
  postgresPrivateEndpointPostResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(PostgresPrivateEndpointSchema),
  }),
  postgresPrivateEndpointPostResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresPrivateEndpointPostResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresPrivateEndpointDeleteParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    postgresId: t.String({ format: 'uuid' }),
  }),
  postgresPrivateEndpointDeleteResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresPrivateEndpointDeleteResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresPrivateEndpointDeleteResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresPrivateEndpointPatchParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    postgresId: t.String({ format: 'uuid' }),
  }),
  postgresPrivateEndpointPatchResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(PostgresPrivateEndpointSchema),
  }),
  postgresPrivateEndpointPatchResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresPrivateEndpointPatchResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresServiceBackupGetListParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    postgresId: t.String({ format: 'uuid' }),
  }),
  postgresServiceBackupGetListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
    cursor: t.Optional(t.String()),
  }),
  postgresServiceBackupGetListResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(t.Array(PostgresBackupSchema)),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum number of results returned in this page.',
      }),
    ),
    totalCount: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
        }),
        t.Null(),
      ]),
    ),
    nextCursor: t.Optional(
      t.Union([
        t.String({
          description:
            'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
        }),
        t.Null(),
      ]),
    ),
  }),
  postgresServiceBackupGetListResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresServiceBackupGetListResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  slowQueryPatternsGetListParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    postgresId: t.String({ format: 'uuid' }),
  }),
  slowQueryPatternsGetListQuery: t.Object({
    from_date: t.Date(),
    to_date: t.Date(),
    db_name: t.Optional(t.String()),
    db_user: t.Optional(t.String()),
    db_operation: t.Optional(t.String()),
    app: t.Optional(t.String()),
    sort_by: t.Optional(
      t.UnionEnum(
        [
          'total_duration',
          'avg_duration',
          'call_count',
          'total_blks_read',
          'total_cpu_time',
          'error_count',
          'max_duration',
          'p50_duration',
          'p95_duration',
          'p99_duration',
          'total_rows',
          'total_shared_blks_hit',
          'total_wal_bytes',
        ],
        { default: 'total_duration' },
      ),
    ),
    sort_order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 20 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  slowQueryPatternsGetListResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(t.Array(PostgresSlowQueryPatternSchema)),
  }),
  slowQueryPatternsGetListResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  slowQueryPatternsGetListResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  slowQueryPatternGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    postgresId: t.String({ format: 'uuid' }),
    queryId: t.String(),
  }),
  slowQueryPatternGetQuery: t.Object({
    db_name: t.String(),
    db_user: t.String(),
    db_operation: t.String(),
    app: t.Optional(t.String()),
    timestamp: t.Optional(t.Date()),
  }),
  slowQueryPatternGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(PostgresSlowQueryPatternDetailSchema),
  }),
  slowQueryPatternGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  slowQueryPatternGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresBlockingQueriesGetListParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    postgresId: t.String({ format: 'uuid' }),
  }),
  postgresBlockingQueriesGetListQuery: t.Object({
    from_date: t.Date(),
    to_date: t.Date(),
    db_name: t.Optional(t.String()),
    db_user: t.Optional(t.String()),
    app: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 2000, default: 50 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  postgresBlockingQueriesGetListResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(t.Array(PostgresBlockingQuerySchema)),
  }),
  postgresBlockingQueriesGetListResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresBlockingQueriesGetListResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresLogsGetListParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    postgresId: t.String({ format: 'uuid' }),
  }),
  postgresLogsGetListQuery: t.Object({
    from_date: t.Date(),
    to_date: t.Date(),
    body_contains: t.Optional(t.String()),
    severity: t.Optional(
      t.UnionEnum(['DEBUG', 'LOG', 'INFO', 'NOTICE', 'WARNING', 'ERROR', 'FATAL', 'PANIC'], {
        default: undefined,
      }),
    ),
    sort_order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 2000, default: 50 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  postgresLogsGetListResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(t.Array(PostgresLogEntrySchema)),
  }),
  postgresLogsGetListResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  postgresLogsGetListResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationPrivateEndpointConfigGetListParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
  }),
  organizationPrivateEndpointConfigGetListQuery: t.Object({
    cloud_provider: t.String(),
    region_id: t.String(),
  }),
  organizationPrivateEndpointConfigGetListResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(OrganizationCloudRegionPrivateEndpointConfigSchema),
  }),
  organizationPrivateEndpointConfigGetListResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationPrivateEndpointConfigGetListResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationByocInfrastructureCreateParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
  }),
  organizationByocInfrastructureCreateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ByocConfigSchema),
  }),
  organizationByocInfrastructureCreateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationByocInfrastructureCreateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationByocInfrastructureValidateParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
  }),
  organizationByocInfrastructureValidateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ByocInfrastructureValidationSchema),
  }),
  organizationByocInfrastructureValidateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationByocInfrastructureValidateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationByocInfrastructureEnrollmentTokenCreateParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    byocInfrastructureId: t.String({ format: 'uuid' }),
  }),
  organizationByocInfrastructureEnrollmentTokenCreateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ByocInfrastructureEnrollmentTokenSchema),
  }),
  organizationByocInfrastructureEnrollmentTokenCreateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationByocInfrastructureEnrollmentTokenCreateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationByocInfrastructureGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    byocInfrastructureId: t.String({ format: 'uuid' }),
  }),
  organizationByocInfrastructureGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ByocInfrastructureDetailsSchema),
  }),
  organizationByocInfrastructureGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationByocInfrastructureGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationByocInfrastructureDeleteParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    byocInfrastructureId: t.String({ format: 'uuid' }),
  }),
  organizationByocInfrastructureDeleteResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationByocInfrastructureDeleteResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationByocInfrastructureDeleteResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationByocInfrastructureUpdateParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    byocInfrastructureId: t.String({ format: 'uuid' }),
  }),
  organizationByocInfrastructureUpdateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ByocConfigSchema),
  }),
  organizationByocInfrastructureUpdateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationByocInfrastructureUpdateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationByocInfrastructureProgressGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    byocInfrastructureId: t.String({ format: 'uuid' }),
  }),
  organizationByocInfrastructureProgressGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ByocInfrastructureProgressSchema),
  }),
  organizationByocInfrastructureProgressGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationByocInfrastructureProgressGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationByocInfrastructureTagsGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    byocInfrastructureId: t.String({ format: 'uuid' }),
  }),
  organizationByocInfrastructureTagsGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ByocInfrastructureTagsResponseSchema),
  }),
  organizationByocInfrastructureTagsGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationByocInfrastructureTagsGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationByocInfrastructurePrivateEndpointConfigGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    byocInfrastructureId: t.String({ format: 'uuid' }),
  }),
  organizationByocInfrastructurePrivateEndpointConfigGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ByocInfrastructurePrivateEndpointConfigSchema),
  }),
  organizationByocInfrastructurePrivateEndpointConfigGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationByocInfrastructurePrivateEndpointConfigGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationByocInfrastructureCustomerAuthorizedAccessGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    byocInfrastructureId: t.String({ format: 'uuid' }),
  }),
  organizationByocInfrastructureCustomerAuthorizedAccessGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ByocCustomerAuthorizedAccessSchema),
  }),
  organizationByocInfrastructureCustomerAuthorizedAccessGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationByocInfrastructureCustomerAuthorizedAccessGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationByocInfrastructureCustomerAuthorizedAccessUpdateParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    byocInfrastructureId: t.String({ format: 'uuid' }),
  }),
  organizationByocInfrastructureCustomerAuthorizedAccessUpdateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ByocCustomerAuthorizedAccessSchema),
  }),
  organizationByocInfrastructureCustomerAuthorizedAccessUpdateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  organizationByocInfrastructureCustomerAuthorizedAccessUpdateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeReversePrivateEndpointGetListParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  clickPipeReversePrivateEndpointGetListResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(t.Array(ReversePrivateEndpointSchema)),
  }),
  clickPipeReversePrivateEndpointGetListResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeReversePrivateEndpointGetListResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeReversePrivateEndpointCreateParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
  }),
  clickPipeReversePrivateEndpointCreateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ReversePrivateEndpointSchema),
  }),
  clickPipeReversePrivateEndpointCreateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeReversePrivateEndpointCreateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeReversePrivateEndpointGetParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    reversePrivateEndpointId: t.String({ format: 'uuid' }),
  }),
  clickPipeReversePrivateEndpointGetResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ReversePrivateEndpointSchema),
  }),
  clickPipeReversePrivateEndpointGetResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeReversePrivateEndpointGetResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeReversePrivateEndpointDeleteParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    reversePrivateEndpointId: t.String({ format: 'uuid' }),
  }),
  clickPipeReversePrivateEndpointDeleteResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeReversePrivateEndpointDeleteResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeReversePrivateEndpointDeleteResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeReversePrivateEndpointUpdateParams: t.Object({
    organizationId: t.String({ format: 'uuid' }),
    serviceId: t.String({ format: 'uuid' }),
    reversePrivateEndpointId: t.String({ format: 'uuid' }),
  }),
  clickPipeReversePrivateEndpointUpdateResponse200: t.Object({
    status: t.Optional(t.Number({ example: 200, description: 'HTTP status code.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
    result: t.Optional(ReversePrivateEndpointSchema),
  }),
  clickPipeReversePrivateEndpointUpdateResponse400: t.Object({
    status: t.Optional(t.Number({ example: 400, description: 'HTTP status code.' })),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  clickPipeReversePrivateEndpointUpdateResponse500: t.Object({
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'HTTP status code.' }),
    ),
    error: t.Optional(t.String({ description: 'Detailed error description.' })),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique id assigned to every request. UUIDv4' }),
    ),
  }),
  queryApiEndpointListParams: t.Object({
    organizationId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested organization.',
    }),
    serviceId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested service.',
    }),
  }),
  queryApiEndpointListQuery: t.Object({
    cursor: t.Optional(
      t.String({ description: 'Cursor returned as `nextCursor` on the previous page.' }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 100,
        exclusiveMinimum: 0,
        description:
          'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
        default: 100,
      }),
    ),
  }),
  queryApiEndpointListResponse200: t.Object(
    {
      result: t.Array(PublicQueryApiEndpointListItemSchema, {
        description: 'Active Query API endpoints for the service.',
      }),
      limit: t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum number of results returned in this page.',
      }),
      totalCount: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        description:
          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
      }),
      nextCursor: t.Union([t.String(), t.Null()], {
        description:
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
      }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  queryApiEndpointListResponse400: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 400,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  queryApiEndpointListResponse403: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 403,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  queryApiEndpointListResponse404: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 404,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  queryApiEndpointListResponse500: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 500,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: t.Unknown() },
  ),
  queryApiEndpointCreateParams: t.Object({
    organizationId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested organization.',
    }),
    serviceId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested service.',
    }),
  }),
  queryApiEndpointCreateResponse201: t.Object(
    {
      status: t.Integer({
        maximum: 9007199254740991,
        example: 201,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
      result: PublicQueryApiEndpointSchema,
    },
    { additionalProperties: false },
  ),
  queryApiEndpointCreateResponse400: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 400,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  queryApiEndpointCreateResponse403: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 403,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  queryApiEndpointCreateResponse404: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 404,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  queryApiEndpointCreateResponse500: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 500,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: t.Unknown() },
  ),
  queryApiEndpointGetParams: t.Object({
    organizationId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested organization.',
    }),
    serviceId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested service.',
    }),
    endpointId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested Query API endpoint.',
    }),
  }),
  queryApiEndpointGetResponse200: t.Object(
    {
      status: t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
      result: PublicQueryApiEndpointSchema,
    },
    { additionalProperties: false },
  ),
  queryApiEndpointGetResponse400: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      issues: t.Optional(
        t.Array(
          t.Object(
            {
              path: t.Array(t.Union([t.String(), t.Number()]), {
                description: 'Path to the invalid field.',
              }),
              code: t.String({ description: 'Validation issue code.' }),
              message: t.String({ description: 'Human-readable description of the issue.' }),
            },
            { additionalProperties: false },
          ),
          { description: 'Validation issues that caused the request to be rejected.' },
        ),
      ),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 400,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  queryApiEndpointGetResponse403: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 403,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  queryApiEndpointGetResponse404: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 404,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  queryApiEndpointGetResponse500: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 500,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: t.Unknown() },
  ),
  queryApiEndpointUpdateParams: t.Object({
    organizationId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested organization.',
    }),
    serviceId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested service.',
    }),
    endpointId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested Query API endpoint.',
    }),
  }),
  queryApiEndpointUpdateResponse200: t.Object(
    {
      status: t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
      result: PublicQueryApiEndpointSchema,
    },
    { additionalProperties: false },
  ),
  queryApiEndpointUpdateResponse400: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 400,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  queryApiEndpointUpdateResponse403: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 403,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  queryApiEndpointUpdateResponse404: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 404,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  queryApiEndpointUpdateResponse409: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 409,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  queryApiEndpointUpdateResponse500: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 500,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: t.Unknown() },
  ),
  queryApiEndpointDeleteParams: t.Object({
    organizationId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested organization.',
    }),
    serviceId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested service.',
    }),
    endpointId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested Query API endpoint.',
    }),
  }),
  queryApiEndpointDeleteResponse200: t.Object(
    {
      status: t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  queryApiEndpointDeleteResponse400: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      issues: t.Optional(
        t.Array(
          t.Object(
            {
              path: t.Array(t.Union([t.String(), t.Number()]), {
                description: 'Path to the invalid field.',
              }),
              code: t.String({ description: 'Validation issue code.' }),
              message: t.String({ description: 'Human-readable description of the issue.' }),
            },
            { additionalProperties: false },
          ),
          { description: 'Validation issues that caused the request to be rejected.' },
        ),
      ),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 400,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  queryApiEndpointDeleteResponse403: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 403,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  queryApiEndpointDeleteResponse404: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 404,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  queryApiEndpointDeleteResponse409: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 409,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  queryApiEndpointDeleteResponse500: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 500,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: t.Unknown() },
  ),
  savedQueryListParams: t.Object({
    organizationId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested organization.',
    }),
    serviceId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested service.',
    }),
  }),
  savedQueryListQuery: t.Object({
    cursor: t.Optional(
      t.String({ description: 'Cursor returned as `nextCursor` on the previous page.' }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 100,
        exclusiveMinimum: 0,
        description:
          'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
        default: 100,
      }),
    ),
  }),
  savedQueryListResponse200: t.Object(
    {
      result: t.Array(PublicSavedQueryListItemSchema, {
        description: 'Saved queries for the service.',
      }),
      limit: t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum number of results returned in this page.',
      }),
      totalCount: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        description:
          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
      }),
      nextCursor: t.Union([t.String(), t.Null()], {
        description:
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
      }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  savedQueryListResponse400: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      issues: t.Optional(
        t.Array(
          t.Object(
            {
              path: t.Array(t.Union([t.String(), t.Number()]), {
                description: 'Path to the invalid field.',
              }),
              code: t.String({ description: 'Validation issue code.' }),
              message: t.String({ description: 'Human-readable description of the issue.' }),
            },
            { additionalProperties: false },
          ),
          { description: 'Validation issues that caused the request to be rejected.' },
        ),
      ),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 400,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  savedQueryListResponse403: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 403,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  savedQueryListResponse404: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 404,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  savedQueryListResponse500: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 500,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: t.Unknown() },
  ),
  savedQueryCreateParams: t.Object({
    organizationId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested organization.',
    }),
    serviceId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested service.',
    }),
  }),
  savedQueryCreateResponse201: t.Object(
    {
      status: t.Integer({
        maximum: 9007199254740991,
        example: 201,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
      result: PublicSavedQuerySchema,
    },
    { additionalProperties: false },
  ),
  savedQueryCreateResponse400: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      issues: t.Optional(
        t.Array(
          t.Object(
            {
              path: t.Array(t.Union([t.String(), t.Number()]), {
                description: 'Path to the invalid field.',
              }),
              code: t.String({ description: 'Validation issue code.' }),
              message: t.String({ description: 'Human-readable description of the issue.' }),
            },
            { additionalProperties: false },
          ),
          { description: 'Validation issues that caused the request to be rejected.' },
        ),
      ),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 400,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  savedQueryCreateResponse403: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 403,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  savedQueryCreateResponse404: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 404,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  savedQueryCreateResponse409: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 409,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  savedQueryCreateResponse500: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 500,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: t.Unknown() },
  ),
  savedQueryGetParams: t.Object({
    organizationId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested organization.',
    }),
    serviceId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested service.',
    }),
    queryId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested saved query.',
    }),
  }),
  savedQueryGetResponse200: t.Object(
    {
      status: t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
      result: PublicSavedQuerySchema,
    },
    { additionalProperties: false },
  ),
  savedQueryGetResponse400: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      issues: t.Optional(
        t.Array(
          t.Object(
            {
              path: t.Array(t.Union([t.String(), t.Number()]), {
                description: 'Path to the invalid field.',
              }),
              code: t.String({ description: 'Validation issue code.' }),
              message: t.String({ description: 'Human-readable description of the issue.' }),
            },
            { additionalProperties: false },
          ),
          { description: 'Validation issues that caused the request to be rejected.' },
        ),
      ),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 400,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  savedQueryGetResponse403: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 403,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  savedQueryGetResponse404: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 404,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  savedQueryGetResponse500: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 500,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: t.Unknown() },
  ),
  savedQueryUpdateParams: t.Object({
    organizationId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested organization.',
    }),
    serviceId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested service.',
    }),
    queryId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested saved query.',
    }),
  }),
  savedQueryUpdateResponse200: t.Object(
    {
      status: t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
      result: PublicSavedQuerySchema,
    },
    { additionalProperties: false },
  ),
  savedQueryUpdateResponse400: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      issues: t.Optional(
        t.Array(
          t.Object(
            {
              path: t.Array(t.Union([t.String(), t.Number()]), {
                description: 'Path to the invalid field.',
              }),
              code: t.String({ description: 'Validation issue code.' }),
              message: t.String({ description: 'Human-readable description of the issue.' }),
            },
            { additionalProperties: false },
          ),
          { description: 'Validation issues that caused the request to be rejected.' },
        ),
      ),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 400,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  savedQueryUpdateResponse403: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 403,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  savedQueryUpdateResponse404: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 404,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  savedQueryUpdateResponse409: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 409,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  savedQueryUpdateResponse500: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 500,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: t.Unknown() },
  ),
  savedQueryDeleteParams: t.Object({
    organizationId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested organization.',
    }),
    serviceId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested service.',
    }),
    queryId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested saved query.',
    }),
  }),
  savedQueryDeleteResponse200: t.Object(
    {
      status: t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  savedQueryDeleteResponse400: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      issues: t.Optional(
        t.Array(
          t.Object(
            {
              path: t.Array(t.Union([t.String(), t.Number()]), {
                description: 'Path to the invalid field.',
              }),
              code: t.String({ description: 'Validation issue code.' }),
              message: t.String({ description: 'Human-readable description of the issue.' }),
            },
            { additionalProperties: false },
          ),
          { description: 'Validation issues that caused the request to be rejected.' },
        ),
      ),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 400,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  savedQueryDeleteResponse403: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 403,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  savedQueryDeleteResponse404: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 404,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  savedQueryDeleteResponse409: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 409,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  savedQueryDeleteResponse500: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 500,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: t.Unknown() },
  ),
  udfUploadSessionCreateParams: t.Object({
    organizationId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested organization.',
    }),
  }),
  udfUploadSessionCreateResponse201: t.Object(
    {
      status: t.Integer({
        maximum: 9007199254740991,
        example: 201,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
      result: UdfUploadSessionSchema,
    },
    { additionalProperties: false },
  ),
  udfUploadSessionCreateResponse400: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      issues: t.Optional(
        t.Array(
          t.Object(
            {
              path: t.Array(t.Union([t.String(), t.Number()]), {
                description: 'Path to the invalid field.',
              }),
              code: t.String({ description: 'Validation issue code.' }),
              message: t.String({ description: 'Human-readable description of the issue.' }),
            },
            { additionalProperties: false },
          ),
          { description: 'Validation issues that caused the request to be rejected.' },
        ),
      ),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 400,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfUploadSessionCreateResponse500: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 500,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: t.Unknown() },
  ),
  udfListParams: t.Object({
    organizationId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested organization.',
    }),
  }),
  udfListQuery: t.Object({
    cursor: t.Optional(
      t.String({ description: 'Cursor returned as `nextCursor` on the previous page.' }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 100,
        exclusiveMinimum: 0,
        description:
          'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
        default: 100,
      }),
    ),
  }),
  udfListResponse200: t.Object(
    {
      result: t.Array(UdfSchema, {
        description: 'Latest version of each UDF in the organization.',
      }),
      limit: t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum number of results returned in this page.',
      }),
      totalCount: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        description:
          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
      }),
      nextCursor: t.Union([t.String(), t.Null()], {
        description:
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
      }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfListResponse400: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      issues: t.Optional(
        t.Array(
          t.Object(
            {
              path: t.Array(t.Union([t.String(), t.Number()]), {
                description: 'Path to the invalid field.',
              }),
              code: t.String({ description: 'Validation issue code.' }),
              message: t.String({ description: 'Human-readable description of the issue.' }),
            },
            { additionalProperties: false },
          ),
          { description: 'Validation issues that caused the request to be rejected.' },
        ),
      ),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 400,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfListResponse500: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 500,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: t.Unknown() },
  ),
  udfCreateParams: t.Object({
    organizationId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested organization.',
    }),
  }),
  udfCreateResponse201: t.Object(
    {
      status: t.Integer({
        maximum: 9007199254740991,
        example: 201,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
      result: UdfSchema,
    },
    { additionalProperties: false },
  ),
  udfCreateResponse400: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      issues: t.Optional(
        t.Array(
          t.Object(
            {
              path: t.Array(t.Union([t.String(), t.Number()]), {
                description: 'Path to the invalid field.',
              }),
              code: t.String({ description: 'Validation issue code.' }),
              message: t.String({ description: 'Human-readable description of the issue.' }),
            },
            { additionalProperties: false },
          ),
          { description: 'Validation issues that caused the request to be rejected.' },
        ),
      ),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 400,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfCreateResponse403: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 403,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfCreateResponse409: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 409,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfCreateResponse410: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 410,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfCreateResponse500: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 500,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: t.Unknown() },
  ),
  udfGetParams: t.Object({
    organizationId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested organization.',
    }),
    functionName: t.String({ pattern: '^[A-Za-z][A-Za-z0-9_]*$', description: 'Name of the UDF.' }),
  }),
  udfGetResponse200: t.Object(
    {
      status: t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
      result: UdfSchema,
    },
    { additionalProperties: false },
  ),
  udfGetResponse400: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      issues: t.Optional(
        t.Array(
          t.Object(
            {
              path: t.Array(t.Union([t.String(), t.Number()]), {
                description: 'Path to the invalid field.',
              }),
              code: t.String({ description: 'Validation issue code.' }),
              message: t.String({ description: 'Human-readable description of the issue.' }),
            },
            { additionalProperties: false },
          ),
          { description: 'Validation issues that caused the request to be rejected.' },
        ),
      ),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 400,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfGetResponse404: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 404,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfGetResponse500: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 500,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: t.Unknown() },
  ),
  udfDeleteParams: t.Object({
    organizationId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested organization.',
    }),
    functionName: t.String({ pattern: '^[A-Za-z][A-Za-z0-9_]*$', description: 'Name of the UDF.' }),
  }),
  udfDeleteResponse200: t.Object(
    {
      status: t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfDeleteResponse400: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      issues: t.Optional(
        t.Array(
          t.Object(
            {
              path: t.Array(t.Union([t.String(), t.Number()]), {
                description: 'Path to the invalid field.',
              }),
              code: t.String({ description: 'Validation issue code.' }),
              message: t.String({ description: 'Human-readable description of the issue.' }),
            },
            { additionalProperties: false },
          ),
          { description: 'Validation issues that caused the request to be rejected.' },
        ),
      ),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 400,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfDeleteResponse404: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 404,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfDeleteResponse409: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 409,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfDeleteResponse500: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 500,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: t.Unknown() },
  ),
  udfAttachmentListParams: t.Object({
    organizationId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested organization.',
    }),
    functionName: t.String({ pattern: '^[A-Za-z][A-Za-z0-9_]*$', description: 'Name of the UDF.' }),
  }),
  udfAttachmentListQuery: t.Object({
    cursor: t.Optional(
      t.String({ description: 'Cursor returned as `nextCursor` on the previous page.' }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 100,
        exclusiveMinimum: 0,
        description:
          'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
        default: 100,
      }),
    ),
  }),
  udfAttachmentListResponse200: t.Object(
    {
      result: t.Array(UdfAttachmentSchema, {
        description: 'Current service attachments for the UDF in this page.',
      }),
      limit: t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum number of results returned in this page.',
      }),
      totalCount: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        description:
          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
      }),
      nextCursor: t.Union([t.String(), t.Null()], {
        description:
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
      }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfAttachmentListResponse400: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      issues: t.Optional(
        t.Array(
          t.Object(
            {
              path: t.Array(t.Union([t.String(), t.Number()]), {
                description: 'Path to the invalid field.',
              }),
              code: t.String({ description: 'Validation issue code.' }),
              message: t.String({ description: 'Human-readable description of the issue.' }),
            },
            { additionalProperties: false },
          ),
          { description: 'Validation issues that caused the request to be rejected.' },
        ),
      ),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 400,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfAttachmentListResponse404: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 404,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfAttachmentListResponse500: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 500,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: t.Unknown() },
  ),
  udfAttachmentGetParams: t.Object({
    organizationId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested organization.',
    }),
    functionName: t.String({ pattern: '^[A-Za-z][A-Za-z0-9_]*$', description: 'Name of the UDF.' }),
    serviceId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested service.',
    }),
  }),
  udfAttachmentGetResponse200: t.Object(
    {
      status: t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
      result: UdfAttachmentSchema,
    },
    { additionalProperties: false },
  ),
  udfAttachmentGetResponse400: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      issues: t.Optional(
        t.Array(
          t.Object(
            {
              path: t.Array(t.Union([t.String(), t.Number()]), {
                description: 'Path to the invalid field.',
              }),
              code: t.String({ description: 'Validation issue code.' }),
              message: t.String({ description: 'Human-readable description of the issue.' }),
            },
            { additionalProperties: false },
          ),
          { description: 'Validation issues that caused the request to be rejected.' },
        ),
      ),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 400,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfAttachmentGetResponse404: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 404,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfAttachmentGetResponse500: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 500,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: t.Unknown() },
  ),
  udfAttachParams: t.Object({
    organizationId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested organization.',
    }),
    functionName: t.String({ pattern: '^[A-Za-z][A-Za-z0-9_]*$', description: 'Name of the UDF.' }),
    serviceId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested service.',
    }),
  }),
  udfAttachBody: t.Object({
    version: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        example: 1,
        description: 'Version to attach. When omitted, the latest ready version is attached.',
      }),
    ),
  }),
  udfAttachResponse200: t.Object(
    {
      status: t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
      result: UdfAttachmentSchema,
    },
    { additionalProperties: false },
  ),
  udfAttachResponse400: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 400,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfAttachResponse404: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 404,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfAttachResponse409: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 409,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfAttachResponse422: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 422,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfAttachResponse424: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      code: t.UnionEnum(['SERVICE_IDLE', 'SERVICE_NOT_RUNNING', 'SERVICE_STOPPED'], {
        description: 'Reason the attachment could not be started.',
        default: undefined,
      }),
      serviceState: t.UnionEnum(
        [
          'starting',
          'stopping',
          'terminating',
          'softdeleting',
          'awaking',
          'partially_running',
          'provisioning',
          'running',
          'stopped',
          'terminated',
          'softdeleted',
          'degraded',
          'failed',
          'idle',
        ],
        { description: 'Current state of the service.', default: undefined },
      ),
      canWake: t.Boolean({
        description: 'Whether the service can be woken before retrying the attachment.',
      }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 424,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfAttachResponse500: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 500,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: t.Unknown() },
  ),
  udfDetachParams: t.Object({
    organizationId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested organization.',
    }),
    functionName: t.String({ pattern: '^[A-Za-z][A-Za-z0-9_]*$', description: 'Name of the UDF.' }),
    serviceId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested service.',
    }),
  }),
  udfDetachResponse200: t.Object(
    {
      status: t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfDetachResponse400: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      issues: t.Optional(
        t.Array(
          t.Object(
            {
              path: t.Array(t.Union([t.String(), t.Number()]), {
                description: 'Path to the invalid field.',
              }),
              code: t.String({ description: 'Validation issue code.' }),
              message: t.String({ description: 'Human-readable description of the issue.' }),
            },
            { additionalProperties: false },
          ),
          { description: 'Validation issues that caused the request to be rejected.' },
        ),
      ),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 400,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfDetachResponse404: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 404,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfDetachResponse409: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 409,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfDetachResponse500: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 500,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: t.Unknown() },
  ),
  udfVersionListParams: t.Object({
    organizationId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested organization.',
    }),
    functionName: t.String({ pattern: '^[A-Za-z][A-Za-z0-9_]*$', description: 'Name of the UDF.' }),
  }),
  udfVersionListQuery: t.Object({
    cursor: t.Optional(
      t.String({ description: 'Cursor returned as `nextCursor` on the previous page.' }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 100,
        exclusiveMinimum: 0,
        description:
          'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
        default: 100,
      }),
    ),
  }),
  udfVersionListResponse200: t.Object(
    {
      result: t.Array(UdfSchema, { description: 'Versions of the UDF in this page.' }),
      limit: t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum number of results returned in this page.',
      }),
      totalCount: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        description:
          'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
      }),
      nextCursor: t.Union([t.String(), t.Null()], {
        description:
          'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
      }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfVersionListResponse400: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      issues: t.Optional(
        t.Array(
          t.Object(
            {
              path: t.Array(t.Union([t.String(), t.Number()]), {
                description: 'Path to the invalid field.',
              }),
              code: t.String({ description: 'Validation issue code.' }),
              message: t.String({ description: 'Human-readable description of the issue.' }),
            },
            { additionalProperties: false },
          ),
          { description: 'Validation issues that caused the request to be rejected.' },
        ),
      ),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 400,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfVersionListResponse404: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 404,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfVersionListResponse500: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 500,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: t.Unknown() },
  ),
  udfVersionCreateParams: t.Object({
    organizationId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested organization.',
    }),
    functionName: t.String({ pattern: '^[A-Za-z][A-Za-z0-9_]*$', description: 'Name of the UDF.' }),
  }),
  udfVersionCreateResponse201: t.Object(
    {
      status: t.Integer({
        maximum: 9007199254740991,
        example: 201,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
      result: UdfSchema,
    },
    { additionalProperties: false },
  ),
  udfVersionCreateResponse400: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      issues: t.Optional(
        t.Array(
          t.Object(
            {
              path: t.Array(t.Union([t.String(), t.Number()]), {
                description: 'Path to the invalid field.',
              }),
              code: t.String({ description: 'Validation issue code.' }),
              message: t.String({ description: 'Human-readable description of the issue.' }),
            },
            { additionalProperties: false },
          ),
          { description: 'Validation issues that caused the request to be rejected.' },
        ),
      ),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 400,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfVersionCreateResponse403: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 403,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfVersionCreateResponse404: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 404,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfVersionCreateResponse409: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 409,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfVersionCreateResponse410: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 410,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfVersionCreateResponse500: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 500,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: t.Unknown() },
  ),
  udfVersionDeleteParams: t.Object({
    organizationId: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
      description: 'ID of the requested organization.',
    }),
    functionName: t.String({ pattern: '^[A-Za-z][A-Za-z0-9_]*$', description: 'Name of the UDF.' }),
    version: t.Integer({
      maximum: 9007199254740991,
      exclusiveMinimum: 0,
      example: 1,
      description: 'Version number of the UDF.',
    }),
  }),
  udfVersionDeleteResponse200: t.Object(
    {
      status: t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfVersionDeleteResponse400: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      issues: t.Optional(
        t.Array(
          t.Object(
            {
              path: t.Array(t.Union([t.String(), t.Number()]), {
                description: 'Path to the invalid field.',
              }),
              code: t.String({ description: 'Validation issue code.' }),
              message: t.String({ description: 'Human-readable description of the issue.' }),
            },
            { additionalProperties: false },
          ),
          { description: 'Validation issues that caused the request to be rejected.' },
        ),
      ),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 400,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfVersionDeleteResponse404: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 404,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfVersionDeleteResponse409: t.Object(
    {
      error: t.String({ description: 'Human-readable error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 409,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: false },
  ),
  udfVersionDeleteResponse500: t.Object(
    {
      error: t.String({ description: 'Error message.' }),
      status: t.Integer({
        maximum: 9007199254740991,
        example: 500,
        description: 'HTTP status code.',
      }),
      requestId: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$',
        description: 'Unique id assigned to every request. UUIDv4',
      }),
    },
    { additionalProperties: t.Unknown() },
  ),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
