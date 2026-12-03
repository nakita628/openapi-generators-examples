import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AccessTypeSchema = type("'readOnly' | 'full' | 'custom'")

export type AccessType = typeof AccessTypeSchema.infer

export const AddOrUpdateIntegrationLinkModelSchema = type({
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
  '+': 'reject',
})

export type AddOrUpdateIntegrationLinkModel = typeof AddOrUpdateIntegrationLinkModelSchema.infer

export const AddOrUpdateJiraIntegrationLinkModelSchema = type({
  clientKey: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'description?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  ).or('null'),
  jiraJwtToken: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 15000 || ctx.mustBe('at most 15000 characters')),
  'url?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  ).or('null'),
  '+': 'reject',
})

export type AddOrUpdateJiraIntegrationLinkModel =
  typeof AddOrUpdateJiraIntegrationLinkModelSchema.infer

export const AddUserToGroupRequestSchema = type({
  permissionGroupIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  '+': 'reject',
})

export type AddUserToGroupRequest = typeof AddUserToGroupRequestSchema.infer

export const AuditLogTypeSchema = type.enumerated(
  'productCreated',
  'productChanged',
  'productOwnershipTransferred',
  'productDeleted',
  'productsReordered',
  'teamMemberInvited',
  'teamMemberInvitationRevoked',
  'teamMemberJoined',
  'teamMemberPermissionGroupChanged',
  'teamMemberRemoved',
  'teamMemberLeft',
  'teamMemberInvitationChanged',
  'teamMemberInvitationResent',
  'teamMemberInvitationRejected',
  'configCreated',
  'configChanged',
  'configDeleted',
  'configsReordered',
  'environmentCreated',
  'environmentChanged',
  'environmentDeleted',
  'environmentsReordered',
  'settingCreated',
  'settingChanged',
  'settingDeleted',
  'settingsReordered',
  'settingValueChanged',
  'webHookCreated',
  'webHookChanged',
  'webHookDeleted',
  'subscriptionChanged',
  'permissionGroupCreated',
  'permissionGroupChanged',
  'permissionGroupDeleted',
  'permissionGroupDefault',
  'apiKeyAdded',
  'apiKeyRemoved',
  'integrationAdded',
  'integrationChanged',
  'integrationRemoved',
  'apiKeyConnected',
  'integrationLinkAdded',
  'integrationLinkRemoved',
  'organizationAdded',
  'organizationRemoved',
  'organizationChanged',
  'organizationSubscriptionTypeChanged',
  'organizationAdminChanged',
  'organizationAdminLeft',
  'organizationAdminDisabled2FA',
  'tagAdded',
  'tagChanged',
  'tagRemoved',
  'settingTagAdded',
  'settingTagRemoved',
  'publicApiAccessTokenAdded',
  'publicApiAccessTokenRemoved',
  'domainAdded',
  'domainVerified',
  'domainRemoved',
  'domainSamlConfigured',
  'domainSamlDeleted',
  'autoProvisioningConfigurationChanged',
  'organizationMemberJoined',
  'organizationMemberProductJoinRequested',
  'organizationMemberProductJoinRequestRejected',
  'organizationMemberProductJoinRequestApproved',
  'codeReferencesUploaded',
  'codeReferenceDeleted',
  'codeReferenceStaleBranchDeleted',
  'segmentCreated',
  'segmentChanged',
  'segmentDeleted',
  'webhookSigningKeyDeleted',
  'webhookSigningKeyCreated',
)

export type AuditLogType = typeof AuditLogTypeSchema.infer

export const AuditLogItemModelSchema = type({
  'actionTarget?': 'string | null',
  'auditLogDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'auditLogId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'auditLogType?': 'string | null',
  'auditLogTypeEnum?': AuditLogTypeSchema,
  'details?': 'string | null',
  'userEmail?': 'string | null',
  'userName?': 'string | null',
  'where?': 'string | null',
  'why?': 'string | null',
  '+': 'reject',
})

export type AuditLogItemModel = typeof AuditLogItemModelSchema.infer

export const ReferenceLineSchema = type({
  lineNumber: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The line number of the reference line.',
  ),
  'lineText?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  )
    .or('null')
    .describe('The content of the reference line.'),
  '+': 'reject',
})

export type ReferenceLine = typeof ReferenceLineSchema.infer

export const ReferenceLinesSchema = type({
  file: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      "The file's name in where the code reference has been found. (Appears on the ConfigCat Dashboard)",
    ),
  'fileUrl?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  )
    .or('null')
    .describe("The file's url. (Used to point to the file on the repository's website)"),
  'postLines?': type(type(ReferenceLineSchema).array())
    .or('null')
    .describe('The lines after the actual reference line.'),
  'preLines?': type(type(ReferenceLineSchema).array())
    .or('null')
    .describe('The lines before the actual reference line.'),
  referenceLine: ReferenceLineSchema,
  '+': 'reject',
})

export type ReferenceLines = typeof ReferenceLinesSchema.infer

export const FlagReferenceSchema = type({
  references: type(ReferenceLinesSchema)
    .array()
    .describe('The actual references to the given Feature Flag or Setting.'),
  settingId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The identifier of the Feature Flag or Setting the code reference belongs to.',
  ),
  '+': 'reject',
})

export type FlagReference = typeof FlagReferenceSchema.infer

export const CodeReferenceRequestSchema = type({
  'activeBranches?': type('string[] | null').describe(
    'The currently active branches of the repository. Each previously uploaded report that belongs to a non-reported active branch is being deleted.',
  ),
  branch: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'The source control branch on where the scan was performed. (Source of the branch selector on the ConfigCat Dashboard)',
    ),
  'commitHash?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  )
    .or('null')
    .describe("The related commit's hash. (Appears on the ConfigCat Dashboard)"),
  'commitUrl?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  )
    .or('null')
    .describe("The related commit's URL. (Appears on the ConfigCat Dashboard)"),
  configId: type('string.uuid').describe(
    "The Config's identifier the scanning was performed against.",
  ),
  'flagReferences?': type(type(FlagReferenceSchema).array())
    .or('null')
    .describe('The actual code reference collection.'),
  repository: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'The source control repository that contains the scanned code. (Source of the repository selector on the ConfigCat Dashboard)',
    ),
  'uploader?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  )
    .or('null')
    .describe("The scanning tool's name. (Appears on the ConfigCat Dashboard)"),
  '+': 'reject',
})

export type CodeReferenceRequest = typeof CodeReferenceRequestSchema.infer

export const OrganizationModelSchema = type({
  'name?': 'string | null',
  'organizationId?': 'string.uuid',
  '+': 'reject',
})

export type OrganizationModel = typeof OrganizationModelSchema.infer

export const ProductModelSchema = type({
  'description?': 'string | null',
  'name?': 'string | null',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'organization?': OrganizationModelSchema,
  'productId?': 'string.uuid',
  'reasonRequired?': 'boolean',
  '+': 'reject',
})

export type ProductModel = typeof ProductModelSchema.infer

export const ConfigModelSchema = type({
  'configId?': 'string.uuid',
  'description?': 'string | null',
  'name?': 'string | null',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'product?': ProductModelSchema,
  '+': 'reject',
})

export type ConfigModel = typeof ConfigModelSchema.infer

export const ConfigModelHaljsonSchema = type({
  '_embedded?': type({
    'product?': type({
      '_embedded?': type({
        'organization?': type({
          '_links?': type({ 'members?': 'string', 'products?': 'string' }),
          'name?': 'string | null',
          'organizationId?': 'string.uuid',
        }),
      }),
      '_links?': type({
        'configs?': 'string',
        'environments?': 'string',
        'members?': 'string',
        'permission-groups?': 'string',
        'segments?': 'string',
        'self?': 'string',
        'tags?': 'string',
      }),
      'description?': 'string | null',
      'name?': 'string | null',
      'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'productId?': 'string.uuid',
      'reasonRequired?': 'boolean',
    }),
  }),
  '_links?': type({ 'self?': 'string', 'settings?': 'string' }),
  'configId?': 'string.uuid',
  'description?': 'string | null',
  'name?': 'string | null',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ConfigModelHaljson = typeof ConfigModelHaljsonSchema.infer

export const IntegrationLinkTypeSchema = type("'trello' | 'jira' | 'monday'")

export type IntegrationLinkType = typeof IntegrationLinkTypeSchema.infer

export const IntegrationLinkModelSchema = type({
  'description?': 'string | null',
  'integrationLinkType?': IntegrationLinkTypeSchema,
  'key?': 'string | null',
  'url?': 'string | null',
  '+': 'reject',
})

export type IntegrationLinkModel = typeof IntegrationLinkModelSchema.infer

export const RolloutPercentageItemModelSchema = type({
  percentage: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The percentage value for the rule.'),
  'value?': type('unknown | null').describe(
    'The value to serve when the user falls in the percentage rule. It must respect the setting type.',
  ),
  '+': 'reject',
})

export type RolloutPercentageItemModel = typeof RolloutPercentageItemModelSchema.infer

export const RolloutRuleComparatorSchema = type.enumerated(
  'isOneOf',
  'isNotOneOf',
  'contains',
  'doesNotContain',
  'semVerIsOneOf',
  'semVerIsNotOneOf',
  'semVerLess',
  'semVerLessOrEquals',
  'semVerGreater',
  'semVerGreaterOrEquals',
  'numberEquals',
  'numberDoesNotEqual',
  'numberLess',
  'numberLessOrEquals',
  'numberGreater',
  'numberGreaterOrEquals',
  'sensitiveIsOneOf',
  'sensitiveIsNotOneOf',
)

export type RolloutRuleComparator = typeof RolloutRuleComparatorSchema.infer

export const SegmentComparatorSchema = type("'isIn' | 'isNotIn'")

export type SegmentComparator = typeof SegmentComparatorSchema.infer

export const RolloutRuleModelSchema = type({
  'comparator?': RolloutRuleComparatorSchema,
  'comparisonAttribute?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  )
    .or('null')
    .describe('The user attribute to compare.'),
  'comparisonValue?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters')),
  )
    .or('null')
    .describe('The value to compare against.'),
  'segmentComparator?': SegmentComparatorSchema,
  'segmentId?': type('string.uuid | null').describe('The segment to compare against.'),
  'value?': type('unknown | null').describe(
    'The value to serve when the comparison matches. It must respect the setting type.',
  ),
  '+': 'reject',
})

export type RolloutRuleModel = typeof RolloutRuleModelSchema.infer

export const SettingTypeSchema = type("'boolean' | 'string' | 'int' | 'double'")

export type SettingType = typeof SettingTypeSchema.infer

export const SettingDataModelSchema = type({
  'createdAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'creatorEmail?': 'string | null',
  'creatorFullName?': 'string | null',
  'hint?': 'string | null',
  'isWatching?': 'boolean',
  'key?': 'string | null',
  'name?': 'string | null',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'settingId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'settingType?': SettingTypeSchema,
  '+': 'reject',
})

export type SettingDataModel = typeof SettingDataModelSchema.infer

export const SettingTagModelSchema = type({
  'color?': 'string | null',
  'name?': 'string | null',
  'settingTagId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'tagId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type SettingTagModel = typeof SettingTagModelSchema.infer

export const ConfigSettingValueModelSchema = type({
  'integrationLinks?': type(type(IntegrationLinkModelSchema).array()).or('null'),
  'lastUpdaterUserEmail?': 'string | null',
  'lastUpdaterUserFullName?': 'string | null',
  'rolloutPercentageItems?': type(type(RolloutPercentageItemModelSchema).array())
    .or('null')
    .describe('The percentage rule collection.'),
  'rolloutRules?': type(type(RolloutRuleModelSchema).array())
    .or('null')
    .describe('The targeting rule collection.'),
  'setting?': SettingDataModelSchema,
  'settingTags?': type(type(SettingTagModelSchema).array()).or('null'),
  'updatedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'value?': type('unknown | null').describe(
    'The value to serve. It must respect the setting type.',
  ),
  '+': 'reject',
})

export type ConfigSettingValueModel = typeof ConfigSettingValueModelSchema.infer

export const EnvironmentModelSchema = type({
  'color?': 'string | null',
  'description?': 'string | null',
  'environmentId?': 'string.uuid',
  'name?': 'string | null',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'product?': ProductModelSchema,
  'reasonRequired?': 'boolean',
  '+': 'reject',
})

export type EnvironmentModel = typeof EnvironmentModelSchema.infer

export const ConfigSettingValuesModelSchema = type({
  'config?': ConfigModelSchema,
  'environment?': EnvironmentModelSchema,
  'readOnly?': 'boolean',
  'settingValues?': type(type(ConfigSettingValueModelSchema).array()).or('null'),
  '+': 'reject',
})

export type ConfigSettingValuesModel = typeof ConfigSettingValuesModelSchema.infer

export const ConnectRequestSchema = type({
  clientKey: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  jiraJwtToken: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 15000 || ctx.mustBe('at most 15000 characters')),
  '+': 'reject',
})

export type ConnectRequest = typeof ConnectRequestSchema.infer

export const CreateConfigRequestSchema = type({
  'description?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  '+': 'reject',
})

export type CreateConfigRequest = typeof CreateConfigRequestSchema.infer

export const CreateEnvironmentModelSchema = type({
  'color?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  ).or('null'),
  'description?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  '+': 'reject',
})

export type CreateEnvironmentModel = typeof CreateEnvironmentModelSchema.infer

export const EnvironmentAccessTypeSchema = type("'full' | 'readOnly' | 'none'")

export type EnvironmentAccessType = typeof EnvironmentAccessTypeSchema.infer

export const CreateOrUpdateEnvironmentAccessModelSchema = type({
  'color?': 'string | null',
  'description?': 'string | null',
  'environmentAccessType?': EnvironmentAccessTypeSchema,
  'environmentId?': 'string.uuid',
  'name?': 'string | null',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'reasonRequired?': 'boolean',
  '+': 'reject',
})

export type CreateOrUpdateEnvironmentAccessModel =
  typeof CreateOrUpdateEnvironmentAccessModelSchema.infer

export const CreatePermissionGroupRequestSchema = type({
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
  'environmentAccesses?': type(type(CreateOrUpdateEnvironmentAccessModelSchema).array()).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'newEnvironmentAccessType?': EnvironmentAccessTypeSchema,
  '+': 'reject',
})

export type CreatePermissionGroupRequest = typeof CreatePermissionGroupRequestSchema.infer

export const CreateProductRequestSchema = type({
  'description?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  '+': 'reject',
})

export type CreateProductRequest = typeof CreateProductRequestSchema.infer

export const CreateSegmentModelSchema = type({
  comparator: RolloutRuleComparatorSchema,
  comparisonAttribute: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  comparisonValue: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters')),
  'description?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  '+': 'reject',
})

export type CreateSegmentModel = typeof CreateSegmentModelSchema.infer

export const InitialValueSchema = type({
  'environmentId?': type('string.uuid').describe(
    'The ID of the Environment where the initial value should be set.',
  ),
  'value?': type('unknown | null').describe(
    'The initial value in the given Environment. It must respect the setting type.',
  ),
  '+': 'reject',
})

export type InitialValue = typeof InitialValueSchema.infer

export const CreateSettingInitialValuesSchema = type({
  'hint?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  )
    .or('null')
    .describe('A short description for the setting, shown on the Dashboard UI.'),
  'initialValues?': type(type(InitialValueSchema).array())
    .or('null')
    .describe('Optional, initial values of the feature flag or setting in the given Environments.'),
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
  '+': 'reject',
})

export type CreateSettingInitialValues = typeof CreateSettingInitialValuesSchema.infer

export const CreateTagModelSchema = type({
  'color?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  '+': 'reject',
})

export type CreateTagModel = typeof CreateTagModelSchema.infer

export const DeleteIntegrationLinkModelSchema = type({
  'hasRemainingIntegrationLink?': 'boolean',
  '+': 'reject',
})

export type DeleteIntegrationLinkModel = typeof DeleteIntegrationLinkModelSchema.infer

export const DeleteRepositoryReportsRequestSchema = type({
  'branch?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  )
    .or('null')
    .describe(
      "If it's set, only this branch's reports belonging to the given repository will be deleted.",
    ),
  configId: type('string.uuid').describe(
    "The Config's identifier from where the reports should be deleted.",
  ),
  repository: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe("The source control repository which's reports should be deleted."),
  'settingId?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    "If it's set, only this setting's reports belonging to the given repository will be deleted.",
  ),
  '+': 'reject',
})

export type DeleteRepositoryReportsRequest = typeof DeleteRepositoryReportsRequestSchema.infer

export const EnvironmentAccessModelSchema = type({
  'color?': 'string | null',
  'description?': 'string | null',
  'environmentAccessType?': EnvironmentAccessTypeSchema,
  'environmentId?': 'string.uuid',
  'name?': 'string | null',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'reasonRequired?': 'boolean',
  '+': 'reject',
})

export type EnvironmentAccessModel = typeof EnvironmentAccessModelSchema.infer

export const EnvironmentModelHaljsonSchema = type({
  '_embedded?': type({
    'product?': type({
      '_embedded?': type({
        'organization?': type({
          '_links?': type({ 'members?': 'string', 'products?': 'string' }),
          'name?': 'string | null',
          'organizationId?': 'string.uuid',
        }),
      }),
      '_links?': type({
        'configs?': 'string',
        'environments?': 'string',
        'members?': 'string',
        'permission-groups?': 'string',
        'segments?': 'string',
        'self?': 'string',
        'tags?': 'string',
      }),
      'description?': 'string | null',
      'name?': 'string | null',
      'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'productId?': 'string.uuid',
      'reasonRequired?': 'boolean',
    }),
  }),
  '_links?': type({ 'self?': 'string' }),
  'color?': 'string | null',
  'description?': 'string | null',
  'environmentId?': 'string.uuid',
  'name?': 'string | null',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'reasonRequired?': 'boolean',
})

export type EnvironmentModelHaljson = typeof EnvironmentModelHaljsonSchema.infer

export const IntegrationLinkDetailSchema = type({
  'config?': ConfigModelSchema,
  'environment?': EnvironmentModelSchema,
  'product?': ProductModelSchema,
  'readOnly?': 'boolean',
  'setting?': SettingDataModelSchema,
  'status?': 'string | null',
  '+': 'reject',
})

export type IntegrationLinkDetail = typeof IntegrationLinkDetailSchema.infer

export const IntegrationLinkDetailsModelSchema = type({
  'allIntegrationLinkCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'details?': type(type(IntegrationLinkDetailSchema).array()).or('null'),
  '+': 'reject',
})

export type IntegrationLinkDetailsModel = typeof IntegrationLinkDetailsModelSchema.infer

export const InviteMembersRequestSchema = type({
  emails: 'string[]',
  permissionGroupId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type InviteMembersRequest = typeof InviteMembersRequestSchema.infer

export const JsonNodeOptionsSchema = type({
  'propertyNameCaseInsensitive?': 'boolean',
  '+': 'reject',
})

export type JsonNodeOptions = typeof JsonNodeOptionsSchema.infer

export const JsonNodeSchema = scope({
  JsonNodeOptionsSchema: JsonNodeOptionsSchema,
  JsonNodeSchema: {
    'options?': 'JsonNodeOptionsSchema',
    'parent?': 'JsonNodeSchema',
    'root?': 'JsonNodeSchema',
    '+': 'reject',
  },
}).export().JsonNodeSchema

export type JsonNode = typeof JsonNodeSchema.infer

export const JsonPointerKindSchema = type("'unspecified' | 'plain' | 'uriEncoded'")

export type JsonPointerKind = typeof JsonPointerKindSchema.infer

export const PointerSegmentSchema = type({
  'source?': 'string | null',
  'value?': 'string | null',
  '+': 'reject',
})

export type PointerSegment = typeof PointerSegmentSchema.infer

export const JsonPointerSchema = type({
  'isUriEncoded?': 'boolean',
  'kind?': JsonPointerKindSchema,
  'segments?': type(type(PointerSegmentSchema).array()).or('null'),
  'source?': 'string | null',
  '+': 'reject',
})

export type JsonPointer = typeof JsonPointerSchema.infer

export const OperationTypeSchema = type(
  "'unknown' | 'add' | 'remove' | 'replace' | 'move' | 'copy' | 'test'",
)

export type OperationType = typeof OperationTypeSchema.infer

export const PatchOperationSchema = type({
  'from?': JsonPointerSchema,
  'op?': OperationTypeSchema,
  'path?': JsonPointerSchema,
  'value?': JsonNodeSchema,
  '+': 'reject',
})

export type PatchOperation = typeof PatchOperationSchema.infer

export const JsonPatchSchema = type({
  'operations?': type(type(PatchOperationSchema).array()).or('null'),
  '+': 'reject',
})

export type JsonPatch = typeof JsonPatchSchema.infer

export const MeModelSchema = type({
  'email?': 'string | null',
  'fullName?': 'string | null',
  '+': 'reject',
})

export type MeModel = typeof MeModelSchema.infer

export const MemberModelSchema = type({
  'email?': 'string | null',
  'fullName?': 'string | null',
  'permissionGroupId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'productId?': 'string.uuid',
  'userId?': 'string | null',
  '+': 'reject',
})

export type MemberModel = typeof MemberModelSchema.infer

export const OrganizationModelHaljsonSchema = type({
  '_links?': type({ 'members?': 'string', 'products?': 'string' }),
  'name?': 'string | null',
  'organizationId?': 'string.uuid',
})

export type OrganizationModelHaljson = typeof OrganizationModelHaljsonSchema.infer

export const PermissionGroupModelSchema = type({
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
  'environmentAccesses?': type(type(EnvironmentAccessModelSchema).array()).or('null'),
  'name?': 'string | null',
  'newEnvironmentAccessType?': EnvironmentAccessTypeSchema,
  'permissionGroupId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'product?': ProductModelSchema,
  '+': 'reject',
})

export type PermissionGroupModel = typeof PermissionGroupModelSchema.infer

export const PermissionGroupModelHaljsonSchema = type({
  '_embedded?': type({
    'product?': type({
      '_embedded?': type({
        'organization?': type({
          '_links?': type({ 'members?': 'string', 'products?': 'string' }),
          'name?': 'string | null',
          'organizationId?': 'string.uuid',
        }),
      }),
      '_links?': type({
        'configs?': 'string',
        'environments?': 'string',
        'members?': 'string',
        'permission-groups?': 'string',
        'segments?': 'string',
        'self?': 'string',
        'tags?': 'string',
      }),
      'description?': 'string | null',
      'name?': 'string | null',
      'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'productId?': 'string.uuid',
      'reasonRequired?': 'boolean',
    }),
  }),
  '_links?': type({ 'self?': 'string' }),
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
  'environmentAccesses?': type(type(EnvironmentAccessModelSchema).array()).or('null'),
  'name?': 'string | null',
  'newEnvironmentAccessType?': EnvironmentAccessTypeSchema,
  'permissionGroupId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type PermissionGroupModelHaljson = typeof PermissionGroupModelHaljsonSchema.infer

export const ProductModelHaljsonSchema = type({
  '_embedded?': type({
    'organization?': type({
      '_links?': type({ 'members?': 'string', 'products?': 'string' }),
      'name?': 'string | null',
      'organizationId?': 'string.uuid',
    }),
  }),
  '_links?': type({
    'configs?': 'string',
    'environments?': 'string',
    'members?': 'string',
    'permission-groups?': 'string',
    'segments?': 'string',
    'self?': 'string',
    'tags?': 'string',
  }),
  'description?': 'string | null',
  'name?': 'string | null',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'productId?': 'string.uuid',
  'reasonRequired?': 'boolean',
})

export type ProductModelHaljson = typeof ProductModelHaljsonSchema.infer

export const SdkKeysModelSchema = type({
  'primary?': 'string | null',
  'secondary?': 'string | null',
  '+': 'reject',
})

export type SdkKeysModel = typeof SdkKeysModelSchema.infer

export const SegmentListModelSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'creatorEmail?': 'string | null',
  'creatorFullName?': 'string | null',
  'description?': 'string | null',
  'lastUpdaterEmail?': 'string | null',
  'lastUpdaterFullName?': 'string | null',
  'name?': 'string | null',
  'product?': ProductModelSchema,
  'segmentId?': 'string.uuid',
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'usage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type SegmentListModel = typeof SegmentListModelSchema.infer

export const SegmentListModelHaljsonSchema = type({
  '_embedded?': type({
    'product?': type({
      '_embedded?': type({
        'organization?': type({
          '_links?': type({ 'members?': 'string', 'products?': 'string' }),
          'name?': 'string | null',
          'organizationId?': 'string.uuid',
        }),
      }),
      '_links?': type({
        'configs?': 'string',
        'environments?': 'string',
        'members?': 'string',
        'permission-groups?': 'string',
        'segments?': 'string',
        'self?': 'string',
        'tags?': 'string',
      }),
      'description?': 'string | null',
      'name?': 'string | null',
      'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'productId?': 'string.uuid',
      'reasonRequired?': 'boolean',
    }),
  }),
  '_links?': type({ 'self?': 'string' }),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'creatorEmail?': 'string | null',
  'creatorFullName?': 'string | null',
  'description?': 'string | null',
  'lastUpdaterEmail?': 'string | null',
  'lastUpdaterFullName?': 'string | null',
  'name?': 'string | null',
  'segmentId?': 'string.uuid',
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'usage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type SegmentListModelHaljson = typeof SegmentListModelHaljsonSchema.infer

export const SegmentModelSchema = type({
  'comparator?': RolloutRuleComparatorSchema,
  'comparisonAttribute?': 'string | null',
  'comparisonValue?': 'string | null',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'creatorEmail?': 'string | null',
  'creatorFullName?': 'string | null',
  'description?': 'string | null',
  'lastUpdaterEmail?': 'string | null',
  'lastUpdaterFullName?': 'string | null',
  'name?': 'string | null',
  'product?': ProductModelSchema,
  'segmentId?': 'string.uuid',
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type SegmentModel = typeof SegmentModelSchema.infer

export const SegmentModelHaljsonSchema = type({
  '_embedded?': type({
    'product?': type({
      '_embedded?': type({
        'organization?': type({
          '_links?': type({ 'members?': 'string', 'products?': 'string' }),
          'name?': 'string | null',
          'organizationId?': 'string.uuid',
        }),
      }),
      '_links?': type({
        'configs?': 'string',
        'environments?': 'string',
        'members?': 'string',
        'permission-groups?': 'string',
        'segments?': 'string',
        'self?': 'string',
        'tags?': 'string',
      }),
      'description?': 'string | null',
      'name?': 'string | null',
      'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'productId?': 'string.uuid',
      'reasonRequired?': 'boolean',
    }),
  }),
  '_links?': type({ 'self?': 'string' }),
  'comparator?': RolloutRuleComparatorSchema,
  'comparisonAttribute?': 'string | null',
  'comparisonValue?': 'string | null',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'creatorEmail?': 'string | null',
  'creatorFullName?': 'string | null',
  'description?': 'string | null',
  'lastUpdaterEmail?': 'string | null',
  'lastUpdaterFullName?': 'string | null',
  'name?': 'string | null',
  'segmentId?': 'string.uuid',
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type SegmentModelHaljson = typeof SegmentModelHaljsonSchema.infer

export const TagModelSchema = type({
  'color?': 'string | null',
  'name?': 'string | null',
  'product?': ProductModelSchema,
  'tagId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type TagModel = typeof TagModelSchema.infer

export const SettingModelSchema = type({
  'configId?': 'string.uuid',
  'configName?': 'string | null',
  'hint?': 'string | null',
  'key?': 'string | null',
  'name?': 'string | null',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'settingId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'settingType?': SettingTypeSchema,
  'tags?': type(type(TagModelSchema).array()).or('null'),
  '+': 'reject',
})

export type SettingModel = typeof SettingModelSchema.infer

export const SettingModelHaljsonSchema = type({
  '_embedded?': type({
    'tags?': type(
      type({
        '_embedded?': type({
          'product?': type({
            '_embedded?': type({
              'organization?': type({
                '_links?': type({ 'members?': 'string', 'products?': 'string' }),
                'name?': 'string | null',
                'organizationId?': 'string.uuid',
              }),
            }),
            '_links?': type({
              'configs?': 'string',
              'environments?': 'string',
              'members?': 'string',
              'permission-groups?': 'string',
              'segments?': 'string',
              'self?': 'string',
              'tags?': 'string',
            }),
            'description?': 'string | null',
            'name?': 'string | null',
            'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'productId?': 'string.uuid',
            'reasonRequired?': 'boolean',
          }),
        }),
        '_links?': type({ 'self?': 'string' }),
        'color?': 'string | null',
        'name?': 'string | null',
        'tagId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ).array(),
  }),
  '_links?': type({ 'self?': 'string' }),
  'configId?': 'string.uuid',
  'configName?': 'string | null',
  'hint?': 'string | null',
  'key?': 'string | null',
  'name?': 'string | null',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'settingId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'settingType?': SettingTypeSchema,
})

export type SettingModelHaljson = typeof SettingModelHaljsonSchema.infer

export const SettingValueModelSchema = type({
  'config?': ConfigModelSchema,
  'environment?': EnvironmentModelSchema,
  'integrationLinks?': type(type(IntegrationLinkModelSchema).array()).or('null'),
  'lastUpdaterUserEmail?': 'string | null',
  'lastUpdaterUserFullName?': 'string | null',
  'readOnly?': 'boolean',
  'rolloutPercentageItems?': type(type(RolloutPercentageItemModelSchema).array())
    .or('null')
    .describe('The percentage rule collection.'),
  'rolloutRules?': type(type(RolloutRuleModelSchema).array())
    .or('null')
    .describe('The targeting rule collection.'),
  'setting?': SettingDataModelSchema,
  'settingTags?': type(type(SettingTagModelSchema).array()).or('null'),
  'updatedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'value?': type('unknown | null').describe(
    'The value to serve. It must respect the setting type.',
  ),
  '+': 'reject',
})

export type SettingValueModel = typeof SettingValueModelSchema.infer

export const SettingValueModelHaljsonSchema = type({
  '_embedded?': type({
    'config?': type({
      '_embedded?': type({
        'product?': type({
          '_embedded?': type({
            'organization?': type({
              '_links?': type({ 'members?': 'string', 'products?': 'string' }),
              'name?': 'string | null',
              'organizationId?': 'string.uuid',
            }),
          }),
          '_links?': type({
            'configs?': 'string',
            'environments?': 'string',
            'members?': 'string',
            'permission-groups?': 'string',
            'segments?': 'string',
            'self?': 'string',
            'tags?': 'string',
          }),
          'description?': 'string | null',
          'name?': 'string | null',
          'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'productId?': 'string.uuid',
          'reasonRequired?': 'boolean',
        }),
      }),
      '_links?': type({ 'self?': 'string', 'settings?': 'string' }),
      'configId?': 'string.uuid',
      'description?': 'string | null',
      'name?': 'string | null',
      'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    }),
    'environment?': type({
      '_embedded?': type({
        'product?': type({
          '_embedded?': type({
            'organization?': type({
              '_links?': type({ 'members?': 'string', 'products?': 'string' }),
              'name?': 'string | null',
              'organizationId?': 'string.uuid',
            }),
          }),
          '_links?': type({
            'configs?': 'string',
            'environments?': 'string',
            'members?': 'string',
            'permission-groups?': 'string',
            'segments?': 'string',
            'self?': 'string',
            'tags?': 'string',
          }),
          'description?': 'string | null',
          'name?': 'string | null',
          'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'productId?': 'string.uuid',
          'reasonRequired?': 'boolean',
        }),
      }),
      '_links?': type({ 'self?': 'string' }),
      'color?': 'string | null',
      'description?': 'string | null',
      'environmentId?': 'string.uuid',
      'name?': 'string | null',
      'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'reasonRequired?': 'boolean',
    }),
    'integrationLinks?': type(
      type({
        'description?': 'string | null',
        'integrationLinkType?': IntegrationLinkTypeSchema,
        'key?': 'string | null',
        'url?': 'string | null',
        '+': 'reject',
      }),
    ).array(),
    'setting?': type({
      'createdAt?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'creatorEmail?': 'string | null',
      'creatorFullName?': 'string | null',
      'hint?': 'string | null',
      'isWatching?': 'boolean',
      'key?': 'string | null',
      'name?': 'string | null',
      'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'settingId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'settingType?': SettingTypeSchema,
      '+': 'reject',
    }),
    'settingTags?': type(
      type({
        'color?': 'string | null',
        'name?': 'string | null',
        'settingTagId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'tagId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        '+': 'reject',
      }),
    ).array(),
  }),
  '_links?': type({ 'self?': 'string' }),
  'lastUpdaterUserEmail?': 'string | null',
  'lastUpdaterUserFullName?': 'string | null',
  'readOnly?': 'boolean',
  'rolloutPercentageItems?': type(type(RolloutPercentageItemModelSchema).array())
    .or('null')
    .describe('The percentage rule collection.'),
  'rolloutRules?': type(type(RolloutRuleModelSchema).array())
    .or('null')
    .describe('The targeting rule collection.'),
  'updatedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'value?': type('unknown | null').describe(
    'The value to serve. It must respect the setting type.',
  ),
})

export type SettingValueModelHaljson = typeof SettingValueModelHaljsonSchema.infer

export const TagModelHaljsonSchema = type({
  '_embedded?': type({
    'product?': type({
      '_embedded?': type({
        'organization?': type({
          '_links?': type({ 'members?': 'string', 'products?': 'string' }),
          'name?': 'string | null',
          'organizationId?': 'string.uuid',
        }),
      }),
      '_links?': type({
        'configs?': 'string',
        'environments?': 'string',
        'members?': 'string',
        'permission-groups?': 'string',
        'segments?': 'string',
        'self?': 'string',
        'tags?': 'string',
      }),
      'description?': 'string | null',
      'name?': 'string | null',
      'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'productId?': 'string.uuid',
      'reasonRequired?': 'boolean',
    }),
  }),
  '_links?': type({ 'self?': 'string' }),
  'color?': 'string | null',
  'name?': 'string | null',
  'tagId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type TagModelHaljson = typeof TagModelHaljsonSchema.infer

export const UpdateConfigRequestSchema = type({
  'description?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  ).or('null'),
  'name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  ).or('null'),
  '+': 'reject',
})

export type UpdateConfigRequest = typeof UpdateConfigRequestSchema.infer

export const UpdateEnvironmentModelSchema = type({
  'color?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  ).or('null'),
  'description?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  ).or('null'),
  'name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  ).or('null'),
  '+': 'reject',
})

export type UpdateEnvironmentModel = typeof UpdateEnvironmentModelSchema.infer

export const UpdatePermissionGroupRequestSchema = type({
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
  'environmentAccesses?': type(type(CreateOrUpdateEnvironmentAccessModelSchema).array()).or('null'),
  'name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  ).or('null'),
  'newEnvironmentAccessType?': EnvironmentAccessTypeSchema,
  '+': 'reject',
})

export type UpdatePermissionGroupRequest = typeof UpdatePermissionGroupRequestSchema.infer

export const UpdateProductRequestSchema = type({
  'description?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  ).or('null'),
  'name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  ).or('null'),
  '+': 'reject',
})

export type UpdateProductRequest = typeof UpdateProductRequestSchema.infer

export const UpdateSegmentModelSchema = type({
  'comparator?': RolloutRuleComparatorSchema,
  'comparisonAttribute?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  ).or('null'),
  'comparisonValue?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters')),
  ).or('null'),
  'description?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  ).or('null'),
  'name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  ).or('null'),
  '+': 'reject',
})

export type UpdateSegmentModel = typeof UpdateSegmentModelSchema.infer

export const UpdateSettingValueModelSchema = type({
  'rolloutPercentageItems?': type(type(RolloutPercentageItemModelSchema).array())
    .or('null')
    .describe('The percentage rule collection.'),
  'rolloutRules?': type(type(RolloutRuleModelSchema).array())
    .or('null')
    .describe('The targeting rule collection.'),
  'value?': type('unknown | null').describe(
    'The value to serve. It must respect the setting type.',
  ),
  '+': 'reject',
})

export type UpdateSettingValueModel = typeof UpdateSettingValueModelSchema.infer

export const UpdateTagModelSchema = type({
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
  '+': 'reject',
})

export type UpdateTagModel = typeof UpdateTagModelSchema.infer

export const UserModelSchema = type({
  'email?': 'string | null',
  'fullName?': 'string | null',
  'userId?': 'string | null',
  '+': 'reject',
})

export type UserModel = typeof UserModelSchema.infer

export const BasicSecurityScheme = {
  description:
    'To authenticate with the API you have to fill the `Authorization` HTTP request header with your Public API credentials.\n\nYou can create your credentials on the <a target="_blank" href="https://app.configcat.com/my-account/public-api-credentials">Public API credentials management page</a>.',
  scheme: 'basic',
  type: 'http',
}

export const postV1CodeReferencesHandler = defineHandler({
  json: { '~standard': CodeReferenceRequestSchema['~standard'] },
})

export const postV1CodeReferencesDeleteReportsHandler = defineHandler({
  json: { '~standard': DeleteRepositoryReportsRequestSchema['~standard'] },
})

export const getV1ConfigsConfigIdHandler = defineHandler({
  param: { '~standard': type({ configId: 'string.uuid' })['~standard'] },
  response: { '~standard': type(ConfigModelHaljsonSchema).or(ConfigModelSchema)['~standard'] },
})

export const putV1ConfigsConfigIdHandler = defineHandler({
  param: { '~standard': type({ configId: 'string.uuid' })['~standard'] },
  json: { '~standard': UpdateConfigRequestSchema['~standard'] },
  response: { '~standard': type(ConfigModelHaljsonSchema).or(ConfigModelSchema)['~standard'] },
})

export const deleteV1ConfigsConfigIdHandler = defineHandler({
  param: { '~standard': type({ configId: 'string.uuid' })['~standard'] },
})

export const getV1ConfigsConfigIdDeletedSettingsHandler = defineHandler({
  param: { '~standard': type({ configId: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type(type(SettingModelHaljsonSchema).array()).or(type(SettingModelSchema).array())[
      '~standard'
    ],
  },
})

export const getV1ConfigsConfigIdEnvironmentsEnvironmentIdHandler = defineHandler({
  param: {
    '~standard': type({ configId: 'string.uuid', environmentId: 'string.uuid' })['~standard'],
  },
  response: { '~standard': SdkKeysModelSchema['~standard'] },
})

export const getV1ConfigsConfigIdEnvironmentsEnvironmentIdValuesHandler = defineHandler({
  param: {
    '~standard': type({ configId: 'string.uuid', environmentId: 'string.uuid' })['~standard'],
  },
  response: { '~standard': ConfigSettingValuesModelSchema['~standard'] },
})

export const getV1ConfigsConfigIdSettingsHandler = defineHandler({
  param: { '~standard': type({ configId: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type(type(SettingModelHaljsonSchema).array()).or(type(SettingModelSchema).array())[
      '~standard'
    ],
  },
})

export const postV1ConfigsConfigIdSettingsHandler = defineHandler({
  param: { '~standard': type({ configId: 'string.uuid' })['~standard'] },
  json: { '~standard': CreateSettingInitialValuesSchema['~standard'] },
  response: { '~standard': type(SettingModelHaljsonSchema).or(SettingModelSchema)['~standard'] },
})

export const getV1EnvironmentsEnvironmentIdHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type(EnvironmentModelHaljsonSchema).or(EnvironmentModelSchema)['~standard'],
  },
})

export const putV1EnvironmentsEnvironmentIdHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string.uuid' })['~standard'] },
  json: { '~standard': UpdateEnvironmentModelSchema['~standard'] },
  response: {
    '~standard': type(EnvironmentModelHaljsonSchema).or(EnvironmentModelSchema)['~standard'],
  },
})

export const deleteV1EnvironmentsEnvironmentIdHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string.uuid' })['~standard'] },
})

export const postV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        environmentId: 'string.uuid',
        settingId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        integrationLinkType: IntegrationLinkTypeSchema,
        key: 'string',
      })['~standard'],
    },
    json: { '~standard': AddOrUpdateIntegrationLinkModelSchema['~standard'] },
    response: { '~standard': IntegrationLinkModelSchema['~standard'] },
  })

export const deleteV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        environmentId: 'string.uuid',
        settingId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        integrationLinkType: IntegrationLinkTypeSchema,
        key: 'string',
      })['~standard'],
    },
    response: { '~standard': DeleteIntegrationLinkModelSchema['~standard'] },
  })

export const getV1EnvironmentsEnvironmentIdSettingsSettingIdValueHandler = defineHandler({
  param: {
    '~standard': type({
      environmentId: 'string.uuid',
      settingId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type(SettingValueModelHaljsonSchema).or(SettingValueModelSchema)['~standard'],
  },
})

export const putV1EnvironmentsEnvironmentIdSettingsSettingIdValueHandler = defineHandler({
  param: {
    '~standard': type({
      environmentId: 'string.uuid',
      settingId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ 'reason?': 'string' })['~standard'] },
  json: { '~standard': UpdateSettingValueModelSchema['~standard'] },
  response: {
    '~standard': type(SettingValueModelHaljsonSchema).or(SettingValueModelSchema)['~standard'],
  },
})

export const patchV1EnvironmentsEnvironmentIdSettingsSettingIdValueHandler = defineHandler({
  param: {
    '~standard': type({
      environmentId: 'string.uuid',
      settingId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ 'reason?': 'string' })['~standard'] },
  json: { '~standard': JsonPatchSchema['~standard'] },
  response: {
    '~standard': type(SettingValueModelHaljsonSchema).or(SettingValueModelSchema)['~standard'],
  },
})

export const getV1IntegrationLinkIntegrationLinkTypeKeyDetailsHandler = defineHandler({
  param: {
    '~standard': type({ integrationLinkType: IntegrationLinkTypeSchema, key: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': IntegrationLinkDetailsModelSchema['~standard'] },
})

export const postV1JiraConnectHandler = defineHandler({
  json: { '~standard': ConnectRequestSchema['~standard'] },
})

export const postV1JiraEnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        environmentId: 'string.uuid',
        settingId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        key: 'string',
      })['~standard'],
    },
    json: { '~standard': AddOrUpdateJiraIntegrationLinkModelSchema['~standard'] },
    response: { '~standard': IntegrationLinkModelSchema['~standard'] },
  })

export const getV1MeHandler = defineHandler({
  response: { '~standard': MeModelSchema['~standard'] },
})

export const getV1OrganizationsHandler = defineHandler({
  response: {
    '~standard': type(type(OrganizationModelHaljsonSchema).array()).or(
      type(OrganizationModelSchema).array(),
    )['~standard'],
  },
})

export const getV1OrganizationsOrganizationIdAuditlogsHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'productId?': 'string.uuid',
      'configId?': 'string.uuid',
      'environmentId?': 'string.uuid',
      'auditLogType?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(AuditLogTypeSchema).or('null'),
      ),
      'fromUtcDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'toUtcDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': type(AuditLogItemModelSchema).array()['~standard'] },
})

export const getV1OrganizationsOrganizationIdMembersHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  response: { '~standard': type(UserModelSchema).array()['~standard'] },
})

export const postV1OrganizationsOrganizationIdMembersUserIdHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid', userId: 'string' })['~standard'] },
  json: { '~standard': AddUserToGroupRequestSchema['~standard'] },
})

export const deleteV1OrganizationsOrganizationIdMembersUserIdHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid', userId: 'string' })['~standard'] },
})

export const postV1OrganizationsOrganizationIdProductsHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  json: { '~standard': CreateProductRequestSchema['~standard'] },
  response: { '~standard': type(ProductModelHaljsonSchema).or(ProductModelSchema)['~standard'] },
})

export const getV1PermissionsPermissionGroupIdHandler = defineHandler({
  param: {
    '~standard': type({
      permissionGroupId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: {
    '~standard': type(PermissionGroupModelHaljsonSchema).or(PermissionGroupModelSchema)[
      '~standard'
    ],
  },
})

export const putV1PermissionsPermissionGroupIdHandler = defineHandler({
  param: {
    '~standard': type({
      permissionGroupId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': UpdatePermissionGroupRequestSchema['~standard'] },
  response: {
    '~standard': type(PermissionGroupModelHaljsonSchema).or(PermissionGroupModelSchema)[
      '~standard'
    ],
  },
})

export const deleteV1PermissionsPermissionGroupIdHandler = defineHandler({
  param: {
    '~standard': type({
      permissionGroupId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getV1ProductsHandler = defineHandler({
  response: {
    '~standard': type(type(ProductModelHaljsonSchema).array()).or(type(ProductModelSchema).array())[
      '~standard'
    ],
  },
})

export const getV1ProductsProductIdHandler = defineHandler({
  param: { '~standard': type({ productId: 'string.uuid' })['~standard'] },
  response: { '~standard': type(ProductModelHaljsonSchema).or(ProductModelSchema)['~standard'] },
})

export const putV1ProductsProductIdHandler = defineHandler({
  param: { '~standard': type({ productId: 'string.uuid' })['~standard'] },
  json: { '~standard': UpdateProductRequestSchema['~standard'] },
  response: { '~standard': type(ProductModelHaljsonSchema).or(ProductModelSchema)['~standard'] },
})

export const deleteV1ProductsProductIdHandler = defineHandler({
  param: { '~standard': type({ productId: 'string.uuid' })['~standard'] },
})

export const getV1ProductsProductIdAuditlogsHandler = defineHandler({
  param: { '~standard': type({ productId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'configId?': 'string.uuid',
      'environmentId?': 'string.uuid',
      'auditLogType?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(AuditLogTypeSchema).or('null'),
      ),
      'fromUtcDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'toUtcDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': type(AuditLogItemModelSchema).array()['~standard'] },
})

export const getV1ProductsProductIdConfigsHandler = defineHandler({
  param: { '~standard': type({ productId: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type(type(ConfigModelHaljsonSchema).array()).or(type(ConfigModelSchema).array())[
      '~standard'
    ],
  },
})

export const postV1ProductsProductIdConfigsHandler = defineHandler({
  param: { '~standard': type({ productId: 'string.uuid' })['~standard'] },
  json: { '~standard': CreateConfigRequestSchema['~standard'] },
  response: { '~standard': type(ConfigModelHaljsonSchema).or(ConfigModelSchema)['~standard'] },
})

export const getV1ProductsProductIdEnvironmentsHandler = defineHandler({
  param: { '~standard': type({ productId: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type(type(EnvironmentModelHaljsonSchema).array()).or(
      type(EnvironmentModelSchema).array(),
    )['~standard'],
  },
})

export const postV1ProductsProductIdEnvironmentsHandler = defineHandler({
  param: { '~standard': type({ productId: 'string.uuid' })['~standard'] },
  json: { '~standard': CreateEnvironmentModelSchema['~standard'] },
  response: {
    '~standard': type(EnvironmentModelHaljsonSchema).or(EnvironmentModelSchema)['~standard'],
  },
})

export const getV1ProductsProductIdMembersHandler = defineHandler({
  param: { '~standard': type({ productId: 'string.uuid' })['~standard'] },
  response: { '~standard': type(MemberModelSchema).array()['~standard'] },
})

export const postV1ProductsProductIdMembersInviteHandler = defineHandler({
  param: { '~standard': type({ productId: 'string.uuid' })['~standard'] },
  json: { '~standard': InviteMembersRequestSchema['~standard'] },
})

export const deleteV1ProductsProductIdMembersUserIdHandler = defineHandler({
  param: { '~standard': type({ productId: 'string.uuid', userId: 'string' })['~standard'] },
})

export const getV1ProductsProductIdPermissionsHandler = defineHandler({
  param: { '~standard': type({ productId: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type(type(PermissionGroupModelHaljsonSchema).array()).or(
      type(PermissionGroupModelSchema).array(),
    )['~standard'],
  },
})

export const postV1ProductsProductIdPermissionsHandler = defineHandler({
  param: { '~standard': type({ productId: 'string.uuid' })['~standard'] },
  json: { '~standard': CreatePermissionGroupRequestSchema['~standard'] },
  response: {
    '~standard': type(PermissionGroupModelHaljsonSchema).or(PermissionGroupModelSchema)[
      '~standard'
    ],
  },
})

export const getV1ProductsProductIdSegmentsHandler = defineHandler({
  param: { '~standard': type({ productId: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type(type(SegmentListModelHaljsonSchema).array()).or(
      type(SegmentListModelSchema).array(),
    )['~standard'],
  },
})

export const postV1ProductsProductIdSegmentsHandler = defineHandler({
  param: { '~standard': type({ productId: 'string.uuid' })['~standard'] },
  json: { '~standard': CreateSegmentModelSchema['~standard'] },
  response: { '~standard': type(SegmentModelHaljsonSchema).or(SegmentModelSchema)['~standard'] },
})

export const getV1ProductsProductIdTagsHandler = defineHandler({
  param: { '~standard': type({ productId: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type(type(TagModelHaljsonSchema).array()).or(type(TagModelSchema).array())[
      '~standard'
    ],
  },
})

export const postV1ProductsProductIdTagsHandler = defineHandler({
  param: { '~standard': type({ productId: 'string.uuid' })['~standard'] },
  json: { '~standard': CreateTagModelSchema['~standard'] },
  response: { '~standard': type(TagModelHaljsonSchema).or(TagModelSchema)['~standard'] },
})

export const getV1SegmentsSegmentIdHandler = defineHandler({
  param: { '~standard': type({ segmentId: 'string.uuid' })['~standard'] },
  response: { '~standard': type(SegmentModelHaljsonSchema).or(SegmentModelSchema)['~standard'] },
})

export const putV1SegmentsSegmentIdHandler = defineHandler({
  param: { '~standard': type({ segmentId: 'string.uuid' })['~standard'] },
  json: { '~standard': UpdateSegmentModelSchema['~standard'] },
  response: { '~standard': type(SegmentModelHaljsonSchema).or(SegmentModelSchema)['~standard'] },
})

export const deleteV1SegmentsSegmentIdHandler = defineHandler({
  param: { '~standard': type({ segmentId: 'string.uuid' })['~standard'] },
})

export const getV1SettingsSettingIdHandler = defineHandler({
  param: {
    '~standard': type({
      settingId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(SettingModelHaljsonSchema).or(SettingModelSchema)['~standard'] },
})

export const deleteV1SettingsSettingIdHandler = defineHandler({
  param: {
    '~standard': type({
      settingId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const patchV1SettingsSettingIdHandler = defineHandler({
  param: {
    '~standard': type({
      settingId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': JsonPatchSchema['~standard'] },
  response: { '~standard': type(SettingModelHaljsonSchema).or(SettingModelSchema)['~standard'] },
})

export const getV1SettingsSettingKeyOrIdValueHandler = defineHandler({
  param: { '~standard': type({ settingKeyOrId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-configcat-sdkkey?': 'string' })['~standard'] },
  response: {
    '~standard': type(SettingValueModelHaljsonSchema).or(SettingValueModelSchema)['~standard'],
  },
})

export const putV1SettingsSettingKeyOrIdValueHandler = defineHandler({
  param: { '~standard': type({ settingKeyOrId: 'string' })['~standard'] },
  query: { '~standard': type({ 'reason?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-configcat-sdkkey?': 'string' })['~standard'] },
  json: { '~standard': UpdateSettingValueModelSchema['~standard'] },
  response: {
    '~standard': type(SettingValueModelHaljsonSchema).or(SettingValueModelSchema)['~standard'],
  },
})

export const patchV1SettingsSettingKeyOrIdValueHandler = defineHandler({
  param: { '~standard': type({ settingKeyOrId: 'string' })['~standard'] },
  query: { '~standard': type({ 'reason?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-configcat-sdkkey?': 'string' })['~standard'] },
  json: { '~standard': JsonPatchSchema['~standard'] },
  response: {
    '~standard': type(SettingValueModelHaljsonSchema).or(SettingValueModelSchema)['~standard'],
  },
})

export const getV1TagsTagIdHandler = defineHandler({
  param: {
    '~standard': type({
      tagId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': type(TagModelHaljsonSchema).or(TagModelSchema)['~standard'] },
})

export const putV1TagsTagIdHandler = defineHandler({
  param: {
    '~standard': type({
      tagId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': UpdateTagModelSchema['~standard'] },
  response: { '~standard': type(TagModelHaljsonSchema).or(TagModelSchema)['~standard'] },
})

export const deleteV1TagsTagIdHandler = defineHandler({
  param: {
    '~standard': type({
      tagId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getV1TagsTagIdSettingsHandler = defineHandler({
  param: {
    '~standard': type({
      tagId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: {
    '~standard': type(type(SettingModelHaljsonSchema).array()).or(type(SettingModelSchema).array())[
      '~standard'
    ],
  },
})
