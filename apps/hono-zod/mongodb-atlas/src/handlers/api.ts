import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/alertConfigs/matchers/fieldNames',
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/clusters',
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/defaultGroupLimits',
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/defaultGroupLimits/:limitName',
    sValidator(
      'param',
      z.object({
        limitName: z.enum([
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
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/eventTypes',
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/federationSettings/:federationSettingsId',
    sValidator(
      'param',
      z.object({
        federationSettingsId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['55fa922fb343282757d9554e'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs',
    sValidator(
      'param',
      z.object({
        federationSettingsId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['55fa922fb343282757d9554e'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs/:orgId',
    sValidator(
      'param',
      z.object({
        federationSettingsId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['55fa922fb343282757d9554e'] }),
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs/:orgId',
    sValidator(
      'param',
      z.object({
        federationSettingsId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['55fa922fb343282757d9554e'] }),
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs/:orgId',
    sValidator(
      'param',
      z.object({
        federationSettingsId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['55fa922fb343282757d9554e'] }),
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    sValidator('json', ConnectedOrgConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs/:orgId/roleMappings',
    sValidator(
      'param',
      z.object({
        federationSettingsId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['55fa922fb343282757d9554e'] }),
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs/:orgId/roleMappings',
    sValidator(
      'param',
      z.object({
        federationSettingsId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['55fa922fb343282757d9554e'] }),
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    sValidator('json', AuthFederationRoleMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs/:orgId/roleMappings/:id',
    sValidator(
      'param',
      z.object({
        federationSettingsId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['55fa922fb343282757d9554e'] }),
        id: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs/:orgId/roleMappings/:id',
    sValidator(
      'param',
      z.object({
        federationSettingsId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['55fa922fb343282757d9554e'] }),
        id: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    sValidator('json', AuthFederationRoleMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs/:orgId/roleMappings/:id',
    sValidator(
      'param',
      z.object({
        federationSettingsId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['55fa922fb343282757d9554e'] }),
        id: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/federationSettings/:federationSettingsId/identityProviders',
    sValidator(
      'param',
      z.object({
        federationSettingsId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['55fa922fb343282757d9554e'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        protocol: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['SAML', 'OIDC']).default('SAML')),
          )
          .exactOptional(),
        idpType: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['WORKFORCE', 'WORKLOAD']).default('WORKFORCE')),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/federationSettings/:federationSettingsId/identityProviders',
    sValidator(
      'param',
      z.object({
        federationSettingsId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['55fa922fb343282757d9554e'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    sValidator('json', FederationOidcIdentityProviderUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/federationSettings/:federationSettingsId/identityProviders/:identityProviderId',
    sValidator(
      'param',
      z.object({
        federationSettingsId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['55fa922fb343282757d9554e'] }),
        identityProviderId: z.string().meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/federationSettings/:federationSettingsId/identityProviders/:identityProviderId',
    sValidator(
      'param',
      z.object({
        federationSettingsId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['55fa922fb343282757d9554e'] }),
        identityProviderId: z.string().meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/federationSettings/:federationSettingsId/identityProviders/:identityProviderId',
    sValidator(
      'param',
      z.object({
        federationSettingsId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['55fa922fb343282757d9554e'] }),
        identityProviderId: z.string().meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    sValidator('json', FederationSamlIdentityProviderUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/federationSettings/:federationSettingsId/identityProviders/:identityProviderId/jwks',
    sValidator(
      'param',
      z.object({
        federationSettingsId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['55fa922fb343282757d9554e'] }),
        identityProviderId: z.string().meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/federationSettings/:federationSettingsId/identityProviders/:identityProviderId/metadata.xml',
    sValidator(
      'param',
      z.object({
        federationSettingsId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['55fa922fb343282757d9554e'] }),
        identityProviderId: z
          .string()
          .regex(/^([a-f0-9]{20})$/)
          .meta({ examples: ['c2777a9eca931f29fc2f'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups',
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups',
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        projectOwnerId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .exactOptional(),
      }),
    ),
    sValidator('json', GroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', GroupUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/access',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        envelope: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', GroupInvitationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/accessList',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/accessList',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', z.array(NetworkPermissionEntrySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/accessList/:entryValue',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        entryValue: z
          .string()
          .regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})|(sg\-[a-f0-9]{8})?$/,
          )
          .meta({
            examples: [
              'IPv4: 192.0.2.0%2F24 or IPv6: 2001:db8:85a3:8d3:1319:8a2e:370:7348 or IPv4 CIDR: 198.51.100.0%2f24 or IPv6 CIDR: 2001:db8::%2f58 or AWS SG: sg-903004f8',
            ],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/accessList/:entryValue',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        entryValue: z
          .string()
          .regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})|(sg\-[a-f0-9]{8})?$/,
          )
          .meta({
            examples: [
              'IPv4: 192.0.2.0%2F24 or IPv6: 2001:db8:85a3:8d3:1319:8a2e:370:7348 or IPv4 CIDR: 198.51.100.0%2f24 or IPv6 CIDR: 2001:db8::%2f58 or AWS SG: sg-903004f8',
            ],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/accessList/:entryValue/status',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        entryValue: z
          .string()
          .regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})|(sg\-[a-f0-9]{8})?$/,
          )
          .meta({
            examples: [
              'IPv4: 192.0.2.0%2F24 or IPv6: 2001:db8:85a3:8d3:1319:8a2e:370:7348 or IPv4 CIDR: 198.51.100.0%2f24 or IPv6 CIDR: 2001:db8::%2f58 or AWS SG: sg-903004f8',
            ],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/activityFeed',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        eventType: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.union([
                  z.enum(['ALERT_ACKNOWLEDGED_AUDIT', 'ALERT_UNACKNOWLEDGED_AUDIT']),
                  z.enum([
                    'ALERT_CONFIG_DISABLED_AUDIT',
                    'ALERT_CONFIG_ENABLED_AUDIT',
                    'ALERT_CONFIG_ADDED_AUDIT',
                    'ALERT_CONFIG_DELETED_AUDIT',
                    'ALERT_CONFIG_CHANGED_AUDIT',
                  ]),
                  z.enum([
                    'API_KEY_CREATED',
                    'API_KEY_DELETED',
                    'API_KEY_ACCESS_LIST_ENTRY_ADDED',
                    'API_KEY_ACCESS_LIST_ENTRY_DELETED',
                    'API_KEY_ROLES_CHANGED',
                    'API_KEY_DESCRIPTION_CHANGED',
                    'API_KEY_ADDED_TO_GROUP',
                    'API_KEY_REMOVED_FROM_GROUP',
                    'API_KEY_UI_IP_ACCESS_LIST_INHERITANCE_ENABLED',
                    'API_KEY_UI_IP_ACCESS_LIST_INHERITANCE_DISABLED',
                  ]),
                  z.enum([
                    'SERVICE_ACCOUNT_CREATED',
                    'SERVICE_ACCOUNT_DELETED',
                    'SERVICE_ACCOUNT_ROLES_CHANGED',
                    'SERVICE_ACCOUNT_DETAILS_CHANGED',
                    'SERVICE_ACCOUNT_ADDED_TO_GROUP',
                    'SERVICE_ACCOUNT_REMOVED_FROM_GROUP',
                    'SERVICE_ACCOUNT_ACCESS_LIST_ENTRY_ADDED',
                    'SERVICE_ACCOUNT_ACCESS_LIST_ENTRY_DELETED',
                    'SERVICE_ACCOUNT_SECRET_ADDED',
                    'SERVICE_ACCOUNT_SECRET_DELETED',
                    'SERVICE_ACCOUNT_UI_IP_ACCESS_LIST_INHERITANCE_ENABLED',
                    'SERVICE_ACCOUNT_UI_IP_ACCESS_LIST_INHERITANCE_DISABLED',
                  ]),
                  z.enum([
                    'URL_CONFIRMATION',
                    'SUCCESSFUL_DEPLOY',
                    'DEPLOYMENT_FAILURE',
                    'DEPLOYMENT_MODEL_CHANGE_SUCCESS',
                    'DEPLOYMENT_MODEL_CHANGE_FAILURE',
                    'REQUEST_RATE_LIMIT',
                    'LOG_FORWARDER_FAILURE',
                    'INSIDE_REALM_METRIC_THRESHOLD',
                    'OUTSIDE_REALM_METRIC_THRESHOLD',
                    'SYNC_FAILURE',
                    'TRIGGER_FAILURE',
                    'TRIGGER_AUTO_RESUMED',
                  ]),
                  z.enum([
                    'AUTO_INDEXING_ENABLED',
                    'AUTO_INDEXING_DISABLED',
                    'AUTO_INDEXING_INDEX_BUILD_SUBMITTED',
                    'AUTO_INDEXING_SLOW_INDEX_BUILD',
                    'AUTO_INDEXING_STALLED_INDEX_BUILD',
                    'AUTO_INDEXING_FAILED_INDEX_BUILD',
                    'AUTO_INDEXING_COMPLETED_INDEX_BUILD',
                    'AUTO_INDEXING_STARTED_INDEX_BUILD',
                  ]),
                  z.literal('AUTOMATION_CONFIG_PUBLISHED_AUDIT'),
                  z.enum(['PEER_CREATED', 'PEER_DELETED', 'PEER_UPDATED']),
                  z.enum([
                    'AZURE_PEER_CREATED',
                    'AZURE_PEER_UPDATED',
                    'AZURE_PEER_ACTIVE',
                    'AZURE_PEER_DELETED',
                  ]),
                  z.enum([
                    'CREDIT_CARD_CURRENT',
                    'CREDIT_CARD_ABOUT_TO_EXPIRE',
                    'PENDING_INVOICE_UNDER_THRESHOLD',
                    'PENDING_INVOICE_OVER_THRESHOLD',
                    'DAILY_BILL_UNDER_THRESHOLD',
                    'DAILY_BILL_OVER_THRESHOLD',
                    'DAILY_BILLING_CHANGE_NORMAL',
                    'DAILY_BILLING_CHANGE_OVER_THRESHOLD',
                    'WEEKLY_BILLING_CHANGE_NORMAL',
                    'WEEKLY_BILLING_CHANGE_OVER_THRESHOLD',
                    'MONTHLY_BILLING_CHANGE_NORMAL',
                    'MONTHLY_BILLING_CHANGE_OVER_THRESHOLD',
                  ]),
                  z.enum([
                    'CLUSTER_CONNECTION_GET_DATABASES',
                    'CLUSTER_CONNECTION_GET_DATABASE_COLLECTIONS',
                    'CLUSTER_CONNECTION_GET_DATABASE_NAMESPACES',
                    'CLUSTER_CONNECTION_GET_NAMESPACES_WITH_UUID',
                    'CLUSTER_CONNECTION_GET_AGGREGATED_VIEW_INFOS',
                    'CLUSTER_CONNECTION_AGGREGATE',
                    'CLUSTER_CONNECTION_CREATE_COLLECTION',
                    'CLUSTER_CONNECTION_SAMPLE_COLLECTION_FIELD_NAMES',
                    'CLUSTER_CONNECTION_SAMPLE_COLLECTION_FIELD_NAMES_AND_TYPES',
                    'CLUSTER_CONNECTION_FIND_DOCUMENTS',
                    'CLUSTER_CONNECTION_GET_NAMESPACES_AND_PROJECT_SQL_SCHEMA_DATA',
                  ]),
                  z.enum(['CLUSTER_MONGOS_IS_PRESENT', 'CLUSTER_MONGOS_IS_MISSING']),
                  z.enum([
                    'CPS_SNAPSHOT_STARTED',
                    'CPS_SNAPSHOT_SUCCESSFUL',
                    'CPS_SNAPSHOT_FAILED',
                    'CPS_CONCURRENT_SNAPSHOT_FAILED_WILL_RETRY',
                    'CPS_SNAPSHOT_FALLBACK_SUCCESSFUL',
                    'CPS_SNAPSHOT_BEHIND',
                    'CPS_COPY_SNAPSHOT_STARTED',
                    'CPS_COPY_SNAPSHOT_FAILED',
                    'CPS_COPY_SNAPSHOT_FAILED_WILL_RETRY',
                    'CPS_COPY_SNAPSHOT_SUCCESSFUL',
                    'CPS_PREV_SNAPSHOT_OLD',
                    'CPS_SNAPSHOT_FALLBACK_FAILED',
                    'CPS_RESTORE_SUCCESSFUL',
                    'CPS_EXPORT_SUCCESSFUL',
                    'CPS_RESTORE_FAILED',
                    'CPS_EXPORT_FAILED',
                    'CPS_COLLECTION_RESTORE_SUCCESSFUL',
                    'CPS_COLLECTION_RESTORE_FAILED',
                    'CPS_COLLECTION_RESTORE_PARTIAL_SUCCESS',
                    'CPS_COLLECTION_RESTORE_CANCELED',
                    'CPS_AUTO_EXPORT_FAILED',
                    'CPS_SNAPSHOT_DOWNLOAD_REQUEST_FAILED',
                    'CPS_OPLOG_BEHIND',
                    'CPS_OPLOG_CAUGHT_UP',
                  ]),
                  z.enum([
                    'DATA_EXPLORER',
                    'DATA_EXPLORER_CRUD_ATTEMPT',
                    'DATA_EXPLORER_CRUD_ERROR',
                    'DATA_EXPLORER_CRUD',
                  ]),
                  z.literal('DATA_EXPLORER_SESSION_CREATED'),
                  z.enum([
                    'CPS_DATA_PROTECTION_ENABLE_REQUESTED',
                    'CPS_DATA_PROTECTION_ENABLED',
                    'CPS_DATA_PROTECTION_UPDATE_REQUESTED',
                    'CPS_DATA_PROTECTION_UPDATED',
                    'CPS_DATA_PROTECTION_DISABLE_REQUESTED',
                    'CPS_DATA_PROTECTION_DISABLED',
                    'CPS_DATA_PROTECTION_APPROVED_FOR_DISABLEMENT',
                  ]),
                  z.enum([
                    'CPS_RESTORE_REQUESTED_AUDIT',
                    'CPS_RESTORE_AUTH_AUDIT',
                    'CPS_SNAPSHOT_SCHEDULE_UPDATED_AUDIT',
                    'CPS_SNAPSHOT_FASTER_RESTORES_START_AUDIT',
                    'CPS_SNAPSHOT_FASTER_RESTORES_SUCCESS_AUDIT',
                    'CPS_SNAPSHOT_FASTER_RESTORES_FAILED_AUDIT',
                    'CPS_SNAPSHOT_DELETED_AUDIT',
                    'CPS_SNAPSHOT_RETENTION_MODIFIED_AUDIT',
                    'CPS_SNAPSHOT_IN_PROGRESS_AUDIT',
                    'CPS_SNAPSHOT_COMPLETED_AUDIT',
                    'CPS_ON_DEMAND_SNAPSHOT_REQUESTED',
                    'CPS_OPLOG_CAUGHT_UP_AUDIT',
                    'CPS_OPLOG_BEHIND_AUDIT',
                  ]),
                  z.enum([
                    'AWS_ENCRYPTION_KEY_ROTATED',
                    'AWS_ENCRYPTION_KEY_NEEDS_ROTATION',
                    'AZURE_ENCRYPTION_KEY_ROTATED',
                    'AZURE_ENCRYPTION_KEY_NEEDS_ROTATION',
                    'GCP_ENCRYPTION_KEY_ROTATED',
                    'GCP_ENCRYPTION_KEY_NEEDS_ROTATION',
                    'AWS_ENCRYPTION_KEY_VALID',
                    'AWS_ENCRYPTION_KEY_INVALID',
                    'AZURE_ENCRYPTION_KEY_VALID',
                    'AZURE_ENCRYPTION_KEY_INVALID',
                    'GCP_ENCRYPTION_KEY_VALID',
                    'GCP_ENCRYPTION_KEY_INVALID',
                  ]),
                  z.enum(['BUCKET_CREATED_AUDIT', 'BUCKET_DELETED_AUDIT']),
                  z.enum([
                    'FTS_INDEX_DELETION_FAILED',
                    'FTS_INDEX_BUILD_COMPLETE',
                    'FTS_INDEX_BUILD_FAILED',
                    'FTS_INDEX_CREATED',
                    'FTS_INDEX_UPDATED',
                    'FTS_INDEX_PARTITIONS_CHANGED',
                    'FTS_INDEX_REBUILT',
                    'FTS_INDEX_DEFINITION_ROLLED_BACK',
                    'FTS_INDEX_DELETED',
                    'FTS_INDEX_CLEANED_UP',
                    'FTS_INDEX_STALE',
                    'FTS_INDEXES_RESTORED',
                    'FTS_INDEXES_RESTORE_FAILED',
                    'FTS_INDEXES_SYNONYM_MAPPING_INVALID',
                  ]),
                  z.enum([
                    'GCP_PEER_CREATED',
                    'GCP_PEER_DELETED',
                    'GCP_PEER_UPDATED',
                    'GCP_PEER_ACTIVE',
                    'GCP_PEER_INACTIVE',
                  ]),
                  z.enum([
                    'DATA_EXPLORER_ENABLED',
                    'DATA_EXPLORER_DISABLED',
                    'CREDIT_CARD_ADDED',
                    'CREDIT_CARD_UPDATED',
                    'GROUP_DELETED',
                    'GROUP_CREATED',
                    'GROUP_MOVED',
                    'GROUP_TEMPORARILY_ACTIVATED',
                    'GROUP_ACTIVATED',
                    'GROUP_LOCKED',
                    'GROUP_SUSPENDED',
                    'GROUP_FLUSHED',
                    'GROUP_NAME_CHANGED',
                    'GROUP_CHARTS_ACTIVATION_REQUESTED',
                    'GROUP_CHARTS_ACTIVATED',
                    'GROUP_CHARTS_UPGRADED',
                    'GROUP_CHARTS_RESET',
                    'PROJECT_OPERATIONS_CONTACT_MODIFIED',
                    'PROJECT_OPERATIONS_CONTACT_ALERTS_ENABLED',
                    'PROJECT_OPERATIONS_CONTACT_ALERTS_DISABLED',
                    'GROUP_DEFAULT_ALERTS_SETTINGS_CHANGED',
                  ]),
                  z.enum([
                    'PAID_IN_FULL',
                    'DELINQUENT',
                    'ALL_USERS_HAVE_MULTI_FACTOR_AUTH',
                    'USERS_WITHOUT_MULTI_FACTOR_AUTH',
                    'ENCRYPTION_AT_REST_KMS_NETWORK_ACCESS_DENIED',
                    'ENCRYPTION_AT_REST_KMS_NETWORK_ACCESS_RESTORED',
                    'ENCRYPTION_AT_REST_CONFIG_NO_LONGER_VALID',
                    'ENCRYPTION_AT_REST_CONFIG_IS_VALID',
                    'GROUP_SERVICE_ACCOUNT_SECRETS_NO_LONGER_EXPIRING',
                    'GROUP_SERVICE_ACCOUNT_SECRETS_EXPIRING',
                    'GROUP_SERVICE_ACCOUNT_SECRETS_NO_LONGER_EXPIRED',
                    'GROUP_SERVICE_ACCOUNT_SECRETS_EXPIRED',
                    'ACTIVE_LEGACY_TLS_CONNECTIONS',
                    'NO_ACTIVE_LEGACY_TLS_CONNECTIONS',
                    'WEBHOOK_TEMPLATE_RENDER_FAILED',
                    'ENCRYPTION_AT_REST_CONFIG_UPDATE_NO_LONGER_STALLED',
                    'ENCRYPTION_AT_REST_CONFIG_UPDATE_STALLED',
                  ]),
                  z.enum(['INTEGRATION_CONFIGURED', 'INTEGRATION_REMOVED']),
                  z.enum([
                    'ATTEMPT_KILLOP_AUDIT',
                    'ATTEMPT_KILLSESSION_AUDIT',
                    'HOST_UP',
                    'HOST_DOWN',
                    'HOST_HAS_INDEX_SUGGESTIONS',
                    'HOST_MONGOT_RECOVERED_OOM',
                    'HOST_MONGOT_CRASHING_OOM',
                    'HOST_MONGOT_RESUME_REPLICATION',
                    'HOST_MONGOT_STOP_REPLICATION',
                    'HOST_MONGOT_UNPAUSE_INITIAL_SYNC',
                    'HOST_MONGOT_PAUSE_INITIAL_SYNC',
                    'HOST_MONGOT_SUFFICIENT_DISK_SPACE',
                    'HOST_MONGOT_APPROACHING_STOP_REPLICATION',
                    'HOST_MONGOT_RESTARTED',
                    'HOST_SEARCH_NODE_UNBLOCKED',
                    'HOST_SEARCH_NODE_INDEX_FAILED',
                    'HOST_SEARCH_PROCESS_NOT_THROTTLING',
                    'HOST_SEARCH_PROCESS_THROTTLING',
                    'HOST_EXTERNAL_LOG_SINK_EXPORT_DOWN',
                    'HOST_EXTERNAL_LOG_SINK_EXPORT_RESUMED',
                    'HOST_ENOUGH_DISK_SPACE',
                    'HOST_NOT_ENOUGH_DISK_SPACE',
                    'SSH_KEY_NDS_HOST_ACCESS_REQUESTED',
                    'SSH_KEY_NDS_HOST_ACCESS_REFRESHED',
                    'SSH_KEY_NDS_HOST_ACCESS_ATTEMPT',
                    'SSH_KEY_NDS_HOST_ACCESS_GRANTED',
                    'SSH_KEY_NDS_HOST_ACCESS_LEVEL_CHANGED',
                    'ALERT_HOST_SSH_SESSION_STARTED',
                    'HOST_SSH_SESSION_ENDED',
                    'HOST_X509_CERTIFICATE_CERTIFICATE_GENERATED_FOR_SUPPORT_ACCESS',
                    'PUSH_BASED_LOG_EXPORT_RESUMED',
                    'PUSH_BASED_LOG_EXPORT_STOPPED',
                    'PUSH_BASED_LOG_EXPORT_DROPPED_LOG',
                    'HOST_VERSION_BEHIND',
                    'VERSION_BEHIND',
                    'HOST_EXPOSED',
                    'HOST_SSL_CERTIFICATE_STALE',
                    'HOST_SECURITY_CHECKUP_NOT_MET',
                    'PROFILER_CONFIGURED_TOO_WIDELY',
                  ]),
                  z.enum(['INSIDE_METRIC_THRESHOLD', 'OUTSIDE_METRIC_THRESHOLD']),
                  z.enum([
                    'ROLLING_INDEX_FAILED_INDEX_BUILD',
                    'ROLLING_INDEX_SUCCESS_INDEX_BUILD',
                    'INDEX_FAILED_INDEX_BUILD',
                    'INDEX_SUCCESS_INDEX_BUILD',
                  ]),
                  z.enum(['MONGOTUNE_INFO', 'MONGOTUNE_ALERT']),
                  z.enum([
                    'CLUSTER_CREATED',
                    'CLUSTER_RESURRECTED',
                    'CLUSTER_READY',
                    'CLUSTER_UPDATE_SUBMITTED',
                    'CLUSTER_PROCESS_ARGS_UPDATE_SUBMITTED',
                    'CLUSTER_MONGOT_PROCESS_ARGS_UPDATE_SUBMITTED',
                    'CLUSTER_SERVER_PARAMETERS_UPDATE_SUBMITTED',
                    'CLUSTER_AUTOMATICALLY_PAUSED',
                    'CLUSTER_UPDATE_STARTED',
                    'CLUSTER_UPDATE_STARTED_INTERNAL',
                    'CLUSTER_UPDATE_COMPLETED',
                    'MATERIAL_CLUSTER_UPDATE_COMPLETED_INTERNAL',
                    'CLUSTER_DELETE_SUBMITTED',
                    'CLUSTER_DELETE_SUBMITTED_INTERNAL',
                    'CLUSTER_DELETED',
                    'CLUSTER_IMPORT_STARTED',
                    'CLUSTER_IMPORT_CANCELLED',
                    'CLUSTER_IMPORT_EXPIRED',
                    'CLUSTER_IMPORT_CUTOVER',
                    'CLUSTER_IMPORT_COMPLETED',
                    'CLUSTER_IMPORT_FAILED',
                    'CLUSTER_IMPORT_RESTART_REQUESTED',
                    'PROJECT_LIVE_IMPORT_OVERRIDES_ADDED',
                    'PROJECT_LIVE_IMPORT_OVERRIDES_UPDATED',
                    'PROJECT_LIVE_IMPORT_OVERRIDES_DELETED',
                    'CLUSTER_OPLOG_RESIZED',
                    'CLUSTER_INSTANCE_RESTARTED',
                    'CLUSTER_INSTANCE_STOP_START',
                    'CLUSTER_INSTANCE_RESYNC_REQUESTED',
                    'CLUSTER_INSTANCE_RESYNC_CLEARED',
                    'CLUSTER_INSTANCE_UPDATE_REQUESTED',
                    'CLUSTER_INSTANCE_REPLACED',
                    'CLUSTER_INSTANCE_REPLACE_CLEARED',
                    'CLUSTER_INSTANCE_SWAPPED',
                    'CLUSTER_INSTANCE_SWAP_CLEARED',
                    'CLUSTER_INSTANCE_VM_RESTART_CLEARED',
                    'CLUSTER_INSTANCE_VM_REBOOT_CLEARED',
                    'CLUSTER_INSTANCE_CONFIG_UPDATED',
                    'CLUSTER_INSTANCE_AGENT_API_KEY_ROTATED',
                    'CLUSTER_INSTANCE_SSL_ROTATED',
                    'CLUSTER_INSTANCE_SSL_ROTATED_PER_CLUSTER',
                    'CLUSTER_INSTANCE_SSL_REVOKED',
                    'RELOAD_SSL_ON_PROCESSES',
                    'RELOAD_SSL_ON_PROCESSES_REQUESTED',
                    'CLUSTER_INSTANCE_ADMIN_BACKUP_SNAPSHOT_REQUESTED',
                    'DATA_LAKE_QUERY_LOGS_DOWNLOADED',
                    'FEDERATED_DATABASE_QUERY_LOGS_DOWNLOADED',
                    'ONLINE_ARCHIVE_QUERY_LOGS_DOWNLOADED',
                    'MONGODB_LOGS_DOWNLOADED',
                    'MONGOSQLD_LOGS_DOWNLOADED',
                    'MONGOT_LOGS_DOWNLOADED',
                    'MONGODB_USER_ADDED',
                    'MONGODB_USER_DELETED',
                    'MONGODB_USER_X509_CERT_CREATED',
                    'MONGODB_USER_X509_CERT_REVOKED',
                    'MONGODB_USER_UPDATED',
                    'MONGODB_USER_PASSWORD_UPDATED',
                    'MONGODB_ROLE_ADDED',
                    'MONGODB_ROLE_DELETED',
                    'MONGODB_ROLE_UPDATED',
                    'NETWORK_PERMISSION_ENTRY_ADDED',
                    'NETWORK_PERMISSION_ENTRY_REMOVED',
                    'NETWORK_PERMISSION_ENTRY_UPDATED',
                    'PRIVATE_NETWORK_ENDPOINT_ENTRY_ADDED',
                    'PRIVATE_NETWORK_ENDPOINT_ENTRY_REMOVED',
                    'PRIVATE_NETWORK_ENDPOINT_ENTRY_UPDATED',
                    'PLAN_STARTED',
                    'PLAN_COMPLETED',
                    'PLAN_ABANDONED',
                    'PLAN_DECLINED',
                    'PLAN_FAILURE_COUNT_RESET',
                    'CAPACITY_RETRY_OVERRIDE_SET',
                    'CAPACITY_RETRY_OVERRIDE_REMOVED',
                    'PLAN_ASAP_REQUESTED',
                    'INDEPENDENT_SHARD_AUTO_SCALING_AVAILABLE',
                    'INDEPENDENT_SHARD_SCALING_CLUSTER_MIGRATED',
                    'INDEPENDENT_SHARD_SCALING_CLUSTER_ROLLED_BACK',
                    'MOVE_SKIPPED',
                    'STEP_SKIPPED',
                    'PROXY_RESTARTED',
                    'PROXY_PANICKED',
                    'ATLAS_MAINTENANCE_PROTECTED_HOURS_CREATED',
                    'ATLAS_MAINTENANCE_PROTECTED_HOURS_MODIFIED',
                    'ATLAS_MAINTENANCE_PROTECTED_HOURS_REMOVED',
                    'ATLAS_MAINTENANCE_WINDOW_ADDED',
                    'ATLAS_MAINTENANCE_WINDOW_MODIFIED',
                    'ATLAS_MAINTENANCE_WINDOW_REMOVED',
                    'ATLAS_MAINTENANCE_START_ASAP',
                    'ATLAS_MAINTENANCE_SCHEDULED_FOR_NEXT_WINDOW',
                    'ATLAS_MAINTENANCE_DEFERRED',
                    'ATLAS_MAINTENANCE_AUTO_DEFER_ENABLED',
                    'ATLAS_MAINTENANCE_AUTO_DEFER_DISABLED',
                    'ATLAS_MAINTENANCE_RESET_BY_ADMIN',
                    'ATLAS_MAINTENANCE_DEFERRED_BY_ADMIN',
                    'SCHEDULED_MAINTENANCE',
                    'PROJECT_SCHEDULED_MAINTENANCE',
                    'PROJECT_LIMIT_UPDATED',
                    'PROJECT_ENABLE_EXTENDED_STORAGE_SIZES_UPDATED',
                    'PROJECT_ENABLE_DATA_VALIDATION_UPDATED',
                    'PROJECT_COLLECT_DATABASE_STATISTICS_UPDATED',
                    'OS_MAINTENANCE',
                    'OS_MAINTENANCE_RESTART',
                    'OS_MAINTENANCE_REPLACEMENT',
                    'FREE_UPGRADE_STARTED',
                    'FLEX_UPGRADE_STARTED',
                    'SERVERLESS_UPGRADE_STARTED',
                    'TEST_FAILOVER_REQUESTED',
                    'USER_SECURITY_SETTINGS_UPDATED',
                    'AUDIT_LOG_CONFIGURATION_UPDATED',
                    'STREAMS_AUDIT_LOG_CONFIGURATION_UPDATED',
                    'ENCRYPTION_AT_REST_CONFIGURATION_UPDATED',
                    'ENCRYPTION_AT_REST_CONFIGURATION_VALIDATION_FAILED',
                    'ENCRYPTION_AT_REST_CONFIGURATION_VALIDATION_SUCCEEDED',
                    'ENCRYPTION_AT_REST_KEY_ROTATION_STARTED',
                    'ENCRYPTION_AT_REST_PRIVATE_ENDPOINT_CREATED',
                    'ENCRYPTION_AT_REST_PRIVATE_ENDPOINT_DELETED',
                    'NDS_SET_IMAGE_OVERRIDES',
                    'NDS_SET_CHEF_TARBALL_URI',
                    'RESTRICTED_EMPLOYEE_ACCESS_BYPASS',
                    'REVOKED_EMPLOYEE_ACCESS_BYPASS',
                    'DEVICE_SYNC_DEBUG_ACCESS_GRANTED',
                    'DEVICE_SYNC_DEBUG_ACCESS_REVOKED',
                    'DEVICE_SYNC_DEBUG_X509_CERT_CREATED',
                    'EMPLOYEE_ACCESS_GRANTED',
                    'EMPLOYEE_ACCESS_REVOKED',
                    'QUERY_ENGINE_TENANT_CREATED',
                    'QUERY_ENGINE_TENANT_UPDATED',
                    'QUERY_ENGINE_TENANT_REMOVED',
                    'FEDERATED_DATABASE_CREATED',
                    'FEDERATED_DATABASE_UPDATED',
                    'FEDERATED_DATABASE_REMOVED',
                    'TENANT_SNAPSHOT_FAILED',
                    'TENANT_RESTORE_FAILED',
                    'SAMPLE_DATASET_LOAD_REQUESTED',
                    'CUSTOMER_X509_CRL_UPDATED',
                    'CONTAINER_SUBNETS_UPDATE_REQUESTED',
                    'ONLINE_ARCHIVE_CREATED',
                    'ONLINE_ARCHIVE_DELETED',
                    'ONLINE_ARCHIVE_UPDATED',
                    'ONLINE_ARCHIVE_PAUSE_REQUESTED',
                    'ONLINE_ARCHIVE_PAUSED',
                    'ONLINE_ARCHIVE_ACTIVE',
                    'ONLINE_ARCHIVE_ORPHANED',
                    'ONLINE_ARCHIVE_DATA_EXPIRATION_RULE_ENABLED',
                    'ONLINE_ARCHIVE_DATA_EXPIRATION_RULE_UPDATED',
                    'ONLINE_ARCHIVE_DATA_EXPIRATION_RULE_DISABLED',
                    'ONLINE_ARCHIVE_DELETE_AFTER_DATE_UPDATED',
                    'CLOUD_PROVIDER_ACCESS_AWS_IAM_ROLE_ADDED',
                    'CLOUD_PROVIDER_ACCESS_AWS_IAM_ROLE_DELETED',
                    'CLOUD_PROVIDER_ACCESS_AWS_IAM_ROLE_UPDATED',
                    'CLOUD_PROVIDER_ACCESS_AZURE_SERVICE_PRINCIPAL_ADDED',
                    'CLOUD_PROVIDER_ACCESS_AZURE_SERVICE_PRINCIPAL_DELETED',
                    'CLOUD_PROVIDER_ACCESS_AZURE_SERVICE_PRINCIPAL_UPDATED',
                    'CLOUD_PROVIDER_ACCESS_GCP_SERVICE_ACCOUNT_ADDED',
                    'CLOUD_PROVIDER_ACCESS_GCP_SERVICE_ACCOUNT_DELETED',
                    'CLOUD_PROVIDER_ACCESS_GCP_SERVICE_ACCOUNT_UPDATED',
                    'PENDING_INDEXES_DELETED',
                    'PENDING_INDEXES_CANCELED',
                    'PROCESS_RESTART_REQUESTED',
                    'AUTO_HEALING_ACTION',
                    'AUTO_HEALING_REQUESTED_CRITICAL_INSTANCE_POWER_CYCLE',
                    'AUTO_HEALING_REQUESTED_INSTANCE_REPLACEMENT',
                    'AUTO_HEALING_REQUESTED_NODE_RESYNC',
                    'EXTRA_MAINTENANCE_DEFERRAL_GRANTED',
                    'GROUP_AUTOMATION_CONFIG_PUBLISHED',
                    'CLUSTER_AUTOMATION_CONFIG_PUBLISHED',
                    'SET_ENSURE_CLUSTER_CONNECTIVITY_AFTER_FOR_CLUSTER',
                    'CLUSTER_LINKED_TO_VERCEL',
                    'CLUSTER_UNLINKED_FROM_VERCEL',
                    'INGESTION_PIPELINE_DELETED',
                    'INGESTION_PIPELINE_DESTROYED',
                    'INGESTION_PIPELINE_CREATED',
                    'INGESTION_PIPELINE_UPDATED',
                    'OS_TUNE_FILE_OVERRIDES',
                    'MONITORING_AGENT_OVERRIDES',
                    'MONITORING_AGENT_REBALANCE_FLAG',
                    'MONITORING_AGENT_REBALANCE_TRIGGERED',
                    'CLUSTER_PREFERRED_CPU_ARCHITECTURE_MODIFIED',
                    'CLUSTER_FORCE_PLANNED',
                    'CLUSTER_REGIONAL_OUTAGE_SIMULATION_STARTED',
                    'CLUSTER_REGIONAL_OUTAGE_SIMULATION_FAILED_TO_START',
                    'CLUSTER_REGIONAL_OUTAGE_SIMULATION_END_REQUESTED',
                    'CLUSTER_REGIONAL_OUTAGE_SIMULATION_COMPLETED',
                    'CLUSTER_REGIONAL_OUTAGE_SIMULATION_CANCELLED_CLUSTER_PAUSE',
                    'UIS_PANICKED',
                    'TENANT_UPGRADE_TO_SERVERLESS_SUCCESSFUL',
                    'TENANT_UPGRADE_TO_SERVERLESS_FAILED',
                    'SERVERLESS_UPGRADE_TO_DEDICATED_SUCCESSFUL',
                    'SERVERLESS_UPGRADE_TO_DEDICATED_FAILED',
                    'CLUSTER_FORCE_RECONFIG_REQUESTED',
                    'SLS_LOG_AND_MONGOD_NODES_RECREATION_REQUESTED',
                    'AGENT_FORCE_RESTART_REQUESTED',
                    'CLUSTER_RESET_FORCE_RECONFIG_REQUESTED',
                    'CLUSTER_FORCE_PAUSE_REQUESTED',
                    'PROJECT_BYPASSED_MAINTENANCE',
                    'FEATURE_FLAG_MAINTENANCE',
                    'DATA_FEDERATION_QUERY_LIMIT_CONFIGURED',
                    'DATA_FEDERATION_QUERY_LIMIT_DELETED',
                    'DATA_API_SETUP_FOR_VERCEL',
                    'ADMIN_CLUSTER_LOCK_UPDATED',
                    'CLUSTER_ROLLING_RESYNC_STARTED',
                    'CLUSTER_ROLLING_RESYNC_COMPLETED',
                    'CLUSTER_ROLLING_RESYNC_FAILED',
                    'NODE_ROLLING_RESYNC_SCHEDULED',
                    'CLUSTER_ROLLING_RESYNC_CANCELED',
                    'CLUSTER_OS_UPDATED',
                    'CLUSTER_INSTANCE_FAMILY_UPDATED',
                    'PUSH_BASED_LOG_EXPORT_ENABLED',
                    'PUSH_BASED_LOG_EXPORT_CONFIGURATION_UPDATED',
                    'PUSH_BASED_LOG_EXPORT_DISABLED',
                    'LOG_STREAMING_ENABLED',
                    'LOG_STREAMING_CONFIGURATION_UPDATED',
                    'LOG_STREAMING_DISABLED',
                    'DATADOG_LOG_STREAMING_ENABLED',
                    'DATADOG_LOG_STREAMING_CONFIGURATION_UPDATED',
                    'DATADOG_LOG_STREAMING_DISABLED',
                    'SPLUNK_LOG_STREAMING_ENABLED',
                    'SPLUNK_LOG_STREAMING_CONFIGURATION_UPDATED',
                    'SPLUNK_LOG_STREAMING_DISABLED',
                    'S3_LOG_STREAMING_ENABLED',
                    'S3_LOG_STREAMING_CONFIGURATION_UPDATED',
                    'S3_LOG_STREAMING_DISABLED',
                    'AZURE_LOG_STREAMING_ENABLED',
                    'AZURE_LOG_STREAMING_CONFIGURATION_UPDATED',
                    'AZURE_LOG_STREAMING_DISABLED',
                    'GCP_LOG_STREAMING_ENABLED',
                    'GCP_LOG_STREAMING_CONFIGURATION_UPDATED',
                    'GCP_LOG_STREAMING_DISABLED',
                    'OTEL_LOG_STREAMING_ENABLED',
                    'OTEL_LOG_STREAMING_CONFIGURATION_UPDATED',
                    'OTEL_LOG_STREAMING_DISABLED',
                    'LOG_STREAMING_EXPORT_FAILED_NONRETRYABLE',
                    'LOG_STREAMING_EXPORT_FAILED_RETRIES_EXHAUSTED',
                    'LOG_STREAMING_EXPORT_RECOVERED',
                    'LOG_STREAMING_REPLAY_STARTED',
                    'LOG_STREAMING_REPLAY_COMPLETE',
                    'LOG_STREAMING_REPLAY_FAILED',
                    'OTEL_METRIC_INTEGRATION_ENABLED',
                    'OTEL_METRIC_INTEGRATION_CONFIGURATION_UPDATED',
                    'OTEL_METRIC_INTEGRATION_DISABLED',
                    'AZURE_CLUSTER_PREFERRED_STORAGE_TYPE_UPDATED',
                    'CONTAINER_DELETED',
                    'REGIONALIZED_PRIVATE_ENDPOINT_MODE_ENABLED',
                    'REGIONALIZED_PRIVATE_ENDPOINT_MODE_DISABLED',
                    'STREAM_TENANT_CREATED',
                    'STREAM_TENANT_UPDATED',
                    'STREAM_TENANT_DELETED',
                    'STREAM_TENANT_CONNECTIONS_LISTED',
                    'STREAM_TENANT_CONNECTION_UPDATED',
                    'STREAM_TENANT_CONNECTION_DELETED',
                    'STREAM_TENANT_CONNECTION_CREATED',
                    'STREAM_TENANT_CONNECTION_VIEWED',
                    'STREAM_TENANT_OPERATIONAL_LOGS',
                    'STREAM_TENANT_AUDIT_LOGS',
                    'STREAM_TENANT_AUDIT_LOGS_DELETED',
                    'STREAM_WORKSPACE_PRIVATE_ENDPOINT_CREATED',
                    'STREAM_WORKSPACE_PRIVATE_ENDPOINT_DELETED',
                    'QUEUED_ADMIN_ACTION_CREATED',
                    'QUEUED_ADMIN_ACTION_COMPLETED',
                    'QUEUED_ADMIN_ACTION_CANCELLED',
                    'ATLAS_SQL_SCHEDULED_UPDATE_CREATED',
                    'ATLAS_SQL_SCHEDULED_UPDATE_MODIFIED',
                    'ATLAS_SQL_SCHEDULED_UPDATE_REMOVED',
                    'CLUSTER_INSTANCE_DISABLED',
                    'CLUSTER_INSTANCE_ENABLED',
                    'SEARCH_HOST_PAUSE_ALL_INITIAL_SYNCS',
                    'SEARCH_HOST_DISABLE_FTS',
                    'SEARCH_HOST_PAUSE_INITIAL_SYNC_ON_INDEX_IDS',
                    'SEARCH_AUTOSCALING_ADMIN_OVERRIDES_UPDATED',
                    'SEARCH_CLUSTER_MONGOT_VERSION_OVERRIDE_UPDATED',
                    'CLUSTER_BLOCK_WRITE',
                    'CLUSTER_UNBLOCK_WRITE',
                    'KMIP_KEY_ROTATION_SCHEDULED',
                    'SSL_CERTIFICATE_ISSUED',
                    'PROJECT_SCHEDULED_MAINTENANCE_OUTSIDE_OF_PROTECTED_HOURS',
                    'CLUSTER_CANCELING_SHARD_DRAIN_REQUESTED',
                    'CLUSTER_CANCELING_CONFIG_SERVER_TRANSITION_REQUESTED',
                    'CLUSTER_MIGRATE_BACK_TO_AWS_MANAGED_IP_REQUESTED',
                    'CLUSTER_IP_MIGRATED_FIRST_ROUND',
                    'CLUSTER_IP_MIGRATED_SECOND_ROUND',
                    'CLUSTER_IP_MIGRATED_FINAL_ROUND',
                    'CLUSTER_IP_ROLLED_BACK',
                    'AZ_BALANCING_OVERRIDE_MODIFIED',
                    'FTDC_SETTINGS_UPDATED',
                    'PROXY_PROTOCOL_FOR_PRIVATE_LINK_MODE_UPDATED',
                    'MONGOTUNE_WRITE_BLOCK_POLICY_ELIGIBLE',
                    'MONGOTUNE_WRITE_BLOCK_POLICY_INELIGIBLE',
                    'PREDICTIVE_AUTOSCALING_ENABLED',
                    'PREDICTIVE_AUTOSCALING_DISABLED',
                    'ADAPTIVE_SETTINGS_LOAD_SHEDDING_UPDATED',
                    'SHADOW_CLUSTER_CREATE_EXPOSURE',
                    'SHADOW_CLUSTER_DELETE_EXPOSURE',
                    'SHADOW_CLUSTER_RECORDING_STATUS_UPDATE',
                    'SHADOW_CLUSTER_REPLAY_STATUS_UPDATE',
                    'NODE_HIDDEN_BY_ADMIN',
                    'NODE_UNHIDDEN_BY_ADMIN',
                    'DISK_WARMING_PROCESS_NODE_HIDDEN_BY_ADMIN',
                    'DISK_WARMING_PROCESS_NODE_UNHIDDEN_BY_ADMIN',
                    'DISK_WARMING_PROCESS_INSTANCE_CANCELLED_BY_ADMIN',
                    'DISK_WARMING_PROCESS_DISK_TAG_READY_BY_ADMIN',
                    'NODE_FROZEN_BY_ADMIN',
                    'NODE_UNFROZEN_BY_ADMIN',
                    'CLUSTER_CREATED_VIA_ANIS',
                    'MAINTENANCE_WAVE_ASSIGNMENT_ADDED',
                    'MAINTENANCE_WAVE_ASSIGNMENT_MODIFIED',
                    'MAINTENANCE_WAVE_ASSIGNMENT_REMOVED',
                    'CLUSTER_MONGUARD_ENABLED',
                    'CLUSTER_MONGUARD_DISABLED',
                    'CLUSTER_MONGODB_VERSION_UPDATED',
                    'VOLUME_IMPAIRED',
                    'VOLUME_IMPAIRED_RESOLVED',
                    'SQL_INTERFACE_ENABLED',
                    'SQL_INTERFACE_DISABLED',
                    'AUTO_EMBEDDING_INFERENCE_SCOPE_UPDATED',
                    'CLUSTER_OVERLOAD_PROTECTION_SIMULATION_REQUESTED',
                    'CLUSTER_OVERLOAD_PROTECTION_SIMULATION_STARTED',
                    'CLUSTER_OVERLOAD_PROTECTION_SIMULATION_FAILED_TO_START',
                    'CLUSTER_OVERLOAD_PROTECTION_SIMULATION_END_REQUESTED',
                    'CLUSTER_OVERLOAD_PROTECTION_SIMULATION_ENDED',
                  ]),
                  z.enum([
                    'DB_CHECK_UPDATED',
                    'CLUSTER_SAMPLED_FOR_DB_CHECK',
                    'DB_CHECK_SCHEDULED_FOR_CLUSTER',
                    'DB_CHECK_DEFERRED_FOR_CLUSTER',
                    'CLUSTER_OPTED_OUT_OF_DB_CHECK',
                  ]),
                  z.enum([
                    'CLUSTER_SAMPLED_FOR_DATA_VALIDATION',
                    'DATA_VALIDATION_SUBMITTED_FOR_CLUSTER',
                    'CLUSTER_OPTED_OUT_OF_DATA_VALIDATION',
                    'REPLICA_SET_SAMPLED_FOR_INTER_NODE_DATA_VALIDATION',
                    'REPLICA_SET_OPTED_OUT_OF_INTER_NODE_DATA_VALIDATION',
                    'INTER_NODE_DATA_VALIDATION_SUBMITTED_FOR_REPLICA_SET',
                  ]),
                  z.enum([
                    'COMPUTE_AUTO_SCALE_INITIATED',
                    'DISK_AUTO_SCALE_INITIATED',
                    'COMPUTE_AUTO_SCALE_INITIATED_BASE',
                    'COMPUTE_AUTO_SCALE_INITIATED_ANALYTICS',
                    'COMPUTE_AUTO_SCALE_SCALE_DOWN_FAIL_BASE',
                    'COMPUTE_AUTO_SCALE_SCALE_DOWN_FAIL_ANALYTICS',
                    'COMPUTE_AUTO_SCALE_DOWNSCALE_SKIPPED_FALLBACK_BASE',
                    'COMPUTE_AUTO_SCALE_DOWNSCALE_SKIPPED_FALLBACK_ANALYTICS',
                    'COMPUTE_AUTO_SCALE_MAX_INSTANCE_SIZE_FAIL_BASE',
                    'COMPUTE_AUTO_SCALE_MAX_INSTANCE_SIZE_FAIL_ANALYTICS',
                    'COMPUTE_AUTO_SCALE_OPLOG_FAIL_BASE',
                    'COMPUTE_AUTO_SCALE_OPLOG_FAIL_ANALYTICS',
                    'COMPUTE_AUTO_SCALE_CAPACITY_CONSTRAINT_FAIL_BASE',
                    'COMPUTE_AUTO_SCALE_CAPACITY_CONSTRAINT_FAIL_ANALYTICS',
                    'DISK_AUTO_SCALE_MAX_DISK_SIZE_FAIL',
                    'DISK_AUTO_SCALE_OPLOG_FAIL',
                    'CLUSTER_AUTO_SHARDING_INITIATED',
                    'CLUSTER_RESHARDING_COMPLETED',
                    'PREDICTIVE_COMPUTE_AUTO_SCALE_INITIATED_BASE',
                    'PREDICTIVE_COMPUTE_AUTO_SCALE_MAX_INSTANCE_SIZE_FAIL_BASE',
                    'PREDICTIVE_COMPUTE_AUTO_SCALE_OPLOG_FAIL_BASE',
                    'PREDICTIVE_COMPUTE_AUTO_SCALE_CAPACITY_CONSTRAINT_FAIL_BASE',
                  ]),
                  z.enum([
                    'MAINTENANCE_IN_ADVANCED',
                    'MAINTENANCE_AUTO_DEFERRED',
                    'MAINTENANCE_STARTED',
                    'MAINTENANCE_COMPLETED',
                    'MAINTENANCE_NO_LONGER_NEEDED',
                  ]),
                  z.enum([
                    'SERVERLESS_AUTO_SCALING_INITIATED',
                    'SERVERLESS_VERTICAL_SCALING_INITIATED',
                    'SERVERLESS_HORIZONTAL_SCALING_INITIATED',
                    'SERVERLESS_MTM_DRAIN_REQUESTED',
                    'SERVERLESS_MTM_DRAIN_INITIATED',
                    'SERVERLESS_MTM_DRAIN_COMPLETED',
                    'SERVERLESS_MTM_DRAIN_STOPPED',
                  ]),
                  z.enum([
                    'SERVERLESS_INSTANCE_CREATED',
                    'SERVERLESS_INSTANCE_READY',
                    'SERVERLESS_INSTANCE_UPDATE_SUBMITTED',
                    'SERVERLESS_INSTANCE_UPDATE_STARTED',
                    'SERVERLESS_INSTANCE_UPDATE_COMPLETED',
                    'SERVERLESS_INSTANCE_DELETE_SUBMITTED',
                    'SERVERLESS_INSTANCE_DELETED',
                    'SERVERLESS_INSTANCE_UNBLOCKED',
                  ]),
                  z.enum([
                    'TENANT_ENDPOINT_CREATED',
                    'TENANT_ENDPOINT_RESERVED',
                    'TENANT_ENDPOINT_RESERVATION_FAILED',
                    'TENANT_ENDPOINT_UPDATED',
                    'TENANT_ENDPOINT_INITIATING',
                    'TENANT_ENDPOINT_AVAILABLE',
                    'TENANT_ENDPOINT_FAILED',
                    'TENANT_ENDPOINT_DELETING',
                    'TENANT_ENDPOINT_DELETED',
                    'TENANT_ENDPOINT_EXPIRED',
                  ]),
                  z.enum([
                    'TENANT_ENDPOINT_SERVICE_DEPLOYMENT_CREATED',
                    'TENANT_ENDPOINT_SERVICE_CREATED',
                    'TENANT_ENDPOINT_SERVICE_AVAILABLE',
                    'TENANT_ENDPOINT_SERVICE_DEPLOYMENT_DELETE_REQUESTED',
                    'TENANT_ENDPOINT_SERVICE_DELETED',
                    'TENANT_ENDPOINT_SERVICE_DEPLOYMENT_DELETED',
                    'TENANT_ENDPOINT_SERVICE_DEPLOYMENT_NUM_DESIRED_ENDPOINT_SERVICES_INCREASED',
                  ]),
                  z.enum([
                    'NDS_X509_USER_AUTHENTICATION_CUSTOMER_CA_EXPIRATION_RESOLVED',
                    'NDS_X509_USER_AUTHENTICATION_CUSTOMER_CA_EXPIRATION_CHECK',
                    'NDS_X509_USER_AUTHENTICATION_CUSTOMER_CRL_EXPIRATION_RESOLVED',
                    'NDS_X509_USER_AUTHENTICATION_CUSTOMER_CRL_EXPIRATION_CHECK',
                    'NDS_X509_USER_AUTHENTICATION_MANAGED_USER_CERTS_EXPIRATION_RESOLVED',
                    'NDS_X509_USER_AUTHENTICATION_MANAGED_USER_CERTS_EXPIRATION_CHECK',
                  ]),
                  z.enum([
                    'ONLINE_ARCHIVE_INSUFFICIENT_INDEXES_CHECK',
                    'ONLINE_ARCHIVE_INSUFFICIENT_INDEXES_RESOLVED',
                    'ONLINE_ARCHIVE_UP_TO_DATE',
                    'ONLINE_ARCHIVE_DATA_EXPIRATION_RESOLVED',
                    'ONLINE_ARCHIVE_MAX_CONSECUTIVE_OFFLOAD_WINDOWS_CHECK',
                  ]),
                  z.enum([
                    'PRIVATE_ENDPOINT_CONNECTION_STRING_AVAILABLE',
                    'PRIVATE_ENDPOINT_CONNECTION_STRING_CREATED',
                    'PRIVATE_ENDPOINT_CONNECTION_STRING_DELETED',
                    'PRIVATE_ENDPOINT_CONNECTION_STRING_MISCONFIGURED',
                    'PRIVATE_ENDPOINT_CONNECTION_STRING_OPT_IN',
                    'PRIVATE_ENDPOINT_CONNECTION_STRING_OPT_OUT',
                    'PRIVATE_ENDPOINT_CONNECTION_STRING_UPDATED',
                  ]),
                  z.enum([
                    'CROSS_REGION_SUPPORTED_REGION_MODIFIED',
                    'ENDPOINT_SERVICE_CREATED',
                    'ENDPOINT_SERVICE_CREATION_RETRIED',
                    'ENDPOINT_SERVICE_DELETED',
                    'INTERFACE_ENDPOINT_CREATED',
                    'INTERFACE_ENDPOINT_DELETED',
                    'INTERFACE_ENDPOINT_PATCHED',
                    'INTERFACE_ENDPOINT_RETRIED',
                  ]),
                  z.literal('PROACTIVE_OPERATION_EVENT_LOGGED'),
                  z.enum([
                    'PRIMARY_ELECTED',
                    'REPLICATION_OPLOG_WINDOW_HEALTHY',
                    'REPLICATION_OPLOG_WINDOW_RUNNING_OUT',
                    'ONE_PRIMARY',
                    'NO_PRIMARY',
                    'TOO_MANY_ELECTIONS',
                    'TOO_FEW_HEALTHY_MEMBERS',
                    'TOO_MANY_UNHEALTHY_MEMBERS',
                  ]),
                  z.enum([
                    'SEARCH_DEPLOYMENT_CREATED',
                    'SEARCH_DEPLOYMENT_UPDATED',
                    'SEARCH_DEPLOYMENT_DELETED',
                  ]),
                  z.enum([
                    'SERVERLESS_DEPLOYMENT_CREATED',
                    'SERVERLESS_DEPLOYMENT_DELETED',
                    'SERVERLESS_DEPLOYMENT_UPDATED',
                    'SERVERLESS_DEPLOYMENT_INSTANCE_REPLACED',
                    'SERVERLESS_DEPLOYMENT_INSTANCE_REBOOTED',
                    'SERVERLESS_DEPLOYMENT_ENDPOINT_SERVICE_LINKED',
                    'SERVERLESS_DEPLOYMENT_ENDPOINT_SERVICE_UNLINKED',
                    'SERVERLESS_DEPLOYMENT_ENVOY_INSTANCE_UIS_KEYS_ROTATED',
                  ]),
                  z.enum([
                    'INSIDE_SERVERLESS_METRIC_THRESHOLD',
                    'OUTSIDE_SERVERLESS_METRIC_THRESHOLD',
                  ]),
                  z.enum(['INSIDE_FLEX_METRIC_THRESHOLD', 'OUTSIDE_FLEX_METRIC_THRESHOLD']),
                  z.literal('SETUP_SERVERLESS_INITIATED'),
                  z.literal('MAX_PROCESSOR_COUNT_REACHED'),
                  z.enum([
                    'STREAM_PROCESSOR_STATE_IS_FAILED',
                    'STREAM_PROCESSOR_STARTED',
                    'STREAM_PROCESSOR_AUTOSCALE_INITIATED',
                    'STREAM_PROCESSOR_CREATED',
                    'STREAM_PROCESSOR_STOPPED',
                    'STREAM_PROCESSOR_DROPPED',
                    'STREAM_PROCESSOR_MODIFIED',
                    'INSIDE_STREAM_PROCESSOR_METRIC_THRESHOLD',
                    'OUTSIDE_STREAM_PROCESSOR_METRIC_THRESHOLD',
                  ]),
                  z.literal('CASE_CREATED'),
                  z.enum(['SUPPORT_EMAILS_SENT_SUCCESSFULLY', 'SUPPORT_EMAILS_SENT_FAILURE']),
                  z.enum(['TEAM_ADDED_TO_GROUP', 'TEAM_REMOVED_FROM_GROUP', 'TEAM_ROLES_MODIFIED']),
                  z.enum([
                    'TENANT_SNAPSHOT_STARTED_AUDIT',
                    'TENANT_SNAPSHOT_COMPLETED_AUDIT',
                    'TENANT_SNAPSHOT_DELETED_AUDIT',
                    'TENANT_RESTORE_REQUESTED_AUDIT',
                    'TENANT_RESTORE_COMPLETED_AUDIT',
                    'TENANT_SNAPSHOT_DOWNLOAD_REQUESTED_AUDIT',
                    'M0_BACKUP_SUBSCRIPTION_ENABLED',
                    'M0_BACKUP_SUBSCRIPTION_CANCELLED',
                    'M0_BACKUP_SUBSCRIPTION_PAUSED',
                    'M0_BACKUP_SUBSCRIPTION_RESUMED',
                  ]),
                  z.enum([
                    'JOINED_GROUP',
                    'REMOVED_FROM_GROUP',
                    'INVITED_TO_GROUP',
                    'REQUESTED_TO_JOIN_GROUP',
                    'GROUP_INVITATION_DELETED',
                    'USER_ROLES_CHANGED_AUDIT',
                    'JOIN_GROUP_REQUEST_DENIED_AUDIT',
                    'JOIN_GROUP_REQUEST_APPROVED_AUDIT',
                  ]),
                  z.enum([
                    'CLUSTER_FCV_FIXED',
                    'CLUSTER_FCV_UNFIXED',
                    'CLUSTER_FCV_EXPIRATION_DATE_UPDATED',
                    'CLUSTER_FCV_DOWNGRADED',
                    'CLUSTER_BINARY_VERSION_DOWNGRADED',
                    'CLUSTER_BINARY_VERSION_UPGRADED',
                    'CLUSTER_OS_FIXED',
                    'CLUSTER_OS_UNFIXED',
                  ]),
                  z.enum(['TAGS_MODIFIED', 'CLUSTER_TAGS_MODIFIED', 'GROUP_TAGS_MODIFIED']),
                  z.literal('EMPLOYEE_DOWNLOADED_CLUSTER_LOGS'),
                  z.enum([
                    'CHARTS_API_SUCCESS',
                    'CHARTS_API_FAILURE',
                    'CHARTS_DASHBOARD_EXPORTED',
                    'CHARTS_DASHBOARD_EXPORT_FAILED',
                    'CHARTS_DASHBOARD_IMPORTED',
                    'CHARTS_DASHBOARD_IMPORT_FAILED',
                  ]),
                  z.literal('RESOURCE_POLICY_VIOLATED'),
                  z.enum(['QUERY_SHAPE_BLOCKED', 'QUERY_SHAPE_UNBLOCKED']),
                  z.enum([
                    'SHARD_KEY_ANALYSIS_STARTED',
                    'SHARD_KEY_ANALYSIS_FINISHED',
                    'QUERY_SAMPLING_STARTED',
                    'QUERY_SAMPLING_STOPPED',
                  ]),
                  z.enum([
                    'AI_MODELS_APIS_API_KEY_CREATED',
                    'AI_MODELS_APIS_API_KEY_DELETED',
                    'AI_MODELS_APIS_API_KEY_UPDATED',
                    'AI_MODELS_APIS_RATE_LIMIT_UPDATED',
                    'AI_MODELS_APIS_RATE_LIMIT_RESET',
                    'AI_MODELS_APIS_RATE_LIMIT_ADMIN_OVERRIDE',
                  ]),
                  z.enum([
                    'ENCRYPTION_KEY_TRANSITION_STARTED',
                    'ENCRYPTION_KEY_TRANSITION_COMPLETED',
                  ]),
                  z.literal('PROACTIVE_REMEDIATION_NEEDED'),
                  z.enum([
                    'STREAMS_PRIVATE_LINK_ENDPOINT_UNUSED_FIRST_WARNING',
                    'STREAMS_PRIVATE_LINK_ENDPOINT_UNUSED_SECOND_WARNING',
                    'STREAMS_PRIVATE_LINK_ENDPOINT_UNUSED_DELETED',
                  ]),
                  z.enum([
                    'SEARCH_AUTO_MIGRATION_ADVISORY',
                    'SEARCH_AUTO_MIGRATION_STARTED',
                    'SEARCH_AUTO_MIGRATION_FAILED',
                  ]),
                ]),
              )
              .max(20),
          )
          .meta({
            description: 'List of event types to filter the activity feed.',
            externalDocs: {
              description: 'Event Types',
              url: 'https://www.mongodb.com/docs/atlas/reference/atlas-alert-event-types/',
            },
          })
          .exactOptional(),
        maxDate: z.iso
          .datetime({ offset: true })
          .meta({
            externalDocs: {
              description: 'ISO 8601',
              url: 'https://en.wikipedia.org/wiki/ISO_8601',
            },
          })
          .exactOptional(),
        minDate: z.iso
          .datetime({ offset: true })
          .meta({
            externalDocs: {
              description: 'ISO 8601',
              url: 'https://en.wikipedia.org/wiki/ISO_8601',
            },
          })
          .exactOptional(),
        clusterName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(20),
          )
          .meta({ description: 'List of cluster names to filter the activity feed.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/aiModelApiClouds/:cloud/geographies/:geography/modelGroupNames/:modelGroupName/rateLimits',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        cloud: z.literal('ANY'),
        geography: z.literal('ANY'),
        modelGroupName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/aiModelApiClouds/:cloud/geographies/:geography/modelGroupNames/:modelGroupName/rateLimits',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        cloud: z.literal('ANY'),
        geography: z.literal('ANY'),
        modelGroupName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', AiModelsRateLimitUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/aiModelApiClouds/:cloud/geographies/:geography/modelGroupNames/:modelGroupName/rateLimits:reset',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        cloud: z.literal('ANY'),
        geography: z.literal('ANY'),
        modelGroupName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/aiModelApiKeys',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/aiModelApiKeys',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', AiModelApiKeyCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/aiModelApiKeys/:apiKeyId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        apiKeyId: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/aiModelApiKeys/:apiKeyId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        apiKeyId: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/aiModelApiKeys/:apiKeyId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        apiKeyId: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', AiModelApiKeyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/aiModelApiRateLimits',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/aiModelApiRateLimits:reset',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/alertConfigs',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/alertConfigs',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', GroupAlertsConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/alertConfigs/:alertConfigId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        alertConfigId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/atlas/v2/groups/:groupId/alertConfigs/:alertConfigId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        alertConfigId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', GroupAlertsConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/alertConfigs/:alertConfigId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        alertConfigId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/alertConfigs/:alertConfigId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        alertConfigId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', AlertsToggleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/alertConfigs/:alertConfigId/alerts',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        alertConfigId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/alerts',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        status: z.enum(['OPEN', 'TRACKING', 'CLOSED']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/alerts/:alertId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        alertId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/alerts/:alertId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        alertId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', AlertViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/alerts/:alertId/alertConfigs',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        alertId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/apiKeys',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/apiKeys',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', CreateAtlasProjectApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/apiKeys/:apiUserId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        apiUserId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .array(UserAccessRoleAssignmentSchema)
        .meta({
          description:
            'Explanatory text that describes this API key, the list of roles to grant this API key, or both.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/apiKeys/:apiUserId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        apiUserId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/apiKeys/:apiUserId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        apiUserId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        envelope: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', UpdateAtlasProjectApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/auditLog',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/auditLog',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', AuditLogSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/awsCustomDNS',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/awsCustomDNS',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', AWSCustomDNSEnabledViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/backup/:cloudProvider/privateEndpoints',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        cloudProvider: z.literal('AWS'),
      }),
    ),
    sValidator(
      'query',
      z.object({
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/backup/:cloudProvider/privateEndpoints',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        cloudProvider: z.literal('AWS'),
      }),
    ),
    sValidator(
      'query',
      z.object({
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        envelope: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', ObjectStoragePrivateEndpointRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/backup/:cloudProvider/privateEndpoints/:endpointId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        cloudProvider: z.literal('AWS'),
        endpointId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        envelope: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/backup/:cloudProvider/privateEndpoints/:endpointId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        cloudProvider: z.literal('AWS'),
        endpointId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        envelope: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/backup/exportBuckets',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/backup/exportBuckets',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', DiskBackupSnapshotAWSExportBucketRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/backup/exportBuckets/:exportBucketId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        exportBucketId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/backup/exportBuckets/:exportBucketId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        exportBucketId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/backup/exportBuckets/:exportBucketId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        exportBucketId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', UpdateRequirePrivateNetworkingRequestViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/backupCompliancePolicy',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/atlas/v2/groups/:groupId/backupCompliancePolicy',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        overwriteBackupPolicies: z.stringbool().default(true).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', DataProtectionSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/backupCompliancePolicy',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/cloudProviderAccess',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/cloudProviderAccess',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', CloudProviderAccessRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/cloudProviderAccess/:cloudProvider/:roleId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        cloudProvider: z.enum(['AWS', 'AZURE', 'GCP']),
        roleId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/cloudProviderAccess/:roleId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        roleId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/cloudProviderAccess/:roleId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        roleId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', CloudProviderAccessRoleRequestUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusterConfigurations:validate',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'use-effective-instance-fields': z.stringbool().default(false).exactOptional(),
        'use-effective-fields-replication-specs': z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', ClusterConfigurationValidationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        includeDeletedWithRetainedBackups: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'use-effective-instance-fields': z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'use-effective-instance-fields': z.stringbool().default(false).exactOptional(),
        'use-effective-fields-replication-specs': z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', LegacyAtlasClusterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'use-effective-instance-fields': z.stringbool().default(false).exactOptional(),
        'use-effective-fields-replication-specs': z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        retainBackups: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'use-effective-instance-fields': z.stringbool().default(false).exactOptional(),
        'use-effective-fields-replication-specs': z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', LegacyAtlasClusterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/:clusterView/:databaseName/:collectionName/collStats/measurements',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        clusterView: z.enum(['PRIMARY', 'SECONDARY', 'INDIVIDUAL_PROCESS']),
        databaseName: z.string().meta({ examples: ['mydb'] }),
        collectionName: z.string().meta({ examples: ['mycoll'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        metrics: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z
                  .enum([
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
                  ])
                  .meta({ description: 'Metric requested for the given cluster' }),
              )
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        period: z
          .string()
          .meta({ examples: ['PT10H'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/:clusterView/collStats/namespaces',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        clusterView: z.enum(['PRIMARY', 'SECONDARY', 'INDIVIDUAL_PROCESS']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        period: z
          .string()
          .meta({ examples: ['PT10H'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/adaptiveSettings',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/adaptiveSettings',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', AdaptiveSettingsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/autoEmbeddingInference',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/autoEmbeddingInference',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', AutoEmbeddingInferenceScopeUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/autoEmbeddingInference/operations',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/autoEmbeddingInference/operations/:operationId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        operationId: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/autoEmbeddingInference:reset',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/autoScalingConfiguration',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/exports',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/exports',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    sValidator('json', DiskBackupExportJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/exports/:exportId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        exportId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/restoreJobs',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/restoreJobs',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', DiskBackupSnapshotRestoreJobSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/restoreJobs/:restoreJobId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        restoreJobId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/restoreJobs/:restoreJobId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        restoreJobId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/schedule',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/schedule',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/schedule',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', DiskBackupSnapshotScheduleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        pointInTimeUtcSeconds: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        oplogTs: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        oplogInc: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', DiskBackupOnDemandSnapshotRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/:snapshotId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/:snapshotId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/:snapshotId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BackupSnapshotRetentionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/:snapshotId/databases',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/:snapshotId/databases/:databaseName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: z.string().regex(/^([a-f0-9]{24})$/),
        databaseName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/:snapshotId/databases/:databaseName/collections',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: z.string().regex(/^([a-f0-9]{24})$/),
        databaseName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/:snapshotId/databases/:databaseName/collections/:collectionName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: z.string().regex(/^([a-f0-9]{24})$/),
        databaseName: z.string(),
        collectionName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/shardedCluster/:snapshotId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/shardedCluster/:snapshotId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/shardedClusters',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backupCheckpoints',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backupCheckpoints/:checkpointId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        checkpointId: z.string().regex(/^([a-f0-9]{24})$/),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/collStats/pinned',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/collStats/pinned',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    sValidator('json', NamespacesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/collStats/pinned',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    sValidator('json', NamespacesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/collStats/unpin',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    sValidator('json', NamespacesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/collectionRestoreJobs',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/collectionRestoreJobs',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', ApiAtlasCollectionRestoreJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/collectionRestoreJobs/:jobId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        jobId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/collectionRestoreJobs/:jobId/collections',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        jobId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        state: z
          .enum([
            'NOT_STARTED',
            'IN_PROGRESS',
            'FINALIZING',
            'NOT_FOUND',
            'UNSUPPORTED',
            'SUCCESSFUL',
            'ROLLBACK',
            'NOT_RESTORED',
            'FAILED',
          ])
          .meta({ description: 'Current state of this collection within the restore job.' })
          .exactOptional(),
        sourceNamespace: z.string().exactOptional(),
        targetNamespace: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/collectionRestoreJobs/:jobId/collections/:sourceNamespace',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        jobId: z.string().regex(/^([a-f0-9]{24})$/),
        sourceNamespace: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/fts/indexes',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', ClusterSearchIndexSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/fts/indexes/:databaseName/:collectionName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        collectionName: z.string(),
        databaseName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/fts/indexes/:indexId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        indexId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/fts/indexes/:indexId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        indexId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/fts/indexes/:indexId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        indexId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', ClusterSearchIndexSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/globalWrites',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/globalWrites/customZoneMapping',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', CustomZoneMappingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/globalWrites/customZoneMapping',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/globalWrites/managedNamespaces',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', ManagedNamespacesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/globalWrites/managedNamespaces',
    sValidator(
      'param',
      z.object({
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        db: z.string().exactOptional(),
        collection: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/index',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', DatabaseRollingIndexRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/onlineArchives',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/onlineArchives',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BackupOnlineArchiveCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/onlineArchives/:archiveId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        archiveId: z.string().regex(/^([a-f0-9]{24})$/),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/onlineArchives/:archiveId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        archiveId: z.string().regex(/^([a-f0-9]{24})$/),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/onlineArchives/:archiveId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        archiveId: z.string().regex(/^([a-f0-9]{24})$/),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BackupOnlineArchiveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/onlineArchives/queryLogs.gz',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        startDate: z.coerce
          .bigint()
          .pipe(z.int64().min(1199145600n))
          .meta({ examples: [1636481348] })
          .exactOptional(),
        endDate: z.coerce
          .bigint()
          .pipe(z.int64().min(1199145600n))
          .meta({ examples: [1636481348] })
          .exactOptional(),
        archiveOnly: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/outageSimulation',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/outageSimulation',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', ClusterOutageSimulationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/outageSimulation',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/overloadSimulations',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/overloadSimulations',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', OverloadProtectionSimulationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/overloadSimulations/:simulationId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        simulationId: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/overloadSimulations/:simulationId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        simulationId: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/performanceAdvisor/dropIndexSuggestions',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(true).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/performanceAdvisor/schemaAdvice',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(true).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/performanceAdvisor/suggestedIndexes',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(true).exactOptional(),
        processIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(
                  /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
                ),
            ),
          )
          .exactOptional(),
        namespaces: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        since: z.coerce.bigint().pipe(z.int64().min(1199145600000n)).exactOptional(),
        until: z.coerce.bigint().pipe(z.int64().min(1199145600000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/privateEndpointConnectionStrings',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        status: z.enum(['PENDING', 'AVAILABLE', 'FAILED']).exactOptional(),
        managementType: z.enum(['SELF_MANAGED', 'IMPORTED']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/privateEndpointConnectionStrings',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', PrivateEndpointConnectionStringCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/privateEndpointConnectionStrings/:connectionStringId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string(),
        connectionStringId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/privateEndpointConnectionStrings/:connectionStringId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string(),
        connectionStringId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/privateEndpointConnectionStrings/:connectionStringId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string(),
        connectionStringId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', PrivateEndpointConnectionStringUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/processArgs',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/processArgs',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', ClusterDescriptionProcessArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/querySampling',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', QuerySamplingCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/querySampling/:namespace',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        namespace: z.string().meta({ examples: ['sales.orders'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/querySampling/:namespace',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        namespace: z.string().meta({ examples: ['sales.orders'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/queryShapeInsights/:queryShapeHash/details',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        queryShapeHash: z.string().regex(/^([a-fA-F0-9]{64})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        since: z.coerce.bigint().pipe(z.int64().min(1199145600000n)).exactOptional(),
        until: z.coerce.bigint().pipe(z.int64().min(1199145600000n)).exactOptional(),
        processIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z
                  .string()
                  .regex(
                    /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
                  ),
              )
              .max(10),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/queryShapeInsights/summaries',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        since: z.coerce.bigint().pipe(z.int64().min(1199145600000n)).exactOptional(),
        until: z.coerce.bigint().pipe(z.int64().min(1199145600000n)).exactOptional(),
        processIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z
                  .string()
                  .regex(
                    /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
                  ),
              )
              .max(10),
          )
          .exactOptional(),
        namespaces: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(10),
          )
          .exactOptional(),
        commands: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum(['find', 'distinct', 'aggregate', 'count', 'insert', 'update', 'delete']),
              )
              .max(7)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              'MongoDB commands from which to retrieve query statistics. To include multiple commands, pass the parameter multiple times delimited with an ampersand (`&`) between each command. Omit this parameter to return results for all supported commands.',
          })
          .exactOptional(),
        nSummaries: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(100n))
          .default(100n)
          .exactOptional(),
        series: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .max(23)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              'Query shape statistics data series to retrieve. A series represents a specific metric about query execution. To include multiple series, pass the parameter multiple times delimited with an ampersand (`&`) between each series. Omit this parameter to return results for all available series. The `P50_EXECUTION_TIME`, `P90_EXECUTION_TIME`, and `P99_EXECUTION_TIME` series are deprecated as the values they report may be inaccurate. They will be removed in a future release. The write command series (`DOCS_MATCHED`, `DOCS_MODIFIED`, `DOCS_UPSERTED`, `DOCS_DELETED`, `DOCS_INSERTED`, `KEYS_INSERTED`, `KEYS_DELETED`) return data only for clusters running MongoDB 9.0 or later with write query shape statistics enabled for the project.',
          })
          .exactOptional(),
        queryShapeHashes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().regex(/^([a-fA-F0-9]{64})$/)).max(10),
          )
          .meta({
            description:
              'A list of SHA256 hashes of desired query shapes, output by MongoDB commands like `$queryStats` and `$explain` or slow query logs. To include multiple series, pass the parameter multiple times delimited with an ampersand (`&`) between each series. Omit this parameter to return results for all available series.',
          })
          .exactOptional(),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/queryShapes',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        status: z.literal('REJECTED').default('REJECTED').exactOptional(),
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/queryShapes/:queryShapeHash',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        queryShapeHash: z.string().regex(/^([a-fA-F0-9]{64})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/queryShapes/:queryShapeHash',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        queryShapeHash: z.string().regex(/^([a-fA-F0-9]{64})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', QueryShapeUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/restartPrimaries',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/restoreJobs',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        batchId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/restoreJobs',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BackupRestoreJobSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/restoreJobs/:jobId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        jobId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/deployment',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/deployment',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', ApiSearchDeploymentRequestViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/deployment',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/deployment',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', ApiSearchDeploymentRequestViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', SearchIndexCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes/:databaseName/:collectionName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        collectionName: z.string(),
        databaseName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes/:databaseName/:collectionName/:indexName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        collectionName: z.string(),
        databaseName: z.string(),
        indexName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes/:databaseName/:collectionName/:indexName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        collectionName: z.string(),
        databaseName: z.string(),
        indexName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes/:databaseName/:collectionName/:indexName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        collectionName: z.string(),
        databaseName: z.string(),
        indexName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', SearchIndexUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes/:indexId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        indexId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes/:indexId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        indexId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes/:indexId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        indexId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', SearchIndexUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardKeyAnalyses',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardKeyAnalyses',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', ShardKeyAnalysisRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardKeyAnalyses/:analysisId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        analysisId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardKeyAnalyses/operations',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardKeyAnalyses/operations/:operationId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        operationId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardMetrics',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardMetrics/:replicaSetName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        replicaSetName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardMetrics/:replicaSetName/measurements',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        replicaSetName: z
          .string()
          .regex(/^[A-Za-z0-9][A-Za-z0-9_-]*$/)
          .meta({ examples: ['atlas-12vorz-shard-0'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        m: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z
                  .enum([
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
                  ])
                  .meta({ description: 'One measurement to return.' }),
              )
              .min(1)
              .max(20)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        granularity: z
          .enum(['PT30S', 'PT1M', 'PT3M', 'PT15M', 'PT1H', 'PT3H'])
          .meta({ examples: ['PT1M'] })
          .exactOptional(),
        period: z
          .string()
          .meta({ examples: ['PT10H'] })
          .exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        nodeType: z.enum(['ALL', 'PRIMARIES', 'SECONDARIES']).default('ALL').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardMetrics:listMeasurements',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        m: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z
                  .enum([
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
                  ])
                  .meta({ description: 'One measurement to return.' }),
              )
              .min(1)
              .max(20)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        granularity: z
          .enum(['PT30S', 'PT1M', 'PT3M', 'PT15M', 'PT1H', 'PT3H'])
          .meta({ examples: ['PT1M'] })
          .exactOptional(),
        period: z
          .string()
          .meta({ examples: ['PT10H'] })
          .exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        nodeType: z.enum(['ALL', 'PRIMARIES', 'SECONDARIES']).default('ALL').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardingInsights',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardingRecommendations',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/snapshotSchedule',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/snapshotSchedule',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', ApiAtlasSnapshotScheduleViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/snapshots',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        completed: z.enum(['all', 'true', 'false']).default('true').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/snapshots/:snapshotId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/snapshots/:snapshotId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/snapshots/:snapshotId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BackupSnapshotSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/sqlInterface',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/sqlInterface',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', SqlInterfaceStatusUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/status',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName:grantMongoDBEmployeeAccess',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', EmployeeAccessGrantViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName:pinFeatureCompatibilityVersion',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', PinFCVViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName:revokeMongoDBEmployeeAccess',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName:unpinFeatureCompatibilityVersion',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:hostName/logs/:logName.gz',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        hostName: z
          .string()
          .regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?$/,
          ),
        logName: z
          .enum(['mongodb', 'mongos', 'mongodb-audit-log', 'mongos-audit-log'])
          .meta({
            externalDocs: {
              description: 'Set up Database Auditing',
              url: 'https://docs.atlas.mongodb.com/database-auditing/',
            },
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        endDate: z.coerce.bigint().pipe(z.int64().min(1199145600n)).exactOptional(),
        startDate: z.coerce.bigint().pipe(z.int64().min(1199145600n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/provider/regions',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        providers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tier: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/tenantUpgrade',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', LegacyAtlasTenantClusterUpgradeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/tenantUpgradeToServerless',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', ServerlessInstanceDescriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/collStats/metrics',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/containers',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        providerName: z.enum(['AWS', 'AZURE', 'GCP']).default('AWS'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/containers',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', CloudProviderContainerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/containers/:containerId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        containerId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/containers/:containerId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        containerId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/containers/:containerId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        containerId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', CloudProviderContainerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/containers/all',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/customDBRoles/roles',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/customDBRoles/roles',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', UserCustomDBRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/customDBRoles/roles/:roleName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        roleName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/customDBRoles/roles/:roleName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        roleName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/customDBRoles/roles/:roleName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        roleName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', UpdateCustomDBRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/dataFederation',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        type: z.enum(['USER', 'ONLINE_ARCHIVE']).default('USER').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/dataFederation',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        skipRoleValidation: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', DataLakeTenantSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/dataFederation/:tenantName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/dataFederation/:tenantName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/dataFederation/:tenantName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        skipRoleValidation: z.stringbool(),
      }),
    ),
    sValidator('json', DataLakeTenantSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/dataFederation/:tenantName/limits',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/dataFederation/:tenantName/limits/:limitName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
        limitName: z.enum([
          'bytesProcessed.query',
          'bytesProcessed.daily',
          'bytesProcessed.weekly',
          'bytesProcessed.monthly',
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/dataFederation/:tenantName/limits/:limitName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
        limitName: z.enum([
          'bytesProcessed.query',
          'bytesProcessed.daily',
          'bytesProcessed.weekly',
          'bytesProcessed.monthly',
        ]),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/dataFederation/:tenantName/limits/:limitName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
        limitName: z.enum([
          'bytesProcessed.query',
          'bytesProcessed.daily',
          'bytesProcessed.weekly',
          'bytesProcessed.monthly',
        ]),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    sValidator('json', DataFederationTenantQueryLimitSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/dataFederation/:tenantName/queryLogs.gz',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        endDate: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1636481348] })
          .exactOptional(),
        startDate: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1636466948] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/databaseUsers',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/databaseUsers',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', CloudDatabaseUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/databaseUsers/:databaseName/:username',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        databaseName: z.string(),
        username: z
          .string()
          .meta({
            examples: [
              'SCRAM-SHA: dylan or AWS IAM: arn:aws:iam::123456789012:user/sales/enterprise/DylanBloggs or x.509/LDAP: CN=Dylan Bloggs,OU=Enterprise,OU=Sales,DC=Example,DC=COM or OIDC: IdPIdentifier/IdPGroupName',
            ],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/databaseUsers/:databaseName/:username',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        databaseName: z.string(),
        username: z
          .string()
          .meta({
            examples: [
              'SCRAM-SHA: dylan or AWS IAM: arn:aws:iam::123456789012:user/sales/enterprise/DylanBloggs or x.509/LDAP: CN=Dylan Bloggs,OU=Enterprise,OU=Sales,DC=Example,DC=COM or OIDC: IdPIdentifier/IdPGroupName',
            ],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/databaseUsers/:databaseName/:username',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        databaseName: z.string(),
        username: z
          .string()
          .meta({
            examples: [
              'SCRAM-SHA: dylan or AWS IAM: arn:aws:iam::123456789012:user/sales/enterprise/DylanBloggs or x.509/LDAP: CN=Dylan Bloggs,OU=Enterprise,OU=Sales,DC=Example,DC=COM or OIDC: IdPIdentifier/IdPGroupName',
            ],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', CloudDatabaseUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/databaseUsers/:username/certs',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        username: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/databaseUsers/:username/certs',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        username: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', UserCertSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/dbAccessHistory/clusters/:clusterName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        authResult: z.stringbool().exactOptional(),
        end: z.coerce.bigint().pipe(z.int64().min(1199145600000n)).exactOptional(),
        ipAddress: z
          .string()
          .regex(
            /^((25[0-5]|(2[0-4]|1\d|[1-9]|)\d)(\.(?!$)|$)){4}|([0-9a-f]{1,4}:){7}[0-9a-f]{1,4}$/,
          )
          .exactOptional(),
        nLogs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(20000),
          )
          .default(20000)
          .exactOptional(),
        start: z.coerce.bigint().pipe(z.int64().min(1199145600000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/dbAccessHistory/processes/:hostname',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        hostname: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        authResult: z.stringbool().exactOptional(),
        end: z.coerce.bigint().pipe(z.int64().min(1199145600000n)).exactOptional(),
        ipAddress: z
          .string()
          .regex(
            /^((25[0-5]|(2[0-4]|1\d|[1-9]|)\d)(\.(?!$)|$)){4}|([0-9a-f]{1,4}:){7}[0-9a-f]{1,4}$/,
          )
          .exactOptional(),
        nLogs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(20000),
          )
          .default(20000)
          .exactOptional(),
        start: z.coerce.bigint().pipe(z.int64().min(1199145600000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/encryptionAtRest',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/encryptionAtRest',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', EncryptionAtRestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/encryptionAtRest/:cloudProvider/privateEndpoints',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        cloudProvider: z.enum(['AZURE', 'AWS']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/encryptionAtRest/:cloudProvider/privateEndpoints',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        cloudProvider: z.enum(['AZURE', 'AWS']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', EARPrivateEndpointSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/encryptionAtRest/:cloudProvider/privateEndpoints/:endpointId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        cloudProvider: z.enum(['AZURE', 'AWS']),
        endpointId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/encryptionAtRest/:cloudProvider/privateEndpoints/:endpointId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        cloudProvider: z.enum(['AZURE', 'AWS']),
        endpointId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/events',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        clusterNames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
          )
          .exactOptional(),
        eventType: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.enum(['ALERT_ACKNOWLEDGED_AUDIT', 'ALERT_UNACKNOWLEDGED_AUDIT']),
                z.enum([
                  'ALERT_CONFIG_DISABLED_AUDIT',
                  'ALERT_CONFIG_ENABLED_AUDIT',
                  'ALERT_CONFIG_ADDED_AUDIT',
                  'ALERT_CONFIG_DELETED_AUDIT',
                  'ALERT_CONFIG_CHANGED_AUDIT',
                ]),
                z.enum([
                  'API_KEY_CREATED',
                  'API_KEY_DELETED',
                  'API_KEY_ACCESS_LIST_ENTRY_ADDED',
                  'API_KEY_ACCESS_LIST_ENTRY_DELETED',
                  'API_KEY_ROLES_CHANGED',
                  'API_KEY_DESCRIPTION_CHANGED',
                  'API_KEY_ADDED_TO_GROUP',
                  'API_KEY_REMOVED_FROM_GROUP',
                  'API_KEY_UI_IP_ACCESS_LIST_INHERITANCE_ENABLED',
                  'API_KEY_UI_IP_ACCESS_LIST_INHERITANCE_DISABLED',
                ]),
                z.enum([
                  'SERVICE_ACCOUNT_CREATED',
                  'SERVICE_ACCOUNT_DELETED',
                  'SERVICE_ACCOUNT_ROLES_CHANGED',
                  'SERVICE_ACCOUNT_DETAILS_CHANGED',
                  'SERVICE_ACCOUNT_ADDED_TO_GROUP',
                  'SERVICE_ACCOUNT_REMOVED_FROM_GROUP',
                  'SERVICE_ACCOUNT_ACCESS_LIST_ENTRY_ADDED',
                  'SERVICE_ACCOUNT_ACCESS_LIST_ENTRY_DELETED',
                  'SERVICE_ACCOUNT_SECRET_ADDED',
                  'SERVICE_ACCOUNT_SECRET_DELETED',
                  'SERVICE_ACCOUNT_UI_IP_ACCESS_LIST_INHERITANCE_ENABLED',
                  'SERVICE_ACCOUNT_UI_IP_ACCESS_LIST_INHERITANCE_DISABLED',
                ]),
                z.enum([
                  'URL_CONFIRMATION',
                  'SUCCESSFUL_DEPLOY',
                  'DEPLOYMENT_FAILURE',
                  'DEPLOYMENT_MODEL_CHANGE_SUCCESS',
                  'DEPLOYMENT_MODEL_CHANGE_FAILURE',
                  'REQUEST_RATE_LIMIT',
                  'LOG_FORWARDER_FAILURE',
                  'INSIDE_REALM_METRIC_THRESHOLD',
                  'OUTSIDE_REALM_METRIC_THRESHOLD',
                  'SYNC_FAILURE',
                  'TRIGGER_FAILURE',
                  'TRIGGER_AUTO_RESUMED',
                ]),
                z.enum([
                  'AUTO_INDEXING_ENABLED',
                  'AUTO_INDEXING_DISABLED',
                  'AUTO_INDEXING_INDEX_BUILD_SUBMITTED',
                  'AUTO_INDEXING_SLOW_INDEX_BUILD',
                  'AUTO_INDEXING_STALLED_INDEX_BUILD',
                  'AUTO_INDEXING_FAILED_INDEX_BUILD',
                  'AUTO_INDEXING_COMPLETED_INDEX_BUILD',
                  'AUTO_INDEXING_STARTED_INDEX_BUILD',
                ]),
                z.literal('AUTOMATION_CONFIG_PUBLISHED_AUDIT'),
                z.enum(['PEER_CREATED', 'PEER_DELETED', 'PEER_UPDATED']),
                z.enum([
                  'AZURE_PEER_CREATED',
                  'AZURE_PEER_UPDATED',
                  'AZURE_PEER_ACTIVE',
                  'AZURE_PEER_DELETED',
                ]),
                z.enum([
                  'CREDIT_CARD_CURRENT',
                  'CREDIT_CARD_ABOUT_TO_EXPIRE',
                  'PENDING_INVOICE_UNDER_THRESHOLD',
                  'PENDING_INVOICE_OVER_THRESHOLD',
                  'DAILY_BILL_UNDER_THRESHOLD',
                  'DAILY_BILL_OVER_THRESHOLD',
                  'DAILY_BILLING_CHANGE_NORMAL',
                  'DAILY_BILLING_CHANGE_OVER_THRESHOLD',
                  'WEEKLY_BILLING_CHANGE_NORMAL',
                  'WEEKLY_BILLING_CHANGE_OVER_THRESHOLD',
                  'MONTHLY_BILLING_CHANGE_NORMAL',
                  'MONTHLY_BILLING_CHANGE_OVER_THRESHOLD',
                ]),
                z.enum([
                  'CLUSTER_CONNECTION_GET_DATABASES',
                  'CLUSTER_CONNECTION_GET_DATABASE_COLLECTIONS',
                  'CLUSTER_CONNECTION_GET_DATABASE_NAMESPACES',
                  'CLUSTER_CONNECTION_GET_NAMESPACES_WITH_UUID',
                  'CLUSTER_CONNECTION_GET_AGGREGATED_VIEW_INFOS',
                  'CLUSTER_CONNECTION_AGGREGATE',
                  'CLUSTER_CONNECTION_CREATE_COLLECTION',
                  'CLUSTER_CONNECTION_SAMPLE_COLLECTION_FIELD_NAMES',
                  'CLUSTER_CONNECTION_SAMPLE_COLLECTION_FIELD_NAMES_AND_TYPES',
                  'CLUSTER_CONNECTION_FIND_DOCUMENTS',
                  'CLUSTER_CONNECTION_GET_NAMESPACES_AND_PROJECT_SQL_SCHEMA_DATA',
                ]),
                z.enum(['CLUSTER_MONGOS_IS_PRESENT', 'CLUSTER_MONGOS_IS_MISSING']),
                z.enum([
                  'CPS_SNAPSHOT_STARTED',
                  'CPS_SNAPSHOT_SUCCESSFUL',
                  'CPS_SNAPSHOT_FAILED',
                  'CPS_CONCURRENT_SNAPSHOT_FAILED_WILL_RETRY',
                  'CPS_SNAPSHOT_FALLBACK_SUCCESSFUL',
                  'CPS_SNAPSHOT_BEHIND',
                  'CPS_COPY_SNAPSHOT_STARTED',
                  'CPS_COPY_SNAPSHOT_FAILED',
                  'CPS_COPY_SNAPSHOT_FAILED_WILL_RETRY',
                  'CPS_COPY_SNAPSHOT_SUCCESSFUL',
                  'CPS_PREV_SNAPSHOT_OLD',
                  'CPS_SNAPSHOT_FALLBACK_FAILED',
                  'CPS_RESTORE_SUCCESSFUL',
                  'CPS_EXPORT_SUCCESSFUL',
                  'CPS_RESTORE_FAILED',
                  'CPS_EXPORT_FAILED',
                  'CPS_COLLECTION_RESTORE_SUCCESSFUL',
                  'CPS_COLLECTION_RESTORE_FAILED',
                  'CPS_COLLECTION_RESTORE_PARTIAL_SUCCESS',
                  'CPS_COLLECTION_RESTORE_CANCELED',
                  'CPS_AUTO_EXPORT_FAILED',
                  'CPS_SNAPSHOT_DOWNLOAD_REQUEST_FAILED',
                  'CPS_OPLOG_BEHIND',
                  'CPS_OPLOG_CAUGHT_UP',
                ]),
                z.enum([
                  'DATA_EXPLORER',
                  'DATA_EXPLORER_CRUD_ATTEMPT',
                  'DATA_EXPLORER_CRUD_ERROR',
                  'DATA_EXPLORER_CRUD',
                ]),
                z.literal('DATA_EXPLORER_SESSION_CREATED'),
                z.enum([
                  'CPS_DATA_PROTECTION_ENABLE_REQUESTED',
                  'CPS_DATA_PROTECTION_ENABLED',
                  'CPS_DATA_PROTECTION_UPDATE_REQUESTED',
                  'CPS_DATA_PROTECTION_UPDATED',
                  'CPS_DATA_PROTECTION_DISABLE_REQUESTED',
                  'CPS_DATA_PROTECTION_DISABLED',
                  'CPS_DATA_PROTECTION_APPROVED_FOR_DISABLEMENT',
                ]),
                z.enum([
                  'CPS_RESTORE_REQUESTED_AUDIT',
                  'CPS_RESTORE_AUTH_AUDIT',
                  'CPS_SNAPSHOT_SCHEDULE_UPDATED_AUDIT',
                  'CPS_SNAPSHOT_FASTER_RESTORES_START_AUDIT',
                  'CPS_SNAPSHOT_FASTER_RESTORES_SUCCESS_AUDIT',
                  'CPS_SNAPSHOT_FASTER_RESTORES_FAILED_AUDIT',
                  'CPS_SNAPSHOT_DELETED_AUDIT',
                  'CPS_SNAPSHOT_RETENTION_MODIFIED_AUDIT',
                  'CPS_SNAPSHOT_IN_PROGRESS_AUDIT',
                  'CPS_SNAPSHOT_COMPLETED_AUDIT',
                  'CPS_ON_DEMAND_SNAPSHOT_REQUESTED',
                  'CPS_OPLOG_CAUGHT_UP_AUDIT',
                  'CPS_OPLOG_BEHIND_AUDIT',
                ]),
                z.enum([
                  'AWS_ENCRYPTION_KEY_ROTATED',
                  'AWS_ENCRYPTION_KEY_NEEDS_ROTATION',
                  'AZURE_ENCRYPTION_KEY_ROTATED',
                  'AZURE_ENCRYPTION_KEY_NEEDS_ROTATION',
                  'GCP_ENCRYPTION_KEY_ROTATED',
                  'GCP_ENCRYPTION_KEY_NEEDS_ROTATION',
                  'AWS_ENCRYPTION_KEY_VALID',
                  'AWS_ENCRYPTION_KEY_INVALID',
                  'AZURE_ENCRYPTION_KEY_VALID',
                  'AZURE_ENCRYPTION_KEY_INVALID',
                  'GCP_ENCRYPTION_KEY_VALID',
                  'GCP_ENCRYPTION_KEY_INVALID',
                ]),
                z.enum(['BUCKET_CREATED_AUDIT', 'BUCKET_DELETED_AUDIT']),
                z.enum([
                  'FTS_INDEX_DELETION_FAILED',
                  'FTS_INDEX_BUILD_COMPLETE',
                  'FTS_INDEX_BUILD_FAILED',
                  'FTS_INDEX_CREATED',
                  'FTS_INDEX_UPDATED',
                  'FTS_INDEX_PARTITIONS_CHANGED',
                  'FTS_INDEX_REBUILT',
                  'FTS_INDEX_DEFINITION_ROLLED_BACK',
                  'FTS_INDEX_DELETED',
                  'FTS_INDEX_CLEANED_UP',
                  'FTS_INDEX_STALE',
                  'FTS_INDEXES_RESTORED',
                  'FTS_INDEXES_RESTORE_FAILED',
                  'FTS_INDEXES_SYNONYM_MAPPING_INVALID',
                ]),
                z.enum([
                  'GCP_PEER_CREATED',
                  'GCP_PEER_DELETED',
                  'GCP_PEER_UPDATED',
                  'GCP_PEER_ACTIVE',
                  'GCP_PEER_INACTIVE',
                ]),
                z.enum([
                  'DATA_EXPLORER_ENABLED',
                  'DATA_EXPLORER_DISABLED',
                  'CREDIT_CARD_ADDED',
                  'CREDIT_CARD_UPDATED',
                  'GROUP_DELETED',
                  'GROUP_CREATED',
                  'GROUP_MOVED',
                  'GROUP_TEMPORARILY_ACTIVATED',
                  'GROUP_ACTIVATED',
                  'GROUP_LOCKED',
                  'GROUP_SUSPENDED',
                  'GROUP_FLUSHED',
                  'GROUP_NAME_CHANGED',
                  'GROUP_CHARTS_ACTIVATION_REQUESTED',
                  'GROUP_CHARTS_ACTIVATED',
                  'GROUP_CHARTS_UPGRADED',
                  'GROUP_CHARTS_RESET',
                  'PROJECT_OPERATIONS_CONTACT_MODIFIED',
                  'PROJECT_OPERATIONS_CONTACT_ALERTS_ENABLED',
                  'PROJECT_OPERATIONS_CONTACT_ALERTS_DISABLED',
                  'GROUP_DEFAULT_ALERTS_SETTINGS_CHANGED',
                ]),
                z.enum([
                  'PAID_IN_FULL',
                  'DELINQUENT',
                  'ALL_USERS_HAVE_MULTI_FACTOR_AUTH',
                  'USERS_WITHOUT_MULTI_FACTOR_AUTH',
                  'ENCRYPTION_AT_REST_KMS_NETWORK_ACCESS_DENIED',
                  'ENCRYPTION_AT_REST_KMS_NETWORK_ACCESS_RESTORED',
                  'ENCRYPTION_AT_REST_CONFIG_NO_LONGER_VALID',
                  'ENCRYPTION_AT_REST_CONFIG_IS_VALID',
                  'GROUP_SERVICE_ACCOUNT_SECRETS_NO_LONGER_EXPIRING',
                  'GROUP_SERVICE_ACCOUNT_SECRETS_EXPIRING',
                  'GROUP_SERVICE_ACCOUNT_SECRETS_NO_LONGER_EXPIRED',
                  'GROUP_SERVICE_ACCOUNT_SECRETS_EXPIRED',
                  'ACTIVE_LEGACY_TLS_CONNECTIONS',
                  'NO_ACTIVE_LEGACY_TLS_CONNECTIONS',
                  'WEBHOOK_TEMPLATE_RENDER_FAILED',
                  'ENCRYPTION_AT_REST_CONFIG_UPDATE_NO_LONGER_STALLED',
                  'ENCRYPTION_AT_REST_CONFIG_UPDATE_STALLED',
                ]),
                z.enum(['INTEGRATION_CONFIGURED', 'INTEGRATION_REMOVED']),
                z.enum([
                  'ATTEMPT_KILLOP_AUDIT',
                  'ATTEMPT_KILLSESSION_AUDIT',
                  'HOST_UP',
                  'HOST_DOWN',
                  'HOST_HAS_INDEX_SUGGESTIONS',
                  'HOST_MONGOT_RECOVERED_OOM',
                  'HOST_MONGOT_CRASHING_OOM',
                  'HOST_MONGOT_RESUME_REPLICATION',
                  'HOST_MONGOT_STOP_REPLICATION',
                  'HOST_MONGOT_UNPAUSE_INITIAL_SYNC',
                  'HOST_MONGOT_PAUSE_INITIAL_SYNC',
                  'HOST_MONGOT_SUFFICIENT_DISK_SPACE',
                  'HOST_MONGOT_APPROACHING_STOP_REPLICATION',
                  'HOST_MONGOT_RESTARTED',
                  'HOST_SEARCH_NODE_UNBLOCKED',
                  'HOST_SEARCH_NODE_INDEX_FAILED',
                  'HOST_SEARCH_PROCESS_NOT_THROTTLING',
                  'HOST_SEARCH_PROCESS_THROTTLING',
                  'HOST_EXTERNAL_LOG_SINK_EXPORT_DOWN',
                  'HOST_EXTERNAL_LOG_SINK_EXPORT_RESUMED',
                  'HOST_ENOUGH_DISK_SPACE',
                  'HOST_NOT_ENOUGH_DISK_SPACE',
                  'SSH_KEY_NDS_HOST_ACCESS_REQUESTED',
                  'SSH_KEY_NDS_HOST_ACCESS_REFRESHED',
                  'SSH_KEY_NDS_HOST_ACCESS_ATTEMPT',
                  'SSH_KEY_NDS_HOST_ACCESS_GRANTED',
                  'SSH_KEY_NDS_HOST_ACCESS_LEVEL_CHANGED',
                  'ALERT_HOST_SSH_SESSION_STARTED',
                  'HOST_SSH_SESSION_ENDED',
                  'HOST_X509_CERTIFICATE_CERTIFICATE_GENERATED_FOR_SUPPORT_ACCESS',
                  'PUSH_BASED_LOG_EXPORT_RESUMED',
                  'PUSH_BASED_LOG_EXPORT_STOPPED',
                  'PUSH_BASED_LOG_EXPORT_DROPPED_LOG',
                  'HOST_VERSION_BEHIND',
                  'VERSION_BEHIND',
                  'HOST_EXPOSED',
                  'HOST_SSL_CERTIFICATE_STALE',
                  'HOST_SECURITY_CHECKUP_NOT_MET',
                  'PROFILER_CONFIGURED_TOO_WIDELY',
                ]),
                z.enum(['INSIDE_METRIC_THRESHOLD', 'OUTSIDE_METRIC_THRESHOLD']),
                z.enum([
                  'ROLLING_INDEX_FAILED_INDEX_BUILD',
                  'ROLLING_INDEX_SUCCESS_INDEX_BUILD',
                  'INDEX_FAILED_INDEX_BUILD',
                  'INDEX_SUCCESS_INDEX_BUILD',
                ]),
                z.enum(['MONGOTUNE_INFO', 'MONGOTUNE_ALERT']),
                z.enum([
                  'CLUSTER_CREATED',
                  'CLUSTER_RESURRECTED',
                  'CLUSTER_READY',
                  'CLUSTER_UPDATE_SUBMITTED',
                  'CLUSTER_PROCESS_ARGS_UPDATE_SUBMITTED',
                  'CLUSTER_MONGOT_PROCESS_ARGS_UPDATE_SUBMITTED',
                  'CLUSTER_SERVER_PARAMETERS_UPDATE_SUBMITTED',
                  'CLUSTER_AUTOMATICALLY_PAUSED',
                  'CLUSTER_UPDATE_STARTED',
                  'CLUSTER_UPDATE_STARTED_INTERNAL',
                  'CLUSTER_UPDATE_COMPLETED',
                  'MATERIAL_CLUSTER_UPDATE_COMPLETED_INTERNAL',
                  'CLUSTER_DELETE_SUBMITTED',
                  'CLUSTER_DELETE_SUBMITTED_INTERNAL',
                  'CLUSTER_DELETED',
                  'CLUSTER_IMPORT_STARTED',
                  'CLUSTER_IMPORT_CANCELLED',
                  'CLUSTER_IMPORT_EXPIRED',
                  'CLUSTER_IMPORT_CUTOVER',
                  'CLUSTER_IMPORT_COMPLETED',
                  'CLUSTER_IMPORT_FAILED',
                  'CLUSTER_IMPORT_RESTART_REQUESTED',
                  'PROJECT_LIVE_IMPORT_OVERRIDES_ADDED',
                  'PROJECT_LIVE_IMPORT_OVERRIDES_UPDATED',
                  'PROJECT_LIVE_IMPORT_OVERRIDES_DELETED',
                  'CLUSTER_OPLOG_RESIZED',
                  'CLUSTER_INSTANCE_RESTARTED',
                  'CLUSTER_INSTANCE_STOP_START',
                  'CLUSTER_INSTANCE_RESYNC_REQUESTED',
                  'CLUSTER_INSTANCE_RESYNC_CLEARED',
                  'CLUSTER_INSTANCE_UPDATE_REQUESTED',
                  'CLUSTER_INSTANCE_REPLACED',
                  'CLUSTER_INSTANCE_REPLACE_CLEARED',
                  'CLUSTER_INSTANCE_SWAPPED',
                  'CLUSTER_INSTANCE_SWAP_CLEARED',
                  'CLUSTER_INSTANCE_VM_RESTART_CLEARED',
                  'CLUSTER_INSTANCE_VM_REBOOT_CLEARED',
                  'CLUSTER_INSTANCE_CONFIG_UPDATED',
                  'CLUSTER_INSTANCE_AGENT_API_KEY_ROTATED',
                  'CLUSTER_INSTANCE_SSL_ROTATED',
                  'CLUSTER_INSTANCE_SSL_ROTATED_PER_CLUSTER',
                  'CLUSTER_INSTANCE_SSL_REVOKED',
                  'RELOAD_SSL_ON_PROCESSES',
                  'RELOAD_SSL_ON_PROCESSES_REQUESTED',
                  'CLUSTER_INSTANCE_ADMIN_BACKUP_SNAPSHOT_REQUESTED',
                  'DATA_LAKE_QUERY_LOGS_DOWNLOADED',
                  'FEDERATED_DATABASE_QUERY_LOGS_DOWNLOADED',
                  'ONLINE_ARCHIVE_QUERY_LOGS_DOWNLOADED',
                  'MONGODB_LOGS_DOWNLOADED',
                  'MONGOSQLD_LOGS_DOWNLOADED',
                  'MONGOT_LOGS_DOWNLOADED',
                  'MONGODB_USER_ADDED',
                  'MONGODB_USER_DELETED',
                  'MONGODB_USER_X509_CERT_CREATED',
                  'MONGODB_USER_X509_CERT_REVOKED',
                  'MONGODB_USER_UPDATED',
                  'MONGODB_USER_PASSWORD_UPDATED',
                  'MONGODB_ROLE_ADDED',
                  'MONGODB_ROLE_DELETED',
                  'MONGODB_ROLE_UPDATED',
                  'NETWORK_PERMISSION_ENTRY_ADDED',
                  'NETWORK_PERMISSION_ENTRY_REMOVED',
                  'NETWORK_PERMISSION_ENTRY_UPDATED',
                  'PRIVATE_NETWORK_ENDPOINT_ENTRY_ADDED',
                  'PRIVATE_NETWORK_ENDPOINT_ENTRY_REMOVED',
                  'PRIVATE_NETWORK_ENDPOINT_ENTRY_UPDATED',
                  'PLAN_STARTED',
                  'PLAN_COMPLETED',
                  'PLAN_ABANDONED',
                  'PLAN_DECLINED',
                  'PLAN_FAILURE_COUNT_RESET',
                  'CAPACITY_RETRY_OVERRIDE_SET',
                  'CAPACITY_RETRY_OVERRIDE_REMOVED',
                  'PLAN_ASAP_REQUESTED',
                  'INDEPENDENT_SHARD_AUTO_SCALING_AVAILABLE',
                  'INDEPENDENT_SHARD_SCALING_CLUSTER_MIGRATED',
                  'INDEPENDENT_SHARD_SCALING_CLUSTER_ROLLED_BACK',
                  'MOVE_SKIPPED',
                  'STEP_SKIPPED',
                  'PROXY_RESTARTED',
                  'PROXY_PANICKED',
                  'ATLAS_MAINTENANCE_PROTECTED_HOURS_CREATED',
                  'ATLAS_MAINTENANCE_PROTECTED_HOURS_MODIFIED',
                  'ATLAS_MAINTENANCE_PROTECTED_HOURS_REMOVED',
                  'ATLAS_MAINTENANCE_WINDOW_ADDED',
                  'ATLAS_MAINTENANCE_WINDOW_MODIFIED',
                  'ATLAS_MAINTENANCE_WINDOW_REMOVED',
                  'ATLAS_MAINTENANCE_START_ASAP',
                  'ATLAS_MAINTENANCE_SCHEDULED_FOR_NEXT_WINDOW',
                  'ATLAS_MAINTENANCE_DEFERRED',
                  'ATLAS_MAINTENANCE_AUTO_DEFER_ENABLED',
                  'ATLAS_MAINTENANCE_AUTO_DEFER_DISABLED',
                  'ATLAS_MAINTENANCE_RESET_BY_ADMIN',
                  'ATLAS_MAINTENANCE_DEFERRED_BY_ADMIN',
                  'SCHEDULED_MAINTENANCE',
                  'PROJECT_SCHEDULED_MAINTENANCE',
                  'PROJECT_LIMIT_UPDATED',
                  'PROJECT_ENABLE_EXTENDED_STORAGE_SIZES_UPDATED',
                  'PROJECT_ENABLE_DATA_VALIDATION_UPDATED',
                  'PROJECT_COLLECT_DATABASE_STATISTICS_UPDATED',
                  'OS_MAINTENANCE',
                  'OS_MAINTENANCE_RESTART',
                  'OS_MAINTENANCE_REPLACEMENT',
                  'FREE_UPGRADE_STARTED',
                  'FLEX_UPGRADE_STARTED',
                  'SERVERLESS_UPGRADE_STARTED',
                  'TEST_FAILOVER_REQUESTED',
                  'USER_SECURITY_SETTINGS_UPDATED',
                  'AUDIT_LOG_CONFIGURATION_UPDATED',
                  'STREAMS_AUDIT_LOG_CONFIGURATION_UPDATED',
                  'ENCRYPTION_AT_REST_CONFIGURATION_UPDATED',
                  'ENCRYPTION_AT_REST_CONFIGURATION_VALIDATION_FAILED',
                  'ENCRYPTION_AT_REST_CONFIGURATION_VALIDATION_SUCCEEDED',
                  'ENCRYPTION_AT_REST_KEY_ROTATION_STARTED',
                  'ENCRYPTION_AT_REST_PRIVATE_ENDPOINT_CREATED',
                  'ENCRYPTION_AT_REST_PRIVATE_ENDPOINT_DELETED',
                  'NDS_SET_IMAGE_OVERRIDES',
                  'NDS_SET_CHEF_TARBALL_URI',
                  'RESTRICTED_EMPLOYEE_ACCESS_BYPASS',
                  'REVOKED_EMPLOYEE_ACCESS_BYPASS',
                  'DEVICE_SYNC_DEBUG_ACCESS_GRANTED',
                  'DEVICE_SYNC_DEBUG_ACCESS_REVOKED',
                  'DEVICE_SYNC_DEBUG_X509_CERT_CREATED',
                  'EMPLOYEE_ACCESS_GRANTED',
                  'EMPLOYEE_ACCESS_REVOKED',
                  'QUERY_ENGINE_TENANT_CREATED',
                  'QUERY_ENGINE_TENANT_UPDATED',
                  'QUERY_ENGINE_TENANT_REMOVED',
                  'FEDERATED_DATABASE_CREATED',
                  'FEDERATED_DATABASE_UPDATED',
                  'FEDERATED_DATABASE_REMOVED',
                  'TENANT_SNAPSHOT_FAILED',
                  'TENANT_RESTORE_FAILED',
                  'SAMPLE_DATASET_LOAD_REQUESTED',
                  'CUSTOMER_X509_CRL_UPDATED',
                  'CONTAINER_SUBNETS_UPDATE_REQUESTED',
                  'ONLINE_ARCHIVE_CREATED',
                  'ONLINE_ARCHIVE_DELETED',
                  'ONLINE_ARCHIVE_UPDATED',
                  'ONLINE_ARCHIVE_PAUSE_REQUESTED',
                  'ONLINE_ARCHIVE_PAUSED',
                  'ONLINE_ARCHIVE_ACTIVE',
                  'ONLINE_ARCHIVE_ORPHANED',
                  'ONLINE_ARCHIVE_DATA_EXPIRATION_RULE_ENABLED',
                  'ONLINE_ARCHIVE_DATA_EXPIRATION_RULE_UPDATED',
                  'ONLINE_ARCHIVE_DATA_EXPIRATION_RULE_DISABLED',
                  'ONLINE_ARCHIVE_DELETE_AFTER_DATE_UPDATED',
                  'CLOUD_PROVIDER_ACCESS_AWS_IAM_ROLE_ADDED',
                  'CLOUD_PROVIDER_ACCESS_AWS_IAM_ROLE_DELETED',
                  'CLOUD_PROVIDER_ACCESS_AWS_IAM_ROLE_UPDATED',
                  'CLOUD_PROVIDER_ACCESS_AZURE_SERVICE_PRINCIPAL_ADDED',
                  'CLOUD_PROVIDER_ACCESS_AZURE_SERVICE_PRINCIPAL_DELETED',
                  'CLOUD_PROVIDER_ACCESS_AZURE_SERVICE_PRINCIPAL_UPDATED',
                  'CLOUD_PROVIDER_ACCESS_GCP_SERVICE_ACCOUNT_ADDED',
                  'CLOUD_PROVIDER_ACCESS_GCP_SERVICE_ACCOUNT_DELETED',
                  'CLOUD_PROVIDER_ACCESS_GCP_SERVICE_ACCOUNT_UPDATED',
                  'PENDING_INDEXES_DELETED',
                  'PENDING_INDEXES_CANCELED',
                  'PROCESS_RESTART_REQUESTED',
                  'AUTO_HEALING_ACTION',
                  'AUTO_HEALING_REQUESTED_CRITICAL_INSTANCE_POWER_CYCLE',
                  'AUTO_HEALING_REQUESTED_INSTANCE_REPLACEMENT',
                  'AUTO_HEALING_REQUESTED_NODE_RESYNC',
                  'EXTRA_MAINTENANCE_DEFERRAL_GRANTED',
                  'GROUP_AUTOMATION_CONFIG_PUBLISHED',
                  'CLUSTER_AUTOMATION_CONFIG_PUBLISHED',
                  'SET_ENSURE_CLUSTER_CONNECTIVITY_AFTER_FOR_CLUSTER',
                  'CLUSTER_LINKED_TO_VERCEL',
                  'CLUSTER_UNLINKED_FROM_VERCEL',
                  'INGESTION_PIPELINE_DELETED',
                  'INGESTION_PIPELINE_DESTROYED',
                  'INGESTION_PIPELINE_CREATED',
                  'INGESTION_PIPELINE_UPDATED',
                  'OS_TUNE_FILE_OVERRIDES',
                  'MONITORING_AGENT_OVERRIDES',
                  'MONITORING_AGENT_REBALANCE_FLAG',
                  'MONITORING_AGENT_REBALANCE_TRIGGERED',
                  'CLUSTER_PREFERRED_CPU_ARCHITECTURE_MODIFIED',
                  'CLUSTER_FORCE_PLANNED',
                  'CLUSTER_REGIONAL_OUTAGE_SIMULATION_STARTED',
                  'CLUSTER_REGIONAL_OUTAGE_SIMULATION_FAILED_TO_START',
                  'CLUSTER_REGIONAL_OUTAGE_SIMULATION_END_REQUESTED',
                  'CLUSTER_REGIONAL_OUTAGE_SIMULATION_COMPLETED',
                  'CLUSTER_REGIONAL_OUTAGE_SIMULATION_CANCELLED_CLUSTER_PAUSE',
                  'UIS_PANICKED',
                  'TENANT_UPGRADE_TO_SERVERLESS_SUCCESSFUL',
                  'TENANT_UPGRADE_TO_SERVERLESS_FAILED',
                  'SERVERLESS_UPGRADE_TO_DEDICATED_SUCCESSFUL',
                  'SERVERLESS_UPGRADE_TO_DEDICATED_FAILED',
                  'CLUSTER_FORCE_RECONFIG_REQUESTED',
                  'SLS_LOG_AND_MONGOD_NODES_RECREATION_REQUESTED',
                  'AGENT_FORCE_RESTART_REQUESTED',
                  'CLUSTER_RESET_FORCE_RECONFIG_REQUESTED',
                  'CLUSTER_FORCE_PAUSE_REQUESTED',
                  'PROJECT_BYPASSED_MAINTENANCE',
                  'FEATURE_FLAG_MAINTENANCE',
                  'DATA_FEDERATION_QUERY_LIMIT_CONFIGURED',
                  'DATA_FEDERATION_QUERY_LIMIT_DELETED',
                  'DATA_API_SETUP_FOR_VERCEL',
                  'ADMIN_CLUSTER_LOCK_UPDATED',
                  'CLUSTER_ROLLING_RESYNC_STARTED',
                  'CLUSTER_ROLLING_RESYNC_COMPLETED',
                  'CLUSTER_ROLLING_RESYNC_FAILED',
                  'NODE_ROLLING_RESYNC_SCHEDULED',
                  'CLUSTER_ROLLING_RESYNC_CANCELED',
                  'CLUSTER_OS_UPDATED',
                  'CLUSTER_INSTANCE_FAMILY_UPDATED',
                  'PUSH_BASED_LOG_EXPORT_ENABLED',
                  'PUSH_BASED_LOG_EXPORT_CONFIGURATION_UPDATED',
                  'PUSH_BASED_LOG_EXPORT_DISABLED',
                  'LOG_STREAMING_ENABLED',
                  'LOG_STREAMING_CONFIGURATION_UPDATED',
                  'LOG_STREAMING_DISABLED',
                  'DATADOG_LOG_STREAMING_ENABLED',
                  'DATADOG_LOG_STREAMING_CONFIGURATION_UPDATED',
                  'DATADOG_LOG_STREAMING_DISABLED',
                  'SPLUNK_LOG_STREAMING_ENABLED',
                  'SPLUNK_LOG_STREAMING_CONFIGURATION_UPDATED',
                  'SPLUNK_LOG_STREAMING_DISABLED',
                  'S3_LOG_STREAMING_ENABLED',
                  'S3_LOG_STREAMING_CONFIGURATION_UPDATED',
                  'S3_LOG_STREAMING_DISABLED',
                  'AZURE_LOG_STREAMING_ENABLED',
                  'AZURE_LOG_STREAMING_CONFIGURATION_UPDATED',
                  'AZURE_LOG_STREAMING_DISABLED',
                  'GCP_LOG_STREAMING_ENABLED',
                  'GCP_LOG_STREAMING_CONFIGURATION_UPDATED',
                  'GCP_LOG_STREAMING_DISABLED',
                  'OTEL_LOG_STREAMING_ENABLED',
                  'OTEL_LOG_STREAMING_CONFIGURATION_UPDATED',
                  'OTEL_LOG_STREAMING_DISABLED',
                  'LOG_STREAMING_EXPORT_FAILED_NONRETRYABLE',
                  'LOG_STREAMING_EXPORT_FAILED_RETRIES_EXHAUSTED',
                  'LOG_STREAMING_EXPORT_RECOVERED',
                  'LOG_STREAMING_REPLAY_STARTED',
                  'LOG_STREAMING_REPLAY_COMPLETE',
                  'LOG_STREAMING_REPLAY_FAILED',
                  'OTEL_METRIC_INTEGRATION_ENABLED',
                  'OTEL_METRIC_INTEGRATION_CONFIGURATION_UPDATED',
                  'OTEL_METRIC_INTEGRATION_DISABLED',
                  'AZURE_CLUSTER_PREFERRED_STORAGE_TYPE_UPDATED',
                  'CONTAINER_DELETED',
                  'REGIONALIZED_PRIVATE_ENDPOINT_MODE_ENABLED',
                  'REGIONALIZED_PRIVATE_ENDPOINT_MODE_DISABLED',
                  'STREAM_TENANT_CREATED',
                  'STREAM_TENANT_UPDATED',
                  'STREAM_TENANT_DELETED',
                  'STREAM_TENANT_CONNECTIONS_LISTED',
                  'STREAM_TENANT_CONNECTION_UPDATED',
                  'STREAM_TENANT_CONNECTION_DELETED',
                  'STREAM_TENANT_CONNECTION_CREATED',
                  'STREAM_TENANT_CONNECTION_VIEWED',
                  'STREAM_TENANT_OPERATIONAL_LOGS',
                  'STREAM_TENANT_AUDIT_LOGS',
                  'STREAM_TENANT_AUDIT_LOGS_DELETED',
                  'STREAM_WORKSPACE_PRIVATE_ENDPOINT_CREATED',
                  'STREAM_WORKSPACE_PRIVATE_ENDPOINT_DELETED',
                  'QUEUED_ADMIN_ACTION_CREATED',
                  'QUEUED_ADMIN_ACTION_COMPLETED',
                  'QUEUED_ADMIN_ACTION_CANCELLED',
                  'ATLAS_SQL_SCHEDULED_UPDATE_CREATED',
                  'ATLAS_SQL_SCHEDULED_UPDATE_MODIFIED',
                  'ATLAS_SQL_SCHEDULED_UPDATE_REMOVED',
                  'CLUSTER_INSTANCE_DISABLED',
                  'CLUSTER_INSTANCE_ENABLED',
                  'SEARCH_HOST_PAUSE_ALL_INITIAL_SYNCS',
                  'SEARCH_HOST_DISABLE_FTS',
                  'SEARCH_HOST_PAUSE_INITIAL_SYNC_ON_INDEX_IDS',
                  'SEARCH_AUTOSCALING_ADMIN_OVERRIDES_UPDATED',
                  'SEARCH_CLUSTER_MONGOT_VERSION_OVERRIDE_UPDATED',
                  'CLUSTER_BLOCK_WRITE',
                  'CLUSTER_UNBLOCK_WRITE',
                  'KMIP_KEY_ROTATION_SCHEDULED',
                  'SSL_CERTIFICATE_ISSUED',
                  'PROJECT_SCHEDULED_MAINTENANCE_OUTSIDE_OF_PROTECTED_HOURS',
                  'CLUSTER_CANCELING_SHARD_DRAIN_REQUESTED',
                  'CLUSTER_CANCELING_CONFIG_SERVER_TRANSITION_REQUESTED',
                  'CLUSTER_MIGRATE_BACK_TO_AWS_MANAGED_IP_REQUESTED',
                  'CLUSTER_IP_MIGRATED_FIRST_ROUND',
                  'CLUSTER_IP_MIGRATED_SECOND_ROUND',
                  'CLUSTER_IP_MIGRATED_FINAL_ROUND',
                  'CLUSTER_IP_ROLLED_BACK',
                  'AZ_BALANCING_OVERRIDE_MODIFIED',
                  'FTDC_SETTINGS_UPDATED',
                  'PROXY_PROTOCOL_FOR_PRIVATE_LINK_MODE_UPDATED',
                  'MONGOTUNE_WRITE_BLOCK_POLICY_ELIGIBLE',
                  'MONGOTUNE_WRITE_BLOCK_POLICY_INELIGIBLE',
                  'PREDICTIVE_AUTOSCALING_ENABLED',
                  'PREDICTIVE_AUTOSCALING_DISABLED',
                  'ADAPTIVE_SETTINGS_LOAD_SHEDDING_UPDATED',
                  'SHADOW_CLUSTER_CREATE_EXPOSURE',
                  'SHADOW_CLUSTER_DELETE_EXPOSURE',
                  'SHADOW_CLUSTER_RECORDING_STATUS_UPDATE',
                  'SHADOW_CLUSTER_REPLAY_STATUS_UPDATE',
                  'NODE_HIDDEN_BY_ADMIN',
                  'NODE_UNHIDDEN_BY_ADMIN',
                  'DISK_WARMING_PROCESS_NODE_HIDDEN_BY_ADMIN',
                  'DISK_WARMING_PROCESS_NODE_UNHIDDEN_BY_ADMIN',
                  'DISK_WARMING_PROCESS_INSTANCE_CANCELLED_BY_ADMIN',
                  'DISK_WARMING_PROCESS_DISK_TAG_READY_BY_ADMIN',
                  'NODE_FROZEN_BY_ADMIN',
                  'NODE_UNFROZEN_BY_ADMIN',
                  'CLUSTER_CREATED_VIA_ANIS',
                  'MAINTENANCE_WAVE_ASSIGNMENT_ADDED',
                  'MAINTENANCE_WAVE_ASSIGNMENT_MODIFIED',
                  'MAINTENANCE_WAVE_ASSIGNMENT_REMOVED',
                  'CLUSTER_MONGUARD_ENABLED',
                  'CLUSTER_MONGUARD_DISABLED',
                  'CLUSTER_MONGODB_VERSION_UPDATED',
                  'VOLUME_IMPAIRED',
                  'VOLUME_IMPAIRED_RESOLVED',
                  'SQL_INTERFACE_ENABLED',
                  'SQL_INTERFACE_DISABLED',
                  'AUTO_EMBEDDING_INFERENCE_SCOPE_UPDATED',
                  'CLUSTER_OVERLOAD_PROTECTION_SIMULATION_REQUESTED',
                  'CLUSTER_OVERLOAD_PROTECTION_SIMULATION_STARTED',
                  'CLUSTER_OVERLOAD_PROTECTION_SIMULATION_FAILED_TO_START',
                  'CLUSTER_OVERLOAD_PROTECTION_SIMULATION_END_REQUESTED',
                  'CLUSTER_OVERLOAD_PROTECTION_SIMULATION_ENDED',
                ]),
                z.enum([
                  'DB_CHECK_UPDATED',
                  'CLUSTER_SAMPLED_FOR_DB_CHECK',
                  'DB_CHECK_SCHEDULED_FOR_CLUSTER',
                  'DB_CHECK_DEFERRED_FOR_CLUSTER',
                  'CLUSTER_OPTED_OUT_OF_DB_CHECK',
                ]),
                z.enum([
                  'CLUSTER_SAMPLED_FOR_DATA_VALIDATION',
                  'DATA_VALIDATION_SUBMITTED_FOR_CLUSTER',
                  'CLUSTER_OPTED_OUT_OF_DATA_VALIDATION',
                  'REPLICA_SET_SAMPLED_FOR_INTER_NODE_DATA_VALIDATION',
                  'REPLICA_SET_OPTED_OUT_OF_INTER_NODE_DATA_VALIDATION',
                  'INTER_NODE_DATA_VALIDATION_SUBMITTED_FOR_REPLICA_SET',
                ]),
                z.enum([
                  'COMPUTE_AUTO_SCALE_INITIATED',
                  'DISK_AUTO_SCALE_INITIATED',
                  'COMPUTE_AUTO_SCALE_INITIATED_BASE',
                  'COMPUTE_AUTO_SCALE_INITIATED_ANALYTICS',
                  'COMPUTE_AUTO_SCALE_SCALE_DOWN_FAIL_BASE',
                  'COMPUTE_AUTO_SCALE_SCALE_DOWN_FAIL_ANALYTICS',
                  'COMPUTE_AUTO_SCALE_DOWNSCALE_SKIPPED_FALLBACK_BASE',
                  'COMPUTE_AUTO_SCALE_DOWNSCALE_SKIPPED_FALLBACK_ANALYTICS',
                  'COMPUTE_AUTO_SCALE_MAX_INSTANCE_SIZE_FAIL_BASE',
                  'COMPUTE_AUTO_SCALE_MAX_INSTANCE_SIZE_FAIL_ANALYTICS',
                  'COMPUTE_AUTO_SCALE_OPLOG_FAIL_BASE',
                  'COMPUTE_AUTO_SCALE_OPLOG_FAIL_ANALYTICS',
                  'COMPUTE_AUTO_SCALE_CAPACITY_CONSTRAINT_FAIL_BASE',
                  'COMPUTE_AUTO_SCALE_CAPACITY_CONSTRAINT_FAIL_ANALYTICS',
                  'DISK_AUTO_SCALE_MAX_DISK_SIZE_FAIL',
                  'DISK_AUTO_SCALE_OPLOG_FAIL',
                  'CLUSTER_AUTO_SHARDING_INITIATED',
                  'CLUSTER_RESHARDING_COMPLETED',
                  'PREDICTIVE_COMPUTE_AUTO_SCALE_INITIATED_BASE',
                  'PREDICTIVE_COMPUTE_AUTO_SCALE_MAX_INSTANCE_SIZE_FAIL_BASE',
                  'PREDICTIVE_COMPUTE_AUTO_SCALE_OPLOG_FAIL_BASE',
                  'PREDICTIVE_COMPUTE_AUTO_SCALE_CAPACITY_CONSTRAINT_FAIL_BASE',
                ]),
                z.enum([
                  'MAINTENANCE_IN_ADVANCED',
                  'MAINTENANCE_AUTO_DEFERRED',
                  'MAINTENANCE_STARTED',
                  'MAINTENANCE_COMPLETED',
                  'MAINTENANCE_NO_LONGER_NEEDED',
                ]),
                z.enum([
                  'SERVERLESS_AUTO_SCALING_INITIATED',
                  'SERVERLESS_VERTICAL_SCALING_INITIATED',
                  'SERVERLESS_HORIZONTAL_SCALING_INITIATED',
                  'SERVERLESS_MTM_DRAIN_REQUESTED',
                  'SERVERLESS_MTM_DRAIN_INITIATED',
                  'SERVERLESS_MTM_DRAIN_COMPLETED',
                  'SERVERLESS_MTM_DRAIN_STOPPED',
                ]),
                z.enum([
                  'SERVERLESS_INSTANCE_CREATED',
                  'SERVERLESS_INSTANCE_READY',
                  'SERVERLESS_INSTANCE_UPDATE_SUBMITTED',
                  'SERVERLESS_INSTANCE_UPDATE_STARTED',
                  'SERVERLESS_INSTANCE_UPDATE_COMPLETED',
                  'SERVERLESS_INSTANCE_DELETE_SUBMITTED',
                  'SERVERLESS_INSTANCE_DELETED',
                  'SERVERLESS_INSTANCE_UNBLOCKED',
                ]),
                z.enum([
                  'TENANT_ENDPOINT_CREATED',
                  'TENANT_ENDPOINT_RESERVED',
                  'TENANT_ENDPOINT_RESERVATION_FAILED',
                  'TENANT_ENDPOINT_UPDATED',
                  'TENANT_ENDPOINT_INITIATING',
                  'TENANT_ENDPOINT_AVAILABLE',
                  'TENANT_ENDPOINT_FAILED',
                  'TENANT_ENDPOINT_DELETING',
                  'TENANT_ENDPOINT_DELETED',
                  'TENANT_ENDPOINT_EXPIRED',
                ]),
                z.enum([
                  'TENANT_ENDPOINT_SERVICE_DEPLOYMENT_CREATED',
                  'TENANT_ENDPOINT_SERVICE_CREATED',
                  'TENANT_ENDPOINT_SERVICE_AVAILABLE',
                  'TENANT_ENDPOINT_SERVICE_DEPLOYMENT_DELETE_REQUESTED',
                  'TENANT_ENDPOINT_SERVICE_DELETED',
                  'TENANT_ENDPOINT_SERVICE_DEPLOYMENT_DELETED',
                  'TENANT_ENDPOINT_SERVICE_DEPLOYMENT_NUM_DESIRED_ENDPOINT_SERVICES_INCREASED',
                ]),
                z.enum([
                  'NDS_X509_USER_AUTHENTICATION_CUSTOMER_CA_EXPIRATION_RESOLVED',
                  'NDS_X509_USER_AUTHENTICATION_CUSTOMER_CA_EXPIRATION_CHECK',
                  'NDS_X509_USER_AUTHENTICATION_CUSTOMER_CRL_EXPIRATION_RESOLVED',
                  'NDS_X509_USER_AUTHENTICATION_CUSTOMER_CRL_EXPIRATION_CHECK',
                  'NDS_X509_USER_AUTHENTICATION_MANAGED_USER_CERTS_EXPIRATION_RESOLVED',
                  'NDS_X509_USER_AUTHENTICATION_MANAGED_USER_CERTS_EXPIRATION_CHECK',
                ]),
                z.enum([
                  'ONLINE_ARCHIVE_INSUFFICIENT_INDEXES_CHECK',
                  'ONLINE_ARCHIVE_INSUFFICIENT_INDEXES_RESOLVED',
                  'ONLINE_ARCHIVE_UP_TO_DATE',
                  'ONLINE_ARCHIVE_DATA_EXPIRATION_RESOLVED',
                  'ONLINE_ARCHIVE_MAX_CONSECUTIVE_OFFLOAD_WINDOWS_CHECK',
                ]),
                z.enum([
                  'PRIVATE_ENDPOINT_CONNECTION_STRING_AVAILABLE',
                  'PRIVATE_ENDPOINT_CONNECTION_STRING_CREATED',
                  'PRIVATE_ENDPOINT_CONNECTION_STRING_DELETED',
                  'PRIVATE_ENDPOINT_CONNECTION_STRING_MISCONFIGURED',
                  'PRIVATE_ENDPOINT_CONNECTION_STRING_OPT_IN',
                  'PRIVATE_ENDPOINT_CONNECTION_STRING_OPT_OUT',
                  'PRIVATE_ENDPOINT_CONNECTION_STRING_UPDATED',
                ]),
                z.enum([
                  'CROSS_REGION_SUPPORTED_REGION_MODIFIED',
                  'ENDPOINT_SERVICE_CREATED',
                  'ENDPOINT_SERVICE_CREATION_RETRIED',
                  'ENDPOINT_SERVICE_DELETED',
                  'INTERFACE_ENDPOINT_CREATED',
                  'INTERFACE_ENDPOINT_DELETED',
                  'INTERFACE_ENDPOINT_PATCHED',
                  'INTERFACE_ENDPOINT_RETRIED',
                ]),
                z.literal('PROACTIVE_OPERATION_EVENT_LOGGED'),
                z.enum([
                  'PRIMARY_ELECTED',
                  'REPLICATION_OPLOG_WINDOW_HEALTHY',
                  'REPLICATION_OPLOG_WINDOW_RUNNING_OUT',
                  'ONE_PRIMARY',
                  'NO_PRIMARY',
                  'TOO_MANY_ELECTIONS',
                  'TOO_FEW_HEALTHY_MEMBERS',
                  'TOO_MANY_UNHEALTHY_MEMBERS',
                ]),
                z.enum([
                  'SEARCH_DEPLOYMENT_CREATED',
                  'SEARCH_DEPLOYMENT_UPDATED',
                  'SEARCH_DEPLOYMENT_DELETED',
                ]),
                z.enum([
                  'SERVERLESS_DEPLOYMENT_CREATED',
                  'SERVERLESS_DEPLOYMENT_DELETED',
                  'SERVERLESS_DEPLOYMENT_UPDATED',
                  'SERVERLESS_DEPLOYMENT_INSTANCE_REPLACED',
                  'SERVERLESS_DEPLOYMENT_INSTANCE_REBOOTED',
                  'SERVERLESS_DEPLOYMENT_ENDPOINT_SERVICE_LINKED',
                  'SERVERLESS_DEPLOYMENT_ENDPOINT_SERVICE_UNLINKED',
                  'SERVERLESS_DEPLOYMENT_ENVOY_INSTANCE_UIS_KEYS_ROTATED',
                ]),
                z.enum([
                  'INSIDE_SERVERLESS_METRIC_THRESHOLD',
                  'OUTSIDE_SERVERLESS_METRIC_THRESHOLD',
                ]),
                z.enum(['INSIDE_FLEX_METRIC_THRESHOLD', 'OUTSIDE_FLEX_METRIC_THRESHOLD']),
                z.literal('SETUP_SERVERLESS_INITIATED'),
                z.literal('MAX_PROCESSOR_COUNT_REACHED'),
                z.enum([
                  'STREAM_PROCESSOR_STATE_IS_FAILED',
                  'STREAM_PROCESSOR_STARTED',
                  'STREAM_PROCESSOR_AUTOSCALE_INITIATED',
                  'STREAM_PROCESSOR_CREATED',
                  'STREAM_PROCESSOR_STOPPED',
                  'STREAM_PROCESSOR_DROPPED',
                  'STREAM_PROCESSOR_MODIFIED',
                  'INSIDE_STREAM_PROCESSOR_METRIC_THRESHOLD',
                  'OUTSIDE_STREAM_PROCESSOR_METRIC_THRESHOLD',
                ]),
                z.literal('CASE_CREATED'),
                z.enum(['SUPPORT_EMAILS_SENT_SUCCESSFULLY', 'SUPPORT_EMAILS_SENT_FAILURE']),
                z.enum(['TEAM_ADDED_TO_GROUP', 'TEAM_REMOVED_FROM_GROUP', 'TEAM_ROLES_MODIFIED']),
                z.enum([
                  'TENANT_SNAPSHOT_STARTED_AUDIT',
                  'TENANT_SNAPSHOT_COMPLETED_AUDIT',
                  'TENANT_SNAPSHOT_DELETED_AUDIT',
                  'TENANT_RESTORE_REQUESTED_AUDIT',
                  'TENANT_RESTORE_COMPLETED_AUDIT',
                  'TENANT_SNAPSHOT_DOWNLOAD_REQUESTED_AUDIT',
                  'M0_BACKUP_SUBSCRIPTION_ENABLED',
                  'M0_BACKUP_SUBSCRIPTION_CANCELLED',
                  'M0_BACKUP_SUBSCRIPTION_PAUSED',
                  'M0_BACKUP_SUBSCRIPTION_RESUMED',
                ]),
                z.enum([
                  'JOINED_GROUP',
                  'REMOVED_FROM_GROUP',
                  'INVITED_TO_GROUP',
                  'REQUESTED_TO_JOIN_GROUP',
                  'GROUP_INVITATION_DELETED',
                  'USER_ROLES_CHANGED_AUDIT',
                  'JOIN_GROUP_REQUEST_DENIED_AUDIT',
                  'JOIN_GROUP_REQUEST_APPROVED_AUDIT',
                ]),
                z.enum([
                  'CLUSTER_FCV_FIXED',
                  'CLUSTER_FCV_UNFIXED',
                  'CLUSTER_FCV_EXPIRATION_DATE_UPDATED',
                  'CLUSTER_FCV_DOWNGRADED',
                  'CLUSTER_BINARY_VERSION_DOWNGRADED',
                  'CLUSTER_BINARY_VERSION_UPGRADED',
                  'CLUSTER_OS_FIXED',
                  'CLUSTER_OS_UNFIXED',
                ]),
                z.enum(['TAGS_MODIFIED', 'CLUSTER_TAGS_MODIFIED', 'GROUP_TAGS_MODIFIED']),
                z.literal('EMPLOYEE_DOWNLOADED_CLUSTER_LOGS'),
                z.enum([
                  'CHARTS_API_SUCCESS',
                  'CHARTS_API_FAILURE',
                  'CHARTS_DASHBOARD_EXPORTED',
                  'CHARTS_DASHBOARD_EXPORT_FAILED',
                  'CHARTS_DASHBOARD_IMPORTED',
                  'CHARTS_DASHBOARD_IMPORT_FAILED',
                ]),
                z.literal('RESOURCE_POLICY_VIOLATED'),
                z.enum(['QUERY_SHAPE_BLOCKED', 'QUERY_SHAPE_UNBLOCKED']),
                z.enum([
                  'SHARD_KEY_ANALYSIS_STARTED',
                  'SHARD_KEY_ANALYSIS_FINISHED',
                  'QUERY_SAMPLING_STARTED',
                  'QUERY_SAMPLING_STOPPED',
                ]),
                z.enum([
                  'AI_MODELS_APIS_API_KEY_CREATED',
                  'AI_MODELS_APIS_API_KEY_DELETED',
                  'AI_MODELS_APIS_API_KEY_UPDATED',
                  'AI_MODELS_APIS_RATE_LIMIT_UPDATED',
                  'AI_MODELS_APIS_RATE_LIMIT_RESET',
                  'AI_MODELS_APIS_RATE_LIMIT_ADMIN_OVERRIDE',
                ]),
                z.enum([
                  'ENCRYPTION_KEY_TRANSITION_STARTED',
                  'ENCRYPTION_KEY_TRANSITION_COMPLETED',
                ]),
                z.literal('PROACTIVE_REMEDIATION_NEEDED'),
                z.enum([
                  'STREAMS_PRIVATE_LINK_ENDPOINT_UNUSED_FIRST_WARNING',
                  'STREAMS_PRIVATE_LINK_ENDPOINT_UNUSED_SECOND_WARNING',
                  'STREAMS_PRIVATE_LINK_ENDPOINT_UNUSED_DELETED',
                ]),
                z.enum([
                  'SEARCH_AUTO_MIGRATION_ADVISORY',
                  'SEARCH_AUTO_MIGRATION_STARTED',
                  'SEARCH_AUTO_MIGRATION_FAILED',
                ]),
              ]),
            ),
          )
          .exactOptional(),
        excludedEventType: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.enum(['ALERT_ACKNOWLEDGED_AUDIT', 'ALERT_UNACKNOWLEDGED_AUDIT']),
                z.enum([
                  'ALERT_CONFIG_DISABLED_AUDIT',
                  'ALERT_CONFIG_ENABLED_AUDIT',
                  'ALERT_CONFIG_ADDED_AUDIT',
                  'ALERT_CONFIG_DELETED_AUDIT',
                  'ALERT_CONFIG_CHANGED_AUDIT',
                ]),
                z.enum([
                  'API_KEY_CREATED',
                  'API_KEY_DELETED',
                  'API_KEY_ACCESS_LIST_ENTRY_ADDED',
                  'API_KEY_ACCESS_LIST_ENTRY_DELETED',
                  'API_KEY_ROLES_CHANGED',
                  'API_KEY_DESCRIPTION_CHANGED',
                  'API_KEY_ADDED_TO_GROUP',
                  'API_KEY_REMOVED_FROM_GROUP',
                  'API_KEY_UI_IP_ACCESS_LIST_INHERITANCE_ENABLED',
                  'API_KEY_UI_IP_ACCESS_LIST_INHERITANCE_DISABLED',
                ]),
                z.enum([
                  'SERVICE_ACCOUNT_CREATED',
                  'SERVICE_ACCOUNT_DELETED',
                  'SERVICE_ACCOUNT_ROLES_CHANGED',
                  'SERVICE_ACCOUNT_DETAILS_CHANGED',
                  'SERVICE_ACCOUNT_ADDED_TO_GROUP',
                  'SERVICE_ACCOUNT_REMOVED_FROM_GROUP',
                  'SERVICE_ACCOUNT_ACCESS_LIST_ENTRY_ADDED',
                  'SERVICE_ACCOUNT_ACCESS_LIST_ENTRY_DELETED',
                  'SERVICE_ACCOUNT_SECRET_ADDED',
                  'SERVICE_ACCOUNT_SECRET_DELETED',
                  'SERVICE_ACCOUNT_UI_IP_ACCESS_LIST_INHERITANCE_ENABLED',
                  'SERVICE_ACCOUNT_UI_IP_ACCESS_LIST_INHERITANCE_DISABLED',
                ]),
                z.enum([
                  'URL_CONFIRMATION',
                  'SUCCESSFUL_DEPLOY',
                  'DEPLOYMENT_FAILURE',
                  'DEPLOYMENT_MODEL_CHANGE_SUCCESS',
                  'DEPLOYMENT_MODEL_CHANGE_FAILURE',
                  'REQUEST_RATE_LIMIT',
                  'LOG_FORWARDER_FAILURE',
                  'INSIDE_REALM_METRIC_THRESHOLD',
                  'OUTSIDE_REALM_METRIC_THRESHOLD',
                  'SYNC_FAILURE',
                  'TRIGGER_FAILURE',
                  'TRIGGER_AUTO_RESUMED',
                ]),
                z.enum([
                  'AUTO_INDEXING_ENABLED',
                  'AUTO_INDEXING_DISABLED',
                  'AUTO_INDEXING_INDEX_BUILD_SUBMITTED',
                  'AUTO_INDEXING_SLOW_INDEX_BUILD',
                  'AUTO_INDEXING_STALLED_INDEX_BUILD',
                  'AUTO_INDEXING_FAILED_INDEX_BUILD',
                  'AUTO_INDEXING_COMPLETED_INDEX_BUILD',
                  'AUTO_INDEXING_STARTED_INDEX_BUILD',
                ]),
                z.literal('AUTOMATION_CONFIG_PUBLISHED_AUDIT'),
                z.enum(['PEER_CREATED', 'PEER_DELETED', 'PEER_UPDATED']),
                z.enum([
                  'AZURE_PEER_CREATED',
                  'AZURE_PEER_UPDATED',
                  'AZURE_PEER_ACTIVE',
                  'AZURE_PEER_DELETED',
                ]),
                z.enum([
                  'CREDIT_CARD_CURRENT',
                  'CREDIT_CARD_ABOUT_TO_EXPIRE',
                  'PENDING_INVOICE_UNDER_THRESHOLD',
                  'PENDING_INVOICE_OVER_THRESHOLD',
                  'DAILY_BILL_UNDER_THRESHOLD',
                  'DAILY_BILL_OVER_THRESHOLD',
                  'DAILY_BILLING_CHANGE_NORMAL',
                  'DAILY_BILLING_CHANGE_OVER_THRESHOLD',
                  'WEEKLY_BILLING_CHANGE_NORMAL',
                  'WEEKLY_BILLING_CHANGE_OVER_THRESHOLD',
                  'MONTHLY_BILLING_CHANGE_NORMAL',
                  'MONTHLY_BILLING_CHANGE_OVER_THRESHOLD',
                ]),
                z.enum([
                  'CLUSTER_CONNECTION_GET_DATABASES',
                  'CLUSTER_CONNECTION_GET_DATABASE_COLLECTIONS',
                  'CLUSTER_CONNECTION_GET_DATABASE_NAMESPACES',
                  'CLUSTER_CONNECTION_GET_NAMESPACES_WITH_UUID',
                  'CLUSTER_CONNECTION_GET_AGGREGATED_VIEW_INFOS',
                  'CLUSTER_CONNECTION_AGGREGATE',
                  'CLUSTER_CONNECTION_CREATE_COLLECTION',
                  'CLUSTER_CONNECTION_SAMPLE_COLLECTION_FIELD_NAMES',
                  'CLUSTER_CONNECTION_SAMPLE_COLLECTION_FIELD_NAMES_AND_TYPES',
                  'CLUSTER_CONNECTION_FIND_DOCUMENTS',
                  'CLUSTER_CONNECTION_GET_NAMESPACES_AND_PROJECT_SQL_SCHEMA_DATA',
                ]),
                z.enum(['CLUSTER_MONGOS_IS_PRESENT', 'CLUSTER_MONGOS_IS_MISSING']),
                z.enum([
                  'CPS_SNAPSHOT_STARTED',
                  'CPS_SNAPSHOT_SUCCESSFUL',
                  'CPS_SNAPSHOT_FAILED',
                  'CPS_CONCURRENT_SNAPSHOT_FAILED_WILL_RETRY',
                  'CPS_SNAPSHOT_FALLBACK_SUCCESSFUL',
                  'CPS_SNAPSHOT_BEHIND',
                  'CPS_COPY_SNAPSHOT_STARTED',
                  'CPS_COPY_SNAPSHOT_FAILED',
                  'CPS_COPY_SNAPSHOT_FAILED_WILL_RETRY',
                  'CPS_COPY_SNAPSHOT_SUCCESSFUL',
                  'CPS_PREV_SNAPSHOT_OLD',
                  'CPS_SNAPSHOT_FALLBACK_FAILED',
                  'CPS_RESTORE_SUCCESSFUL',
                  'CPS_EXPORT_SUCCESSFUL',
                  'CPS_RESTORE_FAILED',
                  'CPS_EXPORT_FAILED',
                  'CPS_COLLECTION_RESTORE_SUCCESSFUL',
                  'CPS_COLLECTION_RESTORE_FAILED',
                  'CPS_COLLECTION_RESTORE_PARTIAL_SUCCESS',
                  'CPS_COLLECTION_RESTORE_CANCELED',
                  'CPS_AUTO_EXPORT_FAILED',
                  'CPS_SNAPSHOT_DOWNLOAD_REQUEST_FAILED',
                  'CPS_OPLOG_BEHIND',
                  'CPS_OPLOG_CAUGHT_UP',
                ]),
                z.enum([
                  'DATA_EXPLORER',
                  'DATA_EXPLORER_CRUD_ATTEMPT',
                  'DATA_EXPLORER_CRUD_ERROR',
                  'DATA_EXPLORER_CRUD',
                ]),
                z.literal('DATA_EXPLORER_SESSION_CREATED'),
                z.enum([
                  'CPS_DATA_PROTECTION_ENABLE_REQUESTED',
                  'CPS_DATA_PROTECTION_ENABLED',
                  'CPS_DATA_PROTECTION_UPDATE_REQUESTED',
                  'CPS_DATA_PROTECTION_UPDATED',
                  'CPS_DATA_PROTECTION_DISABLE_REQUESTED',
                  'CPS_DATA_PROTECTION_DISABLED',
                  'CPS_DATA_PROTECTION_APPROVED_FOR_DISABLEMENT',
                ]),
                z.enum([
                  'CPS_RESTORE_REQUESTED_AUDIT',
                  'CPS_RESTORE_AUTH_AUDIT',
                  'CPS_SNAPSHOT_SCHEDULE_UPDATED_AUDIT',
                  'CPS_SNAPSHOT_FASTER_RESTORES_START_AUDIT',
                  'CPS_SNAPSHOT_FASTER_RESTORES_SUCCESS_AUDIT',
                  'CPS_SNAPSHOT_FASTER_RESTORES_FAILED_AUDIT',
                  'CPS_SNAPSHOT_DELETED_AUDIT',
                  'CPS_SNAPSHOT_RETENTION_MODIFIED_AUDIT',
                  'CPS_SNAPSHOT_IN_PROGRESS_AUDIT',
                  'CPS_SNAPSHOT_COMPLETED_AUDIT',
                  'CPS_ON_DEMAND_SNAPSHOT_REQUESTED',
                  'CPS_OPLOG_CAUGHT_UP_AUDIT',
                  'CPS_OPLOG_BEHIND_AUDIT',
                ]),
                z.enum([
                  'AWS_ENCRYPTION_KEY_ROTATED',
                  'AWS_ENCRYPTION_KEY_NEEDS_ROTATION',
                  'AZURE_ENCRYPTION_KEY_ROTATED',
                  'AZURE_ENCRYPTION_KEY_NEEDS_ROTATION',
                  'GCP_ENCRYPTION_KEY_ROTATED',
                  'GCP_ENCRYPTION_KEY_NEEDS_ROTATION',
                  'AWS_ENCRYPTION_KEY_VALID',
                  'AWS_ENCRYPTION_KEY_INVALID',
                  'AZURE_ENCRYPTION_KEY_VALID',
                  'AZURE_ENCRYPTION_KEY_INVALID',
                  'GCP_ENCRYPTION_KEY_VALID',
                  'GCP_ENCRYPTION_KEY_INVALID',
                ]),
                z.enum(['BUCKET_CREATED_AUDIT', 'BUCKET_DELETED_AUDIT']),
                z.enum([
                  'FTS_INDEX_DELETION_FAILED',
                  'FTS_INDEX_BUILD_COMPLETE',
                  'FTS_INDEX_BUILD_FAILED',
                  'FTS_INDEX_CREATED',
                  'FTS_INDEX_UPDATED',
                  'FTS_INDEX_PARTITIONS_CHANGED',
                  'FTS_INDEX_REBUILT',
                  'FTS_INDEX_DEFINITION_ROLLED_BACK',
                  'FTS_INDEX_DELETED',
                  'FTS_INDEX_CLEANED_UP',
                  'FTS_INDEX_STALE',
                  'FTS_INDEXES_RESTORED',
                  'FTS_INDEXES_RESTORE_FAILED',
                  'FTS_INDEXES_SYNONYM_MAPPING_INVALID',
                ]),
                z.enum([
                  'GCP_PEER_CREATED',
                  'GCP_PEER_DELETED',
                  'GCP_PEER_UPDATED',
                  'GCP_PEER_ACTIVE',
                  'GCP_PEER_INACTIVE',
                ]),
                z.enum([
                  'DATA_EXPLORER_ENABLED',
                  'DATA_EXPLORER_DISABLED',
                  'CREDIT_CARD_ADDED',
                  'CREDIT_CARD_UPDATED',
                  'GROUP_DELETED',
                  'GROUP_CREATED',
                  'GROUP_MOVED',
                  'GROUP_TEMPORARILY_ACTIVATED',
                  'GROUP_ACTIVATED',
                  'GROUP_LOCKED',
                  'GROUP_SUSPENDED',
                  'GROUP_FLUSHED',
                  'GROUP_NAME_CHANGED',
                  'GROUP_CHARTS_ACTIVATION_REQUESTED',
                  'GROUP_CHARTS_ACTIVATED',
                  'GROUP_CHARTS_UPGRADED',
                  'GROUP_CHARTS_RESET',
                  'PROJECT_OPERATIONS_CONTACT_MODIFIED',
                  'PROJECT_OPERATIONS_CONTACT_ALERTS_ENABLED',
                  'PROJECT_OPERATIONS_CONTACT_ALERTS_DISABLED',
                  'GROUP_DEFAULT_ALERTS_SETTINGS_CHANGED',
                ]),
                z.enum([
                  'PAID_IN_FULL',
                  'DELINQUENT',
                  'ALL_USERS_HAVE_MULTI_FACTOR_AUTH',
                  'USERS_WITHOUT_MULTI_FACTOR_AUTH',
                  'ENCRYPTION_AT_REST_KMS_NETWORK_ACCESS_DENIED',
                  'ENCRYPTION_AT_REST_KMS_NETWORK_ACCESS_RESTORED',
                  'ENCRYPTION_AT_REST_CONFIG_NO_LONGER_VALID',
                  'ENCRYPTION_AT_REST_CONFIG_IS_VALID',
                  'GROUP_SERVICE_ACCOUNT_SECRETS_NO_LONGER_EXPIRING',
                  'GROUP_SERVICE_ACCOUNT_SECRETS_EXPIRING',
                  'GROUP_SERVICE_ACCOUNT_SECRETS_NO_LONGER_EXPIRED',
                  'GROUP_SERVICE_ACCOUNT_SECRETS_EXPIRED',
                  'ACTIVE_LEGACY_TLS_CONNECTIONS',
                  'NO_ACTIVE_LEGACY_TLS_CONNECTIONS',
                  'WEBHOOK_TEMPLATE_RENDER_FAILED',
                  'ENCRYPTION_AT_REST_CONFIG_UPDATE_NO_LONGER_STALLED',
                  'ENCRYPTION_AT_REST_CONFIG_UPDATE_STALLED',
                ]),
                z.enum(['INTEGRATION_CONFIGURED', 'INTEGRATION_REMOVED']),
                z.enum([
                  'ATTEMPT_KILLOP_AUDIT',
                  'ATTEMPT_KILLSESSION_AUDIT',
                  'HOST_UP',
                  'HOST_DOWN',
                  'HOST_HAS_INDEX_SUGGESTIONS',
                  'HOST_MONGOT_RECOVERED_OOM',
                  'HOST_MONGOT_CRASHING_OOM',
                  'HOST_MONGOT_RESUME_REPLICATION',
                  'HOST_MONGOT_STOP_REPLICATION',
                  'HOST_MONGOT_UNPAUSE_INITIAL_SYNC',
                  'HOST_MONGOT_PAUSE_INITIAL_SYNC',
                  'HOST_MONGOT_SUFFICIENT_DISK_SPACE',
                  'HOST_MONGOT_APPROACHING_STOP_REPLICATION',
                  'HOST_MONGOT_RESTARTED',
                  'HOST_SEARCH_NODE_UNBLOCKED',
                  'HOST_SEARCH_NODE_INDEX_FAILED',
                  'HOST_SEARCH_PROCESS_NOT_THROTTLING',
                  'HOST_SEARCH_PROCESS_THROTTLING',
                  'HOST_EXTERNAL_LOG_SINK_EXPORT_DOWN',
                  'HOST_EXTERNAL_LOG_SINK_EXPORT_RESUMED',
                  'HOST_ENOUGH_DISK_SPACE',
                  'HOST_NOT_ENOUGH_DISK_SPACE',
                  'SSH_KEY_NDS_HOST_ACCESS_REQUESTED',
                  'SSH_KEY_NDS_HOST_ACCESS_REFRESHED',
                  'SSH_KEY_NDS_HOST_ACCESS_ATTEMPT',
                  'SSH_KEY_NDS_HOST_ACCESS_GRANTED',
                  'SSH_KEY_NDS_HOST_ACCESS_LEVEL_CHANGED',
                  'ALERT_HOST_SSH_SESSION_STARTED',
                  'HOST_SSH_SESSION_ENDED',
                  'HOST_X509_CERTIFICATE_CERTIFICATE_GENERATED_FOR_SUPPORT_ACCESS',
                  'PUSH_BASED_LOG_EXPORT_RESUMED',
                  'PUSH_BASED_LOG_EXPORT_STOPPED',
                  'PUSH_BASED_LOG_EXPORT_DROPPED_LOG',
                  'HOST_VERSION_BEHIND',
                  'VERSION_BEHIND',
                  'HOST_EXPOSED',
                  'HOST_SSL_CERTIFICATE_STALE',
                  'HOST_SECURITY_CHECKUP_NOT_MET',
                  'PROFILER_CONFIGURED_TOO_WIDELY',
                ]),
                z.enum(['INSIDE_METRIC_THRESHOLD', 'OUTSIDE_METRIC_THRESHOLD']),
                z.enum([
                  'ROLLING_INDEX_FAILED_INDEX_BUILD',
                  'ROLLING_INDEX_SUCCESS_INDEX_BUILD',
                  'INDEX_FAILED_INDEX_BUILD',
                  'INDEX_SUCCESS_INDEX_BUILD',
                ]),
                z.enum(['MONGOTUNE_INFO', 'MONGOTUNE_ALERT']),
                z.enum([
                  'CLUSTER_CREATED',
                  'CLUSTER_RESURRECTED',
                  'CLUSTER_READY',
                  'CLUSTER_UPDATE_SUBMITTED',
                  'CLUSTER_PROCESS_ARGS_UPDATE_SUBMITTED',
                  'CLUSTER_MONGOT_PROCESS_ARGS_UPDATE_SUBMITTED',
                  'CLUSTER_SERVER_PARAMETERS_UPDATE_SUBMITTED',
                  'CLUSTER_AUTOMATICALLY_PAUSED',
                  'CLUSTER_UPDATE_STARTED',
                  'CLUSTER_UPDATE_STARTED_INTERNAL',
                  'CLUSTER_UPDATE_COMPLETED',
                  'MATERIAL_CLUSTER_UPDATE_COMPLETED_INTERNAL',
                  'CLUSTER_DELETE_SUBMITTED',
                  'CLUSTER_DELETE_SUBMITTED_INTERNAL',
                  'CLUSTER_DELETED',
                  'CLUSTER_IMPORT_STARTED',
                  'CLUSTER_IMPORT_CANCELLED',
                  'CLUSTER_IMPORT_EXPIRED',
                  'CLUSTER_IMPORT_CUTOVER',
                  'CLUSTER_IMPORT_COMPLETED',
                  'CLUSTER_IMPORT_FAILED',
                  'CLUSTER_IMPORT_RESTART_REQUESTED',
                  'PROJECT_LIVE_IMPORT_OVERRIDES_ADDED',
                  'PROJECT_LIVE_IMPORT_OVERRIDES_UPDATED',
                  'PROJECT_LIVE_IMPORT_OVERRIDES_DELETED',
                  'CLUSTER_OPLOG_RESIZED',
                  'CLUSTER_INSTANCE_RESTARTED',
                  'CLUSTER_INSTANCE_STOP_START',
                  'CLUSTER_INSTANCE_RESYNC_REQUESTED',
                  'CLUSTER_INSTANCE_RESYNC_CLEARED',
                  'CLUSTER_INSTANCE_UPDATE_REQUESTED',
                  'CLUSTER_INSTANCE_REPLACED',
                  'CLUSTER_INSTANCE_REPLACE_CLEARED',
                  'CLUSTER_INSTANCE_SWAPPED',
                  'CLUSTER_INSTANCE_SWAP_CLEARED',
                  'CLUSTER_INSTANCE_VM_RESTART_CLEARED',
                  'CLUSTER_INSTANCE_VM_REBOOT_CLEARED',
                  'CLUSTER_INSTANCE_CONFIG_UPDATED',
                  'CLUSTER_INSTANCE_AGENT_API_KEY_ROTATED',
                  'CLUSTER_INSTANCE_SSL_ROTATED',
                  'CLUSTER_INSTANCE_SSL_ROTATED_PER_CLUSTER',
                  'CLUSTER_INSTANCE_SSL_REVOKED',
                  'RELOAD_SSL_ON_PROCESSES',
                  'RELOAD_SSL_ON_PROCESSES_REQUESTED',
                  'CLUSTER_INSTANCE_ADMIN_BACKUP_SNAPSHOT_REQUESTED',
                  'DATA_LAKE_QUERY_LOGS_DOWNLOADED',
                  'FEDERATED_DATABASE_QUERY_LOGS_DOWNLOADED',
                  'ONLINE_ARCHIVE_QUERY_LOGS_DOWNLOADED',
                  'MONGODB_LOGS_DOWNLOADED',
                  'MONGOSQLD_LOGS_DOWNLOADED',
                  'MONGOT_LOGS_DOWNLOADED',
                  'MONGODB_USER_ADDED',
                  'MONGODB_USER_DELETED',
                  'MONGODB_USER_X509_CERT_CREATED',
                  'MONGODB_USER_X509_CERT_REVOKED',
                  'MONGODB_USER_UPDATED',
                  'MONGODB_USER_PASSWORD_UPDATED',
                  'MONGODB_ROLE_ADDED',
                  'MONGODB_ROLE_DELETED',
                  'MONGODB_ROLE_UPDATED',
                  'NETWORK_PERMISSION_ENTRY_ADDED',
                  'NETWORK_PERMISSION_ENTRY_REMOVED',
                  'NETWORK_PERMISSION_ENTRY_UPDATED',
                  'PRIVATE_NETWORK_ENDPOINT_ENTRY_ADDED',
                  'PRIVATE_NETWORK_ENDPOINT_ENTRY_REMOVED',
                  'PRIVATE_NETWORK_ENDPOINT_ENTRY_UPDATED',
                  'PLAN_STARTED',
                  'PLAN_COMPLETED',
                  'PLAN_ABANDONED',
                  'PLAN_DECLINED',
                  'PLAN_FAILURE_COUNT_RESET',
                  'CAPACITY_RETRY_OVERRIDE_SET',
                  'CAPACITY_RETRY_OVERRIDE_REMOVED',
                  'PLAN_ASAP_REQUESTED',
                  'INDEPENDENT_SHARD_AUTO_SCALING_AVAILABLE',
                  'INDEPENDENT_SHARD_SCALING_CLUSTER_MIGRATED',
                  'INDEPENDENT_SHARD_SCALING_CLUSTER_ROLLED_BACK',
                  'MOVE_SKIPPED',
                  'STEP_SKIPPED',
                  'PROXY_RESTARTED',
                  'PROXY_PANICKED',
                  'ATLAS_MAINTENANCE_PROTECTED_HOURS_CREATED',
                  'ATLAS_MAINTENANCE_PROTECTED_HOURS_MODIFIED',
                  'ATLAS_MAINTENANCE_PROTECTED_HOURS_REMOVED',
                  'ATLAS_MAINTENANCE_WINDOW_ADDED',
                  'ATLAS_MAINTENANCE_WINDOW_MODIFIED',
                  'ATLAS_MAINTENANCE_WINDOW_REMOVED',
                  'ATLAS_MAINTENANCE_START_ASAP',
                  'ATLAS_MAINTENANCE_SCHEDULED_FOR_NEXT_WINDOW',
                  'ATLAS_MAINTENANCE_DEFERRED',
                  'ATLAS_MAINTENANCE_AUTO_DEFER_ENABLED',
                  'ATLAS_MAINTENANCE_AUTO_DEFER_DISABLED',
                  'ATLAS_MAINTENANCE_RESET_BY_ADMIN',
                  'ATLAS_MAINTENANCE_DEFERRED_BY_ADMIN',
                  'SCHEDULED_MAINTENANCE',
                  'PROJECT_SCHEDULED_MAINTENANCE',
                  'PROJECT_LIMIT_UPDATED',
                  'PROJECT_ENABLE_EXTENDED_STORAGE_SIZES_UPDATED',
                  'PROJECT_ENABLE_DATA_VALIDATION_UPDATED',
                  'PROJECT_COLLECT_DATABASE_STATISTICS_UPDATED',
                  'OS_MAINTENANCE',
                  'OS_MAINTENANCE_RESTART',
                  'OS_MAINTENANCE_REPLACEMENT',
                  'FREE_UPGRADE_STARTED',
                  'FLEX_UPGRADE_STARTED',
                  'SERVERLESS_UPGRADE_STARTED',
                  'TEST_FAILOVER_REQUESTED',
                  'USER_SECURITY_SETTINGS_UPDATED',
                  'AUDIT_LOG_CONFIGURATION_UPDATED',
                  'STREAMS_AUDIT_LOG_CONFIGURATION_UPDATED',
                  'ENCRYPTION_AT_REST_CONFIGURATION_UPDATED',
                  'ENCRYPTION_AT_REST_CONFIGURATION_VALIDATION_FAILED',
                  'ENCRYPTION_AT_REST_CONFIGURATION_VALIDATION_SUCCEEDED',
                  'ENCRYPTION_AT_REST_KEY_ROTATION_STARTED',
                  'ENCRYPTION_AT_REST_PRIVATE_ENDPOINT_CREATED',
                  'ENCRYPTION_AT_REST_PRIVATE_ENDPOINT_DELETED',
                  'NDS_SET_IMAGE_OVERRIDES',
                  'NDS_SET_CHEF_TARBALL_URI',
                  'RESTRICTED_EMPLOYEE_ACCESS_BYPASS',
                  'REVOKED_EMPLOYEE_ACCESS_BYPASS',
                  'DEVICE_SYNC_DEBUG_ACCESS_GRANTED',
                  'DEVICE_SYNC_DEBUG_ACCESS_REVOKED',
                  'DEVICE_SYNC_DEBUG_X509_CERT_CREATED',
                  'EMPLOYEE_ACCESS_GRANTED',
                  'EMPLOYEE_ACCESS_REVOKED',
                  'QUERY_ENGINE_TENANT_CREATED',
                  'QUERY_ENGINE_TENANT_UPDATED',
                  'QUERY_ENGINE_TENANT_REMOVED',
                  'FEDERATED_DATABASE_CREATED',
                  'FEDERATED_DATABASE_UPDATED',
                  'FEDERATED_DATABASE_REMOVED',
                  'TENANT_SNAPSHOT_FAILED',
                  'TENANT_RESTORE_FAILED',
                  'SAMPLE_DATASET_LOAD_REQUESTED',
                  'CUSTOMER_X509_CRL_UPDATED',
                  'CONTAINER_SUBNETS_UPDATE_REQUESTED',
                  'ONLINE_ARCHIVE_CREATED',
                  'ONLINE_ARCHIVE_DELETED',
                  'ONLINE_ARCHIVE_UPDATED',
                  'ONLINE_ARCHIVE_PAUSE_REQUESTED',
                  'ONLINE_ARCHIVE_PAUSED',
                  'ONLINE_ARCHIVE_ACTIVE',
                  'ONLINE_ARCHIVE_ORPHANED',
                  'ONLINE_ARCHIVE_DATA_EXPIRATION_RULE_ENABLED',
                  'ONLINE_ARCHIVE_DATA_EXPIRATION_RULE_UPDATED',
                  'ONLINE_ARCHIVE_DATA_EXPIRATION_RULE_DISABLED',
                  'ONLINE_ARCHIVE_DELETE_AFTER_DATE_UPDATED',
                  'CLOUD_PROVIDER_ACCESS_AWS_IAM_ROLE_ADDED',
                  'CLOUD_PROVIDER_ACCESS_AWS_IAM_ROLE_DELETED',
                  'CLOUD_PROVIDER_ACCESS_AWS_IAM_ROLE_UPDATED',
                  'CLOUD_PROVIDER_ACCESS_AZURE_SERVICE_PRINCIPAL_ADDED',
                  'CLOUD_PROVIDER_ACCESS_AZURE_SERVICE_PRINCIPAL_DELETED',
                  'CLOUD_PROVIDER_ACCESS_AZURE_SERVICE_PRINCIPAL_UPDATED',
                  'CLOUD_PROVIDER_ACCESS_GCP_SERVICE_ACCOUNT_ADDED',
                  'CLOUD_PROVIDER_ACCESS_GCP_SERVICE_ACCOUNT_DELETED',
                  'CLOUD_PROVIDER_ACCESS_GCP_SERVICE_ACCOUNT_UPDATED',
                  'PENDING_INDEXES_DELETED',
                  'PENDING_INDEXES_CANCELED',
                  'PROCESS_RESTART_REQUESTED',
                  'AUTO_HEALING_ACTION',
                  'AUTO_HEALING_REQUESTED_CRITICAL_INSTANCE_POWER_CYCLE',
                  'AUTO_HEALING_REQUESTED_INSTANCE_REPLACEMENT',
                  'AUTO_HEALING_REQUESTED_NODE_RESYNC',
                  'EXTRA_MAINTENANCE_DEFERRAL_GRANTED',
                  'GROUP_AUTOMATION_CONFIG_PUBLISHED',
                  'CLUSTER_AUTOMATION_CONFIG_PUBLISHED',
                  'SET_ENSURE_CLUSTER_CONNECTIVITY_AFTER_FOR_CLUSTER',
                  'CLUSTER_LINKED_TO_VERCEL',
                  'CLUSTER_UNLINKED_FROM_VERCEL',
                  'INGESTION_PIPELINE_DELETED',
                  'INGESTION_PIPELINE_DESTROYED',
                  'INGESTION_PIPELINE_CREATED',
                  'INGESTION_PIPELINE_UPDATED',
                  'OS_TUNE_FILE_OVERRIDES',
                  'MONITORING_AGENT_OVERRIDES',
                  'MONITORING_AGENT_REBALANCE_FLAG',
                  'MONITORING_AGENT_REBALANCE_TRIGGERED',
                  'CLUSTER_PREFERRED_CPU_ARCHITECTURE_MODIFIED',
                  'CLUSTER_FORCE_PLANNED',
                  'CLUSTER_REGIONAL_OUTAGE_SIMULATION_STARTED',
                  'CLUSTER_REGIONAL_OUTAGE_SIMULATION_FAILED_TO_START',
                  'CLUSTER_REGIONAL_OUTAGE_SIMULATION_END_REQUESTED',
                  'CLUSTER_REGIONAL_OUTAGE_SIMULATION_COMPLETED',
                  'CLUSTER_REGIONAL_OUTAGE_SIMULATION_CANCELLED_CLUSTER_PAUSE',
                  'UIS_PANICKED',
                  'TENANT_UPGRADE_TO_SERVERLESS_SUCCESSFUL',
                  'TENANT_UPGRADE_TO_SERVERLESS_FAILED',
                  'SERVERLESS_UPGRADE_TO_DEDICATED_SUCCESSFUL',
                  'SERVERLESS_UPGRADE_TO_DEDICATED_FAILED',
                  'CLUSTER_FORCE_RECONFIG_REQUESTED',
                  'SLS_LOG_AND_MONGOD_NODES_RECREATION_REQUESTED',
                  'AGENT_FORCE_RESTART_REQUESTED',
                  'CLUSTER_RESET_FORCE_RECONFIG_REQUESTED',
                  'CLUSTER_FORCE_PAUSE_REQUESTED',
                  'PROJECT_BYPASSED_MAINTENANCE',
                  'FEATURE_FLAG_MAINTENANCE',
                  'DATA_FEDERATION_QUERY_LIMIT_CONFIGURED',
                  'DATA_FEDERATION_QUERY_LIMIT_DELETED',
                  'DATA_API_SETUP_FOR_VERCEL',
                  'ADMIN_CLUSTER_LOCK_UPDATED',
                  'CLUSTER_ROLLING_RESYNC_STARTED',
                  'CLUSTER_ROLLING_RESYNC_COMPLETED',
                  'CLUSTER_ROLLING_RESYNC_FAILED',
                  'NODE_ROLLING_RESYNC_SCHEDULED',
                  'CLUSTER_ROLLING_RESYNC_CANCELED',
                  'CLUSTER_OS_UPDATED',
                  'CLUSTER_INSTANCE_FAMILY_UPDATED',
                  'PUSH_BASED_LOG_EXPORT_ENABLED',
                  'PUSH_BASED_LOG_EXPORT_CONFIGURATION_UPDATED',
                  'PUSH_BASED_LOG_EXPORT_DISABLED',
                  'LOG_STREAMING_ENABLED',
                  'LOG_STREAMING_CONFIGURATION_UPDATED',
                  'LOG_STREAMING_DISABLED',
                  'DATADOG_LOG_STREAMING_ENABLED',
                  'DATADOG_LOG_STREAMING_CONFIGURATION_UPDATED',
                  'DATADOG_LOG_STREAMING_DISABLED',
                  'SPLUNK_LOG_STREAMING_ENABLED',
                  'SPLUNK_LOG_STREAMING_CONFIGURATION_UPDATED',
                  'SPLUNK_LOG_STREAMING_DISABLED',
                  'S3_LOG_STREAMING_ENABLED',
                  'S3_LOG_STREAMING_CONFIGURATION_UPDATED',
                  'S3_LOG_STREAMING_DISABLED',
                  'AZURE_LOG_STREAMING_ENABLED',
                  'AZURE_LOG_STREAMING_CONFIGURATION_UPDATED',
                  'AZURE_LOG_STREAMING_DISABLED',
                  'GCP_LOG_STREAMING_ENABLED',
                  'GCP_LOG_STREAMING_CONFIGURATION_UPDATED',
                  'GCP_LOG_STREAMING_DISABLED',
                  'OTEL_LOG_STREAMING_ENABLED',
                  'OTEL_LOG_STREAMING_CONFIGURATION_UPDATED',
                  'OTEL_LOG_STREAMING_DISABLED',
                  'LOG_STREAMING_EXPORT_FAILED_NONRETRYABLE',
                  'LOG_STREAMING_EXPORT_FAILED_RETRIES_EXHAUSTED',
                  'LOG_STREAMING_EXPORT_RECOVERED',
                  'LOG_STREAMING_REPLAY_STARTED',
                  'LOG_STREAMING_REPLAY_COMPLETE',
                  'LOG_STREAMING_REPLAY_FAILED',
                  'OTEL_METRIC_INTEGRATION_ENABLED',
                  'OTEL_METRIC_INTEGRATION_CONFIGURATION_UPDATED',
                  'OTEL_METRIC_INTEGRATION_DISABLED',
                  'AZURE_CLUSTER_PREFERRED_STORAGE_TYPE_UPDATED',
                  'CONTAINER_DELETED',
                  'REGIONALIZED_PRIVATE_ENDPOINT_MODE_ENABLED',
                  'REGIONALIZED_PRIVATE_ENDPOINT_MODE_DISABLED',
                  'STREAM_TENANT_CREATED',
                  'STREAM_TENANT_UPDATED',
                  'STREAM_TENANT_DELETED',
                  'STREAM_TENANT_CONNECTIONS_LISTED',
                  'STREAM_TENANT_CONNECTION_UPDATED',
                  'STREAM_TENANT_CONNECTION_DELETED',
                  'STREAM_TENANT_CONNECTION_CREATED',
                  'STREAM_TENANT_CONNECTION_VIEWED',
                  'STREAM_TENANT_OPERATIONAL_LOGS',
                  'STREAM_TENANT_AUDIT_LOGS',
                  'STREAM_TENANT_AUDIT_LOGS_DELETED',
                  'STREAM_WORKSPACE_PRIVATE_ENDPOINT_CREATED',
                  'STREAM_WORKSPACE_PRIVATE_ENDPOINT_DELETED',
                  'QUEUED_ADMIN_ACTION_CREATED',
                  'QUEUED_ADMIN_ACTION_COMPLETED',
                  'QUEUED_ADMIN_ACTION_CANCELLED',
                  'ATLAS_SQL_SCHEDULED_UPDATE_CREATED',
                  'ATLAS_SQL_SCHEDULED_UPDATE_MODIFIED',
                  'ATLAS_SQL_SCHEDULED_UPDATE_REMOVED',
                  'CLUSTER_INSTANCE_DISABLED',
                  'CLUSTER_INSTANCE_ENABLED',
                  'SEARCH_HOST_PAUSE_ALL_INITIAL_SYNCS',
                  'SEARCH_HOST_DISABLE_FTS',
                  'SEARCH_HOST_PAUSE_INITIAL_SYNC_ON_INDEX_IDS',
                  'SEARCH_AUTOSCALING_ADMIN_OVERRIDES_UPDATED',
                  'SEARCH_CLUSTER_MONGOT_VERSION_OVERRIDE_UPDATED',
                  'CLUSTER_BLOCK_WRITE',
                  'CLUSTER_UNBLOCK_WRITE',
                  'KMIP_KEY_ROTATION_SCHEDULED',
                  'SSL_CERTIFICATE_ISSUED',
                  'PROJECT_SCHEDULED_MAINTENANCE_OUTSIDE_OF_PROTECTED_HOURS',
                  'CLUSTER_CANCELING_SHARD_DRAIN_REQUESTED',
                  'CLUSTER_CANCELING_CONFIG_SERVER_TRANSITION_REQUESTED',
                  'CLUSTER_MIGRATE_BACK_TO_AWS_MANAGED_IP_REQUESTED',
                  'CLUSTER_IP_MIGRATED_FIRST_ROUND',
                  'CLUSTER_IP_MIGRATED_SECOND_ROUND',
                  'CLUSTER_IP_MIGRATED_FINAL_ROUND',
                  'CLUSTER_IP_ROLLED_BACK',
                  'AZ_BALANCING_OVERRIDE_MODIFIED',
                  'FTDC_SETTINGS_UPDATED',
                  'PROXY_PROTOCOL_FOR_PRIVATE_LINK_MODE_UPDATED',
                  'MONGOTUNE_WRITE_BLOCK_POLICY_ELIGIBLE',
                  'MONGOTUNE_WRITE_BLOCK_POLICY_INELIGIBLE',
                  'PREDICTIVE_AUTOSCALING_ENABLED',
                  'PREDICTIVE_AUTOSCALING_DISABLED',
                  'ADAPTIVE_SETTINGS_LOAD_SHEDDING_UPDATED',
                  'SHADOW_CLUSTER_CREATE_EXPOSURE',
                  'SHADOW_CLUSTER_DELETE_EXPOSURE',
                  'SHADOW_CLUSTER_RECORDING_STATUS_UPDATE',
                  'SHADOW_CLUSTER_REPLAY_STATUS_UPDATE',
                  'NODE_HIDDEN_BY_ADMIN',
                  'NODE_UNHIDDEN_BY_ADMIN',
                  'DISK_WARMING_PROCESS_NODE_HIDDEN_BY_ADMIN',
                  'DISK_WARMING_PROCESS_NODE_UNHIDDEN_BY_ADMIN',
                  'DISK_WARMING_PROCESS_INSTANCE_CANCELLED_BY_ADMIN',
                  'DISK_WARMING_PROCESS_DISK_TAG_READY_BY_ADMIN',
                  'NODE_FROZEN_BY_ADMIN',
                  'NODE_UNFROZEN_BY_ADMIN',
                  'CLUSTER_CREATED_VIA_ANIS',
                  'MAINTENANCE_WAVE_ASSIGNMENT_ADDED',
                  'MAINTENANCE_WAVE_ASSIGNMENT_MODIFIED',
                  'MAINTENANCE_WAVE_ASSIGNMENT_REMOVED',
                  'CLUSTER_MONGUARD_ENABLED',
                  'CLUSTER_MONGUARD_DISABLED',
                  'CLUSTER_MONGODB_VERSION_UPDATED',
                  'VOLUME_IMPAIRED',
                  'VOLUME_IMPAIRED_RESOLVED',
                  'SQL_INTERFACE_ENABLED',
                  'SQL_INTERFACE_DISABLED',
                  'AUTO_EMBEDDING_INFERENCE_SCOPE_UPDATED',
                  'CLUSTER_OVERLOAD_PROTECTION_SIMULATION_REQUESTED',
                  'CLUSTER_OVERLOAD_PROTECTION_SIMULATION_STARTED',
                  'CLUSTER_OVERLOAD_PROTECTION_SIMULATION_FAILED_TO_START',
                  'CLUSTER_OVERLOAD_PROTECTION_SIMULATION_END_REQUESTED',
                  'CLUSTER_OVERLOAD_PROTECTION_SIMULATION_ENDED',
                ]),
                z.enum([
                  'DB_CHECK_UPDATED',
                  'CLUSTER_SAMPLED_FOR_DB_CHECK',
                  'DB_CHECK_SCHEDULED_FOR_CLUSTER',
                  'DB_CHECK_DEFERRED_FOR_CLUSTER',
                  'CLUSTER_OPTED_OUT_OF_DB_CHECK',
                ]),
                z.enum([
                  'CLUSTER_SAMPLED_FOR_DATA_VALIDATION',
                  'DATA_VALIDATION_SUBMITTED_FOR_CLUSTER',
                  'CLUSTER_OPTED_OUT_OF_DATA_VALIDATION',
                  'REPLICA_SET_SAMPLED_FOR_INTER_NODE_DATA_VALIDATION',
                  'REPLICA_SET_OPTED_OUT_OF_INTER_NODE_DATA_VALIDATION',
                  'INTER_NODE_DATA_VALIDATION_SUBMITTED_FOR_REPLICA_SET',
                ]),
                z.enum([
                  'COMPUTE_AUTO_SCALE_INITIATED',
                  'DISK_AUTO_SCALE_INITIATED',
                  'COMPUTE_AUTO_SCALE_INITIATED_BASE',
                  'COMPUTE_AUTO_SCALE_INITIATED_ANALYTICS',
                  'COMPUTE_AUTO_SCALE_SCALE_DOWN_FAIL_BASE',
                  'COMPUTE_AUTO_SCALE_SCALE_DOWN_FAIL_ANALYTICS',
                  'COMPUTE_AUTO_SCALE_DOWNSCALE_SKIPPED_FALLBACK_BASE',
                  'COMPUTE_AUTO_SCALE_DOWNSCALE_SKIPPED_FALLBACK_ANALYTICS',
                  'COMPUTE_AUTO_SCALE_MAX_INSTANCE_SIZE_FAIL_BASE',
                  'COMPUTE_AUTO_SCALE_MAX_INSTANCE_SIZE_FAIL_ANALYTICS',
                  'COMPUTE_AUTO_SCALE_OPLOG_FAIL_BASE',
                  'COMPUTE_AUTO_SCALE_OPLOG_FAIL_ANALYTICS',
                  'COMPUTE_AUTO_SCALE_CAPACITY_CONSTRAINT_FAIL_BASE',
                  'COMPUTE_AUTO_SCALE_CAPACITY_CONSTRAINT_FAIL_ANALYTICS',
                  'DISK_AUTO_SCALE_MAX_DISK_SIZE_FAIL',
                  'DISK_AUTO_SCALE_OPLOG_FAIL',
                  'CLUSTER_AUTO_SHARDING_INITIATED',
                  'CLUSTER_RESHARDING_COMPLETED',
                  'PREDICTIVE_COMPUTE_AUTO_SCALE_INITIATED_BASE',
                  'PREDICTIVE_COMPUTE_AUTO_SCALE_MAX_INSTANCE_SIZE_FAIL_BASE',
                  'PREDICTIVE_COMPUTE_AUTO_SCALE_OPLOG_FAIL_BASE',
                  'PREDICTIVE_COMPUTE_AUTO_SCALE_CAPACITY_CONSTRAINT_FAIL_BASE',
                ]),
                z.enum([
                  'MAINTENANCE_IN_ADVANCED',
                  'MAINTENANCE_AUTO_DEFERRED',
                  'MAINTENANCE_STARTED',
                  'MAINTENANCE_COMPLETED',
                  'MAINTENANCE_NO_LONGER_NEEDED',
                ]),
                z.enum([
                  'SERVERLESS_AUTO_SCALING_INITIATED',
                  'SERVERLESS_VERTICAL_SCALING_INITIATED',
                  'SERVERLESS_HORIZONTAL_SCALING_INITIATED',
                  'SERVERLESS_MTM_DRAIN_REQUESTED',
                  'SERVERLESS_MTM_DRAIN_INITIATED',
                  'SERVERLESS_MTM_DRAIN_COMPLETED',
                  'SERVERLESS_MTM_DRAIN_STOPPED',
                ]),
                z.enum([
                  'SERVERLESS_INSTANCE_CREATED',
                  'SERVERLESS_INSTANCE_READY',
                  'SERVERLESS_INSTANCE_UPDATE_SUBMITTED',
                  'SERVERLESS_INSTANCE_UPDATE_STARTED',
                  'SERVERLESS_INSTANCE_UPDATE_COMPLETED',
                  'SERVERLESS_INSTANCE_DELETE_SUBMITTED',
                  'SERVERLESS_INSTANCE_DELETED',
                  'SERVERLESS_INSTANCE_UNBLOCKED',
                ]),
                z.enum([
                  'TENANT_ENDPOINT_CREATED',
                  'TENANT_ENDPOINT_RESERVED',
                  'TENANT_ENDPOINT_RESERVATION_FAILED',
                  'TENANT_ENDPOINT_UPDATED',
                  'TENANT_ENDPOINT_INITIATING',
                  'TENANT_ENDPOINT_AVAILABLE',
                  'TENANT_ENDPOINT_FAILED',
                  'TENANT_ENDPOINT_DELETING',
                  'TENANT_ENDPOINT_DELETED',
                  'TENANT_ENDPOINT_EXPIRED',
                ]),
                z.enum([
                  'TENANT_ENDPOINT_SERVICE_DEPLOYMENT_CREATED',
                  'TENANT_ENDPOINT_SERVICE_CREATED',
                  'TENANT_ENDPOINT_SERVICE_AVAILABLE',
                  'TENANT_ENDPOINT_SERVICE_DEPLOYMENT_DELETE_REQUESTED',
                  'TENANT_ENDPOINT_SERVICE_DELETED',
                  'TENANT_ENDPOINT_SERVICE_DEPLOYMENT_DELETED',
                  'TENANT_ENDPOINT_SERVICE_DEPLOYMENT_NUM_DESIRED_ENDPOINT_SERVICES_INCREASED',
                ]),
                z.enum([
                  'NDS_X509_USER_AUTHENTICATION_CUSTOMER_CA_EXPIRATION_RESOLVED',
                  'NDS_X509_USER_AUTHENTICATION_CUSTOMER_CA_EXPIRATION_CHECK',
                  'NDS_X509_USER_AUTHENTICATION_CUSTOMER_CRL_EXPIRATION_RESOLVED',
                  'NDS_X509_USER_AUTHENTICATION_CUSTOMER_CRL_EXPIRATION_CHECK',
                  'NDS_X509_USER_AUTHENTICATION_MANAGED_USER_CERTS_EXPIRATION_RESOLVED',
                  'NDS_X509_USER_AUTHENTICATION_MANAGED_USER_CERTS_EXPIRATION_CHECK',
                ]),
                z.enum([
                  'ONLINE_ARCHIVE_INSUFFICIENT_INDEXES_CHECK',
                  'ONLINE_ARCHIVE_INSUFFICIENT_INDEXES_RESOLVED',
                  'ONLINE_ARCHIVE_UP_TO_DATE',
                  'ONLINE_ARCHIVE_DATA_EXPIRATION_RESOLVED',
                  'ONLINE_ARCHIVE_MAX_CONSECUTIVE_OFFLOAD_WINDOWS_CHECK',
                ]),
                z.enum([
                  'PRIVATE_ENDPOINT_CONNECTION_STRING_AVAILABLE',
                  'PRIVATE_ENDPOINT_CONNECTION_STRING_CREATED',
                  'PRIVATE_ENDPOINT_CONNECTION_STRING_DELETED',
                  'PRIVATE_ENDPOINT_CONNECTION_STRING_MISCONFIGURED',
                  'PRIVATE_ENDPOINT_CONNECTION_STRING_OPT_IN',
                  'PRIVATE_ENDPOINT_CONNECTION_STRING_OPT_OUT',
                  'PRIVATE_ENDPOINT_CONNECTION_STRING_UPDATED',
                ]),
                z.enum([
                  'CROSS_REGION_SUPPORTED_REGION_MODIFIED',
                  'ENDPOINT_SERVICE_CREATED',
                  'ENDPOINT_SERVICE_CREATION_RETRIED',
                  'ENDPOINT_SERVICE_DELETED',
                  'INTERFACE_ENDPOINT_CREATED',
                  'INTERFACE_ENDPOINT_DELETED',
                  'INTERFACE_ENDPOINT_PATCHED',
                  'INTERFACE_ENDPOINT_RETRIED',
                ]),
                z.literal('PROACTIVE_OPERATION_EVENT_LOGGED'),
                z.enum([
                  'PRIMARY_ELECTED',
                  'REPLICATION_OPLOG_WINDOW_HEALTHY',
                  'REPLICATION_OPLOG_WINDOW_RUNNING_OUT',
                  'ONE_PRIMARY',
                  'NO_PRIMARY',
                  'TOO_MANY_ELECTIONS',
                  'TOO_FEW_HEALTHY_MEMBERS',
                  'TOO_MANY_UNHEALTHY_MEMBERS',
                ]),
                z.enum([
                  'SEARCH_DEPLOYMENT_CREATED',
                  'SEARCH_DEPLOYMENT_UPDATED',
                  'SEARCH_DEPLOYMENT_DELETED',
                ]),
                z.enum([
                  'SERVERLESS_DEPLOYMENT_CREATED',
                  'SERVERLESS_DEPLOYMENT_DELETED',
                  'SERVERLESS_DEPLOYMENT_UPDATED',
                  'SERVERLESS_DEPLOYMENT_INSTANCE_REPLACED',
                  'SERVERLESS_DEPLOYMENT_INSTANCE_REBOOTED',
                  'SERVERLESS_DEPLOYMENT_ENDPOINT_SERVICE_LINKED',
                  'SERVERLESS_DEPLOYMENT_ENDPOINT_SERVICE_UNLINKED',
                  'SERVERLESS_DEPLOYMENT_ENVOY_INSTANCE_UIS_KEYS_ROTATED',
                ]),
                z.enum([
                  'INSIDE_SERVERLESS_METRIC_THRESHOLD',
                  'OUTSIDE_SERVERLESS_METRIC_THRESHOLD',
                ]),
                z.enum(['INSIDE_FLEX_METRIC_THRESHOLD', 'OUTSIDE_FLEX_METRIC_THRESHOLD']),
                z.literal('SETUP_SERVERLESS_INITIATED'),
                z.literal('MAX_PROCESSOR_COUNT_REACHED'),
                z.enum([
                  'STREAM_PROCESSOR_STATE_IS_FAILED',
                  'STREAM_PROCESSOR_STARTED',
                  'STREAM_PROCESSOR_AUTOSCALE_INITIATED',
                  'STREAM_PROCESSOR_CREATED',
                  'STREAM_PROCESSOR_STOPPED',
                  'STREAM_PROCESSOR_DROPPED',
                  'STREAM_PROCESSOR_MODIFIED',
                  'INSIDE_STREAM_PROCESSOR_METRIC_THRESHOLD',
                  'OUTSIDE_STREAM_PROCESSOR_METRIC_THRESHOLD',
                ]),
                z.literal('CASE_CREATED'),
                z.enum(['SUPPORT_EMAILS_SENT_SUCCESSFULLY', 'SUPPORT_EMAILS_SENT_FAILURE']),
                z.enum(['TEAM_ADDED_TO_GROUP', 'TEAM_REMOVED_FROM_GROUP', 'TEAM_ROLES_MODIFIED']),
                z.enum([
                  'TENANT_SNAPSHOT_STARTED_AUDIT',
                  'TENANT_SNAPSHOT_COMPLETED_AUDIT',
                  'TENANT_SNAPSHOT_DELETED_AUDIT',
                  'TENANT_RESTORE_REQUESTED_AUDIT',
                  'TENANT_RESTORE_COMPLETED_AUDIT',
                  'TENANT_SNAPSHOT_DOWNLOAD_REQUESTED_AUDIT',
                  'M0_BACKUP_SUBSCRIPTION_ENABLED',
                  'M0_BACKUP_SUBSCRIPTION_CANCELLED',
                  'M0_BACKUP_SUBSCRIPTION_PAUSED',
                  'M0_BACKUP_SUBSCRIPTION_RESUMED',
                ]),
                z.enum([
                  'JOINED_GROUP',
                  'REMOVED_FROM_GROUP',
                  'INVITED_TO_GROUP',
                  'REQUESTED_TO_JOIN_GROUP',
                  'GROUP_INVITATION_DELETED',
                  'USER_ROLES_CHANGED_AUDIT',
                  'JOIN_GROUP_REQUEST_DENIED_AUDIT',
                  'JOIN_GROUP_REQUEST_APPROVED_AUDIT',
                ]),
                z.enum([
                  'CLUSTER_FCV_FIXED',
                  'CLUSTER_FCV_UNFIXED',
                  'CLUSTER_FCV_EXPIRATION_DATE_UPDATED',
                  'CLUSTER_FCV_DOWNGRADED',
                  'CLUSTER_BINARY_VERSION_DOWNGRADED',
                  'CLUSTER_BINARY_VERSION_UPGRADED',
                  'CLUSTER_OS_FIXED',
                  'CLUSTER_OS_UNFIXED',
                ]),
                z.enum(['TAGS_MODIFIED', 'CLUSTER_TAGS_MODIFIED', 'GROUP_TAGS_MODIFIED']),
                z.literal('EMPLOYEE_DOWNLOADED_CLUSTER_LOGS'),
                z.enum([
                  'CHARTS_API_SUCCESS',
                  'CHARTS_API_FAILURE',
                  'CHARTS_DASHBOARD_EXPORTED',
                  'CHARTS_DASHBOARD_EXPORT_FAILED',
                  'CHARTS_DASHBOARD_IMPORTED',
                  'CHARTS_DASHBOARD_IMPORT_FAILED',
                ]),
                z.literal('RESOURCE_POLICY_VIOLATED'),
                z.enum(['QUERY_SHAPE_BLOCKED', 'QUERY_SHAPE_UNBLOCKED']),
                z.enum([
                  'SHARD_KEY_ANALYSIS_STARTED',
                  'SHARD_KEY_ANALYSIS_FINISHED',
                  'QUERY_SAMPLING_STARTED',
                  'QUERY_SAMPLING_STOPPED',
                ]),
                z.enum([
                  'AI_MODELS_APIS_API_KEY_CREATED',
                  'AI_MODELS_APIS_API_KEY_DELETED',
                  'AI_MODELS_APIS_API_KEY_UPDATED',
                  'AI_MODELS_APIS_RATE_LIMIT_UPDATED',
                  'AI_MODELS_APIS_RATE_LIMIT_RESET',
                  'AI_MODELS_APIS_RATE_LIMIT_ADMIN_OVERRIDE',
                ]),
                z.enum([
                  'ENCRYPTION_KEY_TRANSITION_STARTED',
                  'ENCRYPTION_KEY_TRANSITION_COMPLETED',
                ]),
                z.literal('PROACTIVE_REMEDIATION_NEEDED'),
                z.enum([
                  'STREAMS_PRIVATE_LINK_ENDPOINT_UNUSED_FIRST_WARNING',
                  'STREAMS_PRIVATE_LINK_ENDPOINT_UNUSED_SECOND_WARNING',
                  'STREAMS_PRIVATE_LINK_ENDPOINT_UNUSED_DELETED',
                ]),
                z.enum([
                  'SEARCH_AUTO_MIGRATION_ADVISORY',
                  'SEARCH_AUTO_MIGRATION_STARTED',
                  'SEARCH_AUTO_MIGRATION_FAILED',
                ]),
              ]),
            ),
          )
          .exactOptional(),
        includeRaw: z.stringbool().default(false).exactOptional(),
        maxDate: z.iso
          .datetime({ offset: true })
          .meta({
            externalDocs: {
              description: 'ISO 8601',
              url: 'https://en.wikipedia.org/wiki/ISO_8601',
            },
          })
          .exactOptional(),
        minDate: z.iso
          .datetime({ offset: true })
          .meta({
            externalDocs: {
              description: 'ISO 8601',
              url: 'https://en.wikipedia.org/wiki/ISO_8601',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/events/:eventId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        eventId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        includeRaw: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/flexClusters',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/flexClusters',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', FlexClusterDescriptionCreate20241113Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/flexClusters/:name',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        name: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/flexClusters/:name',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        name: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/flexClusters/:name',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        name: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', FlexClusterDescriptionUpdate20241113Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/flexClusters/:name/backup/download',
    sValidator(
      'param',
      z.object({
        name: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', FlexBackupSnapshotDownloadCreate20241113Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/flexClusters/:name/backup/restoreJobs',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        name: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/flexClusters/:name/backup/restoreJobs',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        name: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', FlexBackupRestoreJobCreate20241113Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/flexClusters/:name/backup/restoreJobs/:restoreJobId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        name: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        restoreJobId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/flexClusters/:name/backup/snapshots',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        name: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/flexClusters/:name/backup/snapshots/:snapshotId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        name: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/flexClusters:tenantUpgrade',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', AtlasTenantClusterUpgradeRequest20240805Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/hosts/:processId/fts/metrics',
    sValidator(
      'param',
      z.object({
        processId: z
          .string()
          .regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
          )
          .meta({ examples: ['my.host.name.com:27017'] }),
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/hosts/:processId/fts/metrics/indexes/:databaseName/:collectionName/:indexName/measurements',
    sValidator(
      'param',
      z.object({
        processId: z
          .string()
          .regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
          )
          .meta({ examples: ['my.host.name.com:27017'] }),
        indexName: z.string().meta({ examples: ['myindex'] }),
        databaseName: z.string().meta({ examples: ['mydb'] }),
        collectionName: z.string().meta({ examples: ['mycoll'] }),
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        granularity: z.string().meta({ examples: ['PT1M'] }),
        period: z
          .string()
          .meta({ examples: ['PT10H'] })
          .exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        envelope: z.stringbool().default(false).exactOptional(),
        metrics: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .max(10)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              'List that contains the measurements that MongoDB Atlas reports for the associated data series.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/hosts/:processId/fts/metrics/indexes/:databaseName/:collectionName/measurements',
    sValidator(
      'param',
      z.object({
        processId: z
          .string()
          .regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
          )
          .meta({ examples: ['my.host.name.com:27017'] }),
        databaseName: z.string().meta({ examples: ['mydb'] }),
        collectionName: z.string().meta({ examples: ['mycoll'] }),
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        granularity: z.string().meta({ examples: ['PT1M'] }),
        period: z
          .string()
          .meta({ examples: ['PT10H'] })
          .exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        envelope: z.stringbool().default(false).exactOptional(),
        metrics: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .max(10)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              'List that contains the measurements that MongoDB Atlas reports for the associated data series.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/hosts/:processId/fts/metrics/measurements',
    sValidator(
      'param',
      z.object({
        processId: z
          .string()
          .regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
          )
          .meta({ examples: ['my.host.name.com:27017'] }),
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        granularity: z.string().meta({ examples: ['PT1M'] }),
        period: z
          .string()
          .meta({ examples: ['PT10H'] })
          .exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        envelope: z.stringbool().default(false).exactOptional(),
        metrics: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .max(10)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              "List that contains the metrics that you want MongoDB Atlas to report for the associated data series. If you don't set this parameter, this resource returns all hardware and status metrics for the associated data series.",
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/integrations',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/integrations/:integrationType',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        integrationType: z.enum([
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
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/atlas/v2/groups/:groupId/integrations/:integrationType',
    sValidator(
      'param',
      z.object({
        integrationType: z.enum([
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
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', ThirdPartyIntegrationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/integrations/:integrationType',
    sValidator(
      'param',
      z.object({
        integrationType: z.enum([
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
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', ThirdPartyIntegrationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/integrations/:integrationType',
    sValidator(
      'param',
      z.object({
        integrationType: z.enum([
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
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/invites',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        username: z.email().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/invites',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        envelope: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', GroupInvitationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/invites',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', GroupInvitationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/invites/:invitationId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        invitationId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/invites/:invitationId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        invitationId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/invites/:invitationId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        invitationId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    sValidator('json', GroupInvitationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/ipAddresses',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/limits',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/limits/:limitName',
    sValidator(
      'param',
      z.object({
        limitName: z.enum([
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
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/limits/:limitName',
    sValidator(
      'param',
      z.object({
        limitName: z.enum([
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
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/limits/:limitName',
    sValidator(
      'param',
      z.object({
        limitName: z.enum([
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
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', DataFederationLimitSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/liveMigrations',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', LiveMigrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/liveMigrations/:liveMigrationId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        liveMigrationId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['6296fb4c7c7aa997cf94e9a8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/atlas/v2/groups/:groupId/liveMigrations/:liveMigrationId/cutover',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        liveMigrationId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['6296fb4c7c7aa997cf94e9a8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/liveMigrations/validate',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', LiveMigrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/liveMigrations/validate/:validationId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        validationId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['507f1f77bcf86cd799439011'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/logIntegrations',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        integrationType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/logIntegrations',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', LogIntegrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/logIntegrations/:id',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        id: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/atlas/v2/groups/:groupId/logIntegrations/:id',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        id: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', LogIntegrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/logIntegrations/:id',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        id: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/maintenanceWindow',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/maintenanceWindow',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/maintenanceWindow',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    sValidator('json', GroupMaintenanceWindowSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/maintenanceWindow/autoDefer',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/maintenanceWindow/defer',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/managedSlowMs',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/managedSlowMs/disable',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/managedSlowMs/enable',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/mcpConfigs',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/mcpConfigs',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator('json', CreateGroupMcpConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/mcpConfigs/:mcpConfigId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        mcpConfigId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .meta({ examples: ['b9254bc4-d6cc-4325-abf4-fb9d2a9de00a'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/mcpConfigs/:mcpConfigId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        mcpConfigId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .meta({ examples: ['b9254bc4-d6cc-4325-abf4-fb9d2a9de00a'] }),
      }),
    ),
    sValidator('query', z.object({ cascading: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/mcpConfigs/:mcpConfigId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        mcpConfigId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .meta({ examples: ['b9254bc4-d6cc-4325-abf4-fb9d2a9de00a'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', GroupMcpConfigUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/mcpConfigs/:mcpConfigId/secrets',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        mcpConfigId: z
          .string()
          .regex(/^[a-fA-F0-9]{24}$/)
          .meta({ examples: ['32b6e34b3d91647adeabc012'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/mcpConfigs/:mcpConfigId/secrets',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        mcpConfigId: z
          .string()
          .regex(/^[a-fA-F0-9]{24}$/)
          .meta({ examples: ['32b6e34b3d91647adeabc012'] }),
      }),
    ),
    sValidator('json', ServiceAccountSecretRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/mcpConfigs/:mcpConfigId/secrets/:secretId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        mcpConfigId: z
          .string()
          .regex(/^[a-fA-F0-9]{24}$/)
          .meta({ examples: ['32b6e34b3d91647adeabc012'] }),
        secretId: z
          .string()
          .regex(/^[a-fA-F0-9]{24}$/)
          .meta({ examples: ['32b6e34b3d91647adeabc013'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/mcpConfigs/:mcpConfigId/secrets/:secretId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        mcpConfigId: z
          .string()
          .regex(/^[a-fA-F0-9]{24}$/)
          .meta({ examples: ['32b6e34b3d91647adeabc012'] }),
        secretId: z
          .string()
          .regex(/^[a-fA-F0-9]{24}$/)
          .meta({ examples: ['32b6e34b3d91647adeabc013'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/metricIntegrations',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        integrationType: z.string().exactOptional(),
        providerType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/metricIntegrations',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', MetricIntegrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/metricIntegrations/:metricIntegrationId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        metricIntegrationId: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/atlas/v2/groups/:groupId/metricIntegrations/:metricIntegrationId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        metricIntegrationId: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', MetricIntegrationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/metricIntegrations/:metricIntegrationId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        metricIntegrationId: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/mongoDBVersions',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        cloudProvider: z.enum(['AWS', 'AZURE', 'GCP', 'TENANT']).exactOptional(),
        instanceSize: z
          .string()
          .meta({ examples: ['M10'] })
          .exactOptional(),
        defaultStatus: z.literal('DEFAULT').exactOptional(),
        itemsPerPage: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .default(100n)
          .meta({ examples: [100] })
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/mongosTopologies',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/mongosTopologies',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', MongosTopologyCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/mongosTopologies/:clusterName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/mongosTopologies/:clusterName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/mongosTopologies/:clusterName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', MongosTopologyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/peers',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        providerName: z.enum(['AWS', 'AZURE', 'GCP']).default('AWS').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/peers',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BaseNetworkPeeringConnectionSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/peers/:peerId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        peerId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/peers/:peerId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        peerId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/peers/:peerId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        peerId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BaseNetworkPeeringConnectionSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/:cloudProvider/endpointService',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        cloudProvider: z.enum(['AWS', 'AZURE', 'GCP']).default('AWS'),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/:cloudProvider/endpointService/:endpointServiceId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        cloudProvider: z.enum(['AWS', 'AZURE', 'GCP']).default('AWS'),
        endpointServiceId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/:cloudProvider/endpointService/:endpointServiceId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        cloudProvider: z.enum(['AWS', 'AZURE', 'GCP']).default('AWS'),
        endpointServiceId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/:cloudProvider/endpointService/:endpointServiceId/endpoint',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        cloudProvider: z.enum(['AWS', 'AZURE', 'GCP']).default('AWS'),
        endpointServiceId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', CreateEndpointRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/:cloudProvider/endpointService/:endpointServiceId/endpoint/:endpointId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        cloudProvider: z.enum(['AWS', 'AZURE', 'GCP']).default('AWS'),
        endpointId: z
          .string()
          .regex(
            /^vpce-[0-9a-f]{17}|^%2[fF]subscriptions%2[fF][0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}%2[fF]resource[gG]roups%2[fF]([-\w._()]+)%2[fF]providers%2[fF]Microsoft\.Network%2[fF]privateEndpoints%2[fF]([-\w._()]+)/,
          ),
        endpointServiceId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/:cloudProvider/endpointService/:endpointServiceId/endpoint/:endpointId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        cloudProvider: z.enum(['AWS', 'AZURE', 'GCP']).default('AWS'),
        endpointId: z
          .string()
          .regex(
            /^vpce-[0-9a-f]{17}|^%2[fF]subscriptions%2[fF][0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}%2[fF]resource[gG]roups%2[fF]([-\w._()]+)%2[fF]providers%2[fF]Microsoft\.Network%2[fF]privateEndpoints%2[fF]([-\w._()]+)/,
          ),
        endpointServiceId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/endpointService',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', CloudProviderEndpointServiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/endpointService/:endpointServiceId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        endpointServiceId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', ApiAtlasModifyEndpointServiceRequestViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/regionalMode',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/regionalMode',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', ProjectSettingItemViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/serverless/instance/:instanceName/endpoint',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        instanceName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/serverless/instance/:instanceName/endpoint',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        instanceName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    sValidator('json', ServerlessTenantCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/serverless/instance/:instanceName/endpoint/:endpointId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        instanceName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        endpointId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/serverless/instance/:instanceName/endpoint/:endpointId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        instanceName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        endpointId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/serverless/instance/:instanceName/endpoint/:endpointId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        instanceName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        endpointId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    sValidator('json', ServerlessTenantEndpointUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/privateIpMode',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/privateIpMode',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', PrivateIPModeViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/privateNetworkSettings/endpointIds',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/privateNetworkSettings/endpointIds',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', PrivateNetworkEndpointIdEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/privateNetworkSettings/endpointIds/:endpointId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        endpointId: z.string().regex(/^vpce-[0-9a-f]{17}$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/privateNetworkSettings/endpointIds/:endpointId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        endpointId: z.string().regex(/^vpce-[0-9a-f]{17}$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        processId: z
          .string()
          .regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
          )
          .meta({ examples: ['mongodb.example.com:27017'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/:databaseName/:collectionName/collStats/measurements',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        processId: z
          .string()
          .regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
          )
          .meta({ examples: ['my.host.name.com:27017'] }),
        databaseName: z.string().meta({ examples: ['mydb'] }),
        collectionName: z.string().meta({ examples: ['mycoll'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        metrics: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z
                  .enum([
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
                  ])
                  .meta({ description: 'Metric requested for the given process' }),
              )
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        period: z
          .string()
          .meta({ examples: ['PT10H'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/collStats/namespaces',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        processId: z
          .string()
          .regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
          )
          .meta({ examples: ['my.host.name.com:27017'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        period: z
          .string()
          .meta({ examples: ['PT10H'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/databases',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        processId: z
          .string()
          .regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
          )
          .meta({ examples: ['mongodb.example.com:27017'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/databases/:databaseName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        databaseName: z.string(),
        processId: z
          .string()
          .regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
          )
          .meta({ examples: ['mongodb.example.com:27017'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/databases/:databaseName/measurements',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        databaseName: z.string(),
        processId: z
          .string()
          .regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
          )
          .meta({ examples: ['mongodb.example.com:27017'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        m: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z
                  .enum([
                    'DATABASE_AVERAGE_OBJECT_SIZE',
                    'DATABASE_COLLECTION_COUNT',
                    'DATABASE_DATA_SIZE',
                    'DATABASE_STORAGE_SIZE',
                    'DATABASE_INDEX_SIZE',
                    'DATABASE_INDEX_COUNT',
                    'DATABASE_EXTENT_COUNT',
                    'DATABASE_OBJECT_COUNT',
                    'DATABASE_VIEW_COUNT',
                  ])
                  .meta({ description: 'One measurement requested for this MongoDB process.' }),
              )
              .min(1)
              .max(10)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        granularity: z.string().meta({ examples: ['PT1M'] }),
        period: z
          .string()
          .meta({ examples: ['PT10H'] })
          .exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/disks',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        processId: z
          .string()
          .regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
          )
          .meta({ examples: ['mongodb.example.com:27017'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/disks/:partitionName',
    sValidator(
      'param',
      z.object({
        partitionName: z.string(),
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        processId: z
          .string()
          .regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
          )
          .meta({ examples: ['mongodb.example.com:27017'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/disks/:partitionName/measurements',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        partitionName: z.string(),
        processId: z
          .string()
          .regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
          )
          .meta({ examples: ['mongodb.example.com:27017'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        m: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z
                  .enum([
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
                  ])
                  .meta({ description: 'One measurement requested for this MongoDB process.' }),
              )
              .min(1)
              .max(10)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        granularity: z.string().meta({ examples: ['PT1M'] }),
        period: z
          .string()
          .meta({ examples: ['PT10H'] })
          .exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/measurements',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        processId: z
          .string()
          .regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
          )
          .meta({ examples: ['mongodb.example.com:27017'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        m: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z
                  .enum([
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
                  ])
                  .meta({ description: 'One measurement requested for this MongoDB process.' }),
              )
              .min(1)
              .max(10)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        period: z
          .string()
          .meta({ examples: ['PT10H'] })
          .exactOptional(),
        granularity: z.string().meta({ examples: ['PT1M'] }),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/performanceAdvisor/namespaces',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        processId: z
          .string()
          .regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
          ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        duration: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        since: z.coerce.bigint().pipe(z.int64().min(1199145600000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/performanceAdvisor/slowQueryLogs',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        processId: z
          .string()
          .regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
          ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        duration: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        namespaces: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        nLogs: z.coerce
          .bigint()
          .pipe(z.int64().min(0n).max(20000n))
          .default(20000n)
          .exactOptional(),
        since: z.coerce.bigint().pipe(z.int64().min(1199145600000n)).exactOptional(),
        includeMetrics: z.stringbool().default(false).exactOptional(),
        includeReplicaState: z.stringbool().default(false).exactOptional(),
        includeOpType: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/performanceAdvisor/suggestedIndexes',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        processId: z
          .string()
          .regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
          ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        duration: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        namespaces: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        nExamples: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
        nIndexes: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        since: z.coerce.bigint().pipe(z.int64().min(1199145600000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/pushBasedLogExport',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/pushBasedLogExport',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', CreatePushBasedLogExportProjectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/pushBasedLogExport',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/pushBasedLogExport',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', PushBasedLogExportProjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/sampleDatasetLoad/:name',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        name: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/sampleDatasetLoad/:sampleDatasetId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        sampleDatasetId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/sandbox/:sandboxConfigId:generateClusterDescription',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        sandboxConfigId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['507f1f77bcf86cd799439011'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/serverless',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/serverless/:clusterName/performanceAdvisor/autoIndexing',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/serverless/:clusterName/performanceAdvisor/autoIndexing',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        enable: z.stringbool(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/serverless/:name',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        name: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/serviceAccounts',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        envelope: z.stringbool().default(false).exactOptional(),
        includeSystemManaged: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/serviceAccounts',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', GroupServiceAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/serviceAccounts/:clientId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clientId: z
          .string()
          .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
          .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/serviceAccounts/:clientId',
    sValidator(
      'param',
      z.object({
        clientId: z
          .string()
          .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
          .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/serviceAccounts/:clientId',
    sValidator(
      'param',
      z.object({
        clientId: z
          .string()
          .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
          .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', GroupServiceAccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/serviceAccounts/:clientId/accessList',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clientId: z
          .string()
          .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
          .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/serviceAccounts/:clientId/accessList',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clientId: z
          .string()
          .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
          .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', z.array(ServiceAccountIPAccessListEntrySchema).max(200)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/serviceAccounts/:clientId/accessList/:ipAddress',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clientId: z
          .string()
          .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
          .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ipAddress: z
          .string()
          .regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})?$/,
          )
          .meta({ examples: ['192.0.2.0%2F24'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/serviceAccounts/:clientId/secrets',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clientId: z
          .string()
          .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
          .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', ServiceAccountSecretRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/serviceAccounts/:clientId/secrets/:secretId',
    sValidator(
      'param',
      z.object({
        clientId: z
          .string()
          .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
          .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        secretId: z.string(),
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/serviceAccounts/:clientId:invite',
    sValidator(
      'param',
      z.object({
        clientId: z
          .string()
          .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
          .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', GroupServiceAccountRoleAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/settings',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/settings',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', GroupSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/standbyLinks',
    sValidator('param', z.object({ groupId: z.string().regex(/^[a-fA-F0-9]{24}$/) })),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/standbyLinks',
    sValidator('param', z.object({ groupId: z.string().regex(/^[a-fA-F0-9]{24}$/) })),
    sValidator('query', z.object({ envelope: z.stringbool().exactOptional() })),
    sValidator('json', ApiStandbyLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/standbyLinks/:standbyLinkId',
    sValidator(
      'param',
      z.object({
        groupId: z.string().regex(/^[a-fA-F0-9]{24}$/),
        standbyLinkId: z.string().regex(/^[a-fA-F0-9]{24}$/),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/standbyLinks/:standbyLinkId',
    sValidator(
      'param',
      z.object({
        groupId: z.string().regex(/^[a-fA-F0-9]{24}$/),
        standbyLinkId: z.string().regex(/^[a-fA-F0-9]{24}$/),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/standbyLinks/:standbyLinkId/failovers',
    sValidator(
      'param',
      z.object({
        groupId: z.string().regex(/^[a-fA-F0-9]{24}$/),
        standbyLinkId: z.string().regex(/^[a-fA-F0-9]{24}$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/standbyLinks/:standbyLinkId/failovers',
    sValidator(
      'param',
      z.object({
        groupId: z.string().regex(/^[a-fA-F0-9]{24}$/),
        standbyLinkId: z.string().regex(/^[a-fA-F0-9]{24}$/),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().exactOptional() })),
    sValidator('json', ApiStandbyLinkFailoverRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/standbyLinks/:standbyLinkId/failovers/:failoverId',
    sValidator(
      'param',
      z.object({
        groupId: z.string().regex(/^[a-fA-F0-9]{24}$/),
        standbyLinkId: z.string().regex(/^[a-fA-F0-9]{24}$/),
        failoverId: z.string().regex(/^[a-fA-F0-9]{24}$/),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/standbyLinks/:standbyLinkId:inspectFailoverReadiness',
    sValidator(
      'param',
      z.object({
        groupId: z.string().regex(/^[a-fA-F0-9]{24}$/),
        standbyLinkId: z.string().regex(/^[a-fA-F0-9]{24}$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streams',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', StreamsTenantSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeConnections: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', StreamsTenantUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/auditLogs',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        endDate: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1636481348] })
          .exactOptional(),
        startDate: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1636466948] })
          .exactOptional(),
        spName: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', StreamsConnectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections/:connectionName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
        connectionName: z.string(),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections/:connectionName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
        connectionName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections/:connectionName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
        connectionName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', StreamsConnectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections/:connectionName/failoverConnections',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
        connectionName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections/:connectionName/failoverConnections',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
        connectionName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', StreamsFailoverConnectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections/:connectionName/failoverConnections/:failoverConnectionId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
        connectionName: z.string(),
        failoverConnectionId: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections/:connectionName/failoverConnections/:failoverConnectionId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
        connectionName: z.string(),
        failoverConnectionId: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections/:connectionName/failoverConnections/:failoverConnectionId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
        connectionName: z.string(),
        failoverConnectionId: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', StreamsFailoverConnectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/processor',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', StreamsProcessorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/processor/:processorName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
        processorName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/processor/:processorName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
        processorName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/processor/:processorName',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
        processorName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', StreamsModifyStreamProcessorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/processor/:processorName:start',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
        processorName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/processor/:processorName:startWith',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
        processorName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', StreamsStartStreamProcessorWithSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/processor/:processorName:stop',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
        processorName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/processors',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName:downloadOperationalLogs',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        endDate: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1636481348] })
          .exactOptional(),
        startDate: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1636466948] })
          .exactOptional(),
        spName: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/accountDetails',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        cloudProvider: z.string(),
        regionName: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/activeVpcPeeringConnections',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/privateLinkConnections',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streams/privateLinkConnections',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', StreamsPrivateLinkConnectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/privateLinkConnections/:connectionId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        connectionId: z.string(),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/streams/privateLinkConnections/:connectionId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        connectionId: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/streams/privateLinkConnections/:connectionId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        connectionId: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', StreamsPrivateLinkConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/vpcPeeringConnections',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        requesterAccountId: z.string(),
        envelope: z.stringbool().default(false).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/streams/vpcPeeringConnections/:id',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        id: z.string(),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streams/vpcPeeringConnections/:id:accept',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        id: z.string(),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    sValidator('json', VPCPeeringActionChallengeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streams/vpcPeeringConnections/:id:reject',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        id: z.string(),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streams:withSampleConnections',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', TenantWithSampleConnectionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streamsWorkspacePrivateEndpoints',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streamsWorkspacePrivateEndpoints',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', StreamsWorkspacePrivateEndpointRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streamsWorkspacePrivateEndpoints/:endpointId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        endpointId: z
          .string()
          .regex(/^vpce-[a-z0-9]{17}$/)
          .meta({ examples: ['vpce-0abc123def4567890'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/streamsWorkspacePrivateEndpoints/:endpointId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        endpointId: z
          .string()
          .regex(/^vpce-[a-z0-9]{17}$/)
          .meta({ examples: ['vpce-0abc123def4567890'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/teams',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/teams',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', z.array(TeamRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/teams/:teamId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        teamId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/teams/:teamId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        teamId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/teams/:teamId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        teamId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', TeamRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/userSecurity',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/userSecurity',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', UserSecuritySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/userSecurity/customerX509',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/userSecurity/ldap/userToDNMapping',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/userSecurity/ldap/verify',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', LDAPVerifyConnectivityJobRequestParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/userSecurity/ldap/verify/:requestId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        requestId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/users',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        flattenTeams: z.stringbool().default(false).exactOptional(),
        includeOrgUsers: z.stringbool().default(false).exactOptional(),
        orgMembershipStatus: z
          .string()
          .meta({ examples: ['ACTIVE'] })
          .exactOptional(),
        orgMembershipStatuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['PENDING', 'ACTIVE', 'INVITATION_EXPIRED', 'INVITATION_REJECTED']))
              .max(4),
          )
          .exactOptional(),
        username: z.email().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/users',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', GroupUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/users/:userId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        userId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        orgMembershipStatuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['PENDING', 'ACTIVE', 'INVITATION_EXPIRED', 'INVITATION_REJECTED']))
              .max(4),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/users/:userId',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        userId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/atlas/v2/groups/:groupId/users/:userId/roles',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        userId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        envelope: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', UpdateGroupRolesForUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/users/:userId:addRole',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        userId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', AddOrRemoveGroupRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/users/:userId:removeRole',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        userId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', AddOrRemoveGroupRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId:migrate',
    sValidator(
      'param',
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    sValidator('json', GroupMigrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/byName/:groupName',
    sValidator('param', z.object({ groupName: z.string().min(1).max(64) })),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs',
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs',
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', CreateOrganizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', AtlasOrganizationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/activityFeed',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        eventType: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.union([
                  z.enum(['ALERT_ACKNOWLEDGED_AUDIT', 'ALERT_UNACKNOWLEDGED_AUDIT']),
                  z.enum([
                    'ALERT_CONFIG_DISABLED_AUDIT',
                    'ALERT_CONFIG_ENABLED_AUDIT',
                    'ALERT_CONFIG_ADDED_AUDIT',
                    'ALERT_CONFIG_DELETED_AUDIT',
                    'ALERT_CONFIG_CHANGED_AUDIT',
                  ]),
                  z.enum([
                    'API_KEY_CREATED',
                    'API_KEY_DELETED',
                    'API_KEY_ACCESS_LIST_ENTRY_ADDED',
                    'API_KEY_ACCESS_LIST_ENTRY_DELETED',
                    'API_KEY_ROLES_CHANGED',
                    'API_KEY_DESCRIPTION_CHANGED',
                    'API_KEY_ADDED_TO_GROUP',
                    'API_KEY_REMOVED_FROM_GROUP',
                    'API_KEY_UI_IP_ACCESS_LIST_INHERITANCE_ENABLED',
                    'API_KEY_UI_IP_ACCESS_LIST_INHERITANCE_DISABLED',
                  ]),
                  z.enum([
                    'SERVICE_ACCOUNT_CREATED',
                    'SERVICE_ACCOUNT_DELETED',
                    'SERVICE_ACCOUNT_ROLES_CHANGED',
                    'SERVICE_ACCOUNT_DETAILS_CHANGED',
                    'SERVICE_ACCOUNT_ADDED_TO_GROUP',
                    'SERVICE_ACCOUNT_REMOVED_FROM_GROUP',
                    'SERVICE_ACCOUNT_ACCESS_LIST_ENTRY_ADDED',
                    'SERVICE_ACCOUNT_ACCESS_LIST_ENTRY_DELETED',
                    'SERVICE_ACCOUNT_SECRET_ADDED',
                    'SERVICE_ACCOUNT_SECRET_DELETED',
                    'SERVICE_ACCOUNT_UI_IP_ACCESS_LIST_INHERITANCE_ENABLED',
                    'SERVICE_ACCOUNT_UI_IP_ACCESS_LIST_INHERITANCE_DISABLED',
                  ]),
                  z.enum([
                    'AWS_PAYMENT_PAID',
                    'CHARGE_SUCCEEDED',
                    'CHARGE_FAILED',
                    'CHARGE_PROCESSING',
                    'CHARGE_PENDING_REVERSAL',
                    'BRAINTREE_CHARGE_FAILED',
                    'INVOICE_CLOSED',
                    'CHECK_PAYMENT_RECEIVED',
                    'WIRE_TRANSFER_PAYMENT_RECEIVED',
                    'DISCOUNT_APPLIED',
                    'CREDIT_ISSUED',
                    'CREDIT_PULLED_FWD',
                    'CREDIT_END_DATE_MODIFIED',
                    'PROMO_CODE_APPLIED',
                    'PAYMENT_METHOD_DEACTIVATED',
                    'PAYMENT_FORGIVEN',
                    'REFUND_ISSUED',
                    'ACCOUNT_DOWNGRADED',
                    'ACCOUNT_UPGRADED',
                    'ACCOUNT_MODIFIED',
                    'SUPPORT_PLAN_ACTIVATED',
                    'SUPPORT_PLAN_CANCELLED',
                    'SUPPORT_PLAN_CANCELLATION_SCHEDULED',
                    'INITIATE_SALESFORCE_SERVICE_CLOUD_SYNC',
                    'INVOICE_ADDRESS_CHANGED',
                    'INVOICE_ADDRESS_ADDED',
                    'PREPAID_PLAN_ACTIVATED',
                    'ELASTIC_INVOICING_MODE_ACTIVATED',
                    'ELASTIC_INVOICING_MODE_DEACTIVATED',
                    'TERMINATE_PAID_SERVICES',
                    'BILLING_EMAIL_ADDRESS_ADDED',
                    'BILLING_EMAIL_ADDRESS_CHANGED',
                    'BILLING_EMAIL_ADDRESS_REMOVED',
                    'AWS_BILLING_ACCOUNT_CREDIT_ISSUED',
                    'GCP_BILLING_ACCOUNT_CREDIT_ISSUED',
                    'CREDIT_SFOLID_MODIFIED',
                    'PREPAID_PLAN_MODIFIED',
                    'AWS_USAGE_REPORTED',
                    'AZURE_USAGE_REPORTED',
                    'GCP_USAGE_REPORTED',
                    'VERCEL_USAGE_REPORTED',
                    'BECAME_PAYING_ORG',
                    'BECAME_LINKED_ORG',
                    'NEW_LINKED_ORG',
                    'UNLINKED_ORG',
                    'ORG_LINKED_TO_PAYING_ORG',
                    'ORG_UNLINKED_FROM_PAYING_ORG',
                    'ORG_UNLINK_REQUESTED',
                    'ORG_UNLINK_CANCELLED',
                    'PAYMENT_UPDATED_THROUGH_API',
                    'AZURE_BILLING_ACCOUNT_CREDIT_ISSUED',
                    'CREDIT_START_DATE_MODIFIED',
                    'CREDIT_ELASTIC_INVOICING_MODIFIED',
                    'CREDIT_TYPE_MODIFIED',
                    'CREDIT_AMOUNT_CENTS_MODIFIED',
                    'CREDIT_AMOUNT_REMAINING_CENTS_MODIFIED',
                    'CREDIT_TOTAL_BILLED_CENTS_MODIFIED',
                    'CREDIT_AWS_CUSTOMER_ID_MODIFIED',
                    'CREDIT_AWS_PRODUCT_CODE_MODIFIED',
                    'CREDIT_AWS_LICENSE_ARN_MODIFIED',
                    'CREDIT_AWS_ACCOUNT_ID_MODIFIED',
                    'CREDIT_GCP_MARKETPLACE_ENTITLEMENT_ID_MODIFIED',
                    'CREDIT_AZURE_SUBSCRIPTION_ID_MODIFIED',
                    'CREDIT_AZURE_PRIVATE_PLAN_ID_MODIFIED',
                    'TARGETED_REBILL_EXECUTED',
                    'LEGACY_REBILL_EXECUTED',
                    'EVERGREEN_DEAL_CANCELLED',
                    'GRACE_PERIOD_ACTIVATED',
                    'GRACE_PERIOD_NO_LONGER_IN_EFFECT',
                    'PENDING_DEAL_ACTIVATION_ADDED',
                    'PENDING_DEAL_ACTIVATION_CANCELED',
                    'PENDING_DEAL_APPLIED',
                    'PENDING_DEAL_ACTIVATION_FAILED',
                    'EVERGREEN_PRIORITY_MODIFIED',
                    'CROSS_ORG_OPERATION_TICKET_TRACKING',
                    'ADMIN_OVERRIDE_PAYMENT_METHOD_DELETED',
                    'ADMIN_OVERRIDE_PAYMENT_METHOD_EXPIRED',
                    'PAYMENT_METHOD_FLAGGED',
                    'PAYMENT_METHOD_UNFLAGGED',
                    'MARKETPLACE_REFUND_ISSUED',
                    'PAYMENT_DUE_DATE_EXTENDED',
                  ]),
                  z.enum([
                    'FEDERATION_SETTINGS_CREATED',
                    'FEDERATION_SETTINGS_DELETED',
                    'FEDERATION_SETTINGS_UPDATED',
                    'IDENTITY_PROVIDER_CREATED',
                    'IDENTITY_PROVIDER_UPDATED',
                    'IDENTITY_PROVIDER_DELETED',
                    'IDENTITY_PROVIDER_ACTIVATED',
                    'OIDC_IDENTITY_PROVIDER_UPDATED',
                    'IDENTITY_PROVIDER_DEACTIVATED',
                    'IDENTITY_PROVIDER_JWKS_REVOKED',
                    'OIDC_IDENTITY_PROVIDER_ENABLED',
                    'OIDC_IDENTITY_PROVIDER_DISABLED',
                    'DOMAINS_ASSOCIATED',
                    'DOMAIN_CREATED',
                    'DOMAIN_DELETED',
                    'DOMAIN_VERIFIED',
                    'ORG_SETTINGS_CONFIGURED',
                    'ORG_SETTINGS_UPDATED',
                    'ORG_SETTINGS_DELETED',
                    'ORG_ACCESS_PROVISIONING_METHOD_UPDATED',
                    'RESTRICT_ORG_MEMBERSHIP_ENABLED',
                    'RESTRICT_ORG_MEMBERSHIP_DISABLED',
                    'ROLE_MAPPING_CREATED',
                    'ROLE_MAPPING_UPDATED',
                    'ROLE_MAPPING_DELETED',
                    'SCIM_CLIENT_CREATED',
                    'SCIM_CLIENT_UPDATED',
                    'SCIM_CLIENT_DELETED',
                    'SCIM_CLIENT_SECRET_CREATED',
                    'SCIM_CLIENT_SECRET_DELETED',
                  ]),
                  z.enum([
                    'GROUP_DELETED',
                    'GROUP_CREATED',
                    'GROUP_MOVED',
                    'PROJECT_OPERATIONS_CONTACT_MODIFIED',
                    'PROJECT_OPERATIONS_CONTACT_ALERTS_ENABLED',
                    'PROJECT_OPERATIONS_CONTACT_ALERTS_DISABLED',
                  ]),
                  z.enum([
                    'MLAB_MIGRATION_COMPLETED',
                    'MLAB_MIGRATION_TARGET_CLUSTER_CREATED',
                    'MLAB_MIGRATION_DATABASE_USERS_IMPORTED',
                    'MLAB_MIGRATION_IP_WHITELIST_IMPORTED',
                    'MLAB_MIGRATION_TARGET_CLUSTER_SET',
                    'MLAB_MIGRATION_DATABASE_RENAMED',
                    'MLAB_MIGRATION_LIVE_IMPORT_STARTED',
                    'MLAB_MIGRATION_LIVE_IMPORT_READY_FOR_CUTOVER',
                    'MLAB_MIGRATION_LIVE_IMPORT_CUTOVER_COMPLETE',
                    'MLAB_MIGRATION_LIVE_IMPORT_ERROR',
                    'MLAB_MIGRATION_LIVE_IMPORT_CANCELLED',
                    'MLAB_MIGRATION_DUMP_AND_RESTORE_TEST_STARTED',
                    'MLAB_MIGRATION_DUMP_AND_RESTORE_TEST_SKIPPED',
                    'MLAB_MIGRATION_DUMP_AND_RESTORE_STARTED',
                    'MLAB_MIGRATION_SUPPORT_PLAN_SELECTED',
                    'MLAB_MIGRATION_SUPPORT_PLAN_OPTED_OUT',
                  ]),
                  z.enum([
                    'ORG_LIMIT_UPDATED',
                    'SHADOW_CLUSTER_ORG_OPT_IN',
                    'SHADOW_CLUSTER_ORG_OPT_OUT',
                    'ATLAS_MAINTENANCE_FLEET_ACTIVE_WAVE_CLOSED_BY_ADMIN',
                    'ATLAS_MAINTENANCE_FLEET_ACTIVE_WAVE_AUTO_CLOSED',
                    'MAINTENANCE_WAVE_ASSIGNMENT_ADDED',
                    'MAINTENANCE_WAVE_ASSIGNMENT_MODIFIED',
                    'MAINTENANCE_WAVE_ASSIGNMENT_REMOVED',
                  ]),
                  z.enum([
                    'ORG_CREATED',
                    'CUSTOM_SESSION_TIMEOUT_MODIFIED',
                    'SECURITY_CONTACT_MODIFIED',
                    'OPERATIONS_CONTACT_MODIFIED',
                    'ORG_CREDIT_CARD_ADDED',
                    'ORG_CREDIT_CARD_UPDATED',
                    'ORG_CREDIT_CARD_CURRENT',
                    'ORG_CREDIT_CARD_ABOUT_TO_EXPIRE',
                    'ORG_PAYPAL_LINKED',
                    'ORG_PAYPAL_UPDATED',
                    'ORG_PAYPAL_CANCELLED',
                    'ORG_OVERRIDE_PAYMENT_METHOD_ADDED',
                    'ORG_BANK_ACCOUNT_ADDED',
                    'ORG_BANK_ACCOUNT_UPDATED',
                    'ORG_WALLET_ADDED',
                    'ORG_WALLET_UPDATED',
                    'ORG_ACTIVATED',
                    'ORG_TEMPORARILY_ACTIVATED',
                    'ORG_SUSPENSION_DATE_CHANGED',
                    'ORG_SUSPENDED',
                    'ORG_ADMIN_SUSPENDED',
                    'ORG_ADMIN_LOCKED',
                    'ORG_CLUSTERS_DELETED',
                    'ORG_CLUSTERS_PAUSED',
                    'ORG_LOCKED',
                    'ORG_LOCKED_ACCELERATED',
                    'ORG_UNDER_FINANCIAL_PROTECTION',
                    'ORG_NO_FINANCIAL_PROTECTION',
                    'ORG_RENAMED',
                    'ALL_ORG_USERS_HAVE_MFA',
                    'ORG_USERS_WITHOUT_MFA',
                    'ORG_INVOICE_UNDER_THRESHOLD',
                    'ORG_INVOICE_OVER_THRESHOLD',
                    'ORG_DAILY_BILL_UNDER_THRESHOLD',
                    'ORG_DAILY_BILL_OVER_THRESHOLD',
                    'ORG_DAILY_BILLING_CHANGE_NORMAL',
                    'ORG_DAILY_BILLING_CHANGE_OVER_THRESHOLD',
                    'ORG_WEEKLY_BILLING_CHANGE_NORMAL',
                    'ORG_WEEKLY_BILLING_CHANGE_OVER_THRESHOLD',
                    'ORG_MONTHLY_BILLING_CHANGE_NORMAL',
                    'ORG_MONTHLY_BILLING_CHANGE_OVER_THRESHOLD',
                    'ORG_GROUP_CHARGES_UNDER_THRESHOLD',
                    'ORG_GROUP_CHARGES_OVER_THRESHOLD',
                    'ORG_TWO_FACTOR_AUTH_REQUIRED',
                    'ORG_TWO_FACTOR_AUTH_OPTIONAL',
                    'ORG_PUBLIC_API_ACCESS_LIST_REQUIRED',
                    'ORG_PUBLIC_API_ACCESS_LIST_NOT_REQUIRED',
                    'ORG_EMPLOYEE_ACCESS_RESTRICTED',
                    'ORG_EMPLOYEE_ACCESS_UNRESTRICTED',
                    'ORG_CONNECTED_TO_MLAB',
                    'ORG_DISCONNECTED_FROM_MLAB',
                    'ORG_IDP_CERTIFICATE_CURRENT',
                    'ORG_IDP_CERTIFICATE_ABOUT_TO_EXPIRE',
                    'ORG_CONNECTED_TO_VERCEL',
                    'ORG_DISCONNECTED_TO_VERCEL',
                    'ORG_CONNECTION_UNINSTALLED_FROM_VERCEL',
                    'ORG_UI_IP_ACCESS_LIST_ENABLED',
                    'ORG_UI_IP_ACCESS_LIST_DISABLED',
                    'ORG_EDITED_UI_IP_ACCESS_LIST_ENTRIES',
                    'ORG_SERVICE_ACCOUNT_MAX_SECRET_VALIDITY_EDITED',
                    'ORG_SERVICE_ACCOUNT_SECRETS_EXPIRED',
                    'ORG_SERVICE_ACCOUNT_SECRETS_NO_LONGER_EXPIRED',
                    'ORG_SERVICE_ACCOUNT_SECRETS_EXPIRING',
                    'ORG_SERVICE_ACCOUNT_SECRETS_NO_LONGER_EXPIRING',
                    'ORG_MONGODB_VERSION_EOL_EXTENSION_ACCEPTED',
                    'ORG_MONGODB_VERSION_EOL_EXTENSION_PENDING',
                    'ORG_MONGODB_VERSION_EOL_EXTENSION_CANCELLED',
                    'ORG_BAAS_EOL_EXTENSION_ACCEPTED',
                    'ORG_BAAS_EOL_EXTENSION_PENDING',
                    'ORG_BAAS_EOL_EXTENSION_CANCELED',
                    'GROUP_MOVED_FROM_ORG',
                    'SANDBOX_ENABLED_FOR_ORG',
                    'SANDBOX_DISABLED_FOR_ORG',
                    'SANDBOX_CONFIG_DELETED',
                    'SANDBOX_TEMPLATE_UPDATED',
                    'ORG_DELEGATION_SETTINGS_UPDATED',
                    'ORGANIZATION_VOYAGE_SETTINGS_CREATED',
                    'ORGANIZATION_VOYAGE_SETTINGS_DELETED',
                    'ORG_DATA_SHARING_AI_MODELS_ENABLED',
                    'ORG_DATA_SHARING_AI_MODELS_DISABLED',
                    'ORG_WAVE_ASSIGNMENT_MODE_MANUAL',
                    'ORG_WAVE_ASSIGNMENT_MODE_ENV_TAG_MAPPING',
                    'PROJECT_CREATED_VIA_ANIS',
                  ]),
                  z.enum([
                    'AWS_SELF_SERVE_ACCOUNT_LINKED',
                    'AWS_SELF_SERVE_ACCOUNT_LINK_PENDING',
                    'AWS_SELF_SERVE_ACCOUNT_CANCELLED',
                    'AWS_SELF_SERVE_ACCOUNT_LINK_FAILED',
                    'GCP_SELF_SERVE_ACCOUNT_LINK_PENDING',
                    'GCP_SELF_SERVE_ACCOUNT_LINK_FAILED',
                    'AZURE_SELF_SERVE_ACCOUNT_LINKED',
                    'AZURE_SELF_SERVE_ACCOUNT_LINK_PENDING',
                    'AZURE_SELF_SERVE_ACCOUNT_CANCELLED',
                    'AZURE_SELF_SERVE_ACCOUNT_LINK_FAILED',
                    'GCP_SELF_SERVE_ACCOUNT_LINKED',
                    'GCP_SELF_SERVE_ACCOUNT_CANCELLED',
                    'VERCEL_SELF_SERVE_ACCOUNT_LINKED',
                    'VERCEL_SELF_SERVE_ACCOUNT_LINK_PENDING',
                    'VERCEL_SELF_SERVE_ACCOUNT_CANCELLED',
                    'VERCEL_SELF_SERVE_ACCOUNT_LINK_FAILED',
                    'VERCEL_INVOICE_CREATED',
                    'VERCEL_INVOICE_NOT_PAID',
                    'VERCEL_INVOICE_OVERDUE',
                    'VERCEL_INVOICE_PAID',
                    'VERCEL_INVOICE_REFUNDED',
                  ]),
                  z.enum(['SUPPORT_EMAILS_SENT_SUCCESSFULLY', 'SUPPORT_EMAILS_SENT_FAILURE']),
                  z.enum([
                    'TEAM_CREATED',
                    'TEAM_DELETED',
                    'TEAM_UPDATED',
                    'TEAM_NAME_CHANGED',
                    'TEAM_ADDED_TO_GROUP',
                    'TEAM_REMOVED_FROM_GROUP',
                    'TEAM_ROLES_MODIFIED',
                  ]),
                  z.enum([
                    'JOINED_ORG',
                    'JOINED_TEAM',
                    'INVITED_TO_ORG',
                    'ORG_INVITATION_DELETED',
                    'REMOVED_FROM_ORG',
                    'REMOVED_FROM_TEAM',
                    'USER_ROLES_CHANGED_AUDIT',
                    'ORG_FLEX_CONSULTING_PURCHASED',
                    'ORG_FLEX_CONSULTING_PURCHASE_FAILED',
                    'INVITED_TO_TEAM',
                  ]),
                  z.enum(['TAGS_MODIFIED', 'GROUP_TAGS_MODIFIED']),
                  z.enum([
                    'RESOURCE_POLICY_CREATED',
                    'RESOURCE_POLICY_MODIFIED',
                    'RESOURCE_POLICY_DELETED',
                    'RESOURCE_POLICY_VIOLATED',
                  ]),
                  z.enum([
                    'AI_MODELS_APIS_USAGE_TIER_UPDATED',
                    'AI_MODELS_APIS_RATE_LIMIT_ADMIN_OVERRIDE',
                    'AI_MODELS_APIS_FREE_TOKENS_ADMIN_ADJUSTED',
                  ]),
                  z.enum([
                    'OAUTH_CLIENT_CREATED',
                    'OAUTH_CLIENT_UPDATED',
                    'OAUTH_CLIENT_DELETED',
                    'OAUTH_CLIENT_SECRET_CREATED',
                    'OAUTH_CLIENT_SECRET_DELETED',
                    'OAUTH_AUTHORIZATION_GRANTED',
                    'OAUTH_AUTHORIZATION_DENIED',
                    'OAUTH_TOKEN_ISSUED',
                    'OAUTH_TOKEN_REVOKED',
                    'OAUTH_USER_CONSENT_GRANTED',
                    'OAUTH_USER_CONSENT_REVOKED',
                  ]),
                ]),
              )
              .max(20),
          )
          .meta({
            description: 'List of event types to filter the activity feed.',
            externalDocs: {
              description: 'Event Types',
              url: 'https://www.mongodb.com/docs/atlas/reference/atlas-alert-event-types/',
            },
          })
          .exactOptional(),
        maxDate: z.iso
          .datetime({ offset: true })
          .meta({
            externalDocs: {
              description: 'ISO 8601',
              url: 'https://en.wikipedia.org/wiki/ISO_8601',
            },
          })
          .exactOptional(),
        minDate: z.iso
          .datetime({ offset: true })
          .meta({
            externalDocs: {
              description: 'ISO 8601',
              url: 'https://en.wikipedia.org/wiki/ISO_8601',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/aiModelApiClouds/:cloud/geographies/:geography/modelGroupNames/:modelGroupName/rateLimits',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        cloud: z.literal('ANY'),
        geography: z.literal('ANY'),
        modelGroupName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/aiModelApiKeys',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/aiModelApiKeys/:apiKeyId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        apiKeyId: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/aiModelApiRateLimits',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/apiKeys',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/apiKeys',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', CreateAtlasOrganizationApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/apiKeys/:apiUserId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        apiUserId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/apiKeys/:apiUserId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        apiUserId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/apiKeys/:apiUserId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        apiUserId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', UpdateAtlasOrganizationApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/apiKeys/:apiUserId/accessList',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        apiUserId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/apiKeys/:apiUserId/accessList',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        apiUserId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', z.array(UserAccessListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/apiKeys/:apiUserId/accessList/:ipAddress',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        ipAddress: z
          .string()
          .regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})?$/,
          )
          .meta({ examples: ['192.0.2.0%2F24'] }),
        apiUserId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/apiKeys/:apiUserId/accessList/:ipAddress',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        apiUserId: z.string().regex(/^([a-f0-9]{24})$/),
        ipAddress: z
          .string()
          .regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})?$/,
          )
          .meta({ examples: ['192.0.2.0%2F24'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/associatedInvoices',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        year: z.coerce.bigint().pipe(z.int64().min(2000n)).exactOptional(),
        includeLinkedOrgs: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/billing/costExplorer/usage',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    sValidator('json', CostExplorerFilterRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/billing/costExplorer/usage/:token',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        token: z
          .string()
          .length(64)
          .meta({ examples: ['4ABBE973862346D40F3AE859D4BE96E0F895764EB14EAB039E7B82F9D638C05C'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/delegationSettings',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/delegationSettings',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', OrgDelegationSettingsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/events',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        eventType: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.enum(['ALERT_ACKNOWLEDGED_AUDIT', 'ALERT_UNACKNOWLEDGED_AUDIT']),
                z.enum([
                  'ALERT_CONFIG_DISABLED_AUDIT',
                  'ALERT_CONFIG_ENABLED_AUDIT',
                  'ALERT_CONFIG_ADDED_AUDIT',
                  'ALERT_CONFIG_DELETED_AUDIT',
                  'ALERT_CONFIG_CHANGED_AUDIT',
                ]),
                z.enum([
                  'API_KEY_CREATED',
                  'API_KEY_DELETED',
                  'API_KEY_ACCESS_LIST_ENTRY_ADDED',
                  'API_KEY_ACCESS_LIST_ENTRY_DELETED',
                  'API_KEY_ROLES_CHANGED',
                  'API_KEY_DESCRIPTION_CHANGED',
                  'API_KEY_ADDED_TO_GROUP',
                  'API_KEY_REMOVED_FROM_GROUP',
                  'API_KEY_UI_IP_ACCESS_LIST_INHERITANCE_ENABLED',
                  'API_KEY_UI_IP_ACCESS_LIST_INHERITANCE_DISABLED',
                ]),
                z.enum([
                  'SERVICE_ACCOUNT_CREATED',
                  'SERVICE_ACCOUNT_DELETED',
                  'SERVICE_ACCOUNT_ROLES_CHANGED',
                  'SERVICE_ACCOUNT_DETAILS_CHANGED',
                  'SERVICE_ACCOUNT_ADDED_TO_GROUP',
                  'SERVICE_ACCOUNT_REMOVED_FROM_GROUP',
                  'SERVICE_ACCOUNT_ACCESS_LIST_ENTRY_ADDED',
                  'SERVICE_ACCOUNT_ACCESS_LIST_ENTRY_DELETED',
                  'SERVICE_ACCOUNT_SECRET_ADDED',
                  'SERVICE_ACCOUNT_SECRET_DELETED',
                  'SERVICE_ACCOUNT_UI_IP_ACCESS_LIST_INHERITANCE_ENABLED',
                  'SERVICE_ACCOUNT_UI_IP_ACCESS_LIST_INHERITANCE_DISABLED',
                ]),
                z.enum([
                  'AWS_PAYMENT_PAID',
                  'CHARGE_SUCCEEDED',
                  'CHARGE_FAILED',
                  'CHARGE_PROCESSING',
                  'CHARGE_PENDING_REVERSAL',
                  'BRAINTREE_CHARGE_FAILED',
                  'INVOICE_CLOSED',
                  'CHECK_PAYMENT_RECEIVED',
                  'WIRE_TRANSFER_PAYMENT_RECEIVED',
                  'DISCOUNT_APPLIED',
                  'CREDIT_ISSUED',
                  'CREDIT_PULLED_FWD',
                  'CREDIT_END_DATE_MODIFIED',
                  'PROMO_CODE_APPLIED',
                  'PAYMENT_METHOD_DEACTIVATED',
                  'PAYMENT_FORGIVEN',
                  'REFUND_ISSUED',
                  'ACCOUNT_DOWNGRADED',
                  'ACCOUNT_UPGRADED',
                  'ACCOUNT_MODIFIED',
                  'SUPPORT_PLAN_ACTIVATED',
                  'SUPPORT_PLAN_CANCELLED',
                  'SUPPORT_PLAN_CANCELLATION_SCHEDULED',
                  'INITIATE_SALESFORCE_SERVICE_CLOUD_SYNC',
                  'INVOICE_ADDRESS_CHANGED',
                  'INVOICE_ADDRESS_ADDED',
                  'PREPAID_PLAN_ACTIVATED',
                  'ELASTIC_INVOICING_MODE_ACTIVATED',
                  'ELASTIC_INVOICING_MODE_DEACTIVATED',
                  'TERMINATE_PAID_SERVICES',
                  'BILLING_EMAIL_ADDRESS_ADDED',
                  'BILLING_EMAIL_ADDRESS_CHANGED',
                  'BILLING_EMAIL_ADDRESS_REMOVED',
                  'AWS_BILLING_ACCOUNT_CREDIT_ISSUED',
                  'GCP_BILLING_ACCOUNT_CREDIT_ISSUED',
                  'CREDIT_SFOLID_MODIFIED',
                  'PREPAID_PLAN_MODIFIED',
                  'AWS_USAGE_REPORTED',
                  'AZURE_USAGE_REPORTED',
                  'GCP_USAGE_REPORTED',
                  'VERCEL_USAGE_REPORTED',
                  'BECAME_PAYING_ORG',
                  'BECAME_LINKED_ORG',
                  'NEW_LINKED_ORG',
                  'UNLINKED_ORG',
                  'ORG_LINKED_TO_PAYING_ORG',
                  'ORG_UNLINKED_FROM_PAYING_ORG',
                  'ORG_UNLINK_REQUESTED',
                  'ORG_UNLINK_CANCELLED',
                  'PAYMENT_UPDATED_THROUGH_API',
                  'AZURE_BILLING_ACCOUNT_CREDIT_ISSUED',
                  'CREDIT_START_DATE_MODIFIED',
                  'CREDIT_ELASTIC_INVOICING_MODIFIED',
                  'CREDIT_TYPE_MODIFIED',
                  'CREDIT_AMOUNT_CENTS_MODIFIED',
                  'CREDIT_AMOUNT_REMAINING_CENTS_MODIFIED',
                  'CREDIT_TOTAL_BILLED_CENTS_MODIFIED',
                  'CREDIT_AWS_CUSTOMER_ID_MODIFIED',
                  'CREDIT_AWS_PRODUCT_CODE_MODIFIED',
                  'CREDIT_AWS_LICENSE_ARN_MODIFIED',
                  'CREDIT_AWS_ACCOUNT_ID_MODIFIED',
                  'CREDIT_GCP_MARKETPLACE_ENTITLEMENT_ID_MODIFIED',
                  'CREDIT_AZURE_SUBSCRIPTION_ID_MODIFIED',
                  'CREDIT_AZURE_PRIVATE_PLAN_ID_MODIFIED',
                  'TARGETED_REBILL_EXECUTED',
                  'LEGACY_REBILL_EXECUTED',
                  'EVERGREEN_DEAL_CANCELLED',
                  'GRACE_PERIOD_ACTIVATED',
                  'GRACE_PERIOD_NO_LONGER_IN_EFFECT',
                  'PENDING_DEAL_ACTIVATION_ADDED',
                  'PENDING_DEAL_ACTIVATION_CANCELED',
                  'PENDING_DEAL_APPLIED',
                  'PENDING_DEAL_ACTIVATION_FAILED',
                  'EVERGREEN_PRIORITY_MODIFIED',
                  'CROSS_ORG_OPERATION_TICKET_TRACKING',
                  'ADMIN_OVERRIDE_PAYMENT_METHOD_DELETED',
                  'ADMIN_OVERRIDE_PAYMENT_METHOD_EXPIRED',
                  'PAYMENT_METHOD_FLAGGED',
                  'PAYMENT_METHOD_UNFLAGGED',
                  'MARKETPLACE_REFUND_ISSUED',
                  'PAYMENT_DUE_DATE_EXTENDED',
                ]),
                z.enum([
                  'FEDERATION_SETTINGS_CREATED',
                  'FEDERATION_SETTINGS_DELETED',
                  'FEDERATION_SETTINGS_UPDATED',
                  'IDENTITY_PROVIDER_CREATED',
                  'IDENTITY_PROVIDER_UPDATED',
                  'IDENTITY_PROVIDER_DELETED',
                  'IDENTITY_PROVIDER_ACTIVATED',
                  'OIDC_IDENTITY_PROVIDER_UPDATED',
                  'IDENTITY_PROVIDER_DEACTIVATED',
                  'IDENTITY_PROVIDER_JWKS_REVOKED',
                  'OIDC_IDENTITY_PROVIDER_ENABLED',
                  'OIDC_IDENTITY_PROVIDER_DISABLED',
                  'DOMAINS_ASSOCIATED',
                  'DOMAIN_CREATED',
                  'DOMAIN_DELETED',
                  'DOMAIN_VERIFIED',
                  'ORG_SETTINGS_CONFIGURED',
                  'ORG_SETTINGS_UPDATED',
                  'ORG_SETTINGS_DELETED',
                  'ORG_ACCESS_PROVISIONING_METHOD_UPDATED',
                  'RESTRICT_ORG_MEMBERSHIP_ENABLED',
                  'RESTRICT_ORG_MEMBERSHIP_DISABLED',
                  'ROLE_MAPPING_CREATED',
                  'ROLE_MAPPING_UPDATED',
                  'ROLE_MAPPING_DELETED',
                  'SCIM_CLIENT_CREATED',
                  'SCIM_CLIENT_UPDATED',
                  'SCIM_CLIENT_DELETED',
                  'SCIM_CLIENT_SECRET_CREATED',
                  'SCIM_CLIENT_SECRET_DELETED',
                ]),
                z.enum([
                  'GROUP_DELETED',
                  'GROUP_CREATED',
                  'GROUP_MOVED',
                  'PROJECT_OPERATIONS_CONTACT_MODIFIED',
                  'PROJECT_OPERATIONS_CONTACT_ALERTS_ENABLED',
                  'PROJECT_OPERATIONS_CONTACT_ALERTS_DISABLED',
                ]),
                z.enum([
                  'MLAB_MIGRATION_COMPLETED',
                  'MLAB_MIGRATION_TARGET_CLUSTER_CREATED',
                  'MLAB_MIGRATION_DATABASE_USERS_IMPORTED',
                  'MLAB_MIGRATION_IP_WHITELIST_IMPORTED',
                  'MLAB_MIGRATION_TARGET_CLUSTER_SET',
                  'MLAB_MIGRATION_DATABASE_RENAMED',
                  'MLAB_MIGRATION_LIVE_IMPORT_STARTED',
                  'MLAB_MIGRATION_LIVE_IMPORT_READY_FOR_CUTOVER',
                  'MLAB_MIGRATION_LIVE_IMPORT_CUTOVER_COMPLETE',
                  'MLAB_MIGRATION_LIVE_IMPORT_ERROR',
                  'MLAB_MIGRATION_LIVE_IMPORT_CANCELLED',
                  'MLAB_MIGRATION_DUMP_AND_RESTORE_TEST_STARTED',
                  'MLAB_MIGRATION_DUMP_AND_RESTORE_TEST_SKIPPED',
                  'MLAB_MIGRATION_DUMP_AND_RESTORE_STARTED',
                  'MLAB_MIGRATION_SUPPORT_PLAN_SELECTED',
                  'MLAB_MIGRATION_SUPPORT_PLAN_OPTED_OUT',
                ]),
                z.enum([
                  'ORG_LIMIT_UPDATED',
                  'SHADOW_CLUSTER_ORG_OPT_IN',
                  'SHADOW_CLUSTER_ORG_OPT_OUT',
                  'ATLAS_MAINTENANCE_FLEET_ACTIVE_WAVE_CLOSED_BY_ADMIN',
                  'ATLAS_MAINTENANCE_FLEET_ACTIVE_WAVE_AUTO_CLOSED',
                  'MAINTENANCE_WAVE_ASSIGNMENT_ADDED',
                  'MAINTENANCE_WAVE_ASSIGNMENT_MODIFIED',
                  'MAINTENANCE_WAVE_ASSIGNMENT_REMOVED',
                ]),
                z.enum([
                  'ORG_CREATED',
                  'CUSTOM_SESSION_TIMEOUT_MODIFIED',
                  'SECURITY_CONTACT_MODIFIED',
                  'OPERATIONS_CONTACT_MODIFIED',
                  'ORG_CREDIT_CARD_ADDED',
                  'ORG_CREDIT_CARD_UPDATED',
                  'ORG_CREDIT_CARD_CURRENT',
                  'ORG_CREDIT_CARD_ABOUT_TO_EXPIRE',
                  'ORG_PAYPAL_LINKED',
                  'ORG_PAYPAL_UPDATED',
                  'ORG_PAYPAL_CANCELLED',
                  'ORG_OVERRIDE_PAYMENT_METHOD_ADDED',
                  'ORG_BANK_ACCOUNT_ADDED',
                  'ORG_BANK_ACCOUNT_UPDATED',
                  'ORG_WALLET_ADDED',
                  'ORG_WALLET_UPDATED',
                  'ORG_ACTIVATED',
                  'ORG_TEMPORARILY_ACTIVATED',
                  'ORG_SUSPENSION_DATE_CHANGED',
                  'ORG_SUSPENDED',
                  'ORG_ADMIN_SUSPENDED',
                  'ORG_ADMIN_LOCKED',
                  'ORG_CLUSTERS_DELETED',
                  'ORG_CLUSTERS_PAUSED',
                  'ORG_LOCKED',
                  'ORG_LOCKED_ACCELERATED',
                  'ORG_UNDER_FINANCIAL_PROTECTION',
                  'ORG_NO_FINANCIAL_PROTECTION',
                  'ORG_RENAMED',
                  'ALL_ORG_USERS_HAVE_MFA',
                  'ORG_USERS_WITHOUT_MFA',
                  'ORG_INVOICE_UNDER_THRESHOLD',
                  'ORG_INVOICE_OVER_THRESHOLD',
                  'ORG_DAILY_BILL_UNDER_THRESHOLD',
                  'ORG_DAILY_BILL_OVER_THRESHOLD',
                  'ORG_DAILY_BILLING_CHANGE_NORMAL',
                  'ORG_DAILY_BILLING_CHANGE_OVER_THRESHOLD',
                  'ORG_WEEKLY_BILLING_CHANGE_NORMAL',
                  'ORG_WEEKLY_BILLING_CHANGE_OVER_THRESHOLD',
                  'ORG_MONTHLY_BILLING_CHANGE_NORMAL',
                  'ORG_MONTHLY_BILLING_CHANGE_OVER_THRESHOLD',
                  'ORG_GROUP_CHARGES_UNDER_THRESHOLD',
                  'ORG_GROUP_CHARGES_OVER_THRESHOLD',
                  'ORG_TWO_FACTOR_AUTH_REQUIRED',
                  'ORG_TWO_FACTOR_AUTH_OPTIONAL',
                  'ORG_PUBLIC_API_ACCESS_LIST_REQUIRED',
                  'ORG_PUBLIC_API_ACCESS_LIST_NOT_REQUIRED',
                  'ORG_EMPLOYEE_ACCESS_RESTRICTED',
                  'ORG_EMPLOYEE_ACCESS_UNRESTRICTED',
                  'ORG_CONNECTED_TO_MLAB',
                  'ORG_DISCONNECTED_FROM_MLAB',
                  'ORG_IDP_CERTIFICATE_CURRENT',
                  'ORG_IDP_CERTIFICATE_ABOUT_TO_EXPIRE',
                  'ORG_CONNECTED_TO_VERCEL',
                  'ORG_DISCONNECTED_TO_VERCEL',
                  'ORG_CONNECTION_UNINSTALLED_FROM_VERCEL',
                  'ORG_UI_IP_ACCESS_LIST_ENABLED',
                  'ORG_UI_IP_ACCESS_LIST_DISABLED',
                  'ORG_EDITED_UI_IP_ACCESS_LIST_ENTRIES',
                  'ORG_SERVICE_ACCOUNT_MAX_SECRET_VALIDITY_EDITED',
                  'ORG_SERVICE_ACCOUNT_SECRETS_EXPIRED',
                  'ORG_SERVICE_ACCOUNT_SECRETS_NO_LONGER_EXPIRED',
                  'ORG_SERVICE_ACCOUNT_SECRETS_EXPIRING',
                  'ORG_SERVICE_ACCOUNT_SECRETS_NO_LONGER_EXPIRING',
                  'ORG_MONGODB_VERSION_EOL_EXTENSION_ACCEPTED',
                  'ORG_MONGODB_VERSION_EOL_EXTENSION_PENDING',
                  'ORG_MONGODB_VERSION_EOL_EXTENSION_CANCELLED',
                  'ORG_BAAS_EOL_EXTENSION_ACCEPTED',
                  'ORG_BAAS_EOL_EXTENSION_PENDING',
                  'ORG_BAAS_EOL_EXTENSION_CANCELED',
                  'GROUP_MOVED_FROM_ORG',
                  'SANDBOX_ENABLED_FOR_ORG',
                  'SANDBOX_DISABLED_FOR_ORG',
                  'SANDBOX_CONFIG_DELETED',
                  'SANDBOX_TEMPLATE_UPDATED',
                  'ORG_DELEGATION_SETTINGS_UPDATED',
                  'ORGANIZATION_VOYAGE_SETTINGS_CREATED',
                  'ORGANIZATION_VOYAGE_SETTINGS_DELETED',
                  'ORG_DATA_SHARING_AI_MODELS_ENABLED',
                  'ORG_DATA_SHARING_AI_MODELS_DISABLED',
                  'ORG_WAVE_ASSIGNMENT_MODE_MANUAL',
                  'ORG_WAVE_ASSIGNMENT_MODE_ENV_TAG_MAPPING',
                  'PROJECT_CREATED_VIA_ANIS',
                ]),
                z.enum([
                  'AWS_SELF_SERVE_ACCOUNT_LINKED',
                  'AWS_SELF_SERVE_ACCOUNT_LINK_PENDING',
                  'AWS_SELF_SERVE_ACCOUNT_CANCELLED',
                  'AWS_SELF_SERVE_ACCOUNT_LINK_FAILED',
                  'GCP_SELF_SERVE_ACCOUNT_LINK_PENDING',
                  'GCP_SELF_SERVE_ACCOUNT_LINK_FAILED',
                  'AZURE_SELF_SERVE_ACCOUNT_LINKED',
                  'AZURE_SELF_SERVE_ACCOUNT_LINK_PENDING',
                  'AZURE_SELF_SERVE_ACCOUNT_CANCELLED',
                  'AZURE_SELF_SERVE_ACCOUNT_LINK_FAILED',
                  'GCP_SELF_SERVE_ACCOUNT_LINKED',
                  'GCP_SELF_SERVE_ACCOUNT_CANCELLED',
                  'VERCEL_SELF_SERVE_ACCOUNT_LINKED',
                  'VERCEL_SELF_SERVE_ACCOUNT_LINK_PENDING',
                  'VERCEL_SELF_SERVE_ACCOUNT_CANCELLED',
                  'VERCEL_SELF_SERVE_ACCOUNT_LINK_FAILED',
                  'VERCEL_INVOICE_CREATED',
                  'VERCEL_INVOICE_NOT_PAID',
                  'VERCEL_INVOICE_OVERDUE',
                  'VERCEL_INVOICE_PAID',
                  'VERCEL_INVOICE_REFUNDED',
                ]),
                z.enum(['SUPPORT_EMAILS_SENT_SUCCESSFULLY', 'SUPPORT_EMAILS_SENT_FAILURE']),
                z.enum([
                  'TEAM_CREATED',
                  'TEAM_DELETED',
                  'TEAM_UPDATED',
                  'TEAM_NAME_CHANGED',
                  'TEAM_ADDED_TO_GROUP',
                  'TEAM_REMOVED_FROM_GROUP',
                  'TEAM_ROLES_MODIFIED',
                ]),
                z.enum([
                  'JOINED_ORG',
                  'JOINED_TEAM',
                  'INVITED_TO_ORG',
                  'ORG_INVITATION_DELETED',
                  'REMOVED_FROM_ORG',
                  'REMOVED_FROM_TEAM',
                  'USER_ROLES_CHANGED_AUDIT',
                  'ORG_FLEX_CONSULTING_PURCHASED',
                  'ORG_FLEX_CONSULTING_PURCHASE_FAILED',
                  'INVITED_TO_TEAM',
                ]),
                z.enum(['TAGS_MODIFIED', 'GROUP_TAGS_MODIFIED']),
                z.enum([
                  'RESOURCE_POLICY_CREATED',
                  'RESOURCE_POLICY_MODIFIED',
                  'RESOURCE_POLICY_DELETED',
                  'RESOURCE_POLICY_VIOLATED',
                ]),
                z.enum([
                  'AI_MODELS_APIS_USAGE_TIER_UPDATED',
                  'AI_MODELS_APIS_RATE_LIMIT_ADMIN_OVERRIDE',
                  'AI_MODELS_APIS_FREE_TOKENS_ADMIN_ADJUSTED',
                ]),
                z.enum([
                  'OAUTH_CLIENT_CREATED',
                  'OAUTH_CLIENT_UPDATED',
                  'OAUTH_CLIENT_DELETED',
                  'OAUTH_CLIENT_SECRET_CREATED',
                  'OAUTH_CLIENT_SECRET_DELETED',
                  'OAUTH_AUTHORIZATION_GRANTED',
                  'OAUTH_AUTHORIZATION_DENIED',
                  'OAUTH_TOKEN_ISSUED',
                  'OAUTH_TOKEN_REVOKED',
                  'OAUTH_USER_CONSENT_GRANTED',
                  'OAUTH_USER_CONSENT_REVOKED',
                ]),
              ]),
            ),
          )
          .exactOptional(),
        includeRaw: z.stringbool().default(false).exactOptional(),
        maxDate: z.iso
          .datetime({ offset: true })
          .meta({
            externalDocs: {
              description: 'ISO 8601',
              url: 'https://en.wikipedia.org/wiki/ISO_8601',
            },
          })
          .exactOptional(),
        minDate: z.iso
          .datetime({ offset: true })
          .meta({
            externalDocs: {
              description: 'ISO 8601',
              url: 'https://en.wikipedia.org/wiki/ISO_8601',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/events/:eventId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        eventId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        includeRaw: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/federationSettings',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/groups',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/invites',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        username: z.email().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/invites',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', OrganizationInvitationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/invites',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', OrganizationInvitationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/invites/:invitationId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        invitationId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/invites/:invitationId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        invitationId: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/invites/:invitationId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        invitationId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', OrganizationInvitationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/invoices',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        viewLinkedInvoices: z.stringbool().default(true).exactOptional(),
        statusNames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'PENDING',
                  'CLOSED',
                  'FORGIVEN',
                  'FAILED',
                  'PAID',
                  'FREE',
                  'PREPAID',
                  'INVOICED',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        fromDate: z.iso
          .date()
          .meta({ examples: ['2023-01-01'] })
          .exactOptional(),
        toDate: z.iso
          .date()
          .meta({ examples: ['2023-01-01'] })
          .exactOptional(),
        sortBy: z.enum(['START_DATE', 'END_DATE']).default('END_DATE').exactOptional(),
        orderBy: z.enum(['desc', 'asc']).default('desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/invoices/:invoiceId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        invoiceId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/invoices/:invoiceId/csv',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        invoiceId: z.string().regex(/[0-9a-f]+/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/invoices/:invoiceId/lineItems:search',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        invoiceId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    sValidator('json', ApiPublicUsageDetailsQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/invoices/:invoiceId/reports',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        invoiceId: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/invoices/:invoiceId/reports',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        invoiceId: z.string(),
      }),
    ),
    sValidator('json', InvoiceReportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/invoices/:invoiceId/reports/:reportId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        invoiceId: z.string(),
        reportId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/invoices/:invoiceId:generateAndDownloadReport',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        invoiceId: z.string(),
      }),
    ),
    sValidator('json', ReportGenerationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/invoices/pending',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/liveMigrations/availableProjects',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/liveMigrations/linkTokens',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', TargetOrgRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/liveMigrations/linkTokens',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/logIntegrations',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/logIntegrations',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', OrgLogIntegrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/logIntegrations/:logIntegrationId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        logIntegrationId: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/atlas/v2/orgs/:orgId/logIntegrations/:logIntegrationId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        logIntegrationId: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', OrgLogIntegrationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/logIntegrations/:logIntegrationId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        logIntegrationId: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/maintenanceSettings',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/maintenanceSettings',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', OrganizationMaintenanceSettingsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/maintenanceSettings:reset',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/mcpConfigs',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/mcpConfigs',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator('json', CreateOrgMcpConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/mcpConfigs/:mcpConfigId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        mcpConfigId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .meta({ examples: ['b9254bc4-d6cc-4325-abf4-fb9d2a9de00a'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/mcpConfigs/:mcpConfigId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        mcpConfigId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .meta({ examples: ['b9254bc4-d6cc-4325-abf4-fb9d2a9de00a'] }),
      }),
    ),
    sValidator('query', z.object({ cascading: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/mcpConfigs/:mcpConfigId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        mcpConfigId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .meta({ examples: ['b9254bc4-d6cc-4325-abf4-fb9d2a9de00a'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', OrgMcpConfigUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/mcpConfigs/:mcpConfigId/secrets',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        mcpConfigId: z
          .string()
          .regex(/^[a-fA-F0-9]{24}$/)
          .meta({ examples: ['32b6e34b3d91647adeabc012'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/mcpConfigs/:mcpConfigId/secrets',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        mcpConfigId: z
          .string()
          .regex(/^[a-fA-F0-9]{24}$/)
          .meta({ examples: ['32b6e34b3d91647adeabc012'] }),
      }),
    ),
    sValidator('json', ServiceAccountSecretRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/mcpConfigs/:mcpConfigId/secrets/:secretId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        mcpConfigId: z
          .string()
          .regex(/^[a-fA-F0-9]{24}$/)
          .meta({ examples: ['32b6e34b3d91647adeabc012'] }),
        secretId: z
          .string()
          .regex(/^[a-fA-F0-9]{24}$/)
          .meta({ examples: ['32b6e34b3d91647adeabc013'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/mcpConfigs/:mcpConfigId/secrets/:secretId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        mcpConfigId: z
          .string()
          .regex(/^[a-fA-F0-9]{24}$/)
          .meta({ examples: ['32b6e34b3d91647adeabc012'] }),
        secretId: z
          .string()
          .regex(/^[a-fA-F0-9]{24}$/)
          .meta({ examples: ['32b6e34b3d91647adeabc013'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/nonCompliantResources',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/resourcePolicies',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/resourcePolicies',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', ApiAtlasResourcePolicyCreateViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/resourcePolicies/:resourcePolicyId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        resourcePolicyId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({
            description:
              'Unique 24-hexadecimal character string that identifies the atlas resource policy.',
            examples: ['32b6e34b3d91647abb20e7b8'],
            readOnly: true,
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/resourcePolicies/:resourcePolicyId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        resourcePolicyId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({
            description:
              'Unique 24-hexadecimal character string that identifies the atlas resource policy.',
            examples: ['32b6e34b3d91647abb20e7b8'],
            readOnly: true,
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/resourcePolicies/:resourcePolicyId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        resourcePolicyId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({
            description:
              'Unique 24-hexadecimal character string that identifies the atlas resource policy.',
            examples: ['32b6e34b3d91647abb20e7b8'],
            readOnly: true,
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', ApiAtlasResourcePolicyEditViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/resourcePolicies:validate',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', ApiAtlasResourcePolicyCreateViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/sandboxConfig',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/sandboxConfig',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', SandboxConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/sandboxConfig/:sandboxConfigId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        sandboxConfigId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['507f1f77bcf86cd799439011'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/sandboxConfig/:sandboxConfigId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        sandboxConfigId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['507f1f77bcf86cd799439011'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/sandboxConfig/:sandboxConfigId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        sandboxConfigId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['507f1f77bcf86cd799439011'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', SandboxConfigUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        envelope: z.stringbool().default(false).exactOptional(),
        includeSystemManaged: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', OrgServiceAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        clientId: z
          .string()
          .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
          .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId',
    sValidator(
      'param',
      z.object({
        clientId: z
          .string()
          .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
          .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId',
    sValidator(
      'param',
      z.object({
        clientId: z
          .string()
          .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
          .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', OrgServiceAccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId/accessList',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        clientId: z
          .string()
          .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
          .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId/accessList',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        clientId: z
          .string()
          .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
          .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', z.array(ServiceAccountIPAccessListEntrySchema).max(200)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId/accessList/:ipAddress',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        clientId: z
          .string()
          .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
          .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        ipAddress: z
          .string()
          .regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})?$/,
          )
          .meta({ examples: ['192.0.2.0%2F24'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId/groups',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        clientId: z
          .string()
          .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
          .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        envelope: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId/secrets',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        clientId: z
          .string()
          .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
          .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', ServiceAccountSecretRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId/secrets/:secretId',
    sValidator(
      'param',
      z.object({
        clientId: z
          .string()
          .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
          .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
        secretId: z.string(),
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/settings',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/settings',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', OrganizationSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/teams',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/teams',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', TeamSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/teams/:teamId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        teamId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/teams/:teamId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        teamId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/teams/:teamId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        teamId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', TeamUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/teams/:teamId/users',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        teamId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        username: z.email().exactOptional(),
        orgMembershipStatus: z
          .string()
          .meta({ examples: ['ACTIVE'] })
          .exactOptional(),
        orgMembershipStatuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['PENDING', 'ACTIVE', 'INVITATION_EXPIRED', 'INVITATION_REJECTED']))
              .max(4),
          )
          .exactOptional(),
        userId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/teams/:teamId/users',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        teamId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', z.array(AddUserToTeamSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/teams/:teamId/users/:userId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        teamId: z.string().regex(/^([a-f0-9]{24})$/),
        userId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/teams/:teamId:addUser',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        teamId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', AddOrRemoveUserFromTeamSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/teams/:teamId:removeUser',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        teamId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', AddOrRemoveUserFromTeamSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/teams/byName/:teamName',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        teamName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/users',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        username: z.email().exactOptional(),
        orgMembershipStatus: z
          .string()
          .meta({ examples: ['ACTIVE'] })
          .exactOptional(),
        orgMembershipStatuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['PENDING', 'ACTIVE', 'INVITATION_EXPIRED', 'INVITATION_REJECTED']))
              .max(4),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/users',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', OrgUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/users/:userId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        userId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        orgMembershipStatuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['PENDING', 'ACTIVE', 'INVITATION_EXPIRED', 'INVITATION_REJECTED']))
              .max(4),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/users/:userId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        userId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/users/:userId',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        userId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', OrgUserUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/atlas/v2/orgs/:orgId/users/:userId/roles',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        userId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        envelope: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', UpdateOrgRolesForUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/users/:userId:addRole',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        userId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', AddOrRemoveOrgRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/users/:userId:removeRole',
    sValidator(
      'param',
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        userId: z.string().regex(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', AddOrRemoveOrgRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/rateLimits',
    sValidator(
      'query',
      z.object({
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        envelope: z.stringbool().default(false).exactOptional(),
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] })
          .exactOptional(),
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] })
          .exactOptional(),
        userId: z
          .string()
          .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] })
          .exactOptional(),
        ipAddress: z
          .string()
          .regex(
            /^((25[0-5]|(2[0-4]|1\d|[1-9]|)\d)(\.(?!$)|$)){4}|([0-9a-f]{1,4}:){7}[0-9a-f]{1,4}$/,
          )
          .meta({ examples: ['127.0.0.1'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Rate Limits Inspection'] })
          .exactOptional(),
        endpointPath: z
          .string()
          .meta({ examples: ['/api/atlas/v2/clusters'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/rateLimits/:endpointSetId',
    sValidator(
      'param',
      z.object({ endpointSetId: z.string().meta({ examples: ['rateLimitsInspection_group'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        envelope: z.stringbool().default(false).exactOptional(),
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] })
          .exactOptional(),
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] })
          .exactOptional(),
        userId: z
          .string()
          .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] })
          .exactOptional(),
        ipAddress: z
          .string()
          .regex(
            /^((25[0-5]|(2[0-4]|1\d|[1-9]|)\d)(\.(?!$)|$)){4}|([0-9a-f]{1,4}:){7}[0-9a-f]{1,4}$/,
          )
          .meta({ examples: ['127.0.0.1'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/skuServices',
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/skus',
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/skus/:skuId',
    sValidator('param', z.object({ skuId: z.string() })),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/unauth/controlPlaneIPAddresses',
    sValidator('query', z.object({ envelope: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/unauth/ephemeralClusters/:clusterId',
    sValidator('param', z.object({ clusterId: z.string() })),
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
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', CloudAppUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/users/:userId',
    sValidator('param', z.object({ userId: z.string().regex(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/users/byName/:userName',
    sValidator(
      'param',
      z.object({
        userName: z
          .string()
          .regex(
            /^[a-z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+\/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/,
          ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
