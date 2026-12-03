import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/alertConfigs/matchers/fieldNames',
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/clusters',
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/defaultGroupLimits',
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/defaultGroupLimits/:limitName',
    sValidator(
      'param',
      type({
        limitName:
          "'MONGODB_USERS' | 'NUM_CLUSTERS' | 'NUM_SERVERLESS_MTMS' | 'NUM_USER_CUSTOM_ROLES' | 'MAX_NETWORK_PERMISSION_ENTRIES' | 'MAX_CROSS_REGION_NETWORK_PERMISSION_ENTRIES' | 'MAX_NODES_PER_PRIVATELINK_REGION' | 'BYTES_PROCESSED_QUERY' | 'BYTES_PROCESSED_DAILY' | 'BYTES_PROCESSED_WEEKLY' | 'BYTES_PROCESSED_MONTHLY' | 'NUM_PRIVATE_SERVICE_CONNECTIONS_PER_REGION_GROUP' | 'GCP_PSC_NAT_SUBNET_MASK'",
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/eventTypes',
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/federationSettings/:federationSettingsId',
    sValidator('param', type({ federationSettingsId: type('string').and(/^([a-f0-9]{24})$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs',
    sValidator('param', type({ federationSettingsId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs/:orgId',
    sValidator(
      'param',
      type({
        federationSettingsId: type('string').and(/^([a-f0-9]{24})$/),
        orgId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs/:orgId',
    sValidator(
      'param',
      type({
        federationSettingsId: type('string').and(/^([a-f0-9]{24})$/),
        orgId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs/:orgId',
    sValidator(
      'param',
      type({
        federationSettingsId: type('string').and(/^([a-f0-9]{24})$/),
        orgId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        federationSettingsId: type('string').and(/^([a-f0-9]{24})$/),
        orgId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs/:orgId/roleMappings',
    sValidator(
      'param',
      type({
        federationSettingsId: type('string').and(/^([a-f0-9]{24})$/),
        orgId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        federationSettingsId: type('string').and(/^([a-f0-9]{24})$/),
        id: type('string').and(/^([a-f0-9]{24})$/),
        orgId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs/:orgId/roleMappings/:id',
    sValidator(
      'param',
      type({
        federationSettingsId: type('string').and(/^([a-f0-9]{24})$/),
        id: type('string').and(/^([a-f0-9]{24})$/),
        orgId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        federationSettingsId: type('string').and(/^([a-f0-9]{24})$/),
        id: type('string').and(/^([a-f0-9]{24})$/),
        orgId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/federationSettings/:federationSettingsId/identityProviders',
    sValidator('param', type({ federationSettingsId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'protocol?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'SAML' | 'OIDC'").array(),
        ),
        'idpType?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'WORKFORCE' | 'WORKLOAD'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/federationSettings/:federationSettingsId/identityProviders',
    sValidator('param', type({ federationSettingsId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        federationSettingsId: type('string').and(/^([a-f0-9]{24})$/),
        identityProviderId: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/federationSettings/:federationSettingsId/identityProviders/:identityProviderId',
    sValidator(
      'param',
      type({
        federationSettingsId: type('string').and(/^([a-f0-9]{24})$/),
        identityProviderId: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/federationSettings/:federationSettingsId/identityProviders/:identityProviderId',
    sValidator(
      'param',
      type({
        federationSettingsId: type('string').and(/^([a-f0-9]{24})$/),
        identityProviderId: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        federationSettingsId: type('string').and(/^([a-f0-9]{24})$/),
        identityProviderId: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/federationSettings/:federationSettingsId/identityProviders/:identityProviderId/metadata.xml',
    sValidator(
      'param',
      type({
        federationSettingsId: type('string').and(/^([a-f0-9]{24})$/),
        identityProviderId: type('string').and(/^([a-f0-9]{20})$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups',
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups',
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'projectOwnerId?': type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator('json', GroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', GroupUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/access',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', GroupInvitationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/accessList',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/accessList',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', type(NetworkPermissionEntrySchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/accessList/:entryValue',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        entryValue: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})|(sg\-[a-f0-9]{8})?$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/accessList/:entryValue',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        entryValue: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})|(sg\-[a-f0-9]{8})?$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/accessList/:entryValue/status',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        entryValue: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})|(sg\-[a-f0-9]{8})?$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/activityFeed',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'eventType?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(EventTypeForNdsGroupSchema).array()).and(type('unknown[] <= 20')),
          )
          .describe('List of event types to filter the activity feed.'),
        'maxDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'minDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'clusterName?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type('string[]').and(type('unknown[] <= 20')),
          )
          .describe('List of cluster names to filter the activity feed.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/aiModelApiClouds/:cloud/geographies/:geography/modelGroupNames/:modelGroupName/rateLimits',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        cloud: "'ANY'",
        geography: "'ANY'",
        modelGroupName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/aiModelApiClouds/:cloud/geographies/:geography/modelGroupNames/:modelGroupName/rateLimits',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        cloud: "'ANY'",
        geography: "'ANY'",
        modelGroupName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        cloud: "'ANY'",
        geography: "'ANY'",
        modelGroupName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/aiModelApiKeys',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/aiModelApiKeys',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), apiKeyId: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/aiModelApiKeys/:apiKeyId',
    sValidator(
      'param',
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), apiKeyId: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/aiModelApiKeys/:apiKeyId',
    sValidator(
      'param',
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), apiKeyId: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', AiModelApiKeyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/aiModelApiRateLimits',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/aiModelApiRateLimits:reset',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/alertConfigs',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/alertConfigs',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        alertConfigId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/atlas/v2/groups/:groupId/alertConfigs/:alertConfigId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        alertConfigId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        alertConfigId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/alertConfigs/:alertConfigId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        alertConfigId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        alertConfigId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/alerts',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'status?': "'OPEN' | 'TRACKING' | 'CLOSED'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/alerts/:alertId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        alertId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/alerts/:alertId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        alertId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        alertId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/apiKeys',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/apiKeys',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        apiUserId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type(UserAccessRoleAssignmentSchema)
        .array()
        .describe(
          'Explanatory text that describes this API key, the list of roles to grant this API key, or both.',
        ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/apiKeys/:apiUserId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        apiUserId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/apiKeys/:apiUserId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        apiUserId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', UpdateAtlasProjectApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/auditLog',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/auditLog',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', AuditLogSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/awsCustomDNS',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/awsCustomDNS',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), cloudProvider: "'AWS'" }),
    ),
    sValidator(
      'query',
      type({
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/backup/:cloudProvider/privateEndpoints',
    sValidator(
      'param',
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), cloudProvider: "'AWS'" }),
    ),
    sValidator(
      'query',
      type({
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        cloudProvider: "'AWS'",
        endpointId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/backup/:cloudProvider/privateEndpoints/:endpointId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        cloudProvider: "'AWS'",
        endpointId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/backup/exportBuckets',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/backup/exportBuckets',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        exportBucketId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/backup/exportBuckets/:exportBucketId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        exportBucketId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/backup/exportBuckets/:exportBucketId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        exportBucketId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', UpdateRequirePrivateNetworkingRequestViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/backupCompliancePolicy',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/atlas/v2/groups/:groupId/backupCompliancePolicy',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'overwriteBackupPolicies?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', DataProtectionSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/backupCompliancePolicy',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/cloudProviderAccess',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/cloudProviderAccess',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        cloudProvider: "'AWS' | 'AZURE' | 'GCP'",
        roleId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/cloudProviderAccess/:roleId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        roleId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/cloudProviderAccess/:roleId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        roleId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', CloudProviderAccessRoleRequestUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusterConfigurations:validate',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'use-effective-instance-fields?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'use-effective-fields-replication-specs?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator('json', ClusterConfigurationValidationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeDeletedWithRetainedBackups?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator(
      'header',
      type({
        'use-effective-instance-fields?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'use-effective-instance-fields?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'use-effective-fields-replication-specs?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator('json', LegacyAtlasClusterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'use-effective-instance-fields?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'use-effective-fields-replication-specs?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'retainBackups?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'use-effective-instance-fields?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'use-effective-fields-replication-specs?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator('json', LegacyAtlasClusterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/:clusterView/:databaseName/:collectionName/collStats/measurements',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        clusterView: "'PRIMARY' | 'SECONDARY' | 'INDIVIDUAL_PROCESS'",
        databaseName: 'string',
        collectionName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'metrics?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type
              .enumerated(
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
              )
              .describe('Metric requested for the given cluster'),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'period?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/:clusterView/collStats/namespaces',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        clusterView: "'PRIMARY' | 'SECONDARY' | 'INDIVIDUAL_PROCESS'",
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'period?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/adaptiveSettings',
    sValidator(
      'param',
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), clusterName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/adaptiveSettings',
    sValidator(
      'param',
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), clusterName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/autoEmbeddingInference',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/autoEmbeddingInference/operations/:operationId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        operationId: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/autoEmbeddingInference:reset',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/autoScalingConfiguration',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/exports',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/exports',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        exportId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/restoreJobs',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/restoreJobs',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        restoreJobId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/restoreJobs/:restoreJobId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        restoreJobId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/schedule',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/schedule',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/schedule',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pointInTimeUtcSeconds?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'oplogTs?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'oplogInc?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/:snapshotId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/:snapshotId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/:snapshotId/databases/:databaseName',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: type('string').and(/^([a-f0-9]{24})$/),
        databaseName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/:snapshotId/databases/:databaseName/collections',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: type('string').and(/^([a-f0-9]{24})$/),
        databaseName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/:snapshotId/databases/:databaseName/collections/:collectionName',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: type('string').and(/^([a-f0-9]{24})$/),
        databaseName: 'string',
        collectionName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/shardedCluster/:snapshotId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/shardedCluster/:snapshotId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/shardedClusters',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backupCheckpoints',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backupCheckpoints/:checkpointId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        checkpointId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/collStats/pinned',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/collStats/pinned',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/collectionRestoreJobs',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        jobId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/collectionRestoreJobs/:jobId/collections',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        jobId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'state?': type(
          "'NOT_STARTED' | 'IN_PROGRESS' | 'FINALIZING' | 'NOT_FOUND' | 'UNSUPPORTED' | 'SUCCESSFUL' | 'ROLLBACK' | 'NOT_RESTORED' | 'FAILED'",
        ).describe('Current state of this collection within the restore job.'),
        'sourceNamespace?': 'string',
        'targetNamespace?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/collectionRestoreJobs/:jobId/collections/:sourceNamespace',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        jobId: type('string').and(/^([a-f0-9]{24})$/),
        sourceNamespace: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/fts/indexes',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        collectionName: 'string',
        databaseName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/fts/indexes/:indexId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        indexId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/fts/indexes/:indexId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        indexId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/fts/indexes/:indexId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        indexId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/globalWrites/customZoneMapping',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/globalWrites/managedNamespaces',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        groupId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'db?': 'string',
        'collection?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/index',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/onlineArchives',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        archiveId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/onlineArchives/:archiveId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        archiveId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/onlineArchives/:archiveId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        archiveId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'startDate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600n || ctx.mustBe('at least 1199145600')),
        'endDate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600n || ctx.mustBe('at least 1199145600')),
        'archiveOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/outageSimulation',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/outageSimulation',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/overloadSimulations',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/overloadSimulations',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        simulationId: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/overloadSimulations/:simulationId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        simulationId: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/performanceAdvisor/dropIndexSuggestions',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/performanceAdvisor/schemaAdvice',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/performanceAdvisor/suggestedIndexes',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'processIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').and(
              /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
            ),
          ).array(),
        ),
        'namespaces?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'since?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600000n || ctx.mustBe('at least 1199145600000')),
        'until?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600000n || ctx.mustBe('at least 1199145600000')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/privateEndpointConnectionStrings',
    sValidator(
      'param',
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), clusterName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'status?': "'PENDING' | 'AVAILABLE' | 'FAILED'",
        'managementType?': "'SELF_MANAGED' | 'IMPORTED'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/privateEndpointConnectionStrings',
    sValidator(
      'param',
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), clusterName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: 'string',
        connectionStringId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/privateEndpointConnectionStrings/:connectionStringId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: 'string',
        connectionStringId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/privateEndpointConnectionStrings/:connectionStringId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: 'string',
        connectionStringId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/processArgs',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        namespace: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/querySampling/:namespace',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        namespace: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/queryShapeInsights/:queryShapeHash/details',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        queryShapeHash: type('string').and(/^([a-fA-F0-9]{64})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'since?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600000n || ctx.mustBe('at least 1199145600000')),
        'until?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600000n || ctx.mustBe('at least 1199145600000')),
        'processIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').and(
                /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
              ),
            ).array(),
          ).and(type('unknown[] <= 10')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/queryShapeInsights/summaries',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'since?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600000n || ctx.mustBe('at least 1199145600000')),
        'until?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600000n || ctx.mustBe('at least 1199145600000')),
        'processIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').and(
                /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
              ),
            ).array(),
          ).and(type('unknown[] <= 10')),
        ),
        'namespaces?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 10')),
        ),
        'commands?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'find' | 'distinct' | 'aggregate' | 'count' | 'insert' | 'update' | 'delete'",
              ).array(),
            )
              .and(type('unknown[] <= 7'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'MongoDB commands from which to retrieve query statistics. To include multiple commands, pass the parameter multiple times delimited with an ampersand (`&`) between each command. Omit this parameter to return results for all supported commands.',
          ),
        'nSummaries?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'series?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] <= 23'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'Query shape statistics data series to retrieve. A series represents a specific metric about query execution. To include multiple series, pass the parameter multiple times delimited with an ampersand (`&`) between each series. Omit this parameter to return results for all available series. The `P50_EXECUTION_TIME`, `P90_EXECUTION_TIME`, and `P99_EXECUTION_TIME` series are deprecated as the values they report may be inaccurate. They will be removed in a future release. The write command series (`DOCS_MATCHED`, `DOCS_MODIFIED`, `DOCS_UPSERTED`, `DOCS_DELETED`, `DOCS_INSERTED`, `KEYS_INSERTED`, `KEYS_DELETED`) return data only for clusters running MongoDB 9.0 or later with write query shape statistics enabled for the project.',
          ),
        'queryShapeHashes?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(type('string').and(/^([a-fA-F0-9]{64})$/)).array()).and(
              type('unknown[] <= 10'),
            ),
          )
          .describe(
            'A list of SHA256 hashes of desired query shapes, output by MongoDB commands like `$queryStats` and `$explain` or slow query logs. To include multiple series, pass the parameter multiple times delimited with an ampersand (`&`) between each series. Omit this parameter to return results for all available series.',
          ),
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/queryShapes',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'status?': "'REJECTED'",
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/queryShapes/:queryShapeHash',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        queryShapeHash: type('string').and(/^([a-fA-F0-9]{64})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/queryShapes/:queryShapeHash',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        queryShapeHash: type('string').and(/^([a-fA-F0-9]{64})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/restoreJobs',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'batchId?': type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/restoreJobs',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        jobId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/deployment',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/deployment',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/deployment',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        collectionName: 'string',
        databaseName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes/:databaseName/:collectionName/:indexName',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        collectionName: 'string',
        databaseName: 'string',
        indexName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes/:databaseName/:collectionName/:indexName',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        collectionName: 'string',
        databaseName: 'string',
        indexName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes/:databaseName/:collectionName/:indexName',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        collectionName: 'string',
        databaseName: 'string',
        indexName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        indexId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes/:indexId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        indexId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes/:indexId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        indexId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardKeyAnalyses',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        analysisId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardKeyAnalyses/operations',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardKeyAnalyses/operations/:operationId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        operationId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardMetrics',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardMetrics/:replicaSetName',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        replicaSetName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardMetrics/:replicaSetName/measurements',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        replicaSetName: type('string').and(/^[A-Za-z0-9][A-Za-z0-9_-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'm?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type(
                "'SYSTEM_CPU' | 'SYSTEM_MEMORY' | 'SYSTEM_NETWORK' | 'DISK_IOPS' | 'DISK_LATENCY' | 'DISK_THROUGHPUT' | 'DISK_SPACE' | 'CONNECTIONS' | 'OPCOUNTERS' | 'QUEUES' | 'REPLICATION_LAG'",
              ).describe('One measurement to return.'),
            ).array(),
          )
            .and(type('1 <= unknown[] <= 20'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'granularity?': "'PT30S' | 'PT1M' | 'PT3M' | 'PT15M' | 'PT1H' | 'PT3H'",
        'period?': 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'nodeType?': "'ALL' | 'PRIMARIES' | 'SECONDARIES'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardMetrics:listMeasurements',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'm?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type(
                "'SYSTEM_CPU' | 'SYSTEM_MEMORY' | 'SYSTEM_NETWORK' | 'DISK_IOPS' | 'DISK_LATENCY' | 'DISK_THROUGHPUT' | 'DISK_SPACE' | 'CONNECTIONS' | 'OPCOUNTERS' | 'QUEUES' | 'REPLICATION_LAG'",
              ).describe('One measurement to return.'),
            ).array(),
          )
            .and(type('1 <= unknown[] <= 20'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'granularity?': "'PT30S' | 'PT1M' | 'PT3M' | 'PT15M' | 'PT1H' | 'PT3H'",
        'period?': 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'nodeType?': "'ALL' | 'PRIMARIES' | 'SECONDARIES'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardingInsights',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardingRecommendations',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/snapshotSchedule',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/snapshotSchedule',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'completed?': "'all' | 'true' | 'false'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/snapshots/:snapshotId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/snapshots/:snapshotId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/snapshots/:snapshotId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/sqlInterface',
    sValidator(
      'param',
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), clusterName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName:grantMongoDBEmployeeAccess',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName:unpinFeatureCompatibilityVersion',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:hostName/logs/:logName.gz',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        hostName: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?$/,
        ),
        logName: "'mongodb' | 'mongos' | 'mongodb-audit-log' | 'mongos-audit-log'",
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'endDate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600n || ctx.mustBe('at least 1199145600')),
        'startDate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600n || ctx.mustBe('at least 1199145600')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/provider/regions',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'providers?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tier?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/tenantUpgrade',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', LegacyAtlasTenantClusterUpgradeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/tenantUpgradeToServerless',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', ServerlessInstanceDescriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/collStats/metrics',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/containers',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        providerName: "'AWS' | 'AZURE' | 'GCP'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/containers',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        containerId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/containers/:containerId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        containerId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/containers/:containerId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        containerId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', CloudProviderContainerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/containers/all',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/customDBRoles/roles',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/customDBRoles/roles',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), roleName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/customDBRoles/roles/:roleName',
    sValidator(
      'param',
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), roleName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/customDBRoles/roles/:roleName',
    sValidator(
      'param',
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), roleName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', UpdateCustomDBRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/dataFederation',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'type?': "'USER' | 'ONLINE_ARCHIVE'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/dataFederation',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'skipRoleValidation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator('json', DataLakeTenantSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/dataFederation/:tenantName',
    sValidator(
      'param',
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), tenantName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/dataFederation/:tenantName',
    sValidator(
      'param',
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), tenantName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/dataFederation/:tenantName',
    sValidator(
      'param',
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), tenantName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        skipRoleValidation: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), tenantName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/dataFederation/:tenantName/limits/:limitName',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        limitName:
          "'bytesProcessed.query' | 'bytesProcessed.daily' | 'bytesProcessed.weekly' | 'bytesProcessed.monthly'",
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/dataFederation/:tenantName/limits/:limitName',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        limitName:
          "'bytesProcessed.query' | 'bytesProcessed.daily' | 'bytesProcessed.weekly' | 'bytesProcessed.monthly'",
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/dataFederation/:tenantName/limits/:limitName',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        limitName:
          "'bytesProcessed.query' | 'bytesProcessed.daily' | 'bytesProcessed.weekly' | 'bytesProcessed.monthly'",
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), tenantName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'endDate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startDate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/databaseUsers',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/databaseUsers',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        databaseName: 'string',
        username: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/databaseUsers/:databaseName/:username',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        databaseName: 'string',
        username: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/databaseUsers/:databaseName/:username',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        databaseName: 'string',
        username: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), username: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/databaseUsers/:username/certs',
    sValidator(
      'param',
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), username: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'authResult?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'end?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600000n || ctx.mustBe('at least 1199145600000')),
        'ipAddress?': type('string').and(
          /^((25[0-5]|(2[0-4]|1\d|[1-9]|)\d)(\.(?!$)|$)){4}|([0-9a-f]{1,4}:){7}[0-9a-f]{1,4}$/,
        ),
        'nLogs?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 20000',
          ),
        'start?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600000n || ctx.mustBe('at least 1199145600000')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/dbAccessHistory/processes/:hostname',
    sValidator(
      'param',
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), hostname: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'authResult?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'end?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600000n || ctx.mustBe('at least 1199145600000')),
        'ipAddress?': type('string').and(
          /^((25[0-5]|(2[0-4]|1\d|[1-9]|)\d)(\.(?!$)|$)){4}|([0-9a-f]{1,4}:){7}[0-9a-f]{1,4}$/,
        ),
        'nLogs?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 20000',
          ),
        'start?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600000n || ctx.mustBe('at least 1199145600000')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/encryptionAtRest',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/encryptionAtRest',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), cloudProvider: "'AZURE' | 'AWS'" }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/encryptionAtRest/:cloudProvider/privateEndpoints',
    sValidator(
      'param',
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), cloudProvider: "'AZURE' | 'AWS'" }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        cloudProvider: "'AZURE' | 'AWS'",
        endpointId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/encryptionAtRest/:cloudProvider/privateEndpoints/:endpointId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        cloudProvider: "'AZURE' | 'AWS'",
        endpointId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/events',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'clusterNames?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)).array(),
        ),
        'eventType?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(EventTypeForNdsGroupSchema).array(),
        ),
        'excludedEventType?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(EventTypeForNdsGroupSchema).array(),
        ),
        'includeRaw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'maxDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'minDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/events/:eventId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        eventId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeRaw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/flexClusters',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/flexClusters',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        name: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/flexClusters/:name',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        name: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/flexClusters/:name',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        name: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        name: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        groupId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        name: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/flexClusters/:name/backup/restoreJobs',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        name: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        name: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        restoreJobId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/flexClusters/:name/backup/snapshots',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        name: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/flexClusters/:name/backup/snapshots/:snapshotId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        name: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/flexClusters:tenantUpgrade',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        processId: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
        groupId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/hosts/:processId/fts/metrics/indexes/:databaseName/:collectionName/:indexName/measurements',
    sValidator(
      'param',
      type({
        processId: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
        indexName: 'string',
        databaseName: 'string',
        collectionName: 'string',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        granularity: 'string',
        'period?': 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        metrics: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'INDEX_SIZE_ON_DISK' | 'NUMBER_OF_DELETES' | 'NUMBER_OF_ERROR_QUERIES' | 'NUMBER_OF_GETMORE_COMMANDS' | 'NUMBER_OF_INDEX_FIELDS' | 'NUMBER_OF_INSERTS' | 'NUMBER_OF_SUCCESS_QUERIES' | 'NUMBER_OF_UPDATES' | 'REPLICATION_LAG' | 'TOTAL_NUMBER_OF_QUERIES'",
              ).array(),
            )
              .and(type('unknown[] <= 10'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'List that contains the measurements that MongoDB Atlas reports for the associated data series.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/hosts/:processId/fts/metrics/indexes/:databaseName/:collectionName/measurements',
    sValidator(
      'param',
      type({
        processId: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
        databaseName: 'string',
        collectionName: 'string',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        granularity: 'string',
        'period?': 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        metrics: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'INDEX_SIZE_ON_DISK' | 'NUMBER_OF_DELETES' | 'NUMBER_OF_ERROR_QUERIES' | 'NUMBER_OF_GETMORE_COMMANDS' | 'NUMBER_OF_INDEX_FIELDS' | 'NUMBER_OF_INSERTS' | 'NUMBER_OF_SUCCESS_QUERIES' | 'NUMBER_OF_UPDATES' | 'REPLICATION_LAG' | 'TOTAL_NUMBER_OF_QUERIES'",
              ).array(),
            )
              .and(type('unknown[] <= 10'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'List that contains the measurements that MongoDB Atlas reports for the associated data series.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/hosts/:processId/fts/metrics/measurements',
    sValidator(
      'param',
      type({
        processId: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
        groupId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        granularity: 'string',
        'period?': 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        metrics: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'FTS_DISK_USAGE' | 'FTS_PROCESS_CPU_KERNEL' | 'FTS_PROCESS_CPU_USER' | 'FTS_PROCESS_NORMALIZED_CPU_KERNEL' | 'FTS_PROCESS_NORMALIZED_CPU_USER' | 'FTS_PROCESS_RESIDENT_MEMORY' | 'FTS_PROCESS_SHARED_MEMORY' | 'FTS_PROCESS_VIRTUAL_MEMORY' | 'JVM_CURRENT_MEMORY' | 'JVM_MAX_MEMORY' | 'PAGE_FAULTS'",
              ).array(),
            )
              .and(type('unknown[] <= 10'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            "List that contains the metrics that you want MongoDB Atlas to report for the associated data series. If you don't set this parameter, this resource returns all hardware and status metrics for the associated data series.",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/integrations',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/integrations/:integrationType',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        integrationType:
          "'PAGER_DUTY' | 'SLACK' | 'DATADOG' | 'NEW_RELIC' | 'OPS_GENIE' | 'VICTOR_OPS' | 'WEBHOOK' | 'HIP_CHAT' | 'PROMETHEUS' | 'MICROSOFT_TEAMS'",
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/atlas/v2/groups/:groupId/integrations/:integrationType',
    sValidator(
      'param',
      type({
        integrationType:
          "'PAGER_DUTY' | 'SLACK' | 'DATADOG' | 'NEW_RELIC' | 'OPS_GENIE' | 'VICTOR_OPS' | 'WEBHOOK' | 'HIP_CHAT' | 'PROMETHEUS' | 'MICROSOFT_TEAMS'",
        groupId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        integrationType:
          "'PAGER_DUTY' | 'SLACK' | 'DATADOG' | 'NEW_RELIC' | 'OPS_GENIE' | 'VICTOR_OPS' | 'WEBHOOK' | 'HIP_CHAT' | 'PROMETHEUS' | 'MICROSOFT_TEAMS'",
        groupId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        integrationType:
          "'PAGER_DUTY' | 'SLACK' | 'DATADOG' | 'NEW_RELIC' | 'OPS_GENIE' | 'VICTOR_OPS' | 'WEBHOOK' | 'HIP_CHAT' | 'PROMETHEUS' | 'MICROSOFT_TEAMS'",
        groupId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/invites',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'username?': 'string.email',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/invites',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', GroupInvitationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/invites',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        invitationId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/invites/:invitationId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        invitationId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/invites/:invitationId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        invitationId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', GroupInvitationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/ipAddresses',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/limits',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/limits/:limitName',
    sValidator(
      'param',
      type({
        limitName:
          "'atlas.project.security.databaseAccess.users' | 'atlas.project.deployment.clusters' | 'atlas.project.deployment.serverlessMTMs' | 'atlas.project.security.databaseAccess.customRoles' | 'atlas.project.security.networkAccess.entries' | 'atlas.project.security.networkAccess.crossRegionEntries' | 'atlas.project.deployment.nodesPerPrivateLinkRegion' | 'dataFederation.bytesProcessed.query' | 'dataFederation.bytesProcessed.daily' | 'dataFederation.bytesProcessed.weekly' | 'dataFederation.bytesProcessed.monthly' | 'atlas.project.deployment.privateServiceConnectionsPerRegionGroup' | 'atlas.project.deployment.privateServiceConnectionsSubnetMask'",
        groupId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/limits/:limitName',
    sValidator(
      'param',
      type({
        limitName:
          "'atlas.project.security.databaseAccess.users' | 'atlas.project.deployment.clusters' | 'atlas.project.deployment.serverlessMTMs' | 'atlas.project.security.databaseAccess.customRoles' | 'atlas.project.security.networkAccess.entries' | 'atlas.project.security.networkAccess.crossRegionEntries' | 'atlas.project.deployment.nodesPerPrivateLinkRegion' | 'dataFederation.bytesProcessed.query' | 'dataFederation.bytesProcessed.daily' | 'dataFederation.bytesProcessed.weekly' | 'dataFederation.bytesProcessed.monthly' | 'atlas.project.deployment.privateServiceConnectionsPerRegionGroup' | 'atlas.project.deployment.privateServiceConnectionsSubnetMask'",
        groupId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/limits/:limitName',
    sValidator(
      'param',
      type({
        limitName:
          "'atlas.project.security.databaseAccess.users' | 'atlas.project.deployment.clusters' | 'atlas.project.deployment.serverlessMTMs' | 'atlas.project.security.databaseAccess.customRoles' | 'atlas.project.security.networkAccess.entries' | 'atlas.project.security.networkAccess.crossRegionEntries' | 'atlas.project.deployment.nodesPerPrivateLinkRegion' | 'dataFederation.bytesProcessed.query' | 'dataFederation.bytesProcessed.daily' | 'dataFederation.bytesProcessed.weekly' | 'dataFederation.bytesProcessed.monthly' | 'atlas.project.deployment.privateServiceConnectionsPerRegionGroup' | 'atlas.project.deployment.privateServiceConnectionsSubnetMask'",
        groupId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', DataFederationLimitSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/liveMigrations',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        liveMigrationId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/atlas/v2/groups/:groupId/liveMigrations/:liveMigrationId/cutover',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        liveMigrationId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/liveMigrations/validate',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        validationId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/logIntegrations',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'integrationType?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/logIntegrations',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', LogIntegrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/logIntegrations/:id',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/), id: 'string' })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/atlas/v2/groups/:groupId/logIntegrations/:id',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/), id: 'string' })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', LogIntegrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/logIntegrations/:id',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/), id: 'string' })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/maintenanceWindow',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/maintenanceWindow',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/maintenanceWindow',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', GroupMaintenanceWindowSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/maintenanceWindow/autoDefer',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/maintenanceWindow/defer',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/managedSlowMs',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/managedSlowMs/disable',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/managedSlowMs/enable',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/mcpConfigs',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/mcpConfigs',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator('json', CreateGroupMcpConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/mcpConfigs/:mcpConfigId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        mcpConfigId: type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/mcpConfigs/:mcpConfigId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        mcpConfigId: type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'cascading?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/mcpConfigs/:mcpConfigId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        mcpConfigId: type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        mcpConfigId: type('string').and(/^[a-fA-F0-9]{24}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/mcpConfigs/:mcpConfigId/secrets',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        mcpConfigId: type('string').and(/^[a-fA-F0-9]{24}$/),
      }),
    ),
    sValidator('json', ServiceAccountSecretRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/mcpConfigs/:mcpConfigId/secrets/:secretId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        mcpConfigId: type('string').and(/^[a-fA-F0-9]{24}$/),
        secretId: type('string').and(/^[a-fA-F0-9]{24}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/mcpConfigs/:mcpConfigId/secrets/:secretId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        mcpConfigId: type('string').and(/^[a-fA-F0-9]{24}$/),
        secretId: type('string').and(/^[a-fA-F0-9]{24}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/metricIntegrations',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'integrationType?': 'string',
        'providerType?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/metricIntegrations',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), metricIntegrationId: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/atlas/v2/groups/:groupId/metricIntegrations/:metricIntegrationId',
    sValidator(
      'param',
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), metricIntegrationId: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), metricIntegrationId: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/mongoDBVersions',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cloudProvider?': "'AWS' | 'AZURE' | 'GCP' | 'TENANT'",
        'instanceSize?': 'string',
        'defaultStatus?': "'DEFAULT'",
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/mongosTopologies',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/mongosTopologies',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), clusterName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/mongosTopologies/:clusterName',
    sValidator(
      'param',
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), clusterName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/mongosTopologies/:clusterName',
    sValidator(
      'param',
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), clusterName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', MongosTopologyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/peers',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'providerName?': "'AWS' | 'AZURE' | 'GCP'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/peers',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        peerId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/peers/:peerId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        peerId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/peers/:peerId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        peerId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        cloudProvider: "'AWS' | 'AZURE' | 'GCP'",
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/:cloudProvider/endpointService/:endpointServiceId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        cloudProvider: "'AWS' | 'AZURE' | 'GCP'",
        endpointServiceId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/:cloudProvider/endpointService/:endpointServiceId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        cloudProvider: "'AWS' | 'AZURE' | 'GCP'",
        endpointServiceId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/:cloudProvider/endpointService/:endpointServiceId/endpoint',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        cloudProvider: "'AWS' | 'AZURE' | 'GCP'",
        endpointServiceId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        cloudProvider: "'AWS' | 'AZURE' | 'GCP'",
        endpointId: type('string').and(
          /^vpce-[0-9a-f]{17}|^%2[fF]subscriptions%2[fF][0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}%2[fF]resource[gG]roups%2[fF]([-\w._()]+)%2[fF]providers%2[fF]Microsoft\.Network%2[fF]privateEndpoints%2[fF]([-\w._()]+)/,
        ),
        endpointServiceId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/:cloudProvider/endpointService/:endpointServiceId/endpoint/:endpointId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        cloudProvider: "'AWS' | 'AZURE' | 'GCP'",
        endpointId: type('string').and(
          /^vpce-[0-9a-f]{17}|^%2[fF]subscriptions%2[fF][0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}%2[fF]resource[gG]roups%2[fF]([-\w._()]+)%2[fF]providers%2[fF]Microsoft\.Network%2[fF]privateEndpoints%2[fF]([-\w._()]+)/,
        ),
        endpointServiceId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/endpointService',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        endpointServiceId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', ApiAtlasModifyEndpointServiceRequestViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/regionalMode',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/regionalMode',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        instanceName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/serverless/instance/:instanceName/endpoint',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        instanceName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        instanceName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        endpointId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/serverless/instance/:instanceName/endpoint/:endpointId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        instanceName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        endpointId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/serverless/instance/:instanceName/endpoint/:endpointId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        instanceName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        endpointId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', ServerlessTenantEndpointUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/privateIpMode',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/privateIpMode',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', PrivateIPModeViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/privateNetworkSettings/endpointIds',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/privateNetworkSettings/endpointIds',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        endpointId: type('string').and(/^vpce-[0-9a-f]{17}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/privateNetworkSettings/endpointIds/:endpointId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        endpointId: type('string').and(/^vpce-[0-9a-f]{17}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        processId: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/:databaseName/:collectionName/collStats/measurements',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        processId: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
        databaseName: 'string',
        collectionName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'metrics?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type
              .enumerated(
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
              )
              .describe('Metric requested for the given process'),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'period?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/collStats/namespaces',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        processId: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'period?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/databases',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        processId: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/databases/:databaseName',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        databaseName: 'string',
        processId: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/databases/:databaseName/measurements',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        databaseName: 'string',
        processId: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'm?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type(
                "'DATABASE_AVERAGE_OBJECT_SIZE' | 'DATABASE_COLLECTION_COUNT' | 'DATABASE_DATA_SIZE' | 'DATABASE_STORAGE_SIZE' | 'DATABASE_INDEX_SIZE' | 'DATABASE_INDEX_COUNT' | 'DATABASE_EXTENT_COUNT' | 'DATABASE_OBJECT_COUNT' | 'DATABASE_VIEW_COUNT'",
              ).describe('One measurement requested for this MongoDB process.'),
            ).array(),
          )
            .and(type('1 <= unknown[] <= 10'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        granularity: 'string',
        'period?': 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/disks',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        processId: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/disks/:partitionName',
    sValidator(
      'param',
      type({
        partitionName: 'string',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        processId: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/disks/:partitionName/measurements',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        partitionName: 'string',
        processId: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'm?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type
                .enumerated(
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
                )
                .describe('One measurement requested for this MongoDB process.'),
            ).array(),
          )
            .and(type('1 <= unknown[] <= 10'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        granularity: 'string',
        'period?': 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/measurements',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        processId: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'm?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type
                .enumerated(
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
                )
                .describe('One measurement requested for this MongoDB process.'),
            ).array(),
          )
            .and(type('1 <= unknown[] <= 10'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'period?': 'string',
        granularity: 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/performanceAdvisor/namespaces',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        processId: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'duration?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'since?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600000n || ctx.mustBe('at least 1199145600000')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/performanceAdvisor/slowQueryLogs',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        processId: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'duration?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'namespaces?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'nLogs?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 20000n || ctx.mustBe('at most 20000')),
        'since?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600000n || ctx.mustBe('at least 1199145600000')),
        'includeMetrics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeReplicaState?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'includeOpType?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/performanceAdvisor/suggestedIndexes',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        processId: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'duration?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'namespaces?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'nExamples?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'nIndexes?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'since?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1199145600000n || ctx.mustBe('at least 1199145600000')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/pushBasedLogExport',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/pushBasedLogExport',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', CreatePushBasedLogExportProjectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/pushBasedLogExport',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/pushBasedLogExport',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        name: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/sampleDatasetLoad/:sampleDatasetId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        sampleDatasetId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/sandbox/:sandboxConfigId:generateClusterDescription',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        sandboxConfigId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/serverless',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/serverless/:clusterName/performanceAdvisor/autoIndexing',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/serverless/:clusterName/performanceAdvisor/autoIndexing',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clusterName: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        enable: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/serverless/:name',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        name: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/serviceAccounts',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeSystemManaged?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/serviceAccounts',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/serviceAccounts/:clientId',
    sValidator(
      'param',
      type({
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
        groupId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/serviceAccounts/:clientId',
    sValidator(
      'param',
      type({
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
        groupId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/serviceAccounts/:clientId/accessList',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type(type(ServiceAccountIPAccessListEntrySchema).array()).and(type('unknown[] <= 200')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/serviceAccounts/:clientId/accessList/:ipAddress',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
        ipAddress: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})?$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/serviceAccounts/:clientId/secrets',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
        secretId: 'string',
        groupId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/serviceAccounts/:clientId:invite',
    sValidator(
      'param',
      type({
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
        groupId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', GroupServiceAccountRoleAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/settings',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/settings',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', GroupSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/standbyLinks',
    sValidator('param', type({ groupId: type('string').and(/^[a-fA-F0-9]{24}$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/standbyLinks',
    sValidator('param', type({ groupId: type('string').and(/^[a-fA-F0-9]{24}$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', ApiStandbyLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/standbyLinks/:standbyLinkId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^[a-fA-F0-9]{24}$/),
        standbyLinkId: type('string').and(/^[a-fA-F0-9]{24}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/standbyLinks/:standbyLinkId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^[a-fA-F0-9]{24}$/),
        standbyLinkId: type('string').and(/^[a-fA-F0-9]{24}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/standbyLinks/:standbyLinkId/failovers',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^[a-fA-F0-9]{24}$/),
        standbyLinkId: type('string').and(/^[a-fA-F0-9]{24}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/standbyLinks/:standbyLinkId/failovers',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^[a-fA-F0-9]{24}$/),
        standbyLinkId: type('string').and(/^[a-fA-F0-9]{24}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', ApiStandbyLinkFailoverRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/standbyLinks/:standbyLinkId/failovers/:failoverId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^[a-fA-F0-9]{24}$/),
        standbyLinkId: type('string').and(/^[a-fA-F0-9]{24}$/),
        failoverId: type('string').and(/^[a-fA-F0-9]{24}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/standbyLinks/:standbyLinkId:inspectFailoverReadiness',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^[a-fA-F0-9]{24}$/),
        standbyLinkId: type('string').and(/^[a-fA-F0-9]{24}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streams',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), tenantName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeConnections?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName',
    sValidator(
      'param',
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), tenantName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName',
    sValidator(
      'param',
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), tenantName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), tenantName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'endDate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startDate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'spName?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections',
    sValidator(
      'param',
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), tenantName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections',
    sValidator(
      'param',
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), tenantName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        connectionName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections/:connectionName',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        connectionName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections/:connectionName',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        connectionName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        connectionName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections/:connectionName/failoverConnections',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        connectionName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        connectionName: 'string',
        failoverConnectionId: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections/:connectionName/failoverConnections/:failoverConnectionId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        connectionName: 'string',
        failoverConnectionId: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections/:connectionName/failoverConnections/:failoverConnectionId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        connectionName: 'string',
        failoverConnectionId: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), tenantName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        processorName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/processor/:processorName',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        processorName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/processor/:processorName',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        processorName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        processorName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/processor/:processorName:startWith',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        processorName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        tenantName: 'string',
        processorName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/processors',
    sValidator(
      'param',
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), tenantName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName:downloadOperationalLogs',
    sValidator(
      'param',
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), tenantName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'endDate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startDate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'spName?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/accountDetails',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        cloudProvider: 'string',
        regionName: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/activeVpcPeeringConnections',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/privateLinkConnections',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streams/privateLinkConnections',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), connectionId: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/streams/privateLinkConnections/:connectionId',
    sValidator(
      'param',
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), connectionId: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/streams/privateLinkConnections/:connectionId',
    sValidator(
      'param',
      type({ groupId: type('string').and(/^([a-f0-9]{24})$/), connectionId: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', StreamsPrivateLinkConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/vpcPeeringConnections',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        requesterAccountId: 'string',
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/streams/vpcPeeringConnections/:id',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/), id: 'string' })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streams/vpcPeeringConnections/:id:accept',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/), id: 'string' })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', VPCPeeringActionChallengeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streams/vpcPeeringConnections/:id:reject',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/), id: 'string' })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streams:withSampleConnections',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', TenantWithSampleConnectionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streamsWorkspacePrivateEndpoints',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streamsWorkspacePrivateEndpoints',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        endpointId: type('string').and(/^vpce-[a-z0-9]{17}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/streamsWorkspacePrivateEndpoints/:endpointId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        endpointId: type('string').and(/^vpce-[a-z0-9]{17}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/teams',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/teams',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', type(TeamRoleSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/teams/:teamId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        teamId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/teams/:teamId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        teamId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/teams/:teamId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        teamId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', TeamRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/userSecurity',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/userSecurity',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', UserSecuritySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/userSecurity/customerX509',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/userSecurity/ldap/userToDNMapping',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/userSecurity/ldap/verify',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        requestId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/users',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'flattenTeams?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeOrgUsers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'orgMembershipStatus?': 'string',
        'orgMembershipStatuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type("'PENDING' | 'ACTIVE' | 'INVITATION_EXPIRED' | 'INVITATION_REJECTED'").array(),
          ).and(type('unknown[] <= 4')),
        ),
        'username?': 'string.email',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/users',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        userId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'orgMembershipStatuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type("'PENDING' | 'ACTIVE' | 'INVITATION_EXPIRED' | 'INVITATION_REJECTED'").array(),
          ).and(type('unknown[] <= 4')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/users/:userId',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        userId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/atlas/v2/groups/:groupId/users/:userId/roles',
    sValidator(
      'param',
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        userId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        userId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupId: type('string').and(/^([a-f0-9]{24})$/),
        userId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', AddOrRemoveGroupRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/groups/:groupId:migrate',
    sValidator('param', type({ groupId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        groupName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs',
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs',
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', CreateOrganizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', AtlasOrganizationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/activityFeed',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'eventType?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(EventTypeForOrgSchema).array()).and(type('unknown[] <= 20')),
          )
          .describe('List of event types to filter the activity feed.'),
        'maxDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'minDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/aiModelApiClouds/:cloud/geographies/:geography/modelGroupNames/:modelGroupName/rateLimits',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        cloud: "'ANY'",
        geography: "'ANY'",
        modelGroupName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/aiModelApiKeys',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/aiModelApiKeys/:apiKeyId',
    sValidator(
      'param',
      type({ orgId: type('string').and(/^([a-f0-9]{24})$/), apiKeyId: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/aiModelApiRateLimits',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/apiKeys',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/apiKeys',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        apiUserId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/apiKeys/:apiUserId',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        apiUserId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/apiKeys/:apiUserId',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        apiUserId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        apiUserId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/apiKeys/:apiUserId/accessList',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        apiUserId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', type(UserAccessListRequestSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/apiKeys/:apiUserId/accessList/:ipAddress',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        ipAddress: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})?$/,
        ),
        apiUserId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/apiKeys/:apiUserId/accessList/:ipAddress',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        apiUserId: type('string').and(/^([a-f0-9]{24})$/),
        ipAddress: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})?$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/associatedInvoices',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'year?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 2000n || ctx.mustBe('at least 2000')),
        'includeLinkedOrgs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/billing/costExplorer/usage',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        token: type('string').narrow(
          (data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/delegationSettings',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/delegationSettings',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', OrgDelegationSettingsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/events',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'eventType?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(EventTypeForOrgSchema).array(),
        ),
        'includeRaw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'maxDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'minDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/events/:eventId',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        eventId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeRaw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/federationSettings',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/groups',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/invites',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'username?': 'string.email',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/invites',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', OrganizationInvitationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/invites',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        invitationId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/invites/:invitationId',
    sValidator(
      'param',
      type({ orgId: type('string').and(/^([a-f0-9]{24})$/), invitationId: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/invites/:invitationId',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        invitationId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', OrganizationInvitationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/invoices',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'viewLinkedInvoices?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'statusNames?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'PENDING' | 'CLOSED' | 'FORGIVEN' | 'FAILED' | 'PAID' | 'FREE' | 'PREPAID' | 'INVOICED'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'toDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'sortBy?': "'START_DATE' | 'END_DATE'",
        'orderBy?': "'desc' | 'asc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/invoices/:invoiceId',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        invoiceId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/invoices/:invoiceId/csv',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        invoiceId: type('string').and(/[0-9a-f]+/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/invoices/:invoiceId/lineItems:search',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        invoiceId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    sValidator('json', ApiPublicUsageDetailsQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/invoices/:invoiceId/reports',
    sValidator(
      'param',
      type({ orgId: type('string').and(/^([a-f0-9]{24})$/), invoiceId: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/invoices/:invoiceId/reports',
    sValidator(
      'param',
      type({ orgId: type('string').and(/^([a-f0-9]{24})$/), invoiceId: 'string' }),
    ),
    sValidator('json', InvoiceReportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/invoices/:invoiceId/reports/:reportId',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        invoiceId: 'string',
        reportId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/invoices/:invoiceId:generateAndDownloadReport',
    sValidator(
      'param',
      type({ orgId: type('string').and(/^([a-f0-9]{24})$/), invoiceId: 'string' }),
    ),
    sValidator('json', ReportGenerationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/invoices/pending',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/liveMigrations/availableProjects',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/liveMigrations/linkTokens',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', TargetOrgRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/liveMigrations/linkTokens',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/logIntegrations',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/logIntegrations',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ orgId: type('string').and(/^([a-f0-9]{24})$/), logIntegrationId: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/atlas/v2/orgs/:orgId/logIntegrations/:logIntegrationId',
    sValidator(
      'param',
      type({ orgId: type('string').and(/^([a-f0-9]{24})$/), logIntegrationId: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ orgId: type('string').and(/^([a-f0-9]{24})$/), logIntegrationId: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/maintenanceSettings',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/maintenanceSettings',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', OrganizationMaintenanceSettingsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/maintenanceSettings:reset',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/mcpConfigs',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/mcpConfigs',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator('json', CreateOrgMcpConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/mcpConfigs/:mcpConfigId',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        mcpConfigId: type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/mcpConfigs/:mcpConfigId',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        mcpConfigId: type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'cascading?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/mcpConfigs/:mcpConfigId',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        mcpConfigId: type('string').and(
          /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        mcpConfigId: type('string').and(/^[a-fA-F0-9]{24}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/mcpConfigs/:mcpConfigId/secrets',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        mcpConfigId: type('string').and(/^[a-fA-F0-9]{24}$/),
      }),
    ),
    sValidator('json', ServiceAccountSecretRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/mcpConfigs/:mcpConfigId/secrets/:secretId',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        mcpConfigId: type('string').and(/^[a-fA-F0-9]{24}$/),
        secretId: type('string').and(/^[a-fA-F0-9]{24}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/mcpConfigs/:mcpConfigId/secrets/:secretId',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        mcpConfigId: type('string').and(/^[a-fA-F0-9]{24}$/),
        secretId: type('string').and(/^[a-fA-F0-9]{24}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/nonCompliantResources',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/resourcePolicies',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/resourcePolicies',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        resourcePolicyId: type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            'Unique 24-hexadecimal character string that identifies the atlas resource policy.',
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/resourcePolicies/:resourcePolicyId',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        resourcePolicyId: type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            'Unique 24-hexadecimal character string that identifies the atlas resource policy.',
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/resourcePolicies/:resourcePolicyId',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        resourcePolicyId: type('string')
          .and(/^([a-f0-9]{24})$/)
          .describe(
            'Unique 24-hexadecimal character string that identifies the atlas resource policy.',
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', ApiAtlasResourcePolicyEditViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/resourcePolicies:validate',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', ApiAtlasResourcePolicyCreateViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/sandboxConfig',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/sandboxConfig',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        sandboxConfigId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/sandboxConfig/:sandboxConfigId',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        sandboxConfigId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/sandboxConfig/:sandboxConfigId',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        sandboxConfigId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', SandboxConfigUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeSystemManaged?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId',
    sValidator(
      'param',
      type({
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
        orgId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId',
    sValidator(
      'param',
      type({
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
        orgId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId/accessList',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type(type(ServiceAccountIPAccessListEntrySchema).array()).and(type('unknown[] <= 200')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId/accessList/:ipAddress',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
        ipAddress: type('string').and(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})?$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId/groups',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId/secrets',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        clientId: type('string').and(/^mdb_sa_id_[a-fA-F\d]{24}$/),
        secretId: 'string',
        orgId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/settings',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/settings',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', OrganizationSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/teams',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/teams',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        teamId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/teams/:teamId',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        teamId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/teams/:teamId',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        teamId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        teamId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'username?': 'string.email',
        'orgMembershipStatus?': 'string',
        'orgMembershipStatuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type("'PENDING' | 'ACTIVE' | 'INVITATION_EXPIRED' | 'INVITATION_REJECTED'").array(),
          ).and(type('unknown[] <= 4')),
        ),
        'userId?': type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/teams/:teamId/users',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        teamId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', type(AddUserToTeamSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/teams/:teamId/users/:userId',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        teamId: type('string').and(/^([a-f0-9]{24})$/),
        userId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/teams/:teamId:addUser',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        teamId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        teamId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ orgId: type('string').and(/^([a-f0-9]{24})$/), teamName: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/orgs/:orgId/users',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'username?': 'string.email',
        'orgMembershipStatus?': 'string',
        'orgMembershipStatuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type("'PENDING' | 'ACTIVE' | 'INVITATION_EXPIRED' | 'INVITATION_REJECTED'").array(),
          ).and(type('unknown[] <= 4')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/users',
    sValidator('param', type({ orgId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        userId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'orgMembershipStatuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type("'PENDING' | 'ACTIVE' | 'INVITATION_EXPIRED' | 'INVITATION_REJECTED'").array(),
          ).and(type('unknown[] <= 4')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/users/:userId',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        userId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/users/:userId',
    sValidator(
      'param',
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        userId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        userId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        userId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        orgId: type('string').and(/^([a-f0-9]{24})$/),
        userId: type('string').and(/^([a-f0-9]{24})$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'groupId?': type('string').and(/^([a-f0-9]{24})$/),
        'orgId?': type('string').and(/^([a-f0-9]{24})$/),
        'userId?': 'string',
        'ipAddress?': type('string').and(
          /^((25[0-5]|(2[0-4]|1\d|[1-9]|)\d)(\.(?!$)|$)){4}|([0-9a-f]{1,4}:){7}[0-9a-f]{1,4}$/,
        ),
        'name?': 'string',
        'endpointPath?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/rateLimits/:endpointSetId',
    sValidator('param', type({ endpointSetId: 'string' })),
    sValidator(
      'query',
      type({
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'groupId?': type('string').and(/^([a-f0-9]{24})$/),
        'orgId?': type('string').and(/^([a-f0-9]{24})$/),
        'userId?': 'string',
        'ipAddress?': type('string').and(
          /^((25[0-5]|(2[0-4]|1\d|[1-9]|)\d)(\.(?!$)|$)){4}|([0-9a-f]{1,4}:){7}[0-9a-f]{1,4}$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/skuServices',
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/skus',
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'pageNum?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/skus/:skuId',
    sValidator('param', type({ skuId: 'string' })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/unauth/controlPlaneIPAddresses',
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/unauth/ephemeralClusters/:clusterId',
    sValidator('param', type({ clusterId: 'string' })),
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
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', CloudAppUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/users/:userId',
    sValidator('param', type({ userId: type('string').and(/^([a-f0-9]{24})$/) })),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/atlas/v2/users/byName/:userName',
    sValidator(
      'param',
      type({
        userName: type('string').and(
          /^[a-z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+\/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'envelope?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
