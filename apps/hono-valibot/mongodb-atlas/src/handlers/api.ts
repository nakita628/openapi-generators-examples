import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AWSCustomDNSEnabledViewSchema,
  AdaptiveSettingsUpdateRequestSchema,
  AddOrRemoveGroupRoleSchema,
  AddOrRemoveOrgRoleSchema,
  AddOrRemoveUserFromTeamSchema,
  AddUserToTeamSchema,
  AiModelApiKeyCreateRequestSchema,
  AiModelApiKeyUpdateRequestSchema,
  AiModelsRateLimitUpdateRequestSchema,
  AlertViewSchema,
  AlertsToggleSchema,
  ApiAtlasCollectionRestoreJobRequestSchema,
  ApiAtlasModifyEndpointServiceRequestViewSchema,
  ApiAtlasResourcePolicyCreateViewSchema,
  ApiAtlasResourcePolicyEditViewSchema,
  ApiAtlasSnapshotScheduleViewSchema,
  ApiPublicUsageDetailsQueryRequestSchema,
  ApiSearchDeploymentRequestViewSchema,
  ApiStandbyLinkFailoverRequestSchema,
  ApiStandbyLinkRequestSchema,
  AtlasOrganizationSchema,
  AtlasTenantClusterUpgradeRequest20240805Schema,
  AuditLogSchema,
  AuthFederationRoleMappingSchema,
  AutoEmbeddingInferenceScopeUpdateRequestSchema,
  BackupOnlineArchiveSchema,
  BackupOnlineArchiveCreateSchema,
  BackupRestoreJobSchema,
  BackupSnapshotSchema,
  BackupSnapshotRetentionSchema,
  BaseNetworkPeeringConnectionSettingsSchema,
  CloudAppUserSchema,
  CloudDatabaseUserSchema,
  CloudProviderAccessRoleRequestSchema,
  CloudProviderAccessRoleRequestUpdateSchema,
  CloudProviderContainerSchema,
  CloudProviderEndpointServiceRequestSchema,
  ClusterConfigurationValidationSchema,
  ClusterDescriptionProcessArgsSchema,
  ClusterOutageSimulationSchema,
  ClusterSearchIndexSchema,
  ConnectedOrgConfigSchema,
  CostExplorerFilterRequestBodySchema,
  CreateAtlasOrganizationApiKeySchema,
  CreateAtlasProjectApiKeySchema,
  CreateEndpointRequestSchema,
  CreateEphemeralClusterRequestSchema,
  CreateGroupMcpConfigRequestSchema,
  CreateOrgMcpConfigRequestSchema,
  CreateOrganizationRequestSchema,
  CreatePushBasedLogExportProjectRequestSchema,
  CustomZoneMappingsSchema,
  DataFederationLimitSchema,
  DataFederationTenantQueryLimitSchema,
  DataLakeTenantSchema,
  DataProtectionSettingsSchema,
  DatabaseRollingIndexRequestSchema,
  DiskBackupExportJobRequestSchema,
  DiskBackupOnDemandSnapshotRequestSchema,
  DiskBackupSnapshotAWSExportBucketRequestSchema,
  DiskBackupSnapshotRestoreJobSchema,
  DiskBackupSnapshotScheduleSchema,
  EARPrivateEndpointSchema,
  EmployeeAccessGrantViewSchema,
  EncryptionAtRestSchema,
  EventTypeForNdsGroupSchema,
  EventTypeForOrgSchema,
  FederationOidcIdentityProviderUpdateSchema,
  FederationSamlIdentityProviderUpdateSchema,
  FlexBackupRestoreJobCreate20241113Schema,
  FlexBackupSnapshotDownloadCreate20241113Schema,
  FlexClusterDescriptionCreate20241113Schema,
  FlexClusterDescriptionUpdate20241113Schema,
  GroupSchema,
  GroupAlertsConfigSchema,
  GroupInvitationRequestSchema,
  GroupInvitationUpdateRequestSchema,
  GroupMaintenanceWindowSchema,
  GroupMcpConfigUpdateRequestSchema,
  GroupMigrationRequestSchema,
  GroupServiceAccountRequestSchema,
  GroupServiceAccountRoleAssignmentSchema,
  GroupServiceAccountUpdateRequestSchema,
  GroupSettingsSchema,
  GroupUpdateSchema,
  GroupUserRequestSchema,
  InvoiceReportRequestSchema,
  LDAPVerifyConnectivityJobRequestParamsSchema,
  LegacyAtlasClusterSchema,
  LegacyAtlasTenantClusterUpgradeRequestSchema,
  LiveMigrationRequestSchema,
  LogIntegrationRequestSchema,
  ManagedNamespacesSchema,
  MetricIntegrationRequestSchema,
  MetricIntegrationUpdateRequestSchema,
  MongosTopologyCreateRequestSchema,
  MongosTopologyUpdateRequestSchema,
  NamespacesRequestSchema,
  NetworkPermissionEntrySchema,
  ObjectStoragePrivateEndpointRequestSchema,
  OrgDelegationSettingsUpdateRequestSchema,
  OrgLogIntegrationRequestSchema,
  OrgLogIntegrationUpdateRequestSchema,
  OrgMcpConfigUpdateRequestSchema,
  OrgServiceAccountRequestSchema,
  OrgServiceAccountUpdateRequestSchema,
  OrgUserRequestSchema,
  OrgUserUpdateRequestSchema,
  OrganizationInvitationRequestSchema,
  OrganizationInvitationUpdateRequestSchema,
  OrganizationMaintenanceSettingsUpdateRequestSchema,
  OrganizationSettingsSchema,
  OverloadProtectionSimulationRequestSchema,
  PinFCVViewSchema,
  PrivateEndpointConnectionStringCreateRequestSchema,
  PrivateEndpointConnectionStringUpdateRequestSchema,
  PrivateIPModeViewSchema,
  PrivateNetworkEndpointIdEntrySchema,
  ProjectSettingItemViewSchema,
  PushBasedLogExportProjectSchema,
  QuerySamplingCreateRequestSchema,
  QueryShapeUpdateRequestSchema,
  ReportGenerationRequestSchema,
  SandboxConfigRequestSchema,
  SandboxConfigUpdateRequestSchema,
  SearchIndexCreateRequestSchema,
  SearchIndexUpdateRequestSchema,
  ServerlessInstanceDescriptionSchema,
  ServerlessTenantCreateRequestSchema,
  ServerlessTenantEndpointUpdateSchema,
  ServiceAccountIPAccessListEntrySchema,
  ServiceAccountSecretRequestSchema,
  ShardKeyAnalysisRequestSchema,
  SqlInterfaceStatusUpdateRequestSchema,
  StreamsConnectionSchema,
  StreamsFailoverConnectionSchema,
  StreamsModifyStreamProcessorSchema,
  StreamsPrivateLinkConnectionSchema,
  StreamsPrivateLinkConnectionRequestSchema,
  StreamsProcessorRequestSchema,
  StreamsStartStreamProcessorWithSchema,
  StreamsTenantSchema,
  StreamsTenantUpdateRequestSchema,
  StreamsWorkspacePrivateEndpointRequestSchema,
  TargetOrgRequestSchema,
  TeamSchema,
  TeamRoleSchema,
  TeamUpdateSchema,
  TenantWithSampleConnectionsSchema,
  ThirdPartyIntegrationSchema,
  UpdateAtlasOrganizationApiKeySchema,
  UpdateAtlasProjectApiKeySchema,
  UpdateCustomDBRoleSchema,
  UpdateGroupRolesForUserSchema,
  UpdateOrgRolesForUserSchema,
  UpdateRequirePrivateNetworkingRequestViewSchema,
  UserAccessListRequestSchema,
  UserAccessRoleAssignmentSchema,
  UserCertSchema,
  UserCustomDBRoleSchema,
  UserSecuritySchema,
  VPCPeeringActionChallengeSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/atlas/v2',
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/alertConfigs/matchers/fieldNames',
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/clusters',
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/defaultGroupLimits',
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/defaultGroupLimits/:limitName',
    sValidator(
      'param',
      v.object({
        limitName: v.picklist([
          'MONGODB_USERS',
          'NUM_CLUSTERS',
          'NUM_SERVERLESS_MTMS',
          'NUM_USER_CUSTOM_ROLES',
          'MAX_NETWORK_PERMISSION_ENTRIES',
          'MAX_CROSS_REGION_NETWORK_PERMISSION_ENTRIES',
          'MAX_NODES_PER_PRIVATELINK_REGION',
          'BYTES_PROCESSED_QUERY',
          'BYTES_PROCESSED_DAILY',
          'BYTES_PROCESSED_WEEKLY',
          'BYTES_PROCESSED_MONTHLY',
          'NUM_PRIVATE_SERVICE_CONNECTIONS_PER_REGION_GROUP',
          'GCP_PSC_NAT_SUBNET_MASK',
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/eventTypes',
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/federationSettings/:federationSettingsId',
    sValidator(
      'param',
      v.object({
        federationSettingsId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs',
    sValidator(
      'param',
      v.object({
        federationSettingsId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs/:orgId',
    sValidator(
      'param',
      v.object({
        federationSettingsId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs/:orgId',
    sValidator(
      'param',
      v.object({
        federationSettingsId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs/:orgId',
    sValidator(
      'param',
      v.object({
        federationSettingsId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', ConnectedOrgConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs/:orgId/roleMappings',
    sValidator(
      'param',
      v.object({
        federationSettingsId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs/:orgId/roleMappings',
    sValidator(
      'param',
      v.object({
        federationSettingsId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', AuthFederationRoleMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs/:orgId/roleMappings/:id',
    sValidator(
      'param',
      v.object({
        federationSettingsId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
        ),
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs/:orgId/roleMappings/:id',
    sValidator(
      'param',
      v.object({
        federationSettingsId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
        ),
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', AuthFederationRoleMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs/:orgId/roleMappings/:id',
    sValidator(
      'param',
      v.object({
        federationSettingsId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
        ),
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/federationSettings/:federationSettingsId/identityProviders',
    sValidator(
      'param',
      v.object({
        federationSettingsId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        protocol: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.picklist(['SAML', 'OIDC']), 'SAML')),
          ),
        ),
        idpType: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.picklist(['WORKFORCE', 'WORKLOAD']), 'WORKFORCE')),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/federationSettings/:federationSettingsId/identityProviders',
    sValidator(
      'param',
      v.object({
        federationSettingsId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FederationOidcIdentityProviderUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/federationSettings/:federationSettingsId/identityProviders/:identityProviderId',
    sValidator(
      'param',
      v.object({
        federationSettingsId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
        ),
        identityProviderId: v.pipe(
          v.string(),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/federationSettings/:federationSettingsId/identityProviders/:identityProviderId',
    sValidator(
      'param',
      v.object({
        federationSettingsId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
        ),
        identityProviderId: v.pipe(
          v.string(),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/federationSettings/:federationSettingsId/identityProviders/:identityProviderId',
    sValidator(
      'param',
      v.object({
        federationSettingsId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
        ),
        identityProviderId: v.pipe(
          v.string(),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FederationSamlIdentityProviderUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/federationSettings/:federationSettingsId/identityProviders/:identityProviderId/jwks',
    sValidator(
      'param',
      v.object({
        federationSettingsId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
        ),
        identityProviderId: v.pipe(
          v.string(),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/federationSettings/:federationSettingsId/identityProviders/:identityProviderId/metadata.xml',
    sValidator(
      'param',
      v.object({
        federationSettingsId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['55fa922fb343282757d9554e'] }),
        ),
        identityProviderId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{20})$/)),
          v.metadata({ examples: ['c2777a9eca931f29fc2f'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups',
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups',
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        projectOwnerId: v.optional(v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/))),
      }),
    ),
    sValidator('json', GroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', GroupUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/access',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', GroupInvitationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/accessList',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/accessList',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', v.array(NetworkPermissionEntrySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/accessList/:entryValue',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        entryValue: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})|(sg\-[a-f0-9]{8})?$/,
            ),
          ),
          v.metadata({
            examples: [
              'IPv4: 192.0.2.0%2F24 or IPv6: 2001:db8:85a3:8d3:1319:8a2e:370:7348 or IPv4 CIDR: 198.51.100.0%2f24 or IPv6 CIDR: 2001:db8::%2f58 or AWS SG: sg-903004f8',
            ],
          }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/accessList/:entryValue',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        entryValue: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})|(sg\-[a-f0-9]{8})?$/,
            ),
          ),
          v.metadata({
            examples: [
              'IPv4: 192.0.2.0%2F24 or IPv6: 2001:db8:85a3:8d3:1319:8a2e:370:7348 or IPv4 CIDR: 198.51.100.0%2f24 or IPv6 CIDR: 2001:db8::%2f58 or AWS SG: sg-903004f8',
            ],
          }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/accessList/:entryValue/status',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        entryValue: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})|(sg\-[a-f0-9]{8})?$/,
            ),
          ),
          v.metadata({
            examples: [
              'IPv4: 192.0.2.0%2F24 or IPv6: 2001:db8:85a3:8d3:1319:8a2e:370:7348 or IPv4 CIDR: 198.51.100.0%2f24 or IPv6 CIDR: 2001:db8::%2f58 or AWS SG: sg-903004f8',
            ],
          }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/activityFeed',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        eventType: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(EventTypeForNdsGroupSchema),
              v.maxLength(20),
            ),
            v.description('List of event types to filter the activity feed.'),
            v.metadata({
              externalDocs: {
                description: 'Event Types',
                url: 'https://www.mongodb.com/docs/atlas/reference/atlas-alert-event-types/',
              },
            }),
          ),
        ),
        maxDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({
              externalDocs: {
                description: 'ISO 8601',
                url: 'https://en.wikipedia.org/wiki/ISO_8601',
              },
            }),
          ),
        ),
        minDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({
              externalDocs: {
                description: 'ISO 8601',
                url: 'https://en.wikipedia.org/wiki/ISO_8601',
              },
            }),
          ),
        ),
        clusterName: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
              v.maxLength(20),
            ),
            v.description('List of cluster names to filter the activity feed.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/aiModelApiClouds/:cloud/geographies/:geography/modelGroupNames/:modelGroupName/rateLimits',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        cloud: v.literal('ANY'),
        geography: v.literal('ANY'),
        modelGroupName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/aiModelApiClouds/:cloud/geographies/:geography/modelGroupNames/:modelGroupName/rateLimits',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        cloud: v.literal('ANY'),
        geography: v.literal('ANY'),
        modelGroupName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', AiModelsRateLimitUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/aiModelApiClouds/:cloud/geographies/:geography/modelGroupNames/:modelGroupName/rateLimits:reset',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        cloud: v.literal('ANY'),
        geography: v.literal('ANY'),
        modelGroupName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/aiModelApiKeys',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/aiModelApiKeys',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', AiModelApiKeyCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/aiModelApiKeys/:apiKeyId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        apiKeyId: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/aiModelApiKeys/:apiKeyId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        apiKeyId: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/aiModelApiKeys/:apiKeyId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        apiKeyId: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', AiModelApiKeyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/aiModelApiRateLimits',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/aiModelApiRateLimits:reset',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/alertConfigs',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/alertConfigs',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', GroupAlertsConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/alertConfigs/:alertConfigId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        alertConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/atlas/v2/groups/:groupId/alertConfigs/:alertConfigId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        alertConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', GroupAlertsConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/alertConfigs/:alertConfigId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        alertConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/alertConfigs/:alertConfigId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        alertConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', AlertsToggleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/alertConfigs/:alertConfigId/alerts',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        alertConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/alerts',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        status: v.optional(v.picklist(['OPEN', 'TRACKING', 'CLOSED'])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/alerts/:alertId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        alertId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/alerts/:alertId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        alertId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', AlertViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/alerts/:alertId/alertConfigs',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        alertId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/apiKeys',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/apiKeys',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', CreateAtlasProjectApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/apiKeys/:apiUserId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        apiUserId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.array(UserAccessRoleAssignmentSchema),
        v.description(
          'Explanatory text that describes this API key, the list of roles to grant this API key, or both.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/apiKeys/:apiUserId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        apiUserId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/apiKeys/:apiUserId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        apiUserId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', UpdateAtlasProjectApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/auditLog',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/auditLog',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', AuditLogSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/awsCustomDNS',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/awsCustomDNS',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', AWSCustomDNSEnabledViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/backup/:cloudProvider/privateEndpoints',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        cloudProvider: v.literal('AWS'),
      }),
    ),
    sValidator(
      'query',
      v.object({
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/backup/:cloudProvider/privateEndpoints',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        cloudProvider: v.literal('AWS'),
      }),
    ),
    sValidator(
      'query',
      v.object({
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', ObjectStoragePrivateEndpointRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/backup/:cloudProvider/privateEndpoints/:endpointId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        cloudProvider: v.literal('AWS'),
        endpointId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/backup/:cloudProvider/privateEndpoints/:endpointId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        cloudProvider: v.literal('AWS'),
        endpointId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/backup/exportBuckets',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/backup/exportBuckets',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', DiskBackupSnapshotAWSExportBucketRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/backup/exportBuckets/:exportBucketId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        exportBucketId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/backup/exportBuckets/:exportBucketId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        exportBucketId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/backup/exportBuckets/:exportBucketId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        exportBucketId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', UpdateRequirePrivateNetworkingRequestViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/backupCompliancePolicy',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/atlas/v2/groups/:groupId/backupCompliancePolicy',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        overwriteBackupPolicies: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', DataProtectionSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/backupCompliancePolicy',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/cloudProviderAccess',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/cloudProviderAccess',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', CloudProviderAccessRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/cloudProviderAccess/:cloudProvider/:roleId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        cloudProvider: v.picklist(['AWS', 'AZURE', 'GCP']),
        roleId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/cloudProviderAccess/:roleId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        roleId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/cloudProviderAccess/:roleId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        roleId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', CloudProviderAccessRoleRequestUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusterConfigurations:validate',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'use-effective-instance-fields': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        'use-effective-fields-replication-specs': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', ClusterConfigurationValidationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        includeDeletedWithRetainedBackups: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'use-effective-instance-fields': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'use-effective-instance-fields': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        'use-effective-fields-replication-specs': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', LegacyAtlasClusterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'use-effective-instance-fields': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        'use-effective-fields-replication-specs': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        retainBackups: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'use-effective-instance-fields': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        'use-effective-fields-replication-specs': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', LegacyAtlasClusterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/:clusterView/:databaseName/:collectionName/collStats/measurements',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        clusterView: v.picklist(['PRIMARY', 'SECONDARY', 'INDIVIDUAL_PROCESS']),
        databaseName: v.pipe(v.string(), v.metadata({ examples: ['mydb'] })),
        collectionName: v.pipe(v.string(), v.metadata({ examples: ['mycoll'] })),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        metrics: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.picklist([
                  'READS_OPS',
                  'READS_LATENCY',
                  'AVERAGE_READS_LATENCY',
                  'READS_P50_VALUE',
                  'READS_P95_VALUE',
                  'READS_P99_VALUE',
                  'WRITES_OPS',
                  'WRITES_LATENCY',
                  'AVERAGE_WRITES_LATENCY',
                  'WRITES_P50_VALUE',
                  'WRITES_P95_VALUE',
                  'WRITES_P99_VALUE',
                  'COMMANDS_OPS',
                  'COMMANDS_LATENCY',
                  'AVERAGE_COMMANDS_LATENCY',
                  'COMMANDS_P50_VALUE',
                  'COMMANDS_P95_VALUE',
                  'COMMANDS_P99_VALUE',
                  'TOTAL_OPS',
                  'TOTAL_LATENCY',
                  'AVERAGE_TOTAL_OPS_LATENCY',
                  'TOTAL_OPS_P50_VALUE',
                  'TOTAL_OPS_P95_VALUE',
                  'TOTAL_OPS_P99_VALUE',
                ]),
                v.description('Metric requested for the given cluster'),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        period: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PT10H'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/:clusterView/collStats/namespaces',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        clusterView: v.picklist(['PRIMARY', 'SECONDARY', 'INDIVIDUAL_PROCESS']),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        period: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PT10H'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/adaptiveSettings',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/adaptiveSettings',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', AdaptiveSettingsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/autoEmbeddingInference',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/autoEmbeddingInference',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', AutoEmbeddingInferenceScopeUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/autoEmbeddingInference/operations',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/autoEmbeddingInference/operations/:operationId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        operationId: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/autoEmbeddingInference:reset',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/autoScalingConfiguration',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/exports',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/exports',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', DiskBackupExportJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/exports/:exportId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        exportId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/restoreJobs',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/restoreJobs',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', DiskBackupSnapshotRestoreJobSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/restoreJobs/:restoreJobId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        restoreJobId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/restoreJobs/:restoreJobId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        restoreJobId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/schedule',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/schedule',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/schedule',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', DiskBackupSnapshotScheduleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        pointInTimeUtcSeconds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        oplogTs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        oplogInc: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', DiskBackupOnDemandSnapshotRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/:snapshotId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        snapshotId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/:snapshotId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        snapshotId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/:snapshotId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        snapshotId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', BackupSnapshotRetentionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/:snapshotId/databases',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        snapshotId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/:snapshotId/databases/:databaseName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        snapshotId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        databaseName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/:snapshotId/databases/:databaseName/collections',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        snapshotId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        databaseName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/:snapshotId/databases/:databaseName/collections/:collectionName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        snapshotId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        databaseName: v.string(),
        collectionName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/shardedCluster/:snapshotId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        snapshotId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/shardedCluster/:snapshotId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        snapshotId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/shardedClusters',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backupCheckpoints',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backupCheckpoints/:checkpointId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        checkpointId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/collStats/pinned',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/collStats/pinned',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', NamespacesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/collStats/pinned',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', NamespacesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/collStats/unpin',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', NamespacesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/collectionRestoreJobs',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/collectionRestoreJobs',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', ApiAtlasCollectionRestoreJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/collectionRestoreJobs/:jobId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        jobId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/collectionRestoreJobs/:jobId/collections',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        jobId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'NOT_STARTED',
              'IN_PROGRESS',
              'FINALIZING',
              'NOT_FOUND',
              'UNSUPPORTED',
              'SUCCESSFUL',
              'ROLLBACK',
              'NOT_RESTORED',
              'FAILED',
            ]),
            v.description('Current state of this collection within the restore job.'),
          ),
        ),
        sourceNamespace: v.optional(v.string()),
        targetNamespace: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/collectionRestoreJobs/:jobId/collections/:sourceNamespace',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        jobId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        sourceNamespace: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/fts/indexes',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', ClusterSearchIndexSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/fts/indexes/:databaseName/:collectionName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        collectionName: v.string(),
        databaseName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/fts/indexes/:indexId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        indexId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/fts/indexes/:indexId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        indexId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/fts/indexes/:indexId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        indexId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', ClusterSearchIndexSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/globalWrites',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/globalWrites/customZoneMapping',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', CustomZoneMappingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/globalWrites/customZoneMapping',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/globalWrites/managedNamespaces',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', ManagedNamespacesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/globalWrites/managedNamespaces',
    sValidator(
      'param',
      v.object({
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        db: v.optional(v.string()),
        collection: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/index',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', DatabaseRollingIndexRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/onlineArchives',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/onlineArchives',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', BackupOnlineArchiveCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/onlineArchives/:archiveId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        archiveId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/onlineArchives/:archiveId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        archiveId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/onlineArchives/:archiveId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        archiveId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', BackupOnlineArchiveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/onlineArchives/queryLogs.gz',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        startDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1199145600n),
            ),
            v.metadata({ examples: [1636481348] }),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1199145600n),
            ),
            v.metadata({ examples: [1636481348] }),
          ),
        ),
        archiveOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/outageSimulation',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/outageSimulation',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', ClusterOutageSimulationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/outageSimulation',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/overloadSimulations',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/overloadSimulations',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', OverloadProtectionSimulationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/overloadSimulations/:simulationId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        simulationId: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/overloadSimulations/:simulationId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        simulationId: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/performanceAdvisor/dropIndexSuggestions',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/performanceAdvisor/schemaAdvice',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/performanceAdvisor/suggestedIndexes',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        processIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
                ),
              ),
            ),
          ),
        ),
        namespaces: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1199145600000n),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1199145600000n),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/privateEndpointConnectionStrings',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        status: v.optional(v.picklist(['PENDING', 'AVAILABLE', 'FAILED'])),
        managementType: v.optional(v.picklist(['SELF_MANAGED', 'IMPORTED'])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/privateEndpointConnectionStrings',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', PrivateEndpointConnectionStringCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/privateEndpointConnectionStrings/:connectionStringId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.string(),
        connectionStringId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/privateEndpointConnectionStrings/:connectionStringId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.string(),
        connectionStringId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/privateEndpointConnectionStrings/:connectionStringId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.string(),
        connectionStringId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', PrivateEndpointConnectionStringUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/processArgs',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/processArgs',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', ClusterDescriptionProcessArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/querySampling',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', QuerySamplingCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/querySampling/:namespace',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        namespace: v.pipe(v.string(), v.metadata({ examples: ['sales.orders'] })),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/querySampling/:namespace',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        namespace: v.pipe(v.string(), v.metadata({ examples: ['sales.orders'] })),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/queryShapeInsights/:queryShapeHash/details',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        queryShapeHash: v.pipe(v.string(), v.regex(/^([a-fA-F0-9]{64})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1199145600000n),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1199145600000n),
          ),
        ),
        processIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
                ),
              ),
            ),
            v.maxLength(10),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/queryShapeInsights/summaries',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1199145600000n),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1199145600000n),
          ),
        ),
        processIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
                ),
              ),
            ),
            v.maxLength(10),
          ),
        ),
        namespaces: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.maxLength(10),
          ),
        ),
        commands: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'find',
                  'distinct',
                  'aggregate',
                  'count',
                  'insert',
                  'update',
                  'delete',
                ]),
              ),
              v.maxLength(7),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'MongoDB commands from which to retrieve query statistics. To include multiple commands, pass the parameter multiple times delimited with an ampersand (`&`) between each command. Omit this parameter to return results for all supported commands.',
            ),
          ),
        ),
        nSummaries: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(100n),
          ),
          '100',
        ),
        series: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'TOTAL_EXECUTION_TIME',
                  'AVG_EXECUTION_TIME',
                  'EXECUTION_COUNT',
                  'KEYS_EXAMINED',
                  'DOCS_EXAMINED',
                  'DOCS_RETURNED',
                  'TOTAL_TIME_TO_RESPONSE',
                  'AVG_TIME_TO_RESPONSE',
                  'BYTES_READ',
                  'CPU_TIME',
                  'KEYS_EXAMINED_RETURNED',
                  'DOCS_EXAMINED_RETURNED',
                  'LAST_EXECUTION_TIME',
                  'P50_EXECUTION_TIME',
                  'P90_EXECUTION_TIME',
                  'P99_EXECUTION_TIME',
                  'DOCS_MATCHED',
                  'DOCS_MODIFIED',
                  'DOCS_UPSERTED',
                  'DOCS_DELETED',
                  'DOCS_INSERTED',
                  'KEYS_INSERTED',
                  'KEYS_DELETED',
                ]),
              ),
              v.maxLength(23),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'Query shape statistics data series to retrieve. A series represents a specific metric about query execution. To include multiple series, pass the parameter multiple times delimited with an ampersand (`&`) between each series. Omit this parameter to return results for all available series. The `P50_EXECUTION_TIME`, `P90_EXECUTION_TIME`, and `P99_EXECUTION_TIME` series are deprecated as the values they report may be inaccurate. They will be removed in a future release. The write command series (`DOCS_MATCHED`, `DOCS_MODIFIED`, `DOCS_UPSERTED`, `DOCS_DELETED`, `DOCS_INSERTED`, `KEYS_INSERTED`, `KEYS_DELETED`) return data only for clusters running MongoDB 9.0 or later with write query shape statistics enabled for the project.',
            ),
          ),
        ),
        queryShapeHashes: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.regex(/^([a-fA-F0-9]{64})$/))),
              v.maxLength(10),
            ),
            v.description(
              'A list of SHA256 hashes of desired query shapes, output by MongoDB commands like `$queryStats` and `$explain` or slow query logs. To include multiple series, pass the parameter multiple times delimited with an ampersand (`&`) between each series. Omit this parameter to return results for all available series.',
            ),
          ),
        ),
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/queryShapes',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        status: v.optional(v.literal('REJECTED'), 'REJECTED'),
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/queryShapes/:queryShapeHash',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        queryShapeHash: v.pipe(v.string(), v.regex(/^([a-fA-F0-9]{64})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/queryShapes/:queryShapeHash',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        queryShapeHash: v.pipe(v.string(), v.regex(/^([a-fA-F0-9]{64})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', QueryShapeUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/restartPrimaries',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/restoreJobs',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        batchId: v.optional(v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/restoreJobs',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', BackupRestoreJobSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/restoreJobs/:jobId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        jobId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/deployment',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/deployment',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', ApiSearchDeploymentRequestViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/deployment',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/deployment',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', ApiSearchDeploymentRequestViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', SearchIndexCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes/:databaseName/:collectionName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        collectionName: v.string(),
        databaseName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes/:databaseName/:collectionName/:indexName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        collectionName: v.string(),
        databaseName: v.string(),
        indexName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes/:databaseName/:collectionName/:indexName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        collectionName: v.string(),
        databaseName: v.string(),
        indexName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes/:databaseName/:collectionName/:indexName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        collectionName: v.string(),
        databaseName: v.string(),
        indexName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', SearchIndexUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes/:indexId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        indexId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes/:indexId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        indexId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes/:indexId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        indexId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', SearchIndexUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardKeyAnalyses',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardKeyAnalyses',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', ShardKeyAnalysisRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardKeyAnalyses/:analysisId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        analysisId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardKeyAnalyses/operations',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardKeyAnalyses/operations/:operationId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        operationId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardMetrics',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardMetrics/:replicaSetName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        replicaSetName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardMetrics/:replicaSetName/measurements',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        replicaSetName: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9][A-Za-z0-9_-]*$/)),
          v.metadata({ examples: ['atlas-12vorz-shard-0'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        m: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.picklist([
                  'SYSTEM_CPU',
                  'SYSTEM_MEMORY',
                  'SYSTEM_NETWORK',
                  'DISK_IOPS',
                  'DISK_LATENCY',
                  'DISK_THROUGHPUT',
                  'DISK_SPACE',
                  'CONNECTIONS',
                  'OPCOUNTERS',
                  'QUEUES',
                  'REPLICATION_LAG',
                ]),
                v.description('One measurement to return.'),
              ),
            ),
            v.minLength(1),
            v.maxLength(20),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        granularity: v.optional(
          v.pipe(
            v.picklist(['PT30S', 'PT1M', 'PT3M', 'PT15M', 'PT1H', 'PT3H']),
            v.metadata({ examples: ['PT1M'] }),
          ),
        ),
        period: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PT10H'] }))),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        nodeType: v.optional(v.picklist(['ALL', 'PRIMARIES', 'SECONDARIES']), 'ALL'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardMetrics:listMeasurements',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        m: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.picklist([
                  'SYSTEM_CPU',
                  'SYSTEM_MEMORY',
                  'SYSTEM_NETWORK',
                  'DISK_IOPS',
                  'DISK_LATENCY',
                  'DISK_THROUGHPUT',
                  'DISK_SPACE',
                  'CONNECTIONS',
                  'OPCOUNTERS',
                  'QUEUES',
                  'REPLICATION_LAG',
                ]),
                v.description('One measurement to return.'),
              ),
            ),
            v.minLength(1),
            v.maxLength(20),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        granularity: v.optional(
          v.pipe(
            v.picklist(['PT30S', 'PT1M', 'PT3M', 'PT15M', 'PT1H', 'PT3H']),
            v.metadata({ examples: ['PT1M'] }),
          ),
        ),
        period: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PT10H'] }))),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        nodeType: v.optional(v.picklist(['ALL', 'PRIMARIES', 'SECONDARIES']), 'ALL'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardingInsights',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardingRecommendations',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/snapshotSchedule',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/snapshotSchedule',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', ApiAtlasSnapshotScheduleViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/snapshots',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        completed: v.optional(v.picklist(['all', 'true', 'false']), 'true'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/snapshots/:snapshotId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        snapshotId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/snapshots/:snapshotId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        snapshotId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/snapshots/:snapshotId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        snapshotId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', BackupSnapshotSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/sqlInterface',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/sqlInterface',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', SqlInterfaceStatusUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/status',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName:grantMongoDBEmployeeAccess',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', EmployeeAccessGrantViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName:pinFeatureCompatibilityVersion',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', PinFCVViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName:revokeMongoDBEmployeeAccess',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName:unpinFeatureCompatibilityVersion',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:hostName/logs/:logName.gz',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        hostName: v.pipe(
          v.string(),
          v.regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?$/,
          ),
        ),
        logName: v.pipe(
          v.picklist(['mongodb', 'mongos', 'mongodb-audit-log', 'mongos-audit-log']),
          v.metadata({
            externalDocs: {
              description: 'Set up Database Auditing',
              url: 'https://docs.atlas.mongodb.com/database-auditing/',
            },
          }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1199145600n),
          ),
        ),
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1199145600n),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/provider/regions',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        providers: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        tier: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/tenantUpgrade',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', LegacyAtlasTenantClusterUpgradeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/tenantUpgradeToServerless',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', ServerlessInstanceDescriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/collStats/metrics',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/containers',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        providerName: v.optional(v.picklist(['AWS', 'AZURE', 'GCP']), 'AWS'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/containers',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', CloudProviderContainerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/containers/:containerId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        containerId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/containers/:containerId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        containerId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/containers/:containerId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        containerId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', CloudProviderContainerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/containers/all',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/customDBRoles/roles',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/customDBRoles/roles',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', UserCustomDBRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/customDBRoles/roles/:roleName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        roleName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/customDBRoles/roles/:roleName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        roleName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/customDBRoles/roles/:roleName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        roleName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', UpdateCustomDBRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/dataFederation',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        type: v.optional(v.picklist(['USER', 'ONLINE_ARCHIVE']), 'USER'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/dataFederation',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        skipRoleValidation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', DataLakeTenantSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/dataFederation/:tenantName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/dataFederation/:tenantName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/dataFederation/:tenantName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        skipRoleValidation: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    sValidator('json', DataLakeTenantSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/dataFederation/:tenantName/limits',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/dataFederation/:tenantName/limits/:limitName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        limitName: v.picklist([
          'bytesProcessed.query',
          'bytesProcessed.daily',
          'bytesProcessed.weekly',
          'bytesProcessed.monthly',
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/dataFederation/:tenantName/limits/:limitName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        limitName: v.picklist([
          'bytesProcessed.query',
          'bytesProcessed.daily',
          'bytesProcessed.weekly',
          'bytesProcessed.monthly',
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/dataFederation/:tenantName/limits/:limitName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        limitName: v.picklist([
          'bytesProcessed.query',
          'bytesProcessed.daily',
          'bytesProcessed.weekly',
          'bytesProcessed.monthly',
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', DataFederationTenantQueryLimitSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/dataFederation/:tenantName/queryLogs.gz',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          endDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1636481348] }),
          ),
          startDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1636466948] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/databaseUsers',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/databaseUsers',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', CloudDatabaseUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/databaseUsers/:databaseName/:username',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        databaseName: v.string(),
        username: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'SCRAM-SHA: dylan or AWS IAM: arn:aws:iam::123456789012:user/sales/enterprise/DylanBloggs or x.509/LDAP: CN=Dylan Bloggs,OU=Enterprise,OU=Sales,DC=Example,DC=COM or OIDC: IdPIdentifier/IdPGroupName',
            ],
          }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/databaseUsers/:databaseName/:username',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        databaseName: v.string(),
        username: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'SCRAM-SHA: dylan or AWS IAM: arn:aws:iam::123456789012:user/sales/enterprise/DylanBloggs or x.509/LDAP: CN=Dylan Bloggs,OU=Enterprise,OU=Sales,DC=Example,DC=COM or OIDC: IdPIdentifier/IdPGroupName',
            ],
          }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/databaseUsers/:databaseName/:username',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        databaseName: v.string(),
        username: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'SCRAM-SHA: dylan or AWS IAM: arn:aws:iam::123456789012:user/sales/enterprise/DylanBloggs or x.509/LDAP: CN=Dylan Bloggs,OU=Enterprise,OU=Sales,DC=Example,DC=COM or OIDC: IdPIdentifier/IdPGroupName',
            ],
          }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', CloudDatabaseUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/databaseUsers/:username/certs',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        username: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/databaseUsers/:username/certs',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        username: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', UserCertSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/dbAccessHistory/clusters/:clusterName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        authResult: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1199145600000n),
          ),
        ),
        ipAddress: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^((25[0-5]|(2[0-4]|1\d|[1-9]|)\d)(\.(?!$)|$)){4}|([0-9a-f]{1,4}:){7}[0-9a-f]{1,4}$/,
            ),
          ),
        ),
        nLogs: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 20000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(20000),
            ),
            '20000',
          ),
          v.metadata({ default: 20000 }),
        ),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1199145600000n),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/dbAccessHistory/processes/:hostname',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        hostname: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        authResult: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1199145600000n),
          ),
        ),
        ipAddress: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^((25[0-5]|(2[0-4]|1\d|[1-9]|)\d)(\.(?!$)|$)){4}|([0-9a-f]{1,4}:){7}[0-9a-f]{1,4}$/,
            ),
          ),
        ),
        nLogs: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 20000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(20000),
            ),
            '20000',
          ),
          v.metadata({ default: 20000 }),
        ),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1199145600000n),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/encryptionAtRest',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/encryptionAtRest',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', EncryptionAtRestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/encryptionAtRest/:cloudProvider/privateEndpoints',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        cloudProvider: v.picklist(['AZURE', 'AWS']),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/encryptionAtRest/:cloudProvider/privateEndpoints',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        cloudProvider: v.picklist(['AZURE', 'AWS']),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', EARPrivateEndpointSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/encryptionAtRest/:cloudProvider/privateEndpoints/:endpointId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        cloudProvider: v.picklist(['AZURE', 'AWS']),
        endpointId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/encryptionAtRest/:cloudProvider/privateEndpoints/:endpointId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        cloudProvider: v.picklist(['AZURE', 'AWS']),
        endpointId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/events',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        clusterNames: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/))),
          ),
        ),
        eventType: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(EventTypeForNdsGroupSchema),
          ),
        ),
        excludedEventType: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(EventTypeForNdsGroupSchema),
          ),
        ),
        includeRaw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        maxDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({
              externalDocs: {
                description: 'ISO 8601',
                url: 'https://en.wikipedia.org/wiki/ISO_8601',
              },
            }),
          ),
        ),
        minDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({
              externalDocs: {
                description: 'ISO 8601',
                url: 'https://en.wikipedia.org/wiki/ISO_8601',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/events/:eventId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        eventId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        includeRaw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/flexClusters',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/flexClusters',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', FlexClusterDescriptionCreate20241113Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/flexClusters/:name',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        name: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/flexClusters/:name',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        name: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/flexClusters/:name',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        name: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', FlexClusterDescriptionUpdate20241113Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/flexClusters/:name/backup/download',
    sValidator(
      'param',
      v.object({
        name: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', FlexBackupSnapshotDownloadCreate20241113Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/flexClusters/:name/backup/restoreJobs',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        name: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/flexClusters/:name/backup/restoreJobs',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        name: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', FlexBackupRestoreJobCreate20241113Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/flexClusters/:name/backup/restoreJobs/:restoreJobId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        name: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        restoreJobId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/flexClusters/:name/backup/snapshots',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        name: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/flexClusters/:name/backup/snapshots/:snapshotId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        name: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        snapshotId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/flexClusters:tenantUpgrade',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', AtlasTenantClusterUpgradeRequest20240805Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/hosts/:processId/fts/metrics',
    sValidator(
      'param',
      v.object({
        processId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
            ),
          ),
          v.metadata({ examples: ['my.host.name.com:27017'] }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/hosts/:processId/fts/metrics/indexes/:databaseName/:collectionName/:indexName/measurements',
    sValidator(
      'param',
      v.object({
        processId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
            ),
          ),
          v.metadata({ examples: ['my.host.name.com:27017'] }),
        ),
        indexName: v.pipe(v.string(), v.metadata({ examples: ['myindex'] })),
        databaseName: v.pipe(v.string(), v.metadata({ examples: ['mydb'] })),
        collectionName: v.pipe(v.string(), v.metadata({ examples: ['mycoll'] })),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        granularity: v.pipe(v.string(), v.metadata({ examples: ['PT1M'] })),
        period: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PT10H'] }))),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        metrics: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'INDEX_SIZE_ON_DISK',
                'NUMBER_OF_DELETES',
                'NUMBER_OF_ERROR_QUERIES',
                'NUMBER_OF_GETMORE_COMMANDS',
                'NUMBER_OF_INDEX_FIELDS',
                'NUMBER_OF_INSERTS',
                'NUMBER_OF_SUCCESS_QUERIES',
                'NUMBER_OF_UPDATES',
                'REPLICATION_LAG',
                'TOTAL_NUMBER_OF_QUERIES',
              ]),
            ),
            v.maxLength(10),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            'List that contains the measurements that MongoDB Atlas reports for the associated data series.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/hosts/:processId/fts/metrics/indexes/:databaseName/:collectionName/measurements',
    sValidator(
      'param',
      v.object({
        processId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
            ),
          ),
          v.metadata({ examples: ['my.host.name.com:27017'] }),
        ),
        databaseName: v.pipe(v.string(), v.metadata({ examples: ['mydb'] })),
        collectionName: v.pipe(v.string(), v.metadata({ examples: ['mycoll'] })),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        granularity: v.pipe(v.string(), v.metadata({ examples: ['PT1M'] })),
        period: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PT10H'] }))),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        metrics: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'INDEX_SIZE_ON_DISK',
                'NUMBER_OF_DELETES',
                'NUMBER_OF_ERROR_QUERIES',
                'NUMBER_OF_GETMORE_COMMANDS',
                'NUMBER_OF_INDEX_FIELDS',
                'NUMBER_OF_INSERTS',
                'NUMBER_OF_SUCCESS_QUERIES',
                'NUMBER_OF_UPDATES',
                'REPLICATION_LAG',
                'TOTAL_NUMBER_OF_QUERIES',
              ]),
            ),
            v.maxLength(10),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            'List that contains the measurements that MongoDB Atlas reports for the associated data series.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/hosts/:processId/fts/metrics/measurements',
    sValidator(
      'param',
      v.object({
        processId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
            ),
          ),
          v.metadata({ examples: ['my.host.name.com:27017'] }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        granularity: v.pipe(v.string(), v.metadata({ examples: ['PT1M'] })),
        period: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PT10H'] }))),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        metrics: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'FTS_DISK_USAGE',
                'FTS_PROCESS_CPU_KERNEL',
                'FTS_PROCESS_CPU_USER',
                'FTS_PROCESS_NORMALIZED_CPU_KERNEL',
                'FTS_PROCESS_NORMALIZED_CPU_USER',
                'FTS_PROCESS_RESIDENT_MEMORY',
                'FTS_PROCESS_SHARED_MEMORY',
                'FTS_PROCESS_VIRTUAL_MEMORY',
                'JVM_CURRENT_MEMORY',
                'JVM_MAX_MEMORY',
                'PAGE_FAULTS',
              ]),
            ),
            v.maxLength(10),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            "List that contains the metrics that you want MongoDB Atlas to report for the associated data series. If you don't set this parameter, this resource returns all hardware and status metrics for the associated data series.",
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/integrations',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/integrations/:integrationType',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        integrationType: v.picklist([
          'PAGER_DUTY',
          'SLACK',
          'DATADOG',
          'NEW_RELIC',
          'OPS_GENIE',
          'VICTOR_OPS',
          'WEBHOOK',
          'HIP_CHAT',
          'PROMETHEUS',
          'MICROSOFT_TEAMS',
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/atlas/v2/groups/:groupId/integrations/:integrationType',
    sValidator(
      'param',
      v.object({
        integrationType: v.picklist([
          'PAGER_DUTY',
          'SLACK',
          'DATADOG',
          'NEW_RELIC',
          'OPS_GENIE',
          'VICTOR_OPS',
          'WEBHOOK',
          'HIP_CHAT',
          'PROMETHEUS',
          'MICROSOFT_TEAMS',
        ]),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', ThirdPartyIntegrationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/integrations/:integrationType',
    sValidator(
      'param',
      v.object({
        integrationType: v.picklist([
          'PAGER_DUTY',
          'SLACK',
          'DATADOG',
          'NEW_RELIC',
          'OPS_GENIE',
          'VICTOR_OPS',
          'WEBHOOK',
          'HIP_CHAT',
          'PROMETHEUS',
          'MICROSOFT_TEAMS',
        ]),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', ThirdPartyIntegrationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/integrations/:integrationType',
    sValidator(
      'param',
      v.object({
        integrationType: v.picklist([
          'PAGER_DUTY',
          'SLACK',
          'DATADOG',
          'NEW_RELIC',
          'OPS_GENIE',
          'VICTOR_OPS',
          'WEBHOOK',
          'HIP_CHAT',
          'PROMETHEUS',
          'MICROSOFT_TEAMS',
        ]),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/invites',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        username: v.optional(v.pipe(v.string(), v.email())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/invites',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', GroupInvitationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/invites',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', GroupInvitationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/invites/:invitationId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        invitationId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/invites/:invitationId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        invitationId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/invites/:invitationId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        invitationId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', GroupInvitationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/ipAddresses',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/limits',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/limits/:limitName',
    sValidator(
      'param',
      v.object({
        limitName: v.picklist([
          'atlas.project.security.databaseAccess.users',
          'atlas.project.deployment.clusters',
          'atlas.project.deployment.serverlessMTMs',
          'atlas.project.security.databaseAccess.customRoles',
          'atlas.project.security.networkAccess.entries',
          'atlas.project.security.networkAccess.crossRegionEntries',
          'atlas.project.deployment.nodesPerPrivateLinkRegion',
          'dataFederation.bytesProcessed.query',
          'dataFederation.bytesProcessed.daily',
          'dataFederation.bytesProcessed.weekly',
          'dataFederation.bytesProcessed.monthly',
          'atlas.project.deployment.privateServiceConnectionsPerRegionGroup',
          'atlas.project.deployment.privateServiceConnectionsSubnetMask',
        ]),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/limits/:limitName',
    sValidator(
      'param',
      v.object({
        limitName: v.picklist([
          'atlas.project.security.databaseAccess.users',
          'atlas.project.deployment.clusters',
          'atlas.project.deployment.serverlessMTMs',
          'atlas.project.security.databaseAccess.customRoles',
          'atlas.project.security.networkAccess.entries',
          'atlas.project.security.networkAccess.crossRegionEntries',
          'atlas.project.deployment.nodesPerPrivateLinkRegion',
          'dataFederation.bytesProcessed.query',
          'dataFederation.bytesProcessed.daily',
          'dataFederation.bytesProcessed.weekly',
          'dataFederation.bytesProcessed.monthly',
          'atlas.project.deployment.privateServiceConnectionsPerRegionGroup',
          'atlas.project.deployment.privateServiceConnectionsSubnetMask',
        ]),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/limits/:limitName',
    sValidator(
      'param',
      v.object({
        limitName: v.picklist([
          'atlas.project.security.databaseAccess.users',
          'atlas.project.deployment.clusters',
          'atlas.project.deployment.serverlessMTMs',
          'atlas.project.security.databaseAccess.customRoles',
          'atlas.project.security.networkAccess.entries',
          'atlas.project.security.networkAccess.crossRegionEntries',
          'atlas.project.deployment.nodesPerPrivateLinkRegion',
          'dataFederation.bytesProcessed.query',
          'dataFederation.bytesProcessed.daily',
          'dataFederation.bytesProcessed.weekly',
          'dataFederation.bytesProcessed.monthly',
          'atlas.project.deployment.privateServiceConnectionsPerRegionGroup',
          'atlas.project.deployment.privateServiceConnectionsSubnetMask',
        ]),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', DataFederationLimitSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/liveMigrations',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', LiveMigrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/liveMigrations/:liveMigrationId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        liveMigrationId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['6296fb4c7c7aa997cf94e9a8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/atlas/v2/groups/:groupId/liveMigrations/:liveMigrationId/cutover',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        liveMigrationId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['6296fb4c7c7aa997cf94e9a8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/liveMigrations/validate',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', LiveMigrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/liveMigrations/validate/:validationId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        validationId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['507f1f77bcf86cd799439011'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/logIntegrations',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        integrationType: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/logIntegrations',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', LogIntegrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/logIntegrations/:id',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        id: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/atlas/v2/groups/:groupId/logIntegrations/:id',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        id: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', LogIntegrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/logIntegrations/:id',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        id: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/maintenanceWindow',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/maintenanceWindow',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/maintenanceWindow',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', GroupMaintenanceWindowSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/maintenanceWindow/autoDefer',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/maintenanceWindow/defer',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/managedSlowMs',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/managedSlowMs/disable',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/managedSlowMs/enable',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/mcpConfigs',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/mcpConfigs',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator('json', CreateGroupMcpConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/mcpConfigs/:mcpConfigId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        mcpConfigId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          ),
          v.metadata({ examples: ['b9254bc4-d6cc-4325-abf4-fb9d2a9de00a'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/mcpConfigs/:mcpConfigId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        mcpConfigId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          ),
          v.metadata({ examples: ['b9254bc4-d6cc-4325-abf4-fb9d2a9de00a'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        cascading: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/mcpConfigs/:mcpConfigId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        mcpConfigId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          ),
          v.metadata({ examples: ['b9254bc4-d6cc-4325-abf4-fb9d2a9de00a'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', GroupMcpConfigUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/mcpConfigs/:mcpConfigId/secrets',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        mcpConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
          v.metadata({ examples: ['32b6e34b3d91647adeabc012'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/mcpConfigs/:mcpConfigId/secrets',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        mcpConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
          v.metadata({ examples: ['32b6e34b3d91647adeabc012'] }),
        ),
      }),
    ),
    sValidator('json', ServiceAccountSecretRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/mcpConfigs/:mcpConfigId/secrets/:secretId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        mcpConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
          v.metadata({ examples: ['32b6e34b3d91647adeabc012'] }),
        ),
        secretId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
          v.metadata({ examples: ['32b6e34b3d91647adeabc013'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/mcpConfigs/:mcpConfigId/secrets/:secretId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        mcpConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
          v.metadata({ examples: ['32b6e34b3d91647adeabc012'] }),
        ),
        secretId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
          v.metadata({ examples: ['32b6e34b3d91647adeabc013'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/metricIntegrations',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        integrationType: v.optional(v.string()),
        providerType: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/metricIntegrations',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', MetricIntegrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/metricIntegrations/:metricIntegrationId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        metricIntegrationId: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/atlas/v2/groups/:groupId/metricIntegrations/:metricIntegrationId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        metricIntegrationId: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', MetricIntegrationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/metricIntegrations/:metricIntegrationId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        metricIntegrationId: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/mongoDBVersions',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        cloudProvider: v.optional(v.picklist(['AWS', 'AZURE', 'GCP', 'TENANT'])),
        instanceSize: v.optional(v.pipe(v.string(), v.metadata({ examples: ['M10'] }))),
        defaultStatus: v.optional(v.literal('DEFAULT')),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
            ),
            '100',
          ),
          v.metadata({ examples: [100] }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/mongosTopologies',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/mongosTopologies',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', MongosTopologyCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/mongosTopologies/:clusterName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/mongosTopologies/:clusterName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/mongosTopologies/:clusterName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', MongosTopologyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/peers',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        providerName: v.optional(v.picklist(['AWS', 'AZURE', 'GCP']), 'AWS'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/peers',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', BaseNetworkPeeringConnectionSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/peers/:peerId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        peerId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/peers/:peerId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        peerId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/peers/:peerId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        peerId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', BaseNetworkPeeringConnectionSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/:cloudProvider/endpointService',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        cloudProvider: v.optional(v.picklist(['AWS', 'AZURE', 'GCP']), 'AWS'),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/:cloudProvider/endpointService/:endpointServiceId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        cloudProvider: v.optional(v.picklist(['AWS', 'AZURE', 'GCP']), 'AWS'),
        endpointServiceId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/:cloudProvider/endpointService/:endpointServiceId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        cloudProvider: v.optional(v.picklist(['AWS', 'AZURE', 'GCP']), 'AWS'),
        endpointServiceId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/:cloudProvider/endpointService/:endpointServiceId/endpoint',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        cloudProvider: v.optional(v.picklist(['AWS', 'AZURE', 'GCP']), 'AWS'),
        endpointServiceId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', CreateEndpointRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/:cloudProvider/endpointService/:endpointServiceId/endpoint/:endpointId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        cloudProvider: v.optional(v.picklist(['AWS', 'AZURE', 'GCP']), 'AWS'),
        endpointId: v.pipe(
          v.string(),
          v.regex(
            /^vpce-[0-9a-f]{17}|^%2[fF]subscriptions%2[fF][0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}%2[fF]resource[gG]roups%2[fF]([-\w._()]+)%2[fF]providers%2[fF]Microsoft\.Network%2[fF]privateEndpoints%2[fF]([-\w._()]+)/,
          ),
        ),
        endpointServiceId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/:cloudProvider/endpointService/:endpointServiceId/endpoint/:endpointId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        cloudProvider: v.optional(v.picklist(['AWS', 'AZURE', 'GCP']), 'AWS'),
        endpointId: v.pipe(
          v.string(),
          v.regex(
            /^vpce-[0-9a-f]{17}|^%2[fF]subscriptions%2[fF][0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}%2[fF]resource[gG]roups%2[fF]([-\w._()]+)%2[fF]providers%2[fF]Microsoft\.Network%2[fF]privateEndpoints%2[fF]([-\w._()]+)/,
          ),
        ),
        endpointServiceId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/endpointService',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', CloudProviderEndpointServiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/endpointService/:endpointServiceId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        endpointServiceId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', ApiAtlasModifyEndpointServiceRequestViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/regionalMode',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/regionalMode',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', ProjectSettingItemViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/serverless/instance/:instanceName/endpoint',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        instanceName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/serverless/instance/:instanceName/endpoint',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        instanceName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', ServerlessTenantCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/serverless/instance/:instanceName/endpoint/:endpointId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        instanceName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        endpointId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/serverless/instance/:instanceName/endpoint/:endpointId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        instanceName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        endpointId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/serverless/instance/:instanceName/endpoint/:endpointId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        instanceName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        endpointId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', ServerlessTenantEndpointUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/privateIpMode',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/privateIpMode',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', PrivateIPModeViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/privateNetworkSettings/endpointIds',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/privateNetworkSettings/endpointIds',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', PrivateNetworkEndpointIdEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/privateNetworkSettings/endpointIds/:endpointId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        endpointId: v.pipe(v.string(), v.regex(/^vpce-[0-9a-f]{17}$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/privateNetworkSettings/endpointIds/:endpointId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        endpointId: v.pipe(v.string(), v.regex(/^vpce-[0-9a-f]{17}$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        processId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
            ),
          ),
          v.metadata({ examples: ['mongodb.example.com:27017'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/:databaseName/:collectionName/collStats/measurements',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        processId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
            ),
          ),
          v.metadata({ examples: ['my.host.name.com:27017'] }),
        ),
        databaseName: v.pipe(v.string(), v.metadata({ examples: ['mydb'] })),
        collectionName: v.pipe(v.string(), v.metadata({ examples: ['mycoll'] })),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        metrics: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.picklist([
                  'READS_OPS',
                  'READS_LATENCY',
                  'AVERAGE_READS_LATENCY',
                  'READS_P50_VALUE',
                  'READS_P95_VALUE',
                  'READS_P99_VALUE',
                  'WRITES_OPS',
                  'WRITES_LATENCY',
                  'AVERAGE_WRITES_LATENCY',
                  'WRITES_P50_VALUE',
                  'WRITES_P95_VALUE',
                  'WRITES_P99_VALUE',
                  'COMMANDS_OPS',
                  'COMMANDS_LATENCY',
                  'AVERAGE_COMMANDS_LATENCY',
                  'COMMANDS_P50_VALUE',
                  'COMMANDS_P95_VALUE',
                  'COMMANDS_P99_VALUE',
                  'TOTAL_OPS',
                  'TOTAL_LATENCY',
                  'AVERAGE_TOTAL_OPS_LATENCY',
                  'TOTAL_OPS_P50_VALUE',
                  'TOTAL_OPS_P95_VALUE',
                  'TOTAL_OPS_P99_VALUE',
                ]),
                v.description('Metric requested for the given process'),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        period: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PT10H'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/collStats/namespaces',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        processId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
            ),
          ),
          v.metadata({ examples: ['my.host.name.com:27017'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        period: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PT10H'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/databases',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        processId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
            ),
          ),
          v.metadata({ examples: ['mongodb.example.com:27017'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/databases/:databaseName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        databaseName: v.string(),
        processId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
            ),
          ),
          v.metadata({ examples: ['mongodb.example.com:27017'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/databases/:databaseName/measurements',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        databaseName: v.string(),
        processId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
            ),
          ),
          v.metadata({ examples: ['mongodb.example.com:27017'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        m: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.picklist([
                  'DATABASE_AVERAGE_OBJECT_SIZE',
                  'DATABASE_COLLECTION_COUNT',
                  'DATABASE_DATA_SIZE',
                  'DATABASE_STORAGE_SIZE',
                  'DATABASE_INDEX_SIZE',
                  'DATABASE_INDEX_COUNT',
                  'DATABASE_EXTENT_COUNT',
                  'DATABASE_OBJECT_COUNT',
                  'DATABASE_VIEW_COUNT',
                ]),
                v.description('One measurement requested for this MongoDB process.'),
              ),
            ),
            v.minLength(1),
            v.maxLength(10),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        granularity: v.pipe(v.string(), v.metadata({ examples: ['PT1M'] })),
        period: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PT10H'] }))),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/disks',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        processId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
            ),
          ),
          v.metadata({ examples: ['mongodb.example.com:27017'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/disks/:partitionName',
    sValidator(
      'param',
      v.object({
        partitionName: v.string(),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        processId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
            ),
          ),
          v.metadata({ examples: ['mongodb.example.com:27017'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/disks/:partitionName/measurements',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        partitionName: v.string(),
        processId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
            ),
          ),
          v.metadata({ examples: ['mongodb.example.com:27017'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        m: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.picklist([
                  'DISK_PARTITION_IOPS_READ',
                  'MAX_DISK_PARTITION_IOPS_READ',
                  'DISK_PARTITION_IOPS_WRITE',
                  'MAX_DISK_PARTITION_IOPS_WRITE',
                  'DISK_PARTITION_IOPS_TOTAL',
                  'MAX_DISK_PARTITION_IOPS_TOTAL',
                  'DISK_PARTITION_LATENCY_READ',
                  'MAX_DISK_PARTITION_LATENCY_READ',
                  'DISK_PARTITION_LATENCY_WRITE',
                  'MAX_DISK_PARTITION_LATENCY_WRITE',
                  'DISK_PARTITION_SPACE_FREE',
                  'MAX_DISK_PARTITION_SPACE_FREE',
                  'DISK_PARTITION_SPACE_USED',
                  'MAX_DISK_PARTITION_SPACE_USED',
                  'DISK_PARTITION_SPACE_PERCENT_FREE',
                  'MAX_DISK_PARTITION_SPACE_PERCENT_FREE',
                  'DISK_PARTITION_SPACE_PERCENT_USED',
                  'MAX_DISK_PARTITION_SPACE_PERCENT_USED',
                  'DISK_PARTITION_THROUGHPUT_READ',
                  'DISK_PARTITION_THROUGHPUT_WRITE',
                  'DISK_QUEUE_DEPTH',
                ]),
                v.description('One measurement requested for this MongoDB process.'),
              ),
            ),
            v.minLength(1),
            v.maxLength(10),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        granularity: v.pipe(v.string(), v.metadata({ examples: ['PT1M'] })),
        period: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PT10H'] }))),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/measurements',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        processId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
            ),
          ),
          v.metadata({ examples: ['mongodb.example.com:27017'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        m: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.picklist([
                  'ASSERT_MSG',
                  'ASSERT_REGULAR',
                  'ASSERT_USER',
                  'ASSERT_WARNING',
                  'BACKGROUND_FLUSH_AVG',
                  'CACHE_BYTES_READ_INTO',
                  'CACHE_BYTES_WRITTEN_FROM',
                  'CACHE_DIRTY_BYTES',
                  'CACHE_USED_BYTES',
                  'CACHE_FILL_RATIO',
                  'DIRTY_FILL_RATIO',
                  'COMPUTED_MEMORY',
                  'CONNECTIONS',
                  'CURSORS_TOTAL_OPEN',
                  'CURSORS_TOTAL_TIMED_OUT',
                  'DB_DATA_SIZE_TOTAL',
                  'DB_STORAGE_TOTAL',
                  'DOCUMENT_METRICS_DELETED',
                  'DOCUMENT_METRICS_INSERTED',
                  'DOCUMENT_METRICS_RETURNED',
                  'DOCUMENT_METRICS_UPDATED',
                  'EXTRA_INFO_PAGE_FAULTS',
                  'FTS_DISK_UTILIZATION',
                  'FTS_MEMORY_MAPPED',
                  'FTS_MEMORY_RESIDENT',
                  'FTS_MEMORY_VIRTUAL',
                  'FTS_PROCESS_CPU_KERNEL',
                  'FTS_PROCESS_CPU_USER',
                  'FTS_PROCESS_NORMALIZED_CPU_KERNEL',
                  'FTS_PROCESS_NORMALIZED_CPU_USER',
                  'GLOBAL_ACCESSES_NOT_IN_MEMORY',
                  'GLOBAL_LOCK_CURRENT_QUEUE_READERS',
                  'GLOBAL_LOCK_CURRENT_QUEUE_TOTAL',
                  'GLOBAL_LOCK_CURRENT_QUEUE_WRITERS',
                  'GLOBAL_PAGE_FAULT_EXCEPTIONS_THROWN',
                  'INDEX_COUNTERS_BTREE_ACCESSES',
                  'INDEX_COUNTERS_BTREE_HITS',
                  'INDEX_COUNTERS_BTREE_MISS_RATIO',
                  'INDEX_COUNTERS_BTREE_MISSES',
                  'JOURNALING_COMMITS_IN_WRITE_LOCK',
                  'JOURNALING_MB',
                  'JOURNALING_WRITE_DATA_FILES_MB',
                  'MAX_PROCESS_CPU_CHILDREN_KERNEL',
                  'MAX_PROCESS_CPU_CHILDREN_USER',
                  'MAX_PROCESS_CPU_KERNEL',
                  'MAX_PROCESS_CPU_USER',
                  'MAX_PROCESS_NORMALIZED_CPU_CHILDREN_KERNEL',
                  'MAX_PROCESS_NORMALIZED_CPU_CHILDREN_USER',
                  'MAX_PROCESS_NORMALIZED_CPU_KERNEL',
                  'MAX_PROCESS_NORMALIZED_CPU_USER',
                  'MAX_SWAP_USAGE_FREE',
                  'MAX_SWAP_USAGE_USED',
                  'MAX_SYSTEM_CPU_GUEST',
                  'MAX_SYSTEM_CPU_IOWAIT',
                  'MAX_SYSTEM_CPU_IRQ',
                  'MAX_SYSTEM_CPU_KERNEL',
                  'MAX_SYSTEM_CPU_SOFTIRQ',
                  'MAX_SYSTEM_CPU_STEAL',
                  'MAX_SYSTEM_CPU_USER',
                  'MAX_SYSTEM_MEMORY_AVAILABLE',
                  'MAX_SYSTEM_MEMORY_FREE',
                  'MAX_SYSTEM_MEMORY_USED',
                  'MAX_SYSTEM_NETWORK_IN',
                  'MAX_SYSTEM_NETWORK_OUT',
                  'MAX_SYSTEM_NORMALIZED_CPU_GUEST',
                  'MAX_SYSTEM_NORMALIZED_CPU_IOWAIT',
                  'MAX_SYSTEM_NORMALIZED_CPU_IRQ',
                  'MAX_SYSTEM_NORMALIZED_CPU_KERNEL',
                  'MAX_SYSTEM_NORMALIZED_CPU_NICE',
                  'MAX_SYSTEM_NORMALIZED_CPU_SOFTIRQ',
                  'MAX_SYSTEM_NORMALIZED_CPU_STEAL',
                  'MAX_SYSTEM_NORMALIZED_CPU_USER',
                  'MEMORY_MAPPED',
                  'MEMORY_RESIDENT',
                  'MEMORY_VIRTUAL',
                  'NETWORK_BYTES_IN',
                  'NETWORK_BYTES_OUT',
                  'NETWORK_NUM_REQUESTS',
                  'OP_EXECUTION_TIME_COMMANDS',
                  'OP_EXECUTION_TIME_READS',
                  'OP_EXECUTION_TIME_WRITES',
                  'OPCOUNTER_CMD',
                  'OPCOUNTER_DELETE',
                  'OPCOUNTER_TTL_DELETED',
                  'OPCOUNTER_GETMORE',
                  'OPCOUNTER_INSERT',
                  'OPCOUNTER_QUERY',
                  'OPCOUNTER_REPL_CMD',
                  'OPCOUNTER_REPL_DELETE',
                  'OPCOUNTER_REPL_INSERT',
                  'OPCOUNTER_REPL_UPDATE',
                  'OPCOUNTER_UPDATE',
                  'OPERATIONS_SCAN_AND_ORDER',
                  'OPERATIONS_QUERIES_KILLED',
                  'OPLOG_MASTER_LAG_TIME_DIFF',
                  'OPLOG_MASTER_TIME',
                  'OPLOG_RATE_GB_PER_HOUR',
                  'OPLOG_SLAVE_LAG_MASTER_TIME',
                  'OPLOG_REPLICATION_LAG_TIME',
                  'PROCESS_CPU_CHILDREN_KERNEL',
                  'PROCESS_CPU_CHILDREN_USER',
                  'PROCESS_CPU_KERNEL',
                  'PROCESS_CPU_USER',
                  'PROCESS_NORMALIZED_CPU_CHILDREN_KERNEL',
                  'PROCESS_NORMALIZED_CPU_CHILDREN_USER',
                  'PROCESS_NORMALIZED_CPU_KERNEL',
                  'PROCESS_NORMALIZED_CPU_USER',
                  'QUERY_EXECUTOR_SCANNED',
                  'QUERY_EXECUTOR_SCANNED_OBJECTS',
                  'QUERY_TARGETING_SCANNED_OBJECTS_PER_RETURNED',
                  'QUERY_TARGETING_SCANNED_PER_RETURNED',
                  'RESTARTS_IN_LAST_HOUR',
                  'SWAP_USAGE_FREE',
                  'SWAP_USAGE_USED',
                  'SYSTEM_CPU_GUEST',
                  'SYSTEM_CPU_IOWAIT',
                  'SYSTEM_CPU_IRQ',
                  'SYSTEM_CPU_KERNEL',
                  'SYSTEM_CPU_NICE',
                  'SYSTEM_CPU_SOFTIRQ',
                  'SYSTEM_CPU_STEAL',
                  'SYSTEM_CPU_USER',
                  'SYSTEM_MEMORY_AVAILABLE',
                  'SYSTEM_MEMORY_FREE',
                  'SYSTEM_MEMORY_USED',
                  'SYSTEM_NETWORK_IN',
                  'SYSTEM_NETWORK_OUT',
                  'SYSTEM_NORMALIZED_CPU_GUEST',
                  'SYSTEM_NORMALIZED_CPU_IOWAIT',
                  'SYSTEM_NORMALIZED_CPU_IRQ',
                  'SYSTEM_NORMALIZED_CPU_KERNEL',
                  'SYSTEM_NORMALIZED_CPU_NICE',
                  'SYSTEM_NORMALIZED_CPU_SOFTIRQ',
                  'SYSTEM_NORMALIZED_CPU_STEAL',
                  'SYSTEM_NORMALIZED_CPU_USER',
                  'TICKETS_AVAILABLE_READS',
                  'TICKETS_AVAILABLE_WRITE',
                  'OPERATION_THROTTLING_REJECTED_OPERATIONS',
                  'QUERY_SPILL_TO_DISK_DURING_SORT',
                  'STORAGE_READ_IOPS',
                  'STORAGE_WRITE_IOPS',
                  'STORAGE_READ_LATENCY',
                  'STORAGE_WRITE_LATENCY',
                  'STORAGE_BYTES_READ',
                  'STORAGE_BYTES_WRITTEN',
                  'STORAGE_THROUGHPUT_UTILIZATION',
                  'STORAGE_SPACE_USED',
                  'STORAGE_SPACE_FREE',
                  'STORAGE_SPACE_PERCENT_FREE',
                  'STORAGE_SPACE_PERCENT_USED',
                  'CATALOG_ACTIVE_COLLECTIONS_AND_INDEXES',
                  'QUERY_SPILL_FILE_SPILLED_SIZE',
                  'AVG_MAJORITY_WRITE_CONCERN_WRITE_TIME',
                  'TRANSACTIONS_CURRENT_ACTIVE',
                  'TRANSACTIONS_CURRENT_INACTIVE',
                  'TRANSACTIONS_CURRENT_OPEN',
                  'TRANSACTIONS_ABORTED',
                  'TRANSACTIONS_COMMITTED',
                  'TRANSACTIONS_STARTED',
                  'CACHE_PRESSURE_PERCENTAGE',
                  'INGRESS_QUEUE_WAIT_TIME',
                  'CONNECTION_RATE_LIMITING_OFFERED_CONNECTIONS',
                  'CONNECTION_RATE_LIMITING_SUCCESSFUL_CONNECTIONS',
                  'CONNECTION_RATE_LIMITING_REJECTED_CONNECTIONS',
                  'CONNECTION_RATE_LIMITING_INTERRUPTED_IN_QUEUE',
                  'CONNECTION_RATE_LIMITING_AVERAGE_TIME_QUEUED',
                  'OPERATION_RATE_LIMITING_OFFERED_OPERATIONS',
                  'OPERATION_RATE_LIMITING_SUCCESSFUL_OPERATIONS',
                  'OPERATION_RATE_LIMITING_REJECTED_OPERATIONS',
                  'OPERATION_RATE_LIMITING_QUEUED_OPERATIONS',
                  'OPERATION_RATE_LIMITING_CURRENT_QUEUE_DEPTH',
                  'OPERATION_RATE_LIMITING_QUEUE_TIME_AVG',
                ]),
                v.description('One measurement requested for this MongoDB process.'),
              ),
            ),
            v.minLength(1),
            v.maxLength(10),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        period: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PT10H'] }))),
        granularity: v.pipe(v.string(), v.metadata({ examples: ['PT1M'] })),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/performanceAdvisor/namespaces',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        processId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        duration: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1199145600000n),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/performanceAdvisor/slowQueryLogs',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        processId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        duration: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        namespaces: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        nLogs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(20000n),
          ),
          '20000',
        ),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1199145600000n),
          ),
        ),
        includeMetrics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeReplicaState: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeOpType: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/performanceAdvisor/suggestedIndexes',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        processId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        duration: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        namespaces: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        nExamples: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '5',
        ),
        nIndexes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1199145600000n),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/pushBasedLogExport',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/pushBasedLogExport',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', CreatePushBasedLogExportProjectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/pushBasedLogExport',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/pushBasedLogExport',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', PushBasedLogExportProjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/sampleDatasetLoad/:name',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        name: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/sampleDatasetLoad/:sampleDatasetId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        sampleDatasetId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/sandbox/:sandboxConfigId:generateClusterDescription',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        sandboxConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['507f1f77bcf86cd799439011'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/serverless',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/serverless/:clusterName/performanceAdvisor/autoIndexing',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/serverless/:clusterName/performanceAdvisor/autoIndexing',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clusterName: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        enable: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/serverless/:name',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        name: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/serviceAccounts',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeSystemManaged: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/serviceAccounts',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', GroupServiceAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/serviceAccounts/:clientId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/serviceAccounts/:clientId',
    sValidator(
      'param',
      v.object({
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/serviceAccounts/:clientId',
    sValidator(
      'param',
      v.object({
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', GroupServiceAccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/serviceAccounts/:clientId/accessList',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/serviceAccounts/:clientId/accessList',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', v.pipe(v.array(ServiceAccountIPAccessListEntrySchema), v.maxLength(200))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/serviceAccounts/:clientId/accessList/:ipAddress',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
        ipAddress: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})?$/,
            ),
          ),
          v.metadata({ examples: ['192.0.2.0%2F24'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/serviceAccounts/:clientId/secrets',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', ServiceAccountSecretRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/serviceAccounts/:clientId/secrets/:secretId',
    sValidator(
      'param',
      v.object({
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
        secretId: v.string(),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/serviceAccounts/:clientId:invite',
    sValidator(
      'param',
      v.object({
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', GroupServiceAccountRoleAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/settings',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/settings',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', GroupSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/standbyLinks',
    sValidator('param', v.object({ groupId: v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)) })),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/standbyLinks',
    sValidator('param', v.object({ groupId: v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)) })),
    sValidator(
      'query',
      v.partial(
        v.object({
          envelope: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', ApiStandbyLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/standbyLinks/:standbyLinkId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
        standbyLinkId: v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          envelope: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/standbyLinks/:standbyLinkId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
        standbyLinkId: v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          envelope: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/standbyLinks/:standbyLinkId/failovers',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
        standbyLinkId: v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/standbyLinks/:standbyLinkId/failovers',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
        standbyLinkId: v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          envelope: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', ApiStandbyLinkFailoverRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/standbyLinks/:standbyLinkId/failovers/:failoverId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
        standbyLinkId: v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
        failoverId: v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          envelope: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/standbyLinks/:standbyLinkId:inspectFailoverReadiness',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
        standbyLinkId: v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streams',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', StreamsTenantSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeConnections: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', StreamsTenantUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/auditLogs',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        endDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1636481348] }),
          ),
        ),
        startDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1636466948] }),
          ),
        ),
        spName: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', StreamsConnectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections/:connectionName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        connectionName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections/:connectionName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        connectionName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections/:connectionName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        connectionName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', StreamsConnectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections/:connectionName/failoverConnections',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        connectionName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections/:connectionName/failoverConnections',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        connectionName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', StreamsFailoverConnectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections/:connectionName/failoverConnections/:failoverConnectionId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        connectionName: v.string(),
        failoverConnectionId: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections/:connectionName/failoverConnections/:failoverConnectionId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        connectionName: v.string(),
        failoverConnectionId: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections/:connectionName/failoverConnections/:failoverConnectionId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        connectionName: v.string(),
        failoverConnectionId: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', StreamsFailoverConnectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/processor',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', StreamsProcessorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/processor/:processorName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        processorName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/processor/:processorName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        processorName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/processor/:processorName',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        processorName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', StreamsModifyStreamProcessorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/processor/:processorName:start',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        processorName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/processor/:processorName:startWith',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        processorName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', StreamsStartStreamProcessorWithSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/processor/:processorName:stop',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
        processorName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/processors',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName:downloadOperationalLogs',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        tenantName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        endDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1636481348] }),
          ),
        ),
        startDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1636466948] }),
          ),
        ),
        spName: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/accountDetails',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        cloudProvider: v.string(),
        regionName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/activeVpcPeeringConnections',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/privateLinkConnections',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streams/privateLinkConnections',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', StreamsPrivateLinkConnectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/privateLinkConnections/:connectionId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        connectionId: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/streams/privateLinkConnections/:connectionId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        connectionId: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/streams/privateLinkConnections/:connectionId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        connectionId: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', StreamsPrivateLinkConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/vpcPeeringConnections',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        requesterAccountId: v.string(),
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/streams/vpcPeeringConnections/:id',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        id: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streams/vpcPeeringConnections/:id:accept',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        id: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', VPCPeeringActionChallengeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streams/vpcPeeringConnections/:id:reject',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        id: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streams:withSampleConnections',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', TenantWithSampleConnectionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streamsWorkspacePrivateEndpoints',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streamsWorkspacePrivateEndpoints',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', StreamsWorkspacePrivateEndpointRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streamsWorkspacePrivateEndpoints/:endpointId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        endpointId: v.pipe(
          v.pipe(v.string(), v.regex(/^vpce-[a-z0-9]{17}$/)),
          v.metadata({ examples: ['vpce-0abc123def4567890'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/streamsWorkspacePrivateEndpoints/:endpointId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        endpointId: v.pipe(
          v.pipe(v.string(), v.regex(/^vpce-[a-z0-9]{17}$/)),
          v.metadata({ examples: ['vpce-0abc123def4567890'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/teams',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/teams',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', v.array(TeamRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/teams/:teamId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        teamId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/teams/:teamId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        teamId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/teams/:teamId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        teamId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', TeamRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/userSecurity',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/userSecurity',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', UserSecuritySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/userSecurity/customerX509',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/userSecurity/ldap/userToDNMapping',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/userSecurity/ldap/verify',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', LDAPVerifyConnectivityJobRequestParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/userSecurity/ldap/verify/:requestId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        requestId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/users',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        flattenTeams: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeOrgUsers: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        orgMembershipStatus: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ACTIVE'] }))),
        orgMembershipStatuses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['PENDING', 'ACTIVE', 'INVITATION_EXPIRED', 'INVITATION_REJECTED'])),
            v.maxLength(4),
          ),
        ),
        username: v.optional(v.pipe(v.string(), v.email())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/users',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', GroupUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/users/:userId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        userId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        orgMembershipStatuses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['PENDING', 'ACTIVE', 'INVITATION_EXPIRED', 'INVITATION_REJECTED'])),
            v.maxLength(4),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/users/:userId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        userId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/atlas/v2/groups/:groupId/users/:userId/roles',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        userId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', UpdateGroupRolesForUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/users/:userId:addRole',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        userId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', AddOrRemoveGroupRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/users/:userId:removeRole',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
        userId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', AddOrRemoveGroupRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId:migrate',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', GroupMigrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/byName/:groupName',
    sValidator(
      'param',
      v.object({ groupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)) }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs',
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        name: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs',
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', CreateOrganizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', AtlasOrganizationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/activityFeed',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        eventType: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(EventTypeForOrgSchema),
              v.maxLength(20),
            ),
            v.description('List of event types to filter the activity feed.'),
            v.metadata({
              externalDocs: {
                description: 'Event Types',
                url: 'https://www.mongodb.com/docs/atlas/reference/atlas-alert-event-types/',
              },
            }),
          ),
        ),
        maxDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({
              externalDocs: {
                description: 'ISO 8601',
                url: 'https://en.wikipedia.org/wiki/ISO_8601',
              },
            }),
          ),
        ),
        minDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({
              externalDocs: {
                description: 'ISO 8601',
                url: 'https://en.wikipedia.org/wiki/ISO_8601',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/aiModelApiClouds/:cloud/geographies/:geography/modelGroupNames/:modelGroupName/rateLimits',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        cloud: v.literal('ANY'),
        geography: v.literal('ANY'),
        modelGroupName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/aiModelApiKeys',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/aiModelApiKeys/:apiKeyId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        apiKeyId: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/aiModelApiRateLimits',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/apiKeys',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/apiKeys',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', CreateAtlasOrganizationApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/apiKeys/:apiUserId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        apiUserId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/apiKeys/:apiUserId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        apiUserId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/apiKeys/:apiUserId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        apiUserId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', UpdateAtlasOrganizationApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/apiKeys/:apiUserId/accessList',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        apiUserId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/apiKeys/:apiUserId/accessList',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        apiUserId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', v.array(UserAccessListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/apiKeys/:apiUserId/accessList/:ipAddress',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        ipAddress: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})?$/,
            ),
          ),
          v.metadata({ examples: ['192.0.2.0%2F24'] }),
        ),
        apiUserId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/apiKeys/:apiUserId/accessList/:ipAddress',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        apiUserId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        ipAddress: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})?$/,
            ),
          ),
          v.metadata({ examples: ['192.0.2.0%2F24'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/associatedInvoices',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          month: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(12n),
          ),
          year: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(2000n),
          ),
          includeLinkedOrgs: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/billing/costExplorer/usage',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', CostExplorerFilterRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/billing/costExplorer/usage/:token',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        token: v.pipe(
          v.pipe(v.string(), v.codePoints(64)),
          v.metadata({
            examples: ['4ABBE973862346D40F3AE859D4BE96E0F895764EB14EAB039E7B82F9D638C05C'],
          }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/delegationSettings',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/delegationSettings',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', OrgDelegationSettingsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/events',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        eventType: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(EventTypeForOrgSchema),
          ),
        ),
        includeRaw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        maxDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({
              externalDocs: {
                description: 'ISO 8601',
                url: 'https://en.wikipedia.org/wiki/ISO_8601',
              },
            }),
          ),
        ),
        minDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({
              externalDocs: {
                description: 'ISO 8601',
                url: 'https://en.wikipedia.org/wiki/ISO_8601',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/events/:eventId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        eventId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        includeRaw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/federationSettings',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/groups',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        name: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/invites',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        username: v.optional(v.pipe(v.string(), v.email())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/invites',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', OrganizationInvitationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/invites',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', OrganizationInvitationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/invites/:invitationId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        invitationId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/invites/:invitationId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        invitationId: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/invites/:invitationId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        invitationId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', OrganizationInvitationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/invoices',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        viewLinkedInvoices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        statusNames: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'PENDING',
                'CLOSED',
                'FORGIVEN',
                'FAILED',
                'PAID',
                'FREE',
                'PREPAID',
                'INVOICED',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-01'] }),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-01'] }),
          ),
        ),
        sortBy: v.optional(v.picklist(['START_DATE', 'END_DATE']), 'END_DATE'),
        orderBy: v.optional(v.picklist(['desc', 'asc']), 'desc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/invoices/:invoiceId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        invoiceId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/invoices/:invoiceId/csv',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        invoiceId: v.pipe(v.string(), v.regex(/[0-9a-f]+/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/invoices/:invoiceId/lineItems:search',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        invoiceId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    sValidator('json', ApiPublicUsageDetailsQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/invoices/:invoiceId/reports',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        invoiceId: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/invoices/:invoiceId/reports',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        invoiceId: v.string(),
      }),
    ),
    sValidator('json', InvoiceReportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/invoices/:invoiceId/reports/:reportId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        invoiceId: v.string(),
        reportId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/invoices/:invoiceId:generateAndDownloadReport',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        invoiceId: v.string(),
      }),
    ),
    sValidator('json', ReportGenerationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/invoices/pending',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/liveMigrations/availableProjects',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/liveMigrations/linkTokens',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', TargetOrgRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/liveMigrations/linkTokens',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/logIntegrations',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/logIntegrations',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', OrgLogIntegrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/logIntegrations/:logIntegrationId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        logIntegrationId: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/atlas/v2/orgs/:orgId/logIntegrations/:logIntegrationId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        logIntegrationId: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', OrgLogIntegrationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/logIntegrations/:logIntegrationId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        logIntegrationId: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/maintenanceSettings',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/maintenanceSettings',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', OrganizationMaintenanceSettingsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/maintenanceSettings:reset',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/mcpConfigs',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/mcpConfigs',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator('json', CreateOrgMcpConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/mcpConfigs/:mcpConfigId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        mcpConfigId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          ),
          v.metadata({ examples: ['b9254bc4-d6cc-4325-abf4-fb9d2a9de00a'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/mcpConfigs/:mcpConfigId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        mcpConfigId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          ),
          v.metadata({ examples: ['b9254bc4-d6cc-4325-abf4-fb9d2a9de00a'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        cascading: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/mcpConfigs/:mcpConfigId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        mcpConfigId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          ),
          v.metadata({ examples: ['b9254bc4-d6cc-4325-abf4-fb9d2a9de00a'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', OrgMcpConfigUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/mcpConfigs/:mcpConfigId/secrets',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        mcpConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
          v.metadata({ examples: ['32b6e34b3d91647adeabc012'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/mcpConfigs/:mcpConfigId/secrets',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        mcpConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
          v.metadata({ examples: ['32b6e34b3d91647adeabc012'] }),
        ),
      }),
    ),
    sValidator('json', ServiceAccountSecretRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/mcpConfigs/:mcpConfigId/secrets/:secretId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        mcpConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
          v.metadata({ examples: ['32b6e34b3d91647adeabc012'] }),
        ),
        secretId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
          v.metadata({ examples: ['32b6e34b3d91647adeabc013'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/mcpConfigs/:mcpConfigId/secrets/:secretId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        mcpConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
          v.metadata({ examples: ['32b6e34b3d91647adeabc012'] }),
        ),
        secretId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-fA-F0-9]{24}$/)),
          v.metadata({ examples: ['32b6e34b3d91647adeabc013'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/nonCompliantResources',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/resourcePolicies',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/resourcePolicies',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', ApiAtlasResourcePolicyCreateViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/resourcePolicies/:resourcePolicyId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        resourcePolicyId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.description(
            'Unique 24-hexadecimal character string that identifies the atlas resource policy.',
          ),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/resourcePolicies/:resourcePolicyId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        resourcePolicyId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.description(
            'Unique 24-hexadecimal character string that identifies the atlas resource policy.',
          ),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/resourcePolicies/:resourcePolicyId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        resourcePolicyId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.description(
            'Unique 24-hexadecimal character string that identifies the atlas resource policy.',
          ),
          v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'], readOnly: true }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', ApiAtlasResourcePolicyEditViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/resourcePolicies:validate',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', ApiAtlasResourcePolicyCreateViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/sandboxConfig',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/sandboxConfig',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', SandboxConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/sandboxConfig/:sandboxConfigId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        sandboxConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['507f1f77bcf86cd799439011'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/sandboxConfig/:sandboxConfigId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        sandboxConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['507f1f77bcf86cd799439011'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/sandboxConfig/:sandboxConfigId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        sandboxConfigId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['507f1f77bcf86cd799439011'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', SandboxConfigUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeSystemManaged: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', OrgServiceAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId',
    sValidator(
      'param',
      v.object({
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId',
    sValidator(
      'param',
      v.object({
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', OrgServiceAccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId/accessList',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId/accessList',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', v.pipe(v.array(ServiceAccountIPAccessListEntrySchema), v.maxLength(200))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId/accessList/:ipAddress',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
        ipAddress: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})?$/,
            ),
          ),
          v.metadata({ examples: ['192.0.2.0%2F24'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId/groups',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId/secrets',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', ServiceAccountSecretRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId/secrets/:secretId',
    sValidator(
      'param',
      v.object({
        clientId: v.pipe(
          v.pipe(v.string(), v.regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)),
          v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ),
        secretId: v.string(),
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/settings',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/settings',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', OrganizationSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/teams',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/teams',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', TeamSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/teams/:teamId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        teamId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/teams/:teamId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        teamId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/teams/:teamId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        teamId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', TeamUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/teams/:teamId/users',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        teamId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        username: v.optional(v.pipe(v.string(), v.email())),
        orgMembershipStatus: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ACTIVE'] }))),
        orgMembershipStatuses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['PENDING', 'ACTIVE', 'INVITATION_EXPIRED', 'INVITATION_REJECTED'])),
            v.maxLength(4),
          ),
        ),
        userId: v.optional(v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/teams/:teamId/users',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        teamId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', v.array(AddUserToTeamSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/teams/:teamId/users/:userId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        teamId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
        userId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/teams/:teamId:addUser',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        teamId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', AddOrRemoveUserFromTeamSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/teams/:teamId:removeUser',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        teamId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', AddOrRemoveUserFromTeamSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/teams/byName/:teamName',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        teamName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/users',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        username: v.optional(v.pipe(v.string(), v.email())),
        orgMembershipStatus: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ACTIVE'] }))),
        orgMembershipStatuses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['PENDING', 'ACTIVE', 'INVITATION_EXPIRED', 'INVITATION_REJECTED'])),
            v.maxLength(4),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/users',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', OrgUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/users/:userId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        userId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        orgMembershipStatuses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['PENDING', 'ACTIVE', 'INVITATION_EXPIRED', 'INVITATION_REJECTED'])),
            v.maxLength(4),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/users/:userId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        userId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/users/:userId',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        userId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', OrgUserUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/atlas/v2/orgs/:orgId/users/:userId/roles',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        userId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', UpdateOrgRolesForUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/users/:userId:addRole',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        userId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', AddOrRemoveOrgRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/users/:userId:removeRole',
    sValidator(
      'param',
      v.object({
        orgId: v.pipe(
          v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
          v.metadata({ examples: ['4888442a3354817a7320eb61'] }),
        ),
        userId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', AddOrRemoveOrgRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/rateLimits',
    sValidator(
      'query',
      v.object({
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        groupId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
        ),
        orgId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
        ),
        userId: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] })),
        ),
        ipAddress: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^((25[0-5]|(2[0-4]|1\d|[1-9]|)\d)(\.(?!$)|$)){4}|([0-9a-f]{1,4}:){7}[0-9a-f]{1,4}$/,
              ),
            ),
            v.metadata({ examples: ['127.0.0.1'] }),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Rate Limits Inspection'] }))),
        endpointPath: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['/api/atlas/v2/clusters'] })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/rateLimits/:endpointSetId',
    sValidator(
      'param',
      v.object({
        endpointSetId: v.pipe(v.string(), v.metadata({ examples: ['rateLimitsInspection_group'] })),
      }),
    ),
    sValidator(
      'query',
      v.object({
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        groupId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
        ),
        orgId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)),
            v.metadata({ examples: ['32b6e34b3d91647abb20e7b8'] }),
          ),
        ),
        userId: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['mdb_sa_id_1234567890abcdef12345678'] })),
        ),
        ipAddress: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^((25[0-5]|(2[0-4]|1\d|[1-9]|)\d)(\.(?!$)|$)){4}|([0-9a-f]{1,4}:){7}[0-9a-f]{1,4}$/,
              ),
            ),
            v.metadata({ examples: ['127.0.0.1'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/skuServices',
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/skus',
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        pageNum: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/skus/:skuId',
    sValidator('param', v.object({ skuId: v.string() })),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/unauth/controlPlaneIPAddresses',
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/unauth/ephemeralClusters/:clusterId',
    sValidator('param', v.object({ clusterId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/unauth/ephemeralClusters:create',
    sValidator('json', CreateEphemeralClusterRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/users',
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    sValidator('json', CloudAppUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/users/:userId',
    sValidator('param', v.object({ userId: v.pipe(v.string(), v.regex(/^([a-f0-9]{24})$/)) })),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/users/byName/:userName',
    sValidator(
      'param',
      v.object({
        userName: v.pipe(
          v.string(),
          v.regex(
            /^[a-z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+\/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        envelope: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
