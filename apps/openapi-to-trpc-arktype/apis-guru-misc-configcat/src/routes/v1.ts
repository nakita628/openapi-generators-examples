import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccessTypeSchema,
  AuditLogItemModelSchema,
  AuditLogTypeSchema,
  CodeReferenceRequestSchema,
  ConfigModelHaljsonSchema,
  ConfigSettingValuesModelSchema,
  ConnectRequestSchema,
  CreateOrUpdateEnvironmentAccessModelSchema,
  DeleteIntegrationLinkModelSchema,
  DeleteRepositoryReportsRequestSchema,
  EnvironmentAccessTypeSchema,
  EnvironmentModelHaljsonSchema,
  InitialValueSchema,
  IntegrationLinkDetailsModelSchema,
  IntegrationLinkModelSchema,
  IntegrationLinkTypeSchema,
  MeModelSchema,
  MemberModelSchema,
  OrganizationModelHaljsonSchema,
  PatchOperationSchema,
  PermissionGroupModelHaljsonSchema,
  ProductModelHaljsonSchema,
  RolloutPercentageItemModelSchema,
  RolloutRuleComparatorSchema,
  RolloutRuleModelSchema,
  SdkKeysModelSchema,
  SegmentListModelHaljsonSchema,
  SegmentModelHaljsonSchema,
  SettingModelHaljsonSchema,
  SettingTypeSchema,
  SettingValueModelHaljsonSchema,
  TagModelHaljsonSchema,
  UserModelSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1CodeReferences: t.procedure.input(CodeReferenceRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1CodeReferencesDeleteReports: t.procedure
    .input(DeleteRepositoryReportsRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigsConfigId: t.procedure
    .input(type({ configId: 'string.uuid' }))
    .output(ConfigModelHaljsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConfigsConfigId: t.procedure
    .input(
      type({
        configId: 'string.uuid',
        'description?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            ),
        ).or('null'),
        'name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        ).or('null'),
      }),
    )
    .output(ConfigModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConfigsConfigId: t.procedure.input(type({ configId: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ConfigsConfigIdDeletedSettings: t.procedure
    .input(type({ configId: 'string.uuid' }))
    .output(type(SettingModelHaljsonSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigsConfigIdEnvironmentsEnvironmentId: t.procedure
    .input(type({ configId: 'string.uuid', environmentId: 'string.uuid' }))
    .output(SdkKeysModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigsConfigIdEnvironmentsEnvironmentIdValues: t.procedure
    .input(type({ configId: 'string.uuid', environmentId: 'string.uuid' }))
    .output(ConfigSettingValuesModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigsConfigIdSettings: t.procedure
    .input(type({ configId: 'string.uuid' }))
    .output(type(SettingModelHaljsonSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConfigsConfigIdSettings: t.procedure
    .input(
      type({
        configId: 'string.uuid',
        'hint?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            ),
        )
          .or('null')
          .describe('A short description for the setting, shown on the Dashboard UI.'),
        'initialValues?': type(type(InitialValueSchema).array())
          .or('null')
          .describe(
            'Optional, initial values of the feature flag or setting in the given Environments.',
          ),
        key: type('string')
          .and(/^[a-zA-Z]+[a-zA-Z0-9_]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The key of the setting.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the setting, shown on the Dashboard UI.'),
        settingType: SettingTypeSchema,
        'tags?': type(
          type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
        )
          .or('null')
          .describe('The IDs of the tags which are attached to the setting.'),
      }),
    )
    .output(SettingModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EnvironmentsEnvironmentId: t.procedure
    .input(type({ environmentId: 'string.uuid' }))
    .output(EnvironmentModelHaljsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EnvironmentsEnvironmentId: t.procedure
    .input(
      type({
        environmentId: 'string.uuid',
        'color?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        ).or('null'),
        'description?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            ),
        ).or('null'),
        'name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        ).or('null'),
      }),
    )
    .output(EnvironmentModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1EnvironmentsEnvironmentId: t.procedure
    .input(type({ environmentId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKey:
    t.procedure
      .input(
        type({
          environmentId: 'string.uuid',
          settingId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          integrationLinkType: IntegrationLinkTypeSchema,
          key: 'string',
          'description?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            ),
          ).or('null'),
          'url?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            ),
          ).or('null'),
        }),
      )
      .output(IntegrationLinkModelSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKey:
    t.procedure
      .input(
        type({
          environmentId: 'string.uuid',
          settingId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          integrationLinkType: IntegrationLinkTypeSchema,
          key: 'string',
        }),
      )
      .output(DeleteIntegrationLinkModelSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1EnvironmentsEnvironmentIdSettingsSettingIdValue: t.procedure
    .input(
      type({
        environmentId: 'string.uuid',
        settingId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(SettingValueModelHaljsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EnvironmentsEnvironmentIdSettingsSettingIdValue: t.procedure
    .input(
      type({
        environmentId: 'string.uuid',
        settingId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'reason?': 'string',
        'rolloutPercentageItems?': type(type(RolloutPercentageItemModelSchema).array())
          .or('null')
          .describe('The percentage rule collection.'),
        'rolloutRules?': type(type(RolloutRuleModelSchema).array())
          .or('null')
          .describe('The targeting rule collection.'),
        'value?': type('unknown | null').describe(
          'The value to serve. It must respect the setting type.',
        ),
      }),
    )
    .output(SettingValueModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1EnvironmentsEnvironmentIdSettingsSettingIdValue: t.procedure
    .input(
      type({
        environmentId: 'string.uuid',
        settingId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'reason?': 'string',
        'operations?': type(type(PatchOperationSchema).array()).or('null'),
      }),
    )
    .output(SettingValueModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IntegrationLinkIntegrationLinkTypeKeyDetails: t.procedure
    .input(type({ integrationLinkType: IntegrationLinkTypeSchema, key: 'string' }))
    .output(IntegrationLinkDetailsModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JiraConnect: t.procedure.input(ConnectRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1JiraEnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksKey: t.procedure
    .input(
      type({
        environmentId: 'string.uuid',
        settingId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        key: 'string',
        clientKey: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'description?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            ),
        ).or('null'),
        jiraJwtToken: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) => [...data].length <= 15000 || ctx.mustBe('at most 15000 characters'),
          ),
        'url?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            ),
        ).or('null'),
      }),
    )
    .output(IntegrationLinkModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Me: t.procedure.output(MeModelSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Organizations: t.procedure.output(type(OrganizationModelHaljsonSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1OrganizationsOrganizationIdAuditlogs: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        'productId?': 'string.uuid',
        'configId?': 'string.uuid',
        'environmentId?': 'string.uuid',
        'auditLogType?': type(AuditLogTypeSchema).or('null'),
        'fromUtcDateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'toUtcDateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(AuditLogItemModelSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdMembers: t.procedure
    .input(type({ organizationId: 'string.uuid' }))
    .output(type(UserModelSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdMembersUserId: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        userId: 'string',
        permissionGroupIds: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdMembersUserId: t.procedure
    .input(type({ organizationId: 'string.uuid', userId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdProducts: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        'description?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      }),
    )
    .output(ProductModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PermissionsPermissionGroupId: t.procedure
    .input(
      type({
        permissionGroupId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(PermissionGroupModelHaljsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PermissionsPermissionGroupId: t.procedure
    .input(
      type({
        permissionGroupId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'accessType?': AccessTypeSchema,
        'canCreateOrUpdateConfig?': 'boolean | null',
        'canCreateOrUpdateEnvironment?': 'boolean | null',
        'canCreateOrUpdateSegments?': 'boolean | null',
        'canCreateOrUpdateSetting?': 'boolean | null',
        'canCreateOrUpdateTag?': 'boolean | null',
        'canDeleteConfig?': 'boolean | null',
        'canDeleteEnvironment?': 'boolean | null',
        'canDeleteSegments?': 'boolean | null',
        'canDeleteSetting?': 'boolean | null',
        'canDeleteTag?': 'boolean | null',
        'canManageIntegrations?': 'boolean | null',
        'canManageMembers?': 'boolean | null',
        'canManageProductPreferences?': 'boolean | null',
        'canManageWebhook?': 'boolean | null',
        'canRotateSdkKey?': 'boolean | null',
        'canTagSetting?': 'boolean | null',
        'canUseExportImport?': 'boolean | null',
        'canViewProductAuditLog?': 'boolean | null',
        'canViewProductStatistics?': 'boolean | null',
        'canViewSdkKey?': 'boolean | null',
        'environmentAccesses?': type(type(CreateOrUpdateEnvironmentAccessModelSchema).array()).or(
          'null',
        ),
        'name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        ).or('null'),
        'newEnvironmentAccessType?': EnvironmentAccessTypeSchema,
      }),
    )
    .output(PermissionGroupModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PermissionsPermissionGroupId: t.procedure
    .input(
      type({
        permissionGroupId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Products: t.procedure.output(type(ProductModelHaljsonSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ProductsProductId: t.procedure
    .input(type({ productId: 'string.uuid' }))
    .output(ProductModelHaljsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsProductId: t.procedure
    .input(
      type({
        productId: 'string.uuid',
        'description?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            ),
        ).or('null'),
        'name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            ),
        ).or('null'),
      }),
    )
    .output(ProductModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsProductId: t.procedure.input(type({ productId: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ProductsProductIdAuditlogs: t.procedure
    .input(
      type({
        productId: 'string.uuid',
        'configId?': 'string.uuid',
        'environmentId?': 'string.uuid',
        'auditLogType?': type(AuditLogTypeSchema).or('null'),
        'fromUtcDateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'toUtcDateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(AuditLogItemModelSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsProductIdConfigs: t.procedure
    .input(type({ productId: 'string.uuid' }))
    .output(type(ConfigModelHaljsonSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsProductIdConfigs: t.procedure
    .input(
      type({
        productId: 'string.uuid',
        'description?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(ConfigModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsProductIdEnvironments: t.procedure
    .input(type({ productId: 'string.uuid' }))
    .output(type(EnvironmentModelHaljsonSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsProductIdEnvironments: t.procedure
    .input(
      type({
        productId: 'string.uuid',
        'color?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        ).or('null'),
        'description?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(EnvironmentModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsProductIdMembers: t.procedure
    .input(type({ productId: 'string.uuid' }))
    .output(type(MemberModelSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsProductIdMembersInvite: t.procedure
    .input(
      type({
        productId: 'string.uuid',
        emails: 'string[]',
        permissionGroupId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsProductIdMembersUserId: t.procedure
    .input(type({ productId: 'string.uuid', userId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsProductIdPermissions: t.procedure
    .input(type({ productId: 'string.uuid' }))
    .output(type(PermissionGroupModelHaljsonSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsProductIdPermissions: t.procedure
    .input(
      type({
        productId: 'string.uuid',
        'accessType?': AccessTypeSchema,
        'canCreateOrUpdateConfig?': 'boolean',
        'canCreateOrUpdateEnvironment?': 'boolean',
        'canCreateOrUpdateSegments?': 'boolean',
        'canCreateOrUpdateSetting?': 'boolean',
        'canCreateOrUpdateTag?': 'boolean',
        'canDeleteConfig?': 'boolean',
        'canDeleteEnvironment?': 'boolean',
        'canDeleteSegments?': 'boolean',
        'canDeleteSetting?': 'boolean',
        'canDeleteTag?': 'boolean',
        'canManageIntegrations?': 'boolean',
        'canManageMembers?': 'boolean',
        'canManageProductPreferences?': 'boolean',
        'canManageWebhook?': 'boolean',
        'canRotateSdkKey?': 'boolean',
        'canTagSetting?': 'boolean',
        'canUseExportImport?': 'boolean',
        'canViewProductAuditLog?': 'boolean',
        'canViewProductStatistics?': 'boolean',
        'canViewSdkKey?': 'boolean',
        'environmentAccesses?': type(type(CreateOrUpdateEnvironmentAccessModelSchema).array()).or(
          'null',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'newEnvironmentAccessType?': EnvironmentAccessTypeSchema,
      }),
    )
    .output(PermissionGroupModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsProductIdSegments: t.procedure
    .input(type({ productId: 'string.uuid' }))
    .output(type(SegmentListModelHaljsonSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsProductIdSegments: t.procedure
    .input(
      type({
        productId: 'string.uuid',
        comparator: RolloutRuleComparatorSchema,
        comparisonAttribute: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
        comparisonValue: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
          ),
        'description?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(SegmentModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsProductIdTags: t.procedure
    .input(type({ productId: 'string.uuid' }))
    .output(type(TagModelHaljsonSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsProductIdTags: t.procedure
    .input(
      type({
        productId: 'string.uuid',
        'color?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(TagModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SegmentsSegmentId: t.procedure
    .input(type({ segmentId: 'string.uuid' }))
    .output(SegmentModelHaljsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SegmentsSegmentId: t.procedure
    .input(
      type({
        segmentId: 'string.uuid',
        'comparator?': RolloutRuleComparatorSchema,
        'comparisonAttribute?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            ),
        ).or('null'),
        'comparisonValue?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
            ),
        ).or('null'),
        'description?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            ),
        ).or('null'),
        'name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        ).or('null'),
      }),
    )
    .output(SegmentModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SegmentsSegmentId: t.procedure.input(type({ segmentId: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1SettingsSettingId: t.procedure
    .input(type({ settingId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(SettingModelHaljsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SettingsSettingId: t.procedure
    .input(type({ settingId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SettingsSettingId: t.procedure
    .input(
      type({
        settingId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'operations?': type(type(PatchOperationSchema).array()).or('null'),
      }),
    )
    .output(SettingModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SettingsSettingKeyOrIdValue: t.procedure
    .input(type({ settingKeyOrId: 'string' }))
    .output(SettingValueModelHaljsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SettingsSettingKeyOrIdValue: t.procedure
    .input(
      type({
        settingKeyOrId: 'string',
        'reason?': 'string',
        'rolloutPercentageItems?': type(type(RolloutPercentageItemModelSchema).array())
          .or('null')
          .describe('The percentage rule collection.'),
        'rolloutRules?': type(type(RolloutRuleModelSchema).array())
          .or('null')
          .describe('The targeting rule collection.'),
        'value?': type('unknown | null').describe(
          'The value to serve. It must respect the setting type.',
        ),
      }),
    )
    .output(SettingValueModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SettingsSettingKeyOrIdValue: t.procedure
    .input(
      type({
        settingKeyOrId: 'string',
        'reason?': 'string',
        'operations?': type(type(PatchOperationSchema).array()).or('null'),
      }),
    )
    .output(SettingValueModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TagsTagId: t.procedure
    .input(
      type({
        tagId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(TagModelHaljsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TagsTagId: t.procedure
    .input(
      type({
        tagId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'color?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        ).or('null'),
        'name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        ).or('null'),
      }),
    )
    .output(TagModelHaljsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TagsTagId: t.procedure
    .input(
      type({
        tagId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TagsTagIdSettings: t.procedure
    .input(
      type({
        tagId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type(SettingModelHaljsonSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
