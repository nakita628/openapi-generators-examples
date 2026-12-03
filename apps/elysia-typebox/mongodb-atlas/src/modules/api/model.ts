import { t, type UnwrapSchema } from 'elysia'
import { EventTypeForNdsGroupSchema, EventTypeForOrgSchema } from '../../components/schemas'

export const ApiModel = {
  getSystemStatusQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listAlertConfigMatcherFieldNamesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listClusterDetailsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listDefaultGroupLimitsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getDefaultGroupLimitParams: t.Object({
    limitName: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  }),
  getDefaultGroupLimitQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listEventTypesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteFederationSettingParams: t.Object({
    federationSettingsId: t.String({
      pattern: '^([a-f0-9]{24})$',
      example: '55fa922fb343282757d9554e',
    }),
  }),
  listFederationSettingConnectedOrgConfigsParams: t.Object({
    federationSettingsId: t.String({
      pattern: '^([a-f0-9]{24})$',
      example: '55fa922fb343282757d9554e',
    }),
  }),
  listFederationSettingConnectedOrgConfigsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  getFederationSettingConnectedOrgConfigParams: t.Object({
    federationSettingsId: t.String({
      pattern: '^([a-f0-9]{24})$',
      example: '55fa922fb343282757d9554e',
    }),
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  getFederationSettingConnectedOrgConfigQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  removeFederationSettingConnectedOrgConfigParams: t.Object({
    federationSettingsId: t.String({
      pattern: '^([a-f0-9]{24})$',
      example: '55fa922fb343282757d9554e',
    }),
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  removeFederationSettingConnectedOrgConfigQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  updateFederationSettingConnectedOrgConfigParams: t.Object({
    federationSettingsId: t.String({
      pattern: '^([a-f0-9]{24})$',
      example: '55fa922fb343282757d9554e',
    }),
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  updateFederationSettingConnectedOrgConfigQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  listFederationSettingConnectedOrgConfigRoleMappingsParams: t.Object({
    federationSettingsId: t.String({
      pattern: '^([a-f0-9]{24})$',
      example: '55fa922fb343282757d9554e',
    }),
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  listFederationSettingConnectedOrgConfigRoleMappingsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  createFederationSettingConnectedOrgConfigRoleMappingParams: t.Object({
    federationSettingsId: t.String({
      pattern: '^([a-f0-9]{24})$',
      example: '55fa922fb343282757d9554e',
    }),
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  createFederationSettingConnectedOrgConfigRoleMappingQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  getFederationSettingConnectedOrgConfigRoleMappingParams: t.Object({
    federationSettingsId: t.String({
      pattern: '^([a-f0-9]{24})$',
      example: '55fa922fb343282757d9554e',
    }),
    id: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  getFederationSettingConnectedOrgConfigRoleMappingQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  updateFederationSettingConnectedOrgConfigRoleMappingParams: t.Object({
    federationSettingsId: t.String({
      pattern: '^([a-f0-9]{24})$',
      example: '55fa922fb343282757d9554e',
    }),
    id: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  updateFederationSettingConnectedOrgConfigRoleMappingQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  deleteFederationSettingConnectedOrgConfigRoleMappingParams: t.Object({
    federationSettingsId: t.String({
      pattern: '^([a-f0-9]{24})$',
      example: '55fa922fb343282757d9554e',
    }),
    id: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  deleteFederationSettingConnectedOrgConfigRoleMappingQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  listFederationSettingIdentityProvidersParams: t.Object({
    federationSettingsId: t.String({
      pattern: '^([a-f0-9]{24})$',
      example: '55fa922fb343282757d9554e',
    }),
  }),
  listFederationSettingIdentityProvidersQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    protocol: t.Optional(t.Array(t.UnionEnum(['SAML', 'OIDC'], { default: 'SAML' }))),
    idpType: t.Optional(t.Array(t.UnionEnum(['WORKFORCE', 'WORKLOAD'], { default: 'WORKFORCE' }))),
  }),
  createFederationSettingIdentityProviderParams: t.Object({
    federationSettingsId: t.String({
      pattern: '^([a-f0-9]{24})$',
      example: '55fa922fb343282757d9554e',
    }),
  }),
  createFederationSettingIdentityProviderQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  getFederationSettingIdentityProviderParams: t.Object({
    federationSettingsId: t.String({
      pattern: '^([a-f0-9]{24})$',
      example: '55fa922fb343282757d9554e',
    }),
    identityProviderId: t.String({ example: '32b6e34b3d91647abb20e7b8' }),
  }),
  getFederationSettingIdentityProviderQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  deleteFederationSettingIdentityProviderParams: t.Object({
    federationSettingsId: t.String({
      pattern: '^([a-f0-9]{24})$',
      example: '55fa922fb343282757d9554e',
    }),
    identityProviderId: t.String({ example: '32b6e34b3d91647abb20e7b8' }),
  }),
  deleteFederationSettingIdentityProviderQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  updateFederationSettingIdentityProviderParams: t.Object({
    federationSettingsId: t.String({
      pattern: '^([a-f0-9]{24})$',
      example: '55fa922fb343282757d9554e',
    }),
    identityProviderId: t.String({ example: '32b6e34b3d91647abb20e7b8' }),
  }),
  updateFederationSettingIdentityProviderQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  revokeFederationSettingIdentityProviderJwksParams: t.Object({
    federationSettingsId: t.String({
      pattern: '^([a-f0-9]{24})$',
      example: '55fa922fb343282757d9554e',
    }),
    identityProviderId: t.String({ example: '32b6e34b3d91647abb20e7b8' }),
  }),
  revokeFederationSettingIdentityProviderJwksQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  getFederationSettingIdentityProviderMetadataParams: t.Object({
    federationSettingsId: t.String({
      pattern: '^([a-f0-9]{24})$',
      example: '55fa922fb343282757d9554e',
    }),
    identityProviderId: t.String({ pattern: '^([a-f0-9]{20})$', example: 'c2777a9eca931f29fc2f' }),
  }),
  listGroupsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    projectOwnerId: t.Optional(t.String({ pattern: '^([a-f0-9]{24})$' })),
  }),
  getGroupParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  getGroupQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  deleteGroupQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  updateGroupQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  addGroupAccessUserParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  addGroupAccessUserQuery: t.Object({
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  listGroupAccessListEntriesParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupAccessListEntriesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupAccessListEntryParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  createGroupAccessListEntryQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupAccessListEntryParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    entryValue: t.String({
      pattern:
        '^([0-9]{1,3}\\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\\:){1,6}\\:(%2[fF][0-9]{1,3})|(sg\\-[a-f0-9]{8})?$',
      example:
        'IPv4: 192.0.2.0%2F24 or IPv6: 2001:db8:85a3:8d3:1319:8a2e:370:7348 or IPv4 CIDR: 198.51.100.0%2f24 or IPv6 CIDR: 2001:db8::%2f58 or AWS SG: sg-903004f8',
    }),
  }),
  getGroupAccessListEntryQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupAccessListEntryParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    entryValue: t.String({
      pattern:
        '^([0-9]{1,3}\\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\\:){1,6}\\:(%2[fF][0-9]{1,3})|(sg\\-[a-f0-9]{8})?$',
      example:
        'IPv4: 192.0.2.0%2F24 or IPv6: 2001:db8:85a3:8d3:1319:8a2e:370:7348 or IPv4 CIDR: 198.51.100.0%2f24 or IPv6 CIDR: 2001:db8::%2f58 or AWS SG: sg-903004f8',
    }),
  }),
  deleteGroupAccessListEntryQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupAccessListStatusParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    entryValue: t.String({
      pattern:
        '^([0-9]{1,3}\\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\\:){1,6}\\:(%2[fF][0-9]{1,3})|(sg\\-[a-f0-9]{8})?$',
      example:
        'IPv4: 192.0.2.0%2F24 or IPv6: 2001:db8:85a3:8d3:1319:8a2e:370:7348 or IPv4 CIDR: 198.51.100.0%2f24 or IPv6 CIDR: 2001:db8::%2f58 or AWS SG: sg-903004f8',
    }),
  }),
  getGroupAccessListStatusQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupActivityFeedParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  getGroupActivityFeedQuery: t.Object({
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    eventType: t.Optional(
      t.Array(EventTypeForNdsGroupSchema, {
        maxItems: 20,
        externalDocs: {
          description: 'Event Types',
          url: 'https://www.mongodb.com/docs/atlas/reference/atlas-alert-event-types/',
        },
        description: 'List of event types to filter the activity feed.',
      }),
    ),
    maxDate: t.Optional(
      t.Date({
        externalDocs: { description: 'ISO 8601', url: 'https://en.wikipedia.org/wiki/ISO_8601' },
      }),
    ),
    minDate: t.Optional(
      t.Date({
        externalDocs: { description: 'ISO 8601', url: 'https://en.wikipedia.org/wiki/ISO_8601' },
      }),
    ),
    clusterName: t.Optional(
      t.Array(t.String(), {
        maxItems: 20,
        description: 'List of cluster names to filter the activity feed.',
      }),
    ),
  }),
  getGroupAiModelApiCloudGeographyModelGroupNameRateLimitsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    cloud: t.Literal('ANY'),
    geography: t.Literal('ANY'),
    modelGroupName: t.String(),
  }),
  getGroupAiModelApiCloudGeographyModelGroupNameRateLimitsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupAiModelApiCloudGeographyModelGroupNameRateLimitsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    cloud: t.Literal('ANY'),
    geography: t.Literal('ANY'),
    modelGroupName: t.String(),
  }),
  updateGroupAiModelApiCloudGeographyModelGroupNameRateLimitsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  resetGroupAiModelApiCloudGeographyModelGroupNameRateLimitsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    cloud: t.Literal('ANY'),
    geography: t.Literal('ANY'),
    modelGroupName: t.String(),
  }),
  resetGroupAiModelApiCloudGeographyModelGroupNameRateLimitsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupAiModelApiKeysParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupAiModelApiKeysQuery: t.Object({
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupAiModelApiKeyParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  createGroupAiModelApiKeyQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupAiModelApiKeyParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    apiKeyId: t.String(),
  }),
  getGroupAiModelApiKeyQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupAiModelApiKeyParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    apiKeyId: t.String(),
  }),
  deleteGroupAiModelApiKeyQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupAiModelApiKeyParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    apiKeyId: t.String(),
  }),
  updateGroupAiModelApiKeyQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupAiModelApiRateLimitsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  getGroupAiModelApiRateLimitsQuery: t.Object({
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  resetGroupAiModelApiRateLimitsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  resetGroupAiModelApiRateLimitsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupAlertConfigsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupAlertConfigsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupAlertConfigParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  createGroupAlertConfigQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupAlertConfigParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    alertConfigId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  getGroupAlertConfigQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupAlertConfigParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    alertConfigId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  updateGroupAlertConfigQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupAlertConfigParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    alertConfigId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  deleteGroupAlertConfigQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  toggleGroupAlertConfigParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    alertConfigId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  toggleGroupAlertConfigQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupAlertConfigAlertsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    alertConfigId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  getGroupAlertConfigAlertsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupAlertsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupAlertsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    status: t.Optional(t.UnionEnum(['OPEN', 'TRACKING', 'CLOSED'], { default: undefined })),
  }),
  getGroupAlertParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    alertId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getGroupAlertQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  acknowledgeGroupAlertParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    alertId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  acknowledgeGroupAlertQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupAlertAlertConfigsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    alertId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getGroupAlertAlertConfigsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  listGroupApiKeysParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupApiKeysQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupApiKeyParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  createGroupApiKeyQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  addGroupApiKeyParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    apiUserId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  addGroupApiKeyQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  removeGroupApiKeyParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    apiUserId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  removeGroupApiKeyQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupApiKeyRolesParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    apiUserId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  updateGroupApiKeyRolesQuery: t.Object({
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  getGroupAuditLogParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  getGroupAuditLogQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupAuditLogParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  updateGroupAuditLogQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupAwsCustomDnsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  getGroupAwsCustomDnsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  toggleGroupAwsCustomDnsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  toggleGroupAwsCustomDnsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupBackupPrivateEndpointsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    cloudProvider: t.Literal('AWS'),
  }),
  listGroupBackupPrivateEndpointsQuery: t.Object({
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  createGroupBackupPrivateEndpointParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    cloudProvider: t.Literal('AWS'),
  }),
  createGroupBackupPrivateEndpointQuery: t.Object({
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  getGroupBackupPrivateEndpointParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    cloudProvider: t.Literal('AWS'),
    endpointId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getGroupBackupPrivateEndpointQuery: t.Object({
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  deleteGroupBackupPrivateEndpointParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    cloudProvider: t.Literal('AWS'),
    endpointId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  deleteGroupBackupPrivateEndpointQuery: t.Object({
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  listGroupBackupExportBucketsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupBackupExportBucketsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupBackupExportBucketParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  createGroupBackupExportBucketQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupBackupExportBucketParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    exportBucketId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  getGroupBackupExportBucketQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  deleteGroupBackupExportBucketParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    exportBucketId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  deleteGroupBackupExportBucketQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  updateGroupBackupExportBucketParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    exportBucketId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  updateGroupBackupExportBucketQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupBackupCompliancePolicyParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  getGroupBackupCompliancePolicyQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupBackupCompliancePolicyParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  updateGroupBackupCompliancePolicyQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    overwriteBackupPolicies: t.Optional(t.Boolean({ default: true })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  disableGroupBackupCompliancePolicyParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  disableGroupBackupCompliancePolicyQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupCloudProviderAccessParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupCloudProviderAccessQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupCloudProviderAccessParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  createGroupCloudProviderAccessQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deauthorizeGroupCloudProviderAccessRoleParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    cloudProvider: t.UnionEnum(['AWS', 'AZURE', 'GCP'], { default: undefined }),
    roleId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  deauthorizeGroupCloudProviderAccessRoleQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupCloudProviderAccessParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    cloudProvider: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getGroupCloudProviderAccessQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  authorizeGroupCloudProviderAccessRoleParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    cloudProvider: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  authorizeGroupCloudProviderAccessRoleQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  validateGroupClusterConfigurationsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  validateGroupClusterConfigurationsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  validateGroupClusterConfigurationsHeaders: t.Object({
    'use-effective-instance-fields': t.Optional(t.Boolean({ default: false })),
    'use-effective-fields-replication-specs': t.Optional(t.Boolean({ default: false })),
  }),
  listGroupClustersParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupClustersQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    includeDeletedWithRetainedBackups: t.Optional(t.Boolean({ default: false })),
  }),
  listGroupClustersHeaders: t.Object({
    'use-effective-instance-fields': t.Optional(t.Boolean({ default: false })),
  }),
  createGroupClusterParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  createGroupClusterQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupClusterHeaders: t.Object({
    'use-effective-instance-fields': t.Optional(t.Boolean({ default: false })),
    'use-effective-fields-replication-specs': t.Optional(t.Boolean({ default: false })),
  }),
  getGroupClusterParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  getGroupClusterQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupClusterHeaders: t.Object({
    'use-effective-instance-fields': t.Optional(t.Boolean({ default: false })),
    'use-effective-fields-replication-specs': t.Optional(t.Boolean({ default: false })),
  }),
  deleteGroupClusterParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  deleteGroupClusterQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    retainBackups: t.Optional(t.Boolean()),
  }),
  updateGroupClusterParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  updateGroupClusterQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupClusterHeaders: t.Object({
    'use-effective-instance-fields': t.Optional(t.Boolean({ default: false })),
    'use-effective-fields-replication-specs': t.Optional(t.Boolean({ default: false })),
  }),
  listGroupClusterCollStatMeasurementsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    clusterView: t.UnionEnum(['PRIMARY', 'SECONDARY', 'INDIVIDUAL_PROCESS'], {
      default: undefined,
    }),
    databaseName: t.String({ example: 'mydb' }),
    collectionName: t.String({ example: 'mycoll' }),
  }),
  listGroupClusterCollStatMeasurementsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    metrics: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { description: 'Metric requested for the given cluster', default: undefined },
        ),
        { uniqueItems: true },
      ),
    ),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    period: t.Optional(t.String({ example: 'PT10H' })),
  }),
  getGroupClusterCollStatNamespacesParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    clusterView: t.UnionEnum(['PRIMARY', 'SECONDARY', 'INDIVIDUAL_PROCESS'], {
      default: undefined,
    }),
  }),
  getGroupClusterCollStatNamespacesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    period: t.Optional(t.String({ example: 'PT10H' })),
  }),
  getGroupClusterAdaptiveSettingsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String(),
  }),
  getGroupClusterAdaptiveSettingsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupClusterAdaptiveSettingsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String(),
  }),
  updateGroupClusterAdaptiveSettingsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupClusterAutoEmbeddingInferenceParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  getGroupClusterAutoEmbeddingInferenceQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupClusterAutoEmbeddingInferenceParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  updateGroupClusterAutoEmbeddingInferenceQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupClusterAutoEmbeddingInferenceOperationsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  listGroupClusterAutoEmbeddingInferenceOperationsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupClusterAutoEmbeddingInferenceOperationParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    operationId: t.String(),
  }),
  getGroupClusterAutoEmbeddingInferenceOperationQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  resetGroupClusterAutoEmbeddingInferenceParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  resetGroupClusterAutoEmbeddingInferenceQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  autoGroupClusterScalingConfigurationParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  autoGroupClusterScalingConfigurationQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupClusterBackupExportsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  listGroupClusterBackupExportsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  createGroupClusterBackupExportParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  createGroupClusterBackupExportQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  getGroupClusterBackupExportParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    exportId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  getGroupClusterBackupExportQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  listGroupClusterBackupRestoreJobsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  listGroupClusterBackupRestoreJobsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupClusterBackupRestoreJobParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  createGroupClusterBackupRestoreJobQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupClusterBackupRestoreJobParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    restoreJobId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getGroupClusterBackupRestoreJobQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  cancelGroupClusterBackupRestoreJobParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    restoreJobId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  cancelGroupClusterBackupRestoreJobQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupClusterBackupScheduleParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  getGroupClusterBackupScheduleQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupClusterBackupScheduleParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  deleteGroupClusterBackupScheduleQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  updateGroupClusterBackupScheduleParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  updateGroupClusterBackupScheduleQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupClusterBackupSnapshotsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  listGroupClusterBackupSnapshotsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    pointInTimeUtcSeconds: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    oplogTs: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    oplogInc: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  takeGroupClusterBackupSnapshotsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  takeGroupClusterBackupSnapshotsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupClusterBackupSnapshotParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    snapshotId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getGroupClusterBackupSnapshotQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupClusterBackupSnapshotParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    snapshotId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  deleteGroupClusterBackupSnapshotQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupClusterBackupSnapshotParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    snapshotId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  updateGroupClusterBackupSnapshotQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupClusterBackupSnapshotDatabasesParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    snapshotId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  listGroupClusterBackupSnapshotDatabasesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupClusterBackupSnapshotDatabaseParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    snapshotId: t.String({ pattern: '^([a-f0-9]{24})$' }),
    databaseName: t.String(),
  }),
  getGroupClusterBackupSnapshotDatabaseQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupClusterBackupSnapshotDatabaseCollectionsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    snapshotId: t.String({ pattern: '^([a-f0-9]{24})$' }),
    databaseName: t.String(),
  }),
  listGroupClusterBackupSnapshotDatabaseCollectionsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupClusterBackupSnapshotDatabaseCollectionParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    snapshotId: t.String({ pattern: '^([a-f0-9]{24})$' }),
    databaseName: t.String(),
    collectionName: t.String(),
  }),
  getGroupClusterBackupSnapshotDatabaseCollectionQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupClusterBackupSnapshotShardedClusterParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    snapshotId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getGroupClusterBackupSnapshotShardedClusterQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupClusterBackupSnapshotShardedClusterParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    snapshotId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  deleteGroupClusterBackupSnapshotShardedClusterQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupClusterBackupSnapshotShardedClustersParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  listGroupClusterBackupSnapshotShardedClustersQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupClusterBackupCheckpointsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  listGroupClusterBackupCheckpointsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupClusterBackupCheckpointParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    checkpointId: t.String({ pattern: '^([a-f0-9]{24})$' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  getGroupClusterBackupCheckpointQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupClusterCollStatPinnedNamespacesParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  listGroupClusterCollStatPinnedNamespacesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  pinGroupClusterCollStatPinnedNamespacesParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  pinGroupClusterCollStatPinnedNamespacesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  updateGroupClusterCollStatPinnedNamespacesParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  updateGroupClusterCollStatPinnedNamespacesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  unpinGroupClusterCollStatUnpinNamespacesParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  unpinGroupClusterCollStatUnpinNamespacesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  listGroupClusterCollectionRestoreJobsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  listGroupClusterCollectionRestoreJobsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupClusterCollectionRestoreJobParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  createGroupClusterCollectionRestoreJobQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupClusterCollectionRestoreJobParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    jobId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getGroupClusterCollectionRestoreJobQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupClusterCollectionRestoreJobCollectionsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    jobId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  listGroupClusterCollectionRestoreJobCollectionsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
          'NOT_STARTED',
          'IN_PROGRESS',
          'FINALIZING',
          'NOT_FOUND',
          'UNSUPPORTED',
          'SUCCESSFUL',
          'ROLLBACK',
          'NOT_RESTORED',
          'FAILED',
        ],
        {
          description: 'Current state of this collection within the restore job.',
          default: undefined,
        },
      ),
    ),
    sourceNamespace: t.Optional(t.String()),
    targetNamespace: t.Optional(t.String()),
  }),
  getGroupClusterCollectionRestoreJobCollectionParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    jobId: t.String({ pattern: '^([a-f0-9]{24})$' }),
    sourceNamespace: t.String(),
  }),
  getGroupClusterCollectionRestoreJobCollectionQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupClusterFtsIndexParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  createGroupClusterFtsIndexQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupClusterFtsIndexParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    collectionName: t.String(),
    databaseName: t.String(),
  }),
  listGroupClusterFtsIndexQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupClusterFtsIndexParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    databaseName: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getGroupClusterFtsIndexQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupClusterFtsIndexParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    databaseName: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  deleteGroupClusterFtsIndexQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupClusterFtsIndexParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    databaseName: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  updateGroupClusterFtsIndexQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupClusterGlobalWritesParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  getGroupClusterGlobalWritesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupClusterGlobalWriteCustomZoneMappingParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  createGroupClusterGlobalWriteCustomZoneMappingQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupClusterGlobalWriteCustomZoneMappingParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  deleteGroupClusterGlobalWriteCustomZoneMappingQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupClusterGlobalWriteManagedNamespaceParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  createGroupClusterGlobalWriteManagedNamespaceQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupClusterGlobalWriteManagedNamespacesParams: t.Object({
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  deleteGroupClusterGlobalWriteManagedNamespacesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    db: t.Optional(t.String()),
    collection: t.Optional(t.String()),
  }),
  createGroupClusterIndexRollingIndexParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  createGroupClusterIndexRollingIndexQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupClusterOnlineArchivesParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  listGroupClusterOnlineArchivesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupClusterOnlineArchiveParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  createGroupClusterOnlineArchiveQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupClusterOnlineArchiveParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    archiveId: t.String({ pattern: '^([a-f0-9]{24})$' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  getGroupClusterOnlineArchiveQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupClusterOnlineArchiveParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    archiveId: t.String({ pattern: '^([a-f0-9]{24})$' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  deleteGroupClusterOnlineArchiveQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupClusterOnlineArchiveParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    archiveId: t.String({ pattern: '^([a-f0-9]{24})$' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  updateGroupClusterOnlineArchiveQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  downloadGroupClusterOnlineArchiveQueryLogsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  downloadGroupClusterOnlineArchiveQueryLogsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    startDate: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1199145600,
        maximum: 9007199254740991,
        example: 1636481348,
      }),
    ),
    endDate: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1199145600,
        maximum: 9007199254740991,
        example: 1636481348,
      }),
    ),
    archiveOnly: t.Optional(t.Boolean({ default: false })),
  }),
  getGroupClusterOutageSimulationParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  getGroupClusterOutageSimulationQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  startGroupClusterOutageSimulationParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  startGroupClusterOutageSimulationQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  endGroupClusterOutageSimulationParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  endGroupClusterOutageSimulationQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupClusterOverloadSimulationsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  listGroupClusterOverloadSimulationsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupClusterOverloadSimulationParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  createGroupClusterOverloadSimulationQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupClusterOverloadSimulationParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    simulationId: t.String(),
  }),
  getGroupClusterOverloadSimulationQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupClusterOverloadSimulationParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    simulationId: t.String(),
  }),
  deleteGroupClusterOverloadSimulationQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupClusterPerformanceAdvisorDropIndexSuggestionsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  listGroupClusterPerformanceAdvisorDropIndexSuggestionsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: true })),
  }),
  listGroupClusterPerformanceAdvisorSchemaAdviceParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  listGroupClusterPerformanceAdvisorSchemaAdviceQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: true })),
  }),
  listGroupClusterPerformanceAdvisorSuggestedIndexesParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  listGroupClusterPerformanceAdvisorSuggestedIndexesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: true })),
    processIds: t.Optional(
      t.Array(
        t.String({
          pattern:
            '^([0-9]{1,3}\\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\\.){1,10}[a-z]+)?(\\:[0-9]{4,5})$',
        }),
      ),
    ),
    namespaces: t.Optional(t.Array(t.String())),
    since: t.Optional(
      t.Integer({ format: 'int64', minimum: 1199145600000, maximum: 9007199254740991 }),
    ),
    until: t.Optional(
      t.Integer({ format: 'int64', minimum: 1199145600000, maximum: 9007199254740991 }),
    ),
  }),
  listGroupClusterPrivateEndpointConnectionStringsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String(),
  }),
  listGroupClusterPrivateEndpointConnectionStringsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    status: t.Optional(t.UnionEnum(['PENDING', 'AVAILABLE', 'FAILED'], { default: undefined })),
    managementType: t.Optional(t.UnionEnum(['SELF_MANAGED', 'IMPORTED'], { default: undefined })),
  }),
  createGroupClusterPrivateEndpointConnectionStringParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String(),
  }),
  createGroupClusterPrivateEndpointConnectionStringQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupClusterPrivateEndpointConnectionStringParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String(),
    connectionStringId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getGroupClusterPrivateEndpointConnectionStringQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupClusterPrivateEndpointConnectionStringParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String(),
    connectionStringId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  deleteGroupClusterPrivateEndpointConnectionStringQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupClusterPrivateEndpointConnectionStringParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String(),
    connectionStringId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  updateGroupClusterPrivateEndpointConnectionStringQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupClusterProcessArgsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  getGroupClusterProcessArgsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupClusterProcessArgsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  updateGroupClusterProcessArgsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupClusterQuerySamplingParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  createGroupClusterQuerySamplingQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupClusterQuerySamplingParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    namespace: t.String({ example: 'sales.orders' }),
  }),
  getGroupClusterQuerySamplingQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupClusterQuerySamplingParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    namespace: t.String({ example: 'sales.orders' }),
  }),
  deleteGroupClusterQuerySamplingQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupClusterQueryShapeInsightDetailsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    queryShapeHash: t.String({ pattern: '^([a-fA-F0-9]{64})$' }),
  }),
  getGroupClusterQueryShapeInsightDetailsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    since: t.Optional(
      t.Integer({ format: 'int64', minimum: 1199145600000, maximum: 9007199254740991 }),
    ),
    until: t.Optional(
      t.Integer({ format: 'int64', minimum: 1199145600000, maximum: 9007199254740991 }),
    ),
    processIds: t.Optional(
      t.Array(
        t.String({
          pattern:
            '^([0-9]{1,3}\\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\\.){1,10}[a-z]+)?(\\:[0-9]{4,5})$',
        }),
        { maxItems: 10 },
      ),
    ),
  }),
  listGroupClusterQueryShapeInsightSummariesParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  listGroupClusterQueryShapeInsightSummariesQuery: t.Object({
    since: t.Optional(
      t.Integer({ format: 'int64', minimum: 1199145600000, maximum: 9007199254740991 }),
    ),
    until: t.Optional(
      t.Integer({ format: 'int64', minimum: 1199145600000, maximum: 9007199254740991 }),
    ),
    processIds: t.Optional(
      t.Array(
        t.String({
          pattern:
            '^([0-9]{1,3}\\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\\.){1,10}[a-z]+)?(\\:[0-9]{4,5})$',
        }),
        { maxItems: 10 },
      ),
    ),
    namespaces: t.Optional(t.Array(t.String(), { maxItems: 10 })),
    commands: t.Optional(
      t.Array(
        t.UnionEnum(['find', 'distinct', 'aggregate', 'count', 'insert', 'update', 'delete'], {
          default: undefined,
        }),
        {
          maxItems: 7,
          uniqueItems: true,
          description:
            'MongoDB commands from which to retrieve query statistics. To include multiple commands, pass the parameter multiple times delimited with an ampersand (`&`) between each command. Omit this parameter to return results for all supported commands.',
        },
      ),
    ),
    nSummaries: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 100, default: 100 })),
    series: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          maxItems: 23,
          uniqueItems: true,
          description:
            'Query shape statistics data series to retrieve. A series represents a specific metric about query execution. To include multiple series, pass the parameter multiple times delimited with an ampersand (`&`) between each series. Omit this parameter to return results for all available series. The `P50_EXECUTION_TIME`, `P90_EXECUTION_TIME`, and `P99_EXECUTION_TIME` series are deprecated as the values they report may be inaccurate. They will be removed in a future release. The write command series (`DOCS_MATCHED`, `DOCS_MODIFIED`, `DOCS_UPSERTED`, `DOCS_DELETED`, `DOCS_INSERTED`, `KEYS_INSERTED`, `KEYS_DELETED`) return data only for clusters running MongoDB 9.0 or later with write query shape statistics enabled for the project.',
        },
      ),
    ),
    queryShapeHashes: t.Optional(
      t.Array(t.String({ pattern: '^([a-fA-F0-9]{64})$' }), {
        maxItems: 10,
        description:
          'A list of SHA256 hashes of desired query shapes, output by MongoDB commands like `$queryStats` and `$explain` or slow query logs. To include multiple series, pass the parameter multiple times delimited with an ampersand (`&`) between each series. Omit this parameter to return results for all available series.',
      }),
    ),
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupClusterQueryShapesParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  listGroupClusterQueryShapesQuery: t.Object({
    status: t.Optional(t.Literal('REJECTED', { default: 'REJECTED' })),
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupClusterQueryShapeParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    queryShapeHash: t.String({ pattern: '^([a-fA-F0-9]{64})$' }),
  }),
  getGroupClusterQueryShapeQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupClusterQueryShapeParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    queryShapeHash: t.String({ pattern: '^([a-fA-F0-9]{64})$' }),
  }),
  updateGroupClusterQueryShapeQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  restartGroupClusterPrimariesParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  restartGroupClusterPrimariesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupClusterRestoreJobsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  listGroupClusterRestoreJobsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    batchId: t.Optional(t.String({ pattern: '^([a-f0-9]{24})$' })),
  }),
  createGroupClusterRestoreJobParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  createGroupClusterRestoreJobQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupClusterRestoreJobParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    jobId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getGroupClusterRestoreJobQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupClusterSearchDeploymentParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  getGroupClusterSearchDeploymentQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupClusterSearchDeploymentParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  createGroupClusterSearchDeploymentQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupClusterSearchDeploymentParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  deleteGroupClusterSearchDeploymentQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupClusterSearchDeploymentParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  updateGroupClusterSearchDeploymentQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupClusterSearchIndexesParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  listGroupClusterSearchIndexesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupClusterSearchIndexParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  createGroupClusterSearchIndexQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupClusterSearchIndexParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    collectionName: t.String(),
    databaseName: t.String(),
  }),
  listGroupClusterSearchIndexQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupClusterSearchIndexByNameParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    collectionName: t.String(),
    databaseName: t.String(),
    indexName: t.String(),
  }),
  getGroupClusterSearchIndexByNameQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupClusterSearchIndexByNameParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    collectionName: t.String(),
    databaseName: t.String(),
    indexName: t.String(),
  }),
  deleteGroupClusterSearchIndexByNameQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupClusterSearchIndexByNameParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    collectionName: t.String(),
    databaseName: t.String(),
    indexName: t.String(),
  }),
  updateGroupClusterSearchIndexByNameQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupClusterSearchIndexParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    databaseName: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getGroupClusterSearchIndexQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupClusterSearchIndexParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    databaseName: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  deleteGroupClusterSearchIndexQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupClusterSearchIndexParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    databaseName: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  updateGroupClusterSearchIndexQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupClusterShardKeyAnalysesParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  listGroupClusterShardKeyAnalysesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupClusterShardKeyAnalysisParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  createGroupClusterShardKeyAnalysisQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupClusterShardKeyAnalysisParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    analysisId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getGroupClusterShardKeyAnalysisQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupClusterShardKeyAnalysisOperationsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  listGroupClusterShardKeyAnalysisOperationsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupClusterShardKeyAnalysisOperationParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    operationId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getGroupClusterShardKeyAnalysisOperationQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupClusterShardMetricsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  listGroupClusterShardMetricsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupClusterShardMetricParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    replicaSetName: t.String(),
  }),
  getGroupClusterShardMetricQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupClusterShardMetricMeasurementsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    replicaSetName: t.String({
      pattern: '^[A-Za-z0-9][A-Za-z0-9_-]*$',
      example: 'atlas-12vorz-shard-0',
    }),
  }),
  getGroupClusterShardMetricMeasurementsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    m: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { description: 'One measurement to return.', default: undefined },
        ),
        { minItems: 1, maxItems: 20, uniqueItems: true },
      ),
    ),
    granularity: t.Optional(
      t.UnionEnum(['PT30S', 'PT1M', 'PT3M', 'PT15M', 'PT1H', 'PT3H'], {
        example: 'PT1M',
        default: undefined,
      }),
    ),
    period: t.Optional(t.String({ example: 'PT10H' })),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    nodeType: t.Optional(t.UnionEnum(['ALL', 'PRIMARIES', 'SECONDARIES'], { default: 'ALL' })),
  }),
  listGroupClusterShardMetricMeasurementsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  listGroupClusterShardMetricMeasurementsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    m: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { description: 'One measurement to return.', default: undefined },
        ),
        { minItems: 1, maxItems: 20, uniqueItems: true },
      ),
    ),
    granularity: t.Optional(
      t.UnionEnum(['PT30S', 'PT1M', 'PT3M', 'PT15M', 'PT1H', 'PT3H'], {
        example: 'PT1M',
        default: undefined,
      }),
    ),
    period: t.Optional(t.String({ example: 'PT10H' })),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    nodeType: t.Optional(t.UnionEnum(['ALL', 'PRIMARIES', 'SECONDARIES'], { default: 'ALL' })),
  }),
  getGroupClusterShardingInsightsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  getGroupClusterShardingInsightsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupClusterShardingRecommendationsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  getGroupClusterShardingRecommendationsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupClusterSnapshotScheduleParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  getGroupClusterSnapshotScheduleQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupClusterSnapshotScheduleParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  updateGroupClusterSnapshotScheduleQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupClusterSnapshotsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  listGroupClusterSnapshotsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    completed: t.Optional(t.UnionEnum(['all', 'true', 'false'], { default: 'true' })),
  }),
  getGroupClusterSnapshotParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    snapshotId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getGroupClusterSnapshotQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupClusterSnapshotParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    snapshotId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  deleteGroupClusterSnapshotQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupClusterSnapshotParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    snapshotId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  updateGroupClusterSnapshotQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupClusterSqlInterfaceParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  getGroupClusterSqlInterfaceQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupClusterSqlInterfaceParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String(),
  }),
  updateGroupClusterSqlInterfaceQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupClusterStatusParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  getGroupClusterStatusQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupClusterProviderRegionsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupClusterProviderRegionsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    providers: t.Optional(t.Array(t.String())),
    tier: t.Optional(t.String()),
  }),
  upgradeGroupClusterTenantUpgradeParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  upgradeGroupClusterTenantUpgradeQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  upgradeGroupClusterTenantUpgradeToServerlessParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  upgradeGroupClusterTenantUpgradeToServerlessQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupCollStatMetricsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupCollStatMetricsQuery: t.Object({ envelope: t.Optional(t.Boolean({ default: false })) }),
  listGroupContainersParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupContainersQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    providerName: t.UnionEnum(['AWS', 'AZURE', 'GCP'], { default: 'AWS' }),
  }),
  createGroupContainerParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  createGroupContainerQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupContainerParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    containerId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  getGroupContainerQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupContainerParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    containerId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  deleteGroupContainerQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupContainerParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    containerId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  updateGroupContainerQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupContainerAllParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupContainerAllQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupCustomDbRoleRolesParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupCustomDbRoleRolesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupCustomDbRoleRoleParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  createGroupCustomDbRoleRoleQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupCustomDbRoleRoleParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    roleName: t.String(),
  }),
  getGroupCustomDbRoleRoleQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupCustomDbRoleRoleParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    roleName: t.String(),
  }),
  deleteGroupCustomDbRoleRoleQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupCustomDbRoleRoleParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    roleName: t.String(),
  }),
  updateGroupCustomDbRoleRoleQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupDataFederationParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupDataFederationQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    type: t.Optional(t.UnionEnum(['USER', 'ONLINE_ARCHIVE'], { default: 'USER' })),
  }),
  createGroupDataFederationParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  createGroupDataFederationQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    skipRoleValidation: t.Optional(t.Boolean({ default: false })),
  }),
  getGroupDataFederationParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    tenantName: t.String(),
  }),
  getGroupDataFederationQuery: t.Object({ envelope: t.Optional(t.Boolean({ default: false })) }),
  deleteGroupDataFederationParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    tenantName: t.String(),
  }),
  deleteGroupDataFederationQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupDataFederationParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    tenantName: t.String(),
  }),
  updateGroupDataFederationQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    skipRoleValidation: t.Boolean(),
  }),
  listGroupDataFederationLimitsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    tenantName: t.String(),
  }),
  listGroupDataFederationLimitsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupDataFederationLimitParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    tenantName: t.String(),
    limitName: t.UnionEnum(
      [
        'bytesProcessed.query',
        'bytesProcessed.daily',
        'bytesProcessed.weekly',
        'bytesProcessed.monthly',
      ],
      { default: undefined },
    ),
  }),
  getGroupDataFederationLimitQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupDataFederationLimitParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    tenantName: t.String(),
    limitName: t.UnionEnum(
      [
        'bytesProcessed.query',
        'bytesProcessed.daily',
        'bytesProcessed.weekly',
        'bytesProcessed.monthly',
      ],
      { default: undefined },
    ),
  }),
  deleteGroupDataFederationLimitQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  setGroupDataFederationLimitParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    tenantName: t.String(),
    limitName: t.UnionEnum(
      [
        'bytesProcessed.query',
        'bytesProcessed.daily',
        'bytesProcessed.weekly',
        'bytesProcessed.monthly',
      ],
      { default: undefined },
    ),
  }),
  setGroupDataFederationLimitQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  downloadGroupDataFederationQueryLogsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    tenantName: t.String(),
  }),
  downloadGroupDataFederationQueryLogsQuery: t.Object({
    endDate: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1636481348 }),
    ),
    startDate: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1636466948 }),
    ),
  }),
  listGroupDatabaseUsersParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupDatabaseUsersQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupDatabaseUserParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  createGroupDatabaseUserQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupDatabaseUserParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    databaseName: t.String(),
    username: t.String({
      example:
        'SCRAM-SHA: dylan or AWS IAM: arn:aws:iam::123456789012:user/sales/enterprise/DylanBloggs or x.509/LDAP: CN=Dylan Bloggs,OU=Enterprise,OU=Sales,DC=Example,DC=COM or OIDC: IdPIdentifier/IdPGroupName',
    }),
  }),
  getGroupDatabaseUserQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupDatabaseUserParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    databaseName: t.String(),
    username: t.String({
      example:
        'SCRAM-SHA: dylan or AWS IAM: arn:aws:iam::123456789012:user/sales/enterprise/DylanBloggs or x.509/LDAP: CN=Dylan Bloggs,OU=Enterprise,OU=Sales,DC=Example,DC=COM or OIDC: IdPIdentifier/IdPGroupName',
    }),
  }),
  deleteGroupDatabaseUserQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupDatabaseUserParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    databaseName: t.String(),
    username: t.String({
      example:
        'SCRAM-SHA: dylan or AWS IAM: arn:aws:iam::123456789012:user/sales/enterprise/DylanBloggs or x.509/LDAP: CN=Dylan Bloggs,OU=Enterprise,OU=Sales,DC=Example,DC=COM or OIDC: IdPIdentifier/IdPGroupName',
    }),
  }),
  updateGroupDatabaseUserQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupDatabaseUserCertsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    databaseName: t.String(),
  }),
  listGroupDatabaseUserCertsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupDatabaseUserCertParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    databaseName: t.String(),
  }),
  createGroupDatabaseUserCertQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupDbAccessHistoryClusterParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  getGroupDbAccessHistoryClusterQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    authResult: t.Optional(t.Boolean()),
    end: t.Optional(
      t.Integer({ format: 'int64', minimum: 1199145600000, maximum: 9007199254740991 }),
    ),
    ipAddress: t.Optional(
      t.String({
        pattern:
          '^((25[0-5]|(2[0-4]|1\\d|[1-9]|)\\d)(\\.(?!$)|$)){4}|([0-9a-f]{1,4}:){7}[0-9a-f]{1,4}$',
      }),
    ),
    nLogs: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 20000, default: 20000 })),
    start: t.Optional(
      t.Integer({ format: 'int64', minimum: 1199145600000, maximum: 9007199254740991 }),
    ),
  }),
  getGroupDbAccessHistoryProcessParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    hostname: t.String(),
  }),
  getGroupDbAccessHistoryProcessQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    authResult: t.Optional(t.Boolean()),
    end: t.Optional(
      t.Integer({ format: 'int64', minimum: 1199145600000, maximum: 9007199254740991 }),
    ),
    ipAddress: t.Optional(
      t.String({
        pattern:
          '^((25[0-5]|(2[0-4]|1\\d|[1-9]|)\\d)(\\.(?!$)|$)){4}|([0-9a-f]{1,4}:){7}[0-9a-f]{1,4}$',
      }),
    ),
    nLogs: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 20000, default: 20000 })),
    start: t.Optional(
      t.Integer({ format: 'int64', minimum: 1199145600000, maximum: 9007199254740991 }),
    ),
  }),
  getGroupEncryptionAtRestParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  getGroupEncryptionAtRestQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupEncryptionAtRestParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  updateGroupEncryptionAtRestQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupEncryptionAtRestPrivateEndpointsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    cloudProvider: t.UnionEnum(['AZURE', 'AWS'], { default: undefined }),
  }),
  listGroupEncryptionAtRestPrivateEndpointsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  createGroupEncryptionAtRestPrivateEndpointParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    cloudProvider: t.UnionEnum(['AZURE', 'AWS'], { default: undefined }),
  }),
  createGroupEncryptionAtRestPrivateEndpointQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupEncryptionAtRestPrivateEndpointParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    cloudProvider: t.UnionEnum(['AZURE', 'AWS'], { default: undefined }),
    endpointId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getGroupEncryptionAtRestPrivateEndpointQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  requestGroupEncryptionAtRestPrivateEndpointDeletionParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    cloudProvider: t.UnionEnum(['AZURE', 'AWS'], { default: undefined }),
    endpointId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  requestGroupEncryptionAtRestPrivateEndpointDeletionQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupEventsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupEventsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    clusterNames: t.Optional(t.Array(t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }))),
    eventType: t.Optional(t.Array(EventTypeForNdsGroupSchema)),
    excludedEventType: t.Optional(t.Array(EventTypeForNdsGroupSchema)),
    includeRaw: t.Optional(t.Boolean({ default: false })),
    maxDate: t.Optional(
      t.Date({
        externalDocs: { description: 'ISO 8601', url: 'https://en.wikipedia.org/wiki/ISO_8601' },
      }),
    ),
    minDate: t.Optional(
      t.Date({
        externalDocs: { description: 'ISO 8601', url: 'https://en.wikipedia.org/wiki/ISO_8601' },
      }),
    ),
  }),
  getGroupEventParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    eventId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getGroupEventQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    includeRaw: t.Optional(t.Boolean({ default: false })),
  }),
  listGroupFlexClustersParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupFlexClustersQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupFlexClusterParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  createGroupFlexClusterQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupFlexClusterParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    name: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  getGroupFlexClusterQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupFlexClusterParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    name: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  deleteGroupFlexClusterQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupFlexClusterParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    name: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  updateGroupFlexClusterQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  downloadGroupFlexClusterBackupParams: t.Object({
    name: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  downloadGroupFlexClusterBackupQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupFlexClusterBackupRestoreJobsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    name: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  listGroupFlexClusterBackupRestoreJobsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupFlexClusterBackupRestoreJobParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    name: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  createGroupFlexClusterBackupRestoreJobQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupFlexClusterBackupRestoreJobParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    name: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    restoreJobId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getGroupFlexClusterBackupRestoreJobQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupFlexClusterBackupSnapshotsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    name: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  listGroupFlexClusterBackupSnapshotsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  getGroupFlexClusterBackupSnapshotParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    name: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    snapshotId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  getGroupFlexClusterBackupSnapshotQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  tenantGroupFlexClusterUpgradeParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  tenantGroupFlexClusterUpgradeQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupHostFtsMetricsParams: t.Object({
    processId: t.String({
      pattern:
        '^([0-9]{1,3}\\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\\.){1,10}[a-z]+)?(\\:[0-9]{4,5})$',
      example: 'my.host.name.com:27017',
    }),
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupHostFtsMetricsQuery: t.Object({ envelope: t.Optional(t.Boolean({ default: false })) }),
  getGroupHostFtsMetricIndexMeasurementsParams: t.Object({
    processId: t.String({
      pattern:
        '^([0-9]{1,3}\\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\\.){1,10}[a-z]+)?(\\:[0-9]{4,5})$',
      example: 'my.host.name.com:27017',
    }),
    indexName: t.String({ example: 'myindex' }),
    databaseName: t.String({ example: 'mydb' }),
    collectionName: t.String({ example: 'mycoll' }),
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  getGroupHostFtsMetricIndexMeasurementsQuery: t.Object({
    granularity: t.String({ example: 'PT1M' }),
    period: t.Optional(t.String({ example: 'PT10H' })),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    envelope: t.Optional(t.Boolean({ default: false })),
    metrics: t.Array(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      {
        maxItems: 10,
        uniqueItems: true,
        description:
          'List that contains the measurements that MongoDB Atlas reports for the associated data series.',
      },
    ),
  }),
  listGroupHostFtsMetricIndexMeasurementsParams: t.Object({
    processId: t.String({
      pattern:
        '^([0-9]{1,3}\\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\\.){1,10}[a-z]+)?(\\:[0-9]{4,5})$',
      example: 'my.host.name.com:27017',
    }),
    databaseName: t.String({ example: 'mydb' }),
    collectionName: t.String({ example: 'mycoll' }),
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupHostFtsMetricIndexMeasurementsQuery: t.Object({
    granularity: t.String({ example: 'PT1M' }),
    period: t.Optional(t.String({ example: 'PT10H' })),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    envelope: t.Optional(t.Boolean({ default: false })),
    metrics: t.Array(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      {
        maxItems: 10,
        uniqueItems: true,
        description:
          'List that contains the measurements that MongoDB Atlas reports for the associated data series.',
      },
    ),
  }),
  listGroupHostFtsMetricMeasurementsParams: t.Object({
    processId: t.String({
      pattern:
        '^([0-9]{1,3}\\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\\.){1,10}[a-z]+)?(\\:[0-9]{4,5})$',
      example: 'my.host.name.com:27017',
    }),
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupHostFtsMetricMeasurementsQuery: t.Object({
    granularity: t.String({ example: 'PT1M' }),
    period: t.Optional(t.String({ example: 'PT10H' })),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    envelope: t.Optional(t.Boolean({ default: false })),
    metrics: t.Array(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      {
        maxItems: 10,
        uniqueItems: true,
        description:
          "List that contains the metrics that you want MongoDB Atlas to report for the associated data series. If you don't set this parameter, this resource returns all hardware and status metrics for the associated data series.",
      },
    ),
  }),
  listGroupIntegrationsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupIntegrationsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupIntegrationParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    integrationType: t.UnionEnum(
      [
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
      ],
      { title: 'Integration Type', default: undefined },
    ),
  }),
  getGroupIntegrationQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupIntegrationParams: t.Object({
    integrationType: t.UnionEnum(
      [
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
      ],
      { title: 'Integration Type', default: undefined },
    ),
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  updateGroupIntegrationQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupIntegrationParams: t.Object({
    integrationType: t.UnionEnum(
      [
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
      ],
      { title: 'Integration Type', default: undefined },
    ),
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  createGroupIntegrationQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupIntegrationParams: t.Object({
    integrationType: t.UnionEnum(
      [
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
      ],
      { title: 'Integration Type', default: undefined },
    ),
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  deleteGroupIntegrationQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupInvitesParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupInvitesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    username: t.Optional(t.String({ format: 'email' })),
  }),
  createGroupInviteParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  createGroupInviteQuery: t.Object({
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  updateGroupInvitesParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  updateGroupInvitesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupInviteParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    invitationId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getGroupInviteQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupInviteParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    invitationId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  deleteGroupInviteQuery: t.Object({ envelope: t.Optional(t.Boolean({ default: false })) }),
  updateGroupInviteByIdParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    invitationId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  updateGroupInviteByIdQuery: t.Object({ envelope: t.Optional(t.Boolean({ default: false })) }),
  getGroupIpAddressesParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  getGroupIpAddressesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupLimitsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupLimitsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupLimitParams: t.Object({
    limitName: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  getGroupLimitQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupLimitParams: t.Object({
    limitName: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  deleteGroupLimitQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  setGroupLimitParams: t.Object({
    limitName: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  setGroupLimitQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupLiveMigrationParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  createGroupLiveMigrationQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupLiveMigrationParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    liveMigrationId: t.String({ pattern: '^([a-f0-9]{24})$', example: '6296fb4c7c7aa997cf94e9a8' }),
  }),
  getGroupLiveMigrationQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  cutoverGroupLiveMigrationParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    liveMigrationId: t.String({ pattern: '^([a-f0-9]{24})$', example: '6296fb4c7c7aa997cf94e9a8' }),
  }),
  cutoverGroupLiveMigrationQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  validateGroupLiveMigrationsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  validateGroupLiveMigrationsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupLiveMigrationValidateStatusParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    validationId: t.String({ pattern: '^([a-f0-9]{24})$', example: '507f1f77bcf86cd799439011' }),
  }),
  getGroupLiveMigrationValidateStatusQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  listGroupLogIntegrationsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupLogIntegrationsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    integrationType: t.Optional(t.String()),
  }),
  createGroupLogIntegrationParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  createGroupLogIntegrationQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupLogIntegrationParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    id: t.String(),
  }),
  getGroupLogIntegrationQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupLogIntegrationParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    id: t.String(),
  }),
  updateGroupLogIntegrationQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupLogIntegrationParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    id: t.String(),
  }),
  deleteGroupLogIntegrationQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupMaintenanceWindowParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  getGroupMaintenanceWindowQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  resetGroupMaintenanceWindowParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  resetGroupMaintenanceWindowQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  updateGroupMaintenanceWindowParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  updateGroupMaintenanceWindowQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  toggleGroupMaintenanceWindowAutoDeferParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  toggleGroupMaintenanceWindowAutoDeferQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  deferGroupMaintenanceWindowParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  deferGroupMaintenanceWindowQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  getGroupManagedSlowMsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  getGroupManagedSlowMsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  disableGroupManagedSlowMsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  disableGroupManagedSlowMsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  enableGroupManagedSlowMsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  enableGroupManagedSlowMsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupMcpConfigsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupMcpConfigsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupMcpConfigParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  getGroupMcpConfigParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    mcpConfigId: t.String({
      pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
      example: 'b9254bc4-d6cc-4325-abf4-fb9d2a9de00a',
    }),
  }),
  getGroupMcpConfigQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupMcpConfigParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    mcpConfigId: t.String({
      pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
      example: 'b9254bc4-d6cc-4325-abf4-fb9d2a9de00a',
    }),
  }),
  deleteGroupMcpConfigQuery: t.Object({ cascading: t.Optional(t.Boolean({ default: false })) }),
  updateGroupMcpConfigParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    mcpConfigId: t.String({
      pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
      example: 'b9254bc4-d6cc-4325-abf4-fb9d2a9de00a',
    }),
  }),
  updateGroupMcpConfigQuery: t.Object({
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupMcpConfigSecretsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    mcpConfigId: t.String({ pattern: '^[a-fA-F0-9]{24}$', example: '32b6e34b3d91647adeabc012' }),
  }),
  listGroupMcpConfigSecretsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupMcpConfigSecretParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    mcpConfigId: t.String({ pattern: '^[a-fA-F0-9]{24}$', example: '32b6e34b3d91647adeabc012' }),
  }),
  getGroupMcpConfigSecretParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    mcpConfigId: t.String({ pattern: '^[a-fA-F0-9]{24}$', example: '32b6e34b3d91647adeabc012' }),
    secretId: t.String({ pattern: '^[a-fA-F0-9]{24}$', example: '32b6e34b3d91647adeabc013' }),
  }),
  getGroupMcpConfigSecretQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupMcpConfigSecretParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    mcpConfigId: t.String({ pattern: '^[a-fA-F0-9]{24}$', example: '32b6e34b3d91647adeabc012' }),
    secretId: t.String({ pattern: '^[a-fA-F0-9]{24}$', example: '32b6e34b3d91647adeabc013' }),
  }),
  listGroupMetricIntegrationsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupMetricIntegrationsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    integrationType: t.Optional(t.String()),
    providerType: t.Optional(t.String()),
  }),
  createGroupMetricIntegrationParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  createGroupMetricIntegrationQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupMetricIntegrationParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    metricIntegrationId: t.String(),
  }),
  getGroupMetricIntegrationQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupMetricIntegrationParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    metricIntegrationId: t.String(),
  }),
  updateGroupMetricIntegrationQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupMetricIntegrationParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    metricIntegrationId: t.String(),
  }),
  deleteGroupMetricIntegrationQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupMongoDbVersionsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  getGroupMongoDbVersionsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    cloudProvider: t.Optional(
      t.UnionEnum(['AWS', 'AZURE', 'GCP', 'TENANT'], { default: undefined }),
    ),
    instanceSize: t.Optional(t.String({ example: 'M10' })),
    defaultStatus: t.Optional(t.Literal('DEFAULT')),
    itemsPerPage: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 100,
        default: 100,
      }),
    ),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  listGroupMongosTopologiesParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupMongosTopologiesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupMongosTopologyParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  createGroupMongosTopologyQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupMongosTopologyParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String(),
  }),
  getGroupMongosTopologyQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupMongosTopologyParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String(),
  }),
  deleteGroupMongosTopologyQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupMongosTopologyParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String(),
  }),
  updateGroupMongosTopologyQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupPeersParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupPeersQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    providerName: t.Optional(t.UnionEnum(['AWS', 'AZURE', 'GCP'], { default: 'AWS' })),
  }),
  createGroupPeerParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  createGroupPeerQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupPeerParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    peerId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getGroupPeerQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupPeerParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    peerId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  deleteGroupPeerQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupPeerParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    peerId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  updateGroupPeerQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupPrivateEndpointEndpointServiceParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    cloudProvider: t.UnionEnum(['AWS', 'AZURE', 'GCP'], { default: 'AWS' }),
  }),
  listGroupPrivateEndpointEndpointServiceQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupPrivateEndpointEndpointServiceParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    cloudProvider: t.UnionEnum(['AWS', 'AZURE', 'GCP'], { default: 'AWS' }),
    endpointServiceId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getGroupPrivateEndpointEndpointServiceQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupPrivateEndpointEndpointServiceParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    cloudProvider: t.UnionEnum(['AWS', 'AZURE', 'GCP'], { default: 'AWS' }),
    endpointServiceId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  deleteGroupPrivateEndpointEndpointServiceQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupPrivateEndpointEndpointServiceEndpointParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    cloudProvider: t.UnionEnum(['AWS', 'AZURE', 'GCP'], { default: 'AWS' }),
    endpointServiceId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  createGroupPrivateEndpointEndpointServiceEndpointQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupPrivateEndpointEndpointServiceEndpointParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    cloudProvider: t.UnionEnum(['AWS', 'AZURE', 'GCP'], { default: 'AWS' }),
    endpointId: t.String({
      pattern:
        '^vpce-[0-9a-f]{17}|^%2[fF]subscriptions%2[fF][0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}%2[fF]resource[gG]roups%2[fF]([-\\w._()]+)%2[fF]providers%2[fF]Microsoft\\.Network%2[fF]privateEndpoints%2[fF]([-\\w._()]+)',
    }),
    endpointServiceId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getGroupPrivateEndpointEndpointServiceEndpointQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupPrivateEndpointEndpointServiceEndpointParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    cloudProvider: t.UnionEnum(['AWS', 'AZURE', 'GCP'], { default: 'AWS' }),
    endpointId: t.String({
      pattern:
        '^vpce-[0-9a-f]{17}|^%2[fF]subscriptions%2[fF][0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}%2[fF]resource[gG]roups%2[fF]([-\\w._()]+)%2[fF]providers%2[fF]Microsoft\\.Network%2[fF]privateEndpoints%2[fF]([-\\w._()]+)',
    }),
    endpointServiceId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  deleteGroupPrivateEndpointEndpointServiceEndpointQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupPrivateEndpointEndpointServiceParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  createGroupPrivateEndpointEndpointServiceQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupPrivateEndpointEndpointServiceParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    endpointServiceId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  updateGroupPrivateEndpointEndpointServiceQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupPrivateEndpointRegionalModeParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  getGroupPrivateEndpointRegionalModeQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  toggleGroupPrivateEndpointRegionalModeParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  toggleGroupPrivateEndpointRegionalModeQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupPrivateEndpointServerlessInstanceEndpointParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    instanceName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  listGroupPrivateEndpointServerlessInstanceEndpointQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  createGroupPrivateEndpointServerlessInstanceEndpointParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    instanceName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  createGroupPrivateEndpointServerlessInstanceEndpointQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  getGroupPrivateEndpointServerlessInstanceEndpointParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    instanceName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    endpointId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getGroupPrivateEndpointServerlessInstanceEndpointQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  deleteGroupPrivateEndpointServerlessInstanceEndpointParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    instanceName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    endpointId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  deleteGroupPrivateEndpointServerlessInstanceEndpointQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  updateGroupPrivateEndpointServerlessInstanceEndpointParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    instanceName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
    endpointId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  updateGroupPrivateEndpointServerlessInstanceEndpointQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  verifyGroupPrivateIpModeParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  verifyGroupPrivateIpModeQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  disableGroupPrivateIpModePeeringParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  disableGroupPrivateIpModePeeringQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupPrivateNetworkSettingEndpointIdsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupPrivateNetworkSettingEndpointIdsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupPrivateNetworkSettingEndpointIdParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  createGroupPrivateNetworkSettingEndpointIdQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupPrivateNetworkSettingEndpointIdParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    endpointId: t.String({ pattern: '^vpce-[0-9a-f]{17}$' }),
  }),
  getGroupPrivateNetworkSettingEndpointIdQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupPrivateNetworkSettingEndpointIdParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    endpointId: t.String({ pattern: '^vpce-[0-9a-f]{17}$' }),
  }),
  deleteGroupPrivateNetworkSettingEndpointIdQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupProcessesParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupProcessesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupProcessParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    processId: t.String({
      pattern:
        '^([0-9]{1,3}\\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\\.){1,10}[a-z]+)?(\\:[0-9]{4,5})$',
      example: 'mongodb.example.com:27017',
    }),
  }),
  getGroupProcessQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupProcessCollStatMeasurementsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    processId: t.String({
      pattern:
        '^([0-9]{1,3}\\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\\.){1,10}[a-z]+)?(\\:[0-9]{4,5})$',
      example: 'my.host.name.com:27017',
    }),
    databaseName: t.String({ example: 'mydb' }),
    collectionName: t.String({ example: 'mycoll' }),
  }),
  listGroupProcessCollStatMeasurementsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    metrics: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { description: 'Metric requested for the given process', default: undefined },
        ),
        { uniqueItems: true },
      ),
    ),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    period: t.Optional(t.String({ example: 'PT10H' })),
  }),
  getGroupProcessCollStatNamespacesParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    processId: t.String({
      pattern:
        '^([0-9]{1,3}\\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\\.){1,10}[a-z]+)?(\\:[0-9]{4,5})$',
      example: 'my.host.name.com:27017',
    }),
  }),
  getGroupProcessCollStatNamespacesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    period: t.Optional(t.String({ example: 'PT10H' })),
  }),
  listGroupProcessDatabasesParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    processId: t.String({
      pattern:
        '^([0-9]{1,3}\\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\\.){1,10}[a-z]+)?(\\:[0-9]{4,5})$',
      example: 'mongodb.example.com:27017',
    }),
  }),
  listGroupProcessDatabasesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupProcessDatabaseParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    databaseName: t.String(),
    processId: t.String({
      pattern:
        '^([0-9]{1,3}\\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\\.){1,10}[a-z]+)?(\\:[0-9]{4,5})$',
      example: 'mongodb.example.com:27017',
    }),
  }),
  getGroupProcessDatabaseQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupProcessDatabaseMeasurementsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    databaseName: t.String(),
    processId: t.String({
      pattern:
        '^([0-9]{1,3}\\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\\.){1,10}[a-z]+)?(\\:[0-9]{4,5})$',
      example: 'mongodb.example.com:27017',
    }),
  }),
  getGroupProcessDatabaseMeasurementsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    m: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'DATABASE_AVERAGE_OBJECT_SIZE',
            'DATABASE_COLLECTION_COUNT',
            'DATABASE_DATA_SIZE',
            'DATABASE_STORAGE_SIZE',
            'DATABASE_INDEX_SIZE',
            'DATABASE_INDEX_COUNT',
            'DATABASE_EXTENT_COUNT',
            'DATABASE_OBJECT_COUNT',
            'DATABASE_VIEW_COUNT',
          ],
          {
            description: 'One measurement requested for this MongoDB process.',
            default: undefined,
          },
        ),
        { minItems: 1, maxItems: 10, uniqueItems: true },
      ),
    ),
    granularity: t.String({ example: 'PT1M' }),
    period: t.Optional(t.String({ example: 'PT10H' })),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
  }),
  listGroupProcessDisksParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    processId: t.String({
      pattern:
        '^([0-9]{1,3}\\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\\.){1,10}[a-z]+)?(\\:[0-9]{4,5})$',
      example: 'mongodb.example.com:27017',
    }),
  }),
  listGroupProcessDisksQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupProcessDiskParams: t.Object({
    partitionName: t.String(),
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    processId: t.String({
      pattern:
        '^([0-9]{1,3}\\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\\.){1,10}[a-z]+)?(\\:[0-9]{4,5})$',
      example: 'mongodb.example.com:27017',
    }),
  }),
  getGroupProcessDiskQuery: t.Object({ envelope: t.Optional(t.Boolean({ default: false })) }),
  getGroupProcessDiskMeasurementsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    partitionName: t.String(),
    processId: t.String({
      pattern:
        '^([0-9]{1,3}\\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\\.){1,10}[a-z]+)?(\\:[0-9]{4,5})$',
      example: 'mongodb.example.com:27017',
    }),
  }),
  getGroupProcessDiskMeasurementsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    m: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          {
            description: 'One measurement requested for this MongoDB process.',
            default: undefined,
          },
        ),
        { minItems: 1, maxItems: 10, uniqueItems: true },
      ),
    ),
    granularity: t.String({ example: 'PT1M' }),
    period: t.Optional(t.String({ example: 'PT10H' })),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
  }),
  getGroupProcessMeasurementsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    processId: t.String({
      pattern:
        '^([0-9]{1,3}\\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\\.){1,10}[a-z]+)?(\\:[0-9]{4,5})$',
      example: 'mongodb.example.com:27017',
    }),
  }),
  getGroupProcessMeasurementsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    m: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          {
            description: 'One measurement requested for this MongoDB process.',
            default: undefined,
          },
        ),
        { minItems: 1, maxItems: 10, uniqueItems: true },
      ),
    ),
    period: t.Optional(t.String({ example: 'PT10H' })),
    granularity: t.String({ example: 'PT1M' }),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
  }),
  listGroupProcessPerformanceAdvisorNamespacesParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    processId: t.String({
      pattern:
        '^([0-9]{1,3}\\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\\.){1,10}[a-z]+)?(\\:[0-9]{4,5})$',
    }),
  }),
  listGroupProcessPerformanceAdvisorNamespacesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    duration: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    since: t.Optional(
      t.Integer({ format: 'int64', minimum: 1199145600000, maximum: 9007199254740991 }),
    ),
  }),
  listGroupProcessPerformanceAdvisorSlowQueryLogsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    processId: t.String({
      pattern:
        '^([0-9]{1,3}\\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\\.){1,10}[a-z]+)?(\\:[0-9]{4,5})$',
    }),
  }),
  listGroupProcessPerformanceAdvisorSlowQueryLogsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    duration: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    namespaces: t.Optional(t.Array(t.String())),
    nLogs: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 20000, default: 20000 })),
    since: t.Optional(
      t.Integer({ format: 'int64', minimum: 1199145600000, maximum: 9007199254740991 }),
    ),
    includeMetrics: t.Optional(t.Boolean({ default: false })),
    includeReplicaState: t.Optional(t.Boolean({ default: false })),
    includeOpType: t.Optional(t.Boolean({ default: false })),
  }),
  listGroupProcessPerformanceAdvisorSuggestedIndexesParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    processId: t.String({
      pattern:
        '^([0-9]{1,3}\\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\\.){1,10}[a-z]+)?(\\:[0-9]{4,5})$',
    }),
  }),
  listGroupProcessPerformanceAdvisorSuggestedIndexesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    duration: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    namespaces: t.Optional(t.Array(t.String())),
    nExamples: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 5 })),
    nIndexes: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    since: t.Optional(
      t.Integer({ format: 'int64', minimum: 1199145600000, maximum: 9007199254740991 }),
    ),
  }),
  getGroupPushBasedLogExportParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  getGroupPushBasedLogExportQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupPushBasedLogExportParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  createGroupPushBasedLogExportQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupPushBasedLogExportParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  deleteGroupPushBasedLogExportQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupPushBasedLogExportParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  updateGroupPushBasedLogExportQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  requestGroupSampleDatasetLoadParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    sampleDatasetId: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  requestGroupSampleDatasetLoadQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  getGroupSampleDatasetLoadParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    sampleDatasetId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getGroupSampleDatasetLoadQuery: t.Object({ envelope: t.Optional(t.Boolean({ default: false })) }),
  listGroupServerlessInstancesParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupServerlessInstancesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupServerlessPerformanceAdvisorAutoIndexingParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  getGroupServerlessPerformanceAdvisorAutoIndexingQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  setGroupServerlessPerformanceAdvisorAutoIndexingParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  setGroupServerlessPerformanceAdvisorAutoIndexingQuery: t.Object({
    enable: t.Boolean(),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupServerlessInstanceParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clusterName: t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$' }),
  }),
  getGroupServerlessInstanceQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupServiceAccountsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupServiceAccountsQuery: t.Object({
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    envelope: t.Optional(t.Boolean({ default: false })),
    includeSystemManaged: t.Optional(t.Boolean({ default: false })),
  }),
  createGroupServiceAccountParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  createGroupServiceAccountQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupServiceAccountParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clientId: t.String({
      pattern: '^mdb_sa_id_[a-fA-F\\d]{24}$',
      example: 'mdb_sa_id_1234567890abcdef12345678',
    }),
  }),
  getGroupServiceAccountQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupServiceAccountParams: t.Object({
    clientId: t.String({
      pattern: '^mdb_sa_id_[a-fA-F\\d]{24}$',
      example: 'mdb_sa_id_1234567890abcdef12345678',
    }),
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  deleteGroupServiceAccountQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupServiceAccountParams: t.Object({
    clientId: t.String({
      pattern: '^mdb_sa_id_[a-fA-F\\d]{24}$',
      example: 'mdb_sa_id_1234567890abcdef12345678',
    }),
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  updateGroupServiceAccountQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupServiceAccountAccessListParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clientId: t.String({
      pattern: '^mdb_sa_id_[a-fA-F\\d]{24}$',
      example: 'mdb_sa_id_1234567890abcdef12345678',
    }),
  }),
  listGroupServiceAccountAccessListQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupServiceAccountAccessListParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clientId: t.String({
      pattern: '^mdb_sa_id_[a-fA-F\\d]{24}$',
      example: 'mdb_sa_id_1234567890abcdef12345678',
    }),
  }),
  createGroupServiceAccountAccessListQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupServiceAccountAccessListEntryParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clientId: t.String({
      pattern: '^mdb_sa_id_[a-fA-F\\d]{24}$',
      example: 'mdb_sa_id_1234567890abcdef12345678',
    }),
    ipAddress: t.String({
      pattern:
        '^([0-9]{1,3}\\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\\:){1,6}\\:(%2[fF][0-9]{1,3})?$',
      example: '192.0.2.0%2F24',
    }),
  }),
  deleteGroupServiceAccountAccessListEntryQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupServiceAccountSecretParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    clientId: t.String({
      pattern: '^mdb_sa_id_[a-fA-F\\d]{24}$',
      example: 'mdb_sa_id_1234567890abcdef12345678',
    }),
  }),
  createGroupServiceAccountSecretQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupServiceAccountSecretParams: t.Object({
    clientId: t.String({
      pattern: '^mdb_sa_id_[a-fA-F\\d]{24}$',
      example: 'mdb_sa_id_1234567890abcdef12345678',
    }),
    secretId: t.String(),
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  deleteGroupServiceAccountSecretQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupSettingsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  getGroupSettingsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupSettingsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  updateGroupSettingsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupStandbyLinksParams: t.Object({ groupId: t.String({ pattern: '^[a-fA-F0-9]{24}$' }) }),
  listGroupStandbyLinksQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupStandbyLinkParams: t.Object({ groupId: t.String({ pattern: '^[a-fA-F0-9]{24}$' }) }),
  createGroupStandbyLinkQuery: t.Object({ envelope: t.Optional(t.Boolean()) }),
  getGroupStandbyLinkParams: t.Object({
    groupId: t.String({ pattern: '^[a-fA-F0-9]{24}$' }),
    standbyLinkId: t.String({ pattern: '^[a-fA-F0-9]{24}$' }),
  }),
  getGroupStandbyLinkQuery: t.Object({ envelope: t.Optional(t.Boolean()) }),
  deleteGroupStandbyLinkParams: t.Object({
    groupId: t.String({ pattern: '^[a-fA-F0-9]{24}$' }),
    standbyLinkId: t.String({ pattern: '^[a-fA-F0-9]{24}$' }),
  }),
  deleteGroupStandbyLinkQuery: t.Object({ envelope: t.Optional(t.Boolean()) }),
  listGroupStandbyLinkFailoversParams: t.Object({
    groupId: t.String({ pattern: '^[a-fA-F0-9]{24}$' }),
    standbyLinkId: t.String({ pattern: '^[a-fA-F0-9]{24}$' }),
  }),
  listGroupStandbyLinkFailoversQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupStandbyLinkFailoverParams: t.Object({
    groupId: t.String({ pattern: '^[a-fA-F0-9]{24}$' }),
    standbyLinkId: t.String({ pattern: '^[a-fA-F0-9]{24}$' }),
  }),
  createGroupStandbyLinkFailoverQuery: t.Object({ envelope: t.Optional(t.Boolean()) }),
  getGroupStandbyLinkFailoverParams: t.Object({
    groupId: t.String({ pattern: '^[a-fA-F0-9]{24}$' }),
    standbyLinkId: t.String({ pattern: '^[a-fA-F0-9]{24}$' }),
    failoverId: t.String({ pattern: '^[a-fA-F0-9]{24}$' }),
  }),
  getGroupStandbyLinkFailoverQuery: t.Object({ envelope: t.Optional(t.Boolean()) }),
  listGroupStreamWorkspacesParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupStreamWorkspacesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupStreamWorkspaceParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  createGroupStreamWorkspaceQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupStreamWorkspaceParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    tenantName: t.String(),
  }),
  getGroupStreamWorkspaceQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeConnections: t.Optional(t.Boolean()),
  }),
  deleteGroupStreamWorkspaceParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    tenantName: t.String(),
  }),
  deleteGroupStreamWorkspaceQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupStreamWorkspaceParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    tenantName: t.String(),
  }),
  updateGroupStreamWorkspaceQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  downloadGroupStreamAuditLogsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    tenantName: t.String(),
  }),
  downloadGroupStreamAuditLogsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    endDate: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1636481348 }),
    ),
    startDate: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1636466948 }),
    ),
    spName: t.Optional(t.String()),
  }),
  listGroupStreamConnectionsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    tenantName: t.String(),
  }),
  listGroupStreamConnectionsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupStreamConnectionParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    tenantName: t.String(),
  }),
  createGroupStreamConnectionQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupStreamConnectionParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    tenantName: t.String(),
    connectionName: t.String(),
  }),
  getGroupStreamConnectionQuery: t.Object({ envelope: t.Optional(t.Boolean({ default: false })) }),
  deleteGroupStreamConnectionParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    tenantName: t.String(),
    connectionName: t.String(),
  }),
  deleteGroupStreamConnectionQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupStreamConnectionParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    tenantName: t.String(),
    connectionName: t.String(),
  }),
  updateGroupStreamConnectionQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupStreamConnectionFailoverConnectionsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    tenantName: t.String(),
    connectionName: t.String(),
  }),
  listGroupStreamConnectionFailoverConnectionsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  createGroupStreamConnectionFailoverConnectionParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    tenantName: t.String(),
    connectionName: t.String(),
  }),
  createGroupStreamConnectionFailoverConnectionQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupStreamConnectionFailoverConnectionParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    tenantName: t.String(),
    connectionName: t.String(),
    failoverConnectionId: t.String(),
  }),
  getGroupStreamConnectionFailoverConnectionQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupStreamConnectionFailoverConnectionParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    tenantName: t.String(),
    connectionName: t.String(),
    failoverConnectionId: t.String(),
  }),
  deleteGroupStreamConnectionFailoverConnectionQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupStreamConnectionFailoverConnectionParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    tenantName: t.String(),
    connectionName: t.String(),
    failoverConnectionId: t.String(),
  }),
  updateGroupStreamConnectionFailoverConnectionQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupStreamProcessorParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    tenantName: t.String(),
  }),
  createGroupStreamProcessorQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupStreamProcessorParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    tenantName: t.String(),
    processorName: t.String(),
  }),
  getGroupStreamProcessorQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupStreamProcessorParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    tenantName: t.String(),
    processorName: t.String(),
  }),
  deleteGroupStreamProcessorQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupStreamProcessorParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    tenantName: t.String(),
    processorName: t.String(),
  }),
  updateGroupStreamProcessorQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupStreamProcessorsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    tenantName: t.String(),
  }),
  getGroupStreamProcessorsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    includeCount: t.Optional(t.Boolean({ default: true })),
  }),
  getGroupStreamAccountDetailsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  getGroupStreamAccountDetailsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    cloudProvider: t.String(),
    regionName: t.String(),
  }),
  listGroupStreamActiveVpcPeeringConnectionsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupStreamActiveVpcPeeringConnectionsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupStreamPrivateLinkConnectionsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupStreamPrivateLinkConnectionsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupStreamPrivateLinkConnectionParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  createGroupStreamPrivateLinkConnectionQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupStreamPrivateLinkConnectionParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    connectionId: t.String(),
  }),
  getGroupStreamPrivateLinkConnectionQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  deleteGroupStreamPrivateLinkConnectionParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    connectionId: t.String(),
  }),
  deleteGroupStreamPrivateLinkConnectionQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupStreamPrivateLinkConnectionParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    connectionId: t.String(),
  }),
  updateGroupStreamPrivateLinkConnectionQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupStreamVpcPeeringConnectionsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupStreamVpcPeeringConnectionsQuery: t.Object({
    requesterAccountId: t.String(),
    envelope: t.Optional(t.Boolean({ default: false })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteGroupStreamVpcPeeringConnectionParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    id: t.String(),
  }),
  deleteGroupStreamVpcPeeringConnectionQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  withGroupStreamSampleConnectionsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  withGroupStreamSampleConnectionsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupStreamsWorkspacePrivateEndpointsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupStreamsWorkspacePrivateEndpointsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createGroupStreamsWorkspacePrivateEndpointParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  createGroupStreamsWorkspacePrivateEndpointQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupStreamsWorkspacePrivateEndpointParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    endpointId: t.String({ pattern: '^vpce-[a-z0-9]{17}$', example: 'vpce-0abc123def4567890' }),
  }),
  getGroupStreamsWorkspacePrivateEndpointQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  deleteGroupStreamsWorkspacePrivateEndpointParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    endpointId: t.String({ pattern: '^vpce-[a-z0-9]{17}$', example: 'vpce-0abc123def4567890' }),
  }),
  deleteGroupStreamsWorkspacePrivateEndpointQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  listGroupTeamsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupTeamsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  addGroupTeamsParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  addGroupTeamsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupTeamParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    teamId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getGroupTeamQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  removeGroupTeamParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    teamId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  removeGroupTeamQuery: t.Object({ envelope: t.Optional(t.Boolean({ default: false })) }),
  updateGroupTeamParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    teamId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  updateGroupTeamQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupUserSecurityParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  getGroupUserSecurityQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupUserSecurityParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  updateGroupUserSecurityQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  disableGroupUserSecurityCustomerX509Params: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  disableGroupUserSecurityCustomerX509Query: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  deleteGroupUserSecurityLdapUserToDnMappingParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  deleteGroupUserSecurityLdapUserToDnMappingQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  verifyGroupUserSecurityLdapParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  verifyGroupUserSecurityLdapQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupUserSecurityLdapVerifyParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    requestId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getGroupUserSecurityLdapVerifyQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listGroupUsersParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  listGroupUsersQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    flattenTeams: t.Optional(t.Boolean({ default: false })),
    includeOrgUsers: t.Optional(t.Boolean({ default: false })),
    orgMembershipStatus: t.Optional(t.String({ example: 'ACTIVE' })),
    orgMembershipStatuses: t.Optional(
      t.Array(
        t.UnionEnum(['PENDING', 'ACTIVE', 'INVITATION_EXPIRED', 'INVITATION_REJECTED'], {
          default: undefined,
        }),
        { maxItems: 4 },
      ),
    ),
    username: t.Optional(t.String({ format: 'email' })),
  }),
  addGroupUsersParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
  }),
  addGroupUsersQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getGroupUserParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    userId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getGroupUserQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    orgMembershipStatuses: t.Optional(
      t.Array(
        t.UnionEnum(['PENDING', 'ACTIVE', 'INVITATION_EXPIRED', 'INVITATION_REJECTED'], {
          default: undefined,
        }),
        { maxItems: 4 },
      ),
    ),
  }),
  removeGroupUserParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    userId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  removeGroupUserQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateGroupUserRolesParams: t.Object({
    groupId: t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    userId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  updateGroupUserRolesQuery: t.Object({
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  getGroupByNameParams: t.Object({ groupName: t.String({ minLength: 1, maxLength: 64 }) }),
  getGroupByNameQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listOrgsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    name: t.Optional(t.String()),
  }),
  createOrgQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getOrgParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  getOrgQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteOrgParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  deleteOrgQuery: t.Object({ envelope: t.Optional(t.Boolean({ default: false })) }),
  updateOrgParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  updateOrgQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getOrgActivityFeedParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  getOrgActivityFeedQuery: t.Object({
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    eventType: t.Optional(
      t.Array(EventTypeForOrgSchema, {
        maxItems: 20,
        externalDocs: {
          description: 'Event Types',
          url: 'https://www.mongodb.com/docs/atlas/reference/atlas-alert-event-types/',
        },
        description: 'List of event types to filter the activity feed.',
      }),
    ),
    maxDate: t.Optional(
      t.Date({
        externalDocs: { description: 'ISO 8601', url: 'https://en.wikipedia.org/wiki/ISO_8601' },
      }),
    ),
    minDate: t.Optional(
      t.Date({
        externalDocs: { description: 'ISO 8601', url: 'https://en.wikipedia.org/wiki/ISO_8601' },
      }),
    ),
  }),
  getOrgAiModelApiCloudGeographyModelGroupNameRateLimitsParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    cloud: t.Literal('ANY'),
    geography: t.Literal('ANY'),
    modelGroupName: t.String(),
  }),
  getOrgAiModelApiCloudGeographyModelGroupNameRateLimitsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listOrgAiModelApiKeysParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  listOrgAiModelApiKeysQuery: t.Object({
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getOrgAiModelApiKeyParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    apiKeyId: t.String(),
  }),
  getOrgAiModelApiKeyQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getOrgAiModelApiRateLimitsParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  getOrgAiModelApiRateLimitsQuery: t.Object({
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listOrgApiKeysParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  listOrgApiKeysQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createOrgApiKeyParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  createOrgApiKeyQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getOrgApiKeyParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    apiUserId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getOrgApiKeyQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteOrgApiKeyParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    apiUserId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  deleteOrgApiKeyQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateOrgApiKeyParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    apiUserId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  updateOrgApiKeyQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listOrgApiKeyAccessListEntriesParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    apiUserId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  listOrgApiKeyAccessListEntriesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createOrgApiKeyAccessListEntryParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    apiUserId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  createOrgApiKeyAccessListEntryQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getOrgApiKeyAccessListEntryParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    ipAddress: t.String({
      pattern:
        '^([0-9]{1,3}\\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\\:){1,6}\\:(%2[fF][0-9]{1,3})?$',
      example: '192.0.2.0%2F24',
    }),
    apiUserId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getOrgApiKeyAccessListEntryQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteOrgApiKeyAccessListEntryParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    apiUserId: t.String({ pattern: '^([a-f0-9]{24})$' }),
    ipAddress: t.String({
      pattern:
        '^([0-9]{1,3}\\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\\:){1,6}\\:(%2[fF][0-9]{1,3})?$',
      example: '192.0.2.0%2F24',
    }),
  }),
  deleteOrgApiKeyAccessListEntryQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getOrgAssociatedInvoicesParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  getOrgAssociatedInvoicesQuery: t.Object({
    month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    year: t.Optional(t.Integer({ format: 'int64', minimum: 2000, maximum: 9007199254740991 })),
    includeLinkedOrgs: t.Optional(t.Boolean()),
  }),
  createOrgBillingCostExplorerUsageProcessParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  createOrgBillingCostExplorerUsageProcessQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  getOrgBillingCostExplorerUsageParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    token: t.String({
      minLength: 64,
      maxLength: 64,
      example: '4ABBE973862346D40F3AE859D4BE96E0F895764EB14EAB039E7B82F9D638C05C',
    }),
  }),
  getOrgBillingCostExplorerUsageQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  getOrgDelegationSettingsParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  getOrgDelegationSettingsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateOrgDelegationSettingsParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  updateOrgDelegationSettingsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listOrgEventsParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  listOrgEventsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    eventType: t.Optional(t.Array(EventTypeForOrgSchema)),
    includeRaw: t.Optional(t.Boolean({ default: false })),
    maxDate: t.Optional(
      t.Date({
        externalDocs: { description: 'ISO 8601', url: 'https://en.wikipedia.org/wiki/ISO_8601' },
      }),
    ),
    minDate: t.Optional(
      t.Date({
        externalDocs: { description: 'ISO 8601', url: 'https://en.wikipedia.org/wiki/ISO_8601' },
      }),
    ),
  }),
  getOrgEventParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    eventId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getOrgEventQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    includeRaw: t.Optional(t.Boolean({ default: false })),
  }),
  getOrgFederationSettingsParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  getOrgFederationSettingsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getOrgGroupsParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  getOrgGroupsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    name: t.Optional(t.String()),
  }),
  listOrgInvitesParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  listOrgInvitesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    username: t.Optional(t.String({ format: 'email' })),
  }),
  createOrgInviteParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  createOrgInviteQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateOrgInvitesParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  updateOrgInvitesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getOrgInviteParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    invitationId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getOrgInviteQuery: t.Object({ envelope: t.Optional(t.Boolean({ default: false })) }),
  deleteOrgInviteParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    invitationId: t.String(),
  }),
  deleteOrgInviteQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateOrgInviteByIdParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    invitationId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  updateOrgInviteByIdQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listOrgInvoicesParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  listOrgInvoicesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    viewLinkedInvoices: t.Optional(t.Boolean({ default: true })),
    statusNames: t.Optional(
      t.Array(
        t.UnionEnum(
          ['PENDING', 'CLOSED', 'FORGIVEN', 'FAILED', 'PAID', 'FREE', 'PREPAID', 'INVOICED'],
          { default: undefined },
        ),
        { uniqueItems: true },
      ),
    ),
    fromDate: t.Optional(t.Date({ example: '2023-01-01' })),
    toDate: t.Optional(t.Date({ example: '2023-01-01' })),
    sortBy: t.Optional(t.UnionEnum(['START_DATE', 'END_DATE'], { default: 'END_DATE' })),
    orderBy: t.Optional(t.UnionEnum(['desc', 'asc'], { default: 'desc' })),
  }),
  getOrgInvoiceParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    invoiceId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getOrgInvoiceQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getOrgInvoiceCsvParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    invoiceId: t.String({ pattern: '[0-9a-f]+' }),
  }),
  getOrgInvoiceCsvQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  searchOrgInvoiceLineItemsParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    invoiceId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  searchOrgInvoiceLineItemsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  listOrgInvoiceReportsParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    invoiceId: t.String(),
  }),
  listOrgInvoiceReportsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createOrgInvoiceReportParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    invoiceId: t.String(),
  }),
  getOrgInvoiceReportParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    invoiceId: t.String(),
    reportId: t.String(),
  }),
  listOrgInvoicePendingParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  listOrgInvoicePendingQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listOrgLiveMigrationAvailableProjectsParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  listOrgLiveMigrationAvailableProjectsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createOrgLiveMigrationLinkTokenParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  createOrgLiveMigrationLinkTokenQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteOrgLiveMigrationLinkTokensParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  deleteOrgLiveMigrationLinkTokensQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  listOrgLogIntegrationsParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  listOrgLogIntegrationsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createOrgLogIntegrationParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  createOrgLogIntegrationQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getOrgLogIntegrationParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    logIntegrationId: t.String(),
  }),
  getOrgLogIntegrationQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateOrgLogIntegrationParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    logIntegrationId: t.String(),
  }),
  updateOrgLogIntegrationQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteOrgLogIntegrationParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    logIntegrationId: t.String(),
  }),
  deleteOrgLogIntegrationQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getOrgMaintenanceSettingsParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  getOrgMaintenanceSettingsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateOrgMaintenanceSettingsParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  updateOrgMaintenanceSettingsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  resetOrgMaintenanceSettingsParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  resetOrgMaintenanceSettingsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listOrgMcpConfigsParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  listOrgMcpConfigsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createOrgMcpConfigParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  getOrgMcpConfigParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    mcpConfigId: t.String({
      pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
      example: 'b9254bc4-d6cc-4325-abf4-fb9d2a9de00a',
    }),
  }),
  getOrgMcpConfigQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteOrgMcpConfigParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    mcpConfigId: t.String({
      pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
      example: 'b9254bc4-d6cc-4325-abf4-fb9d2a9de00a',
    }),
  }),
  deleteOrgMcpConfigQuery: t.Object({ cascading: t.Optional(t.Boolean({ default: false })) }),
  updateOrgMcpConfigParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    mcpConfigId: t.String({
      pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
      example: 'b9254bc4-d6cc-4325-abf4-fb9d2a9de00a',
    }),
  }),
  updateOrgMcpConfigQuery: t.Object({
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listOrgMcpConfigSecretsParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    mcpConfigId: t.String({ pattern: '^[a-fA-F0-9]{24}$', example: '32b6e34b3d91647adeabc012' }),
  }),
  listOrgMcpConfigSecretsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createOrgMcpConfigSecretParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    mcpConfigId: t.String({ pattern: '^[a-fA-F0-9]{24}$', example: '32b6e34b3d91647adeabc012' }),
  }),
  getOrgMcpConfigSecretParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    mcpConfigId: t.String({ pattern: '^[a-fA-F0-9]{24}$', example: '32b6e34b3d91647adeabc012' }),
    secretId: t.String({ pattern: '^[a-fA-F0-9]{24}$', example: '32b6e34b3d91647adeabc013' }),
  }),
  getOrgMcpConfigSecretQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteOrgMcpConfigSecretParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    mcpConfigId: t.String({ pattern: '^[a-fA-F0-9]{24}$', example: '32b6e34b3d91647adeabc012' }),
    secretId: t.String({ pattern: '^[a-fA-F0-9]{24}$', example: '32b6e34b3d91647adeabc013' }),
  }),
  getOrgNonCompliantResourcesParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  getOrgNonCompliantResourcesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listOrgResourcePoliciesParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  listOrgResourcePoliciesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createOrgResourcePolicyParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  createOrgResourcePolicyQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getOrgResourcePolicyParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    resourcePolicyId: t.Readonly(
      t.String({
        pattern: '^([a-f0-9]{24})$',
        example: '32b6e34b3d91647abb20e7b8',
        description:
          'Unique 24-hexadecimal character string that identifies the atlas resource policy.',
        readOnly: true,
      }),
    ),
  }),
  getOrgResourcePolicyQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteOrgResourcePolicyParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    resourcePolicyId: t.Readonly(
      t.String({
        pattern: '^([a-f0-9]{24})$',
        example: '32b6e34b3d91647abb20e7b8',
        description:
          'Unique 24-hexadecimal character string that identifies the atlas resource policy.',
        readOnly: true,
      }),
    ),
  }),
  deleteOrgResourcePolicyQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateOrgResourcePolicyParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    resourcePolicyId: t.Readonly(
      t.String({
        pattern: '^([a-f0-9]{24})$',
        example: '32b6e34b3d91647abb20e7b8',
        description:
          'Unique 24-hexadecimal character string that identifies the atlas resource policy.',
        readOnly: true,
      }),
    ),
  }),
  updateOrgResourcePolicyQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  validateOrgResourcePoliciesParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  validateOrgResourcePoliciesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listOrgSandboxConfigParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  listOrgSandboxConfigQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  createOrgSandboxConfigParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  createOrgSandboxConfigQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getOrgSandboxConfigParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    sandboxConfigId: t.String({ pattern: '^([a-f0-9]{24})$', example: '507f1f77bcf86cd799439011' }),
  }),
  getOrgSandboxConfigQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteOrgSandboxConfigParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    sandboxConfigId: t.String({ pattern: '^([a-f0-9]{24})$', example: '507f1f77bcf86cd799439011' }),
  }),
  updateOrgSandboxConfigParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    sandboxConfigId: t.String({ pattern: '^([a-f0-9]{24})$', example: '507f1f77bcf86cd799439011' }),
  }),
  updateOrgSandboxConfigQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listOrgServiceAccountsParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  listOrgServiceAccountsQuery: t.Object({
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    envelope: t.Optional(t.Boolean({ default: false })),
    includeSystemManaged: t.Optional(t.Boolean({ default: false })),
  }),
  createOrgServiceAccountParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  createOrgServiceAccountQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getOrgServiceAccountParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    clientId: t.String({
      pattern: '^mdb_sa_id_[a-fA-F\\d]{24}$',
      example: 'mdb_sa_id_1234567890abcdef12345678',
    }),
  }),
  getOrgServiceAccountQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteOrgServiceAccountParams: t.Object({
    clientId: t.String({
      pattern: '^mdb_sa_id_[a-fA-F\\d]{24}$',
      example: 'mdb_sa_id_1234567890abcdef12345678',
    }),
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  deleteOrgServiceAccountQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateOrgServiceAccountParams: t.Object({
    clientId: t.String({
      pattern: '^mdb_sa_id_[a-fA-F\\d]{24}$',
      example: 'mdb_sa_id_1234567890abcdef12345678',
    }),
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  updateOrgServiceAccountQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listOrgServiceAccountAccessListParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    clientId: t.String({
      pattern: '^mdb_sa_id_[a-fA-F\\d]{24}$',
      example: 'mdb_sa_id_1234567890abcdef12345678',
    }),
  }),
  listOrgServiceAccountAccessListQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createOrgServiceAccountAccessListParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    clientId: t.String({
      pattern: '^mdb_sa_id_[a-fA-F\\d]{24}$',
      example: 'mdb_sa_id_1234567890abcdef12345678',
    }),
  }),
  createOrgServiceAccountAccessListQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteOrgServiceAccountAccessListEntryParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    clientId: t.String({
      pattern: '^mdb_sa_id_[a-fA-F\\d]{24}$',
      example: 'mdb_sa_id_1234567890abcdef12345678',
    }),
    ipAddress: t.String({
      pattern:
        '^([0-9]{1,3}\\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\\:){1,6}\\:(%2[fF][0-9]{1,3})?$',
      example: '192.0.2.0%2F24',
    }),
  }),
  deleteOrgServiceAccountAccessListEntryQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getOrgServiceAccountGroupsParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    clientId: t.String({
      pattern: '^mdb_sa_id_[a-fA-F\\d]{24}$',
      example: 'mdb_sa_id_1234567890abcdef12345678',
    }),
  }),
  getOrgServiceAccountGroupsQuery: t.Object({
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  createOrgServiceAccountSecretParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    clientId: t.String({
      pattern: '^mdb_sa_id_[a-fA-F\\d]{24}$',
      example: 'mdb_sa_id_1234567890abcdef12345678',
    }),
  }),
  createOrgServiceAccountSecretQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteOrgServiceAccountSecretParams: t.Object({
    clientId: t.String({
      pattern: '^mdb_sa_id_[a-fA-F\\d]{24}$',
      example: 'mdb_sa_id_1234567890abcdef12345678',
    }),
    secretId: t.String(),
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  deleteOrgServiceAccountSecretQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getOrgSettingsParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  getOrgSettingsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateOrgSettingsParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  updateOrgSettingsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listOrgTeamsParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  listOrgTeamsQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  createOrgTeamParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  createOrgTeamQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getOrgTeamParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    teamId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getOrgTeamQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  deleteOrgTeamParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    teamId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  deleteOrgTeamQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  renameOrgTeamParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    teamId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  renameOrgTeamQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listOrgTeamUsersParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    teamId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  listOrgTeamUsersQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    username: t.Optional(t.String({ format: 'email' })),
    orgMembershipStatus: t.Optional(t.String({ example: 'ACTIVE' })),
    orgMembershipStatuses: t.Optional(
      t.Array(
        t.UnionEnum(['PENDING', 'ACTIVE', 'INVITATION_EXPIRED', 'INVITATION_REJECTED'], {
          default: undefined,
        }),
        { maxItems: 4 },
      ),
    ),
    userId: t.Optional(t.String({ pattern: '^([a-f0-9]{24})$' })),
  }),
  addOrgTeamUsersParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    teamId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  addOrgTeamUsersQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  removeOrgTeamUserFromTeamParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    teamId: t.String({ pattern: '^([a-f0-9]{24})$' }),
    userId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  removeOrgTeamUserFromTeamQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getOrgTeamByNameParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    teamName: t.String(),
  }),
  getOrgTeamByNameQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listOrgUsersParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  listOrgUsersQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    username: t.Optional(t.String({ format: 'email' })),
    orgMembershipStatus: t.Optional(t.String({ example: 'ACTIVE' })),
    orgMembershipStatuses: t.Optional(
      t.Array(
        t.UnionEnum(['PENDING', 'ACTIVE', 'INVITATION_EXPIRED', 'INVITATION_REJECTED'], {
          default: undefined,
        }),
        { maxItems: 4 },
      ),
    ),
  }),
  createOrgUserParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
  }),
  createOrgUserQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getOrgUserParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    userId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  getOrgUserQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    orgMembershipStatuses: t.Optional(
      t.Array(
        t.UnionEnum(['PENDING', 'ACTIVE', 'INVITATION_EXPIRED', 'INVITATION_REJECTED'], {
          default: undefined,
        }),
        { maxItems: 4 },
      ),
    ),
  }),
  removeOrgUserParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    userId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  removeOrgUserQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateOrgUserParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    userId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  updateOrgUserQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  updateOrgUserRolesParams: t.Object({
    orgId: t.String({ pattern: '^([a-f0-9]{24})$', example: '4888442a3354817a7320eb61' }),
    userId: t.String({ pattern: '^([a-f0-9]{24})$' }),
  }),
  updateOrgUserRolesQuery: t.Object({
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  listRateLimitsQuery: t.Object({
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    envelope: t.Optional(t.Boolean({ default: false })),
    groupId: t.Optional(
      t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    ),
    orgId: t.Optional(
      t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    ),
    userId: t.Optional(t.String({ example: 'mdb_sa_id_1234567890abcdef12345678' })),
    ipAddress: t.Optional(
      t.String({
        pattern:
          '^((25[0-5]|(2[0-4]|1\\d|[1-9]|)\\d)(\\.(?!$)|$)){4}|([0-9a-f]{1,4}:){7}[0-9a-f]{1,4}$',
        example: '127.0.0.1',
      }),
    ),
    name: t.Optional(t.String({ example: 'Rate Limits Inspection' })),
    endpointPath: t.Optional(t.String({ example: '/api/atlas/v2/clusters' })),
  }),
  getRateLimitParams: t.Object({
    endpointSetId: t.String({ example: 'rateLimitsInspection_group' }),
  }),
  getRateLimitQuery: t.Object({
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
    envelope: t.Optional(t.Boolean({ default: false })),
    groupId: t.Optional(
      t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    ),
    orgId: t.Optional(
      t.String({ pattern: '^([a-f0-9]{24})$', example: '32b6e34b3d91647abb20e7b8' }),
    ),
    userId: t.Optional(t.String({ example: 'mdb_sa_id_1234567890abcdef12345678' })),
    ipAddress: t.Optional(
      t.String({
        pattern:
          '^((25[0-5]|(2[0-4]|1\\d|[1-9]|)\\d)(\\.(?!$)|$)){4}|([0-9a-f]{1,4}:){7}[0-9a-f]{1,4}$',
        example: '127.0.0.1',
      }),
    ),
  }),
  listSkuServicesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listSkusQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    includeCount: t.Optional(t.Boolean({ default: true })),
    itemsPerPage: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    pageNum: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getSkuParams: t.Object({ skuId: t.String() }),
  getSkuQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  listControlPlaneIpAddressesQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
  }),
  getEphemeralClusterParams: t.Object({ clusterId: t.String() }),
  createUserQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getUserParams: t.Object({ userId: t.String({ pattern: '^([a-f0-9]{24})$' }) }),
  getUserQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
  getUserByNameParams: t.Object({
    userName: t.String({
      pattern:
        "^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$",
    }),
  }),
  getUserByNameQuery: t.Object({
    envelope: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(
      t.Boolean({
        externalDocs: {
          description: 'Prettyprint',
          url: 'https://en.wikipedia.org/wiki/Prettyprint',
        },
        default: false,
      }),
    ),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
