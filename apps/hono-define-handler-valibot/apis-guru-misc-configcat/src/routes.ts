import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccessTypeSchema = v.picklist(['readOnly', 'full', 'custom'])

export type AccessType = v.InferOutput<typeof AccessTypeSchema>

export const AddOrUpdateIntegrationLinkModelSchema = v.partial(
  v.strictObject({
    description: v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
    url: v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
  }),
)

export type AddOrUpdateIntegrationLinkModel = v.InferOutput<
  typeof AddOrUpdateIntegrationLinkModelSchema
>

export const AddOrUpdateJiraIntegrationLinkModelSchema = v.strictObject({
  clientKey: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
  description: v.optional(
    v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
  ),
  jiraJwtToken: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(15000)),
  url: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)))),
})

export type AddOrUpdateJiraIntegrationLinkModel = v.InferOutput<
  typeof AddOrUpdateJiraIntegrationLinkModelSchema
>

export const AddUserToGroupRequestSchema = v.strictObject({
  permissionGroupIds: v.array(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
})

export type AddUserToGroupRequest = v.InferOutput<typeof AddUserToGroupRequestSchema>

export const AuditLogTypeSchema = v.picklist([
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
])

export type AuditLogType = v.InferOutput<typeof AuditLogTypeSchema>

export const AuditLogItemModelSchema = v.partial(
  v.strictObject({
    actionTarget: v.nullable(v.string()),
    auditLogDateTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    auditLogId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    auditLogType: v.nullable(v.string()),
    auditLogTypeEnum: AuditLogTypeSchema,
    details: v.nullable(v.string()),
    userEmail: v.nullable(v.string()),
    userName: v.nullable(v.string()),
    where: v.nullable(v.string()),
    why: v.nullable(v.string()),
  }),
)

export type AuditLogItemModel = v.InferOutput<typeof AuditLogItemModelSchema>

export const ReferenceLineSchema = v.strictObject({
  lineNumber: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The line number of the reference line.'),
  ),
  lineText: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
      v.description('The content of the reference line.'),
    ),
  ),
})

export type ReferenceLine = v.InferOutput<typeof ReferenceLineSchema>

export const ReferenceLinesSchema = v.strictObject({
  file: v.pipe(
    v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
    v.description(
      "The file's name in where the code reference has been found. (Appears on the ConfigCat Dashboard)",
    ),
  ),
  fileUrl: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
      v.description("The file's url. (Used to point to the file on the repository's website)"),
    ),
  ),
  postLines: v.optional(
    v.pipe(
      v.nullable(v.array(ReferenceLineSchema)),
      v.description('The lines after the actual reference line.'),
    ),
  ),
  preLines: v.optional(
    v.pipe(
      v.nullable(v.array(ReferenceLineSchema)),
      v.description('The lines before the actual reference line.'),
    ),
  ),
  referenceLine: ReferenceLineSchema,
})

export type ReferenceLines = v.InferOutput<typeof ReferenceLinesSchema>

export const FlagReferenceSchema = v.strictObject({
  references: v.pipe(
    v.array(ReferenceLinesSchema),
    v.description('The actual references to the given Feature Flag or Setting.'),
  ),
  settingId: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The identifier of the Feature Flag or Setting the code reference belongs to.'),
  ),
})

export type FlagReference = v.InferOutput<typeof FlagReferenceSchema>

export const CodeReferenceRequestSchema = v.strictObject({
  activeBranches: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        'The currently active branches of the repository. Each previously uploaded report that belongs to a non-reported active branch is being deleted.',
      ),
    ),
  ),
  branch: v.pipe(
    v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
    v.description(
      'The source control branch on where the scan was performed. (Source of the branch selector on the ConfigCat Dashboard)',
    ),
  ),
  commitHash: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
      v.description("The related commit's hash. (Appears on the ConfigCat Dashboard)"),
    ),
  ),
  commitUrl: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
      v.description("The related commit's URL. (Appears on the ConfigCat Dashboard)"),
    ),
  ),
  configId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description("The Config's identifier the scanning was performed against."),
  ),
  flagReferences: v.optional(
    v.pipe(
      v.nullable(v.array(FlagReferenceSchema)),
      v.description('The actual code reference collection.'),
    ),
  ),
  repository: v.pipe(
    v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
    v.description(
      'The source control repository that contains the scanned code. (Source of the repository selector on the ConfigCat Dashboard)',
    ),
  ),
  uploader: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
      v.description("The scanning tool's name. (Appears on the ConfigCat Dashboard)"),
    ),
  ),
})

export type CodeReferenceRequest = v.InferOutput<typeof CodeReferenceRequestSchema>

export const OrganizationModelSchema = v.partial(
  v.strictObject({
    name: v.nullable(v.string()),
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type OrganizationModel = v.InferOutput<typeof OrganizationModelSchema>

export const ProductModelSchema = v.partial(
  v.strictObject({
    description: v.nullable(v.string()),
    name: v.nullable(v.string()),
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    organization: OrganizationModelSchema,
    productId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    reasonRequired: v.boolean(),
  }),
)

export type ProductModel = v.InferOutput<typeof ProductModelSchema>

export const ConfigModelSchema = v.partial(
  v.strictObject({
    configId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    description: v.nullable(v.string()),
    name: v.nullable(v.string()),
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    product: ProductModelSchema,
  }),
)

export type ConfigModel = v.InferOutput<typeof ConfigModelSchema>

export const ConfigModelHaljsonSchema = v.partial(
  v.object({
    _embedded: v.partial(
      v.object({
        product: v.partial(
          v.object({
            _embedded: v.partial(
              v.object({
                organization: v.partial(
                  v.object({
                    _links: v.partial(v.object({ members: v.string(), products: v.string() })),
                    name: v.nullable(v.string()),
                    organizationId: v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                  }),
                ),
              }),
            ),
            _links: v.partial(
              v.object({
                configs: v.string(),
                environments: v.string(),
                members: v.string(),
                'permission-groups': v.string(),
                segments: v.string(),
                self: v.string(),
                tags: v.string(),
              }),
            ),
            description: v.nullable(v.string()),
            name: v.nullable(v.string()),
            order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            productId: v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            reasonRequired: v.boolean(),
          }),
        ),
      }),
    ),
    _links: v.partial(v.object({ self: v.string(), settings: v.string() })),
    configId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    description: v.nullable(v.string()),
    name: v.nullable(v.string()),
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ConfigModelHaljson = v.InferOutput<typeof ConfigModelHaljsonSchema>

export const IntegrationLinkTypeSchema = v.picklist(['trello', 'jira', 'monday'])

export type IntegrationLinkType = v.InferOutput<typeof IntegrationLinkTypeSchema>

export const IntegrationLinkModelSchema = v.partial(
  v.strictObject({
    description: v.nullable(v.string()),
    integrationLinkType: IntegrationLinkTypeSchema,
    key: v.nullable(v.string()),
    url: v.nullable(v.string()),
  }),
)

export type IntegrationLinkModel = v.InferOutput<typeof IntegrationLinkModelSchema>

export const RolloutPercentageItemModelSchema = v.strictObject({
  percentage: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The percentage value for the rule.'),
  ),
  value: v.optional(
    v.pipe(
      v.nullable(v.any()),
      v.description(
        'The value to serve when the user falls in the percentage rule. It must respect the setting type.',
      ),
    ),
  ),
})

export type RolloutPercentageItemModel = v.InferOutput<typeof RolloutPercentageItemModelSchema>

export const RolloutRuleComparatorSchema = v.picklist([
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
])

export type RolloutRuleComparator = v.InferOutput<typeof RolloutRuleComparatorSchema>

export const SegmentComparatorSchema = v.picklist(['isIn', 'isNotIn'])

export type SegmentComparator = v.InferOutput<typeof SegmentComparatorSchema>

export const RolloutRuleModelSchema = v.partial(
  v.strictObject({
    comparator: RolloutRuleComparatorSchema,
    comparisonAttribute: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
      v.description('The user attribute to compare.'),
    ),
    comparisonValue: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(65535))),
      v.description('The value to compare against.'),
    ),
    segmentComparator: SegmentComparatorSchema,
    segmentId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The segment to compare against.'),
    ),
    value: v.pipe(
      v.nullable(v.any()),
      v.description(
        'The value to serve when the comparison matches. It must respect the setting type.',
      ),
    ),
  }),
)

export type RolloutRuleModel = v.InferOutput<typeof RolloutRuleModelSchema>

export const SettingTypeSchema = v.picklist(['boolean', 'string', 'int', 'double'])

export type SettingType = v.InferOutput<typeof SettingTypeSchema>

export const SettingDataModelSchema = v.partial(
  v.strictObject({
    createdAt: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    creatorEmail: v.nullable(v.string()),
    creatorFullName: v.nullable(v.string()),
    hint: v.nullable(v.string()),
    isWatching: v.boolean(),
    key: v.nullable(v.string()),
    name: v.nullable(v.string()),
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    settingId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    settingType: SettingTypeSchema,
  }),
)

export type SettingDataModel = v.InferOutput<typeof SettingDataModelSchema>

export const SettingTagModelSchema = v.partial(
  v.strictObject({
    color: v.nullable(v.string()),
    name: v.nullable(v.string()),
    settingTagId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    tagId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type SettingTagModel = v.InferOutput<typeof SettingTagModelSchema>

export const ConfigSettingValueModelSchema = v.partial(
  v.strictObject({
    integrationLinks: v.nullable(v.array(IntegrationLinkModelSchema)),
    lastUpdaterUserEmail: v.nullable(v.string()),
    lastUpdaterUserFullName: v.nullable(v.string()),
    rolloutPercentageItems: v.pipe(
      v.nullable(v.array(RolloutPercentageItemModelSchema)),
      v.description('The percentage rule collection.'),
    ),
    rolloutRules: v.pipe(
      v.nullable(v.array(RolloutRuleModelSchema)),
      v.description('The targeting rule collection.'),
    ),
    setting: SettingDataModelSchema,
    settingTags: v.nullable(v.array(SettingTagModelSchema)),
    updatedAt: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    value: v.pipe(
      v.nullable(v.any()),
      v.description('The value to serve. It must respect the setting type.'),
    ),
  }),
)

export type ConfigSettingValueModel = v.InferOutput<typeof ConfigSettingValueModelSchema>

export const EnvironmentModelSchema = v.partial(
  v.strictObject({
    color: v.nullable(v.string()),
    description: v.nullable(v.string()),
    environmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.nullable(v.string()),
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    product: ProductModelSchema,
    reasonRequired: v.boolean(),
  }),
)

export type EnvironmentModel = v.InferOutput<typeof EnvironmentModelSchema>

export const ConfigSettingValuesModelSchema = v.partial(
  v.strictObject({
    config: ConfigModelSchema,
    environment: EnvironmentModelSchema,
    readOnly: v.boolean(),
    settingValues: v.nullable(v.array(ConfigSettingValueModelSchema)),
  }),
)

export type ConfigSettingValuesModel = v.InferOutput<typeof ConfigSettingValuesModelSchema>

export const ConnectRequestSchema = v.strictObject({
  clientKey: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
  jiraJwtToken: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(15000)),
})

export type ConnectRequest = v.InferOutput<typeof ConnectRequestSchema>

export const CreateConfigRequestSchema = v.strictObject({
  description: v.optional(
    v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
  ),
  name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
})

export type CreateConfigRequest = v.InferOutput<typeof CreateConfigRequestSchema>

export const CreateEnvironmentModelSchema = v.strictObject({
  color: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)))),
  description: v.optional(
    v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
  ),
  name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
})

export type CreateEnvironmentModel = v.InferOutput<typeof CreateEnvironmentModelSchema>

export const EnvironmentAccessTypeSchema = v.picklist(['full', 'readOnly', 'none'])

export type EnvironmentAccessType = v.InferOutput<typeof EnvironmentAccessTypeSchema>

export const CreateOrUpdateEnvironmentAccessModelSchema = v.partial(
  v.strictObject({
    color: v.nullable(v.string()),
    description: v.nullable(v.string()),
    environmentAccessType: EnvironmentAccessTypeSchema,
    environmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.nullable(v.string()),
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    reasonRequired: v.boolean(),
  }),
)

export type CreateOrUpdateEnvironmentAccessModel = v.InferOutput<
  typeof CreateOrUpdateEnvironmentAccessModelSchema
>

export const CreatePermissionGroupRequestSchema = v.strictObject({
  accessType: v.optional(AccessTypeSchema),
  canCreateOrUpdateConfig: v.optional(v.boolean()),
  canCreateOrUpdateEnvironment: v.optional(v.boolean()),
  canCreateOrUpdateSegments: v.optional(v.boolean()),
  canCreateOrUpdateSetting: v.optional(v.boolean()),
  canCreateOrUpdateTag: v.optional(v.boolean()),
  canDeleteConfig: v.optional(v.boolean()),
  canDeleteEnvironment: v.optional(v.boolean()),
  canDeleteSegments: v.optional(v.boolean()),
  canDeleteSetting: v.optional(v.boolean()),
  canDeleteTag: v.optional(v.boolean()),
  canManageIntegrations: v.optional(v.boolean()),
  canManageMembers: v.optional(v.boolean()),
  canManageProductPreferences: v.optional(v.boolean()),
  canManageWebhook: v.optional(v.boolean()),
  canRotateSdkKey: v.optional(v.boolean()),
  canTagSetting: v.optional(v.boolean()),
  canUseExportImport: v.optional(v.boolean()),
  canViewProductAuditLog: v.optional(v.boolean()),
  canViewProductStatistics: v.optional(v.boolean()),
  canViewSdkKey: v.optional(v.boolean()),
  environmentAccesses: v.optional(v.nullable(v.array(CreateOrUpdateEnvironmentAccessModelSchema))),
  name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
  newEnvironmentAccessType: v.optional(EnvironmentAccessTypeSchema),
})

export type CreatePermissionGroupRequest = v.InferOutput<typeof CreatePermissionGroupRequestSchema>

export const CreateProductRequestSchema = v.strictObject({
  description: v.optional(
    v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
  ),
  name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
})

export type CreateProductRequest = v.InferOutput<typeof CreateProductRequestSchema>

export const CreateSegmentModelSchema = v.strictObject({
  comparator: RolloutRuleComparatorSchema,
  comparisonAttribute: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
  comparisonValue: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(65535)),
  description: v.optional(
    v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
  ),
  name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
})

export type CreateSegmentModel = v.InferOutput<typeof CreateSegmentModelSchema>

export const InitialValueSchema = v.partial(
  v.strictObject({
    environmentId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the Environment where the initial value should be set.'),
    ),
    value: v.pipe(
      v.nullable(v.any()),
      v.description(
        'The initial value in the given Environment. It must respect the setting type.',
      ),
    ),
  }),
)

export type InitialValue = v.InferOutput<typeof InitialValueSchema>

export const CreateSettingInitialValuesSchema = v.strictObject({
  hint: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
      v.description('A short description for the setting, shown on the Dashboard UI.'),
    ),
  ),
  initialValues: v.optional(
    v.pipe(
      v.nullable(v.array(InitialValueSchema)),
      v.description(
        'Optional, initial values of the feature flag or setting in the given Environments.',
      ),
    ),
  ),
  key: v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z]+[a-zA-Z0-9_]*/),
      v.minCodePoints(0),
      v.maxCodePoints(255),
    ),
    v.description('The key of the setting.'),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
    v.description('The name of the setting, shown on the Dashboard UI.'),
  ),
  settingType: SettingTypeSchema,
  tags: v.optional(
    v.pipe(
      v.nullable(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
      v.description('The IDs of the tags which are attached to the setting.'),
    ),
  ),
})

export type CreateSettingInitialValues = v.InferOutput<typeof CreateSettingInitialValuesSchema>

export const CreateTagModelSchema = v.strictObject({
  color: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)))),
  name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
})

export type CreateTagModel = v.InferOutput<typeof CreateTagModelSchema>

export const DeleteIntegrationLinkModelSchema = v.partial(
  v.strictObject({ hasRemainingIntegrationLink: v.boolean() }),
)

export type DeleteIntegrationLinkModel = v.InferOutput<typeof DeleteIntegrationLinkModelSchema>

export const DeleteRepositoryReportsRequestSchema = v.strictObject({
  branch: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
      v.description(
        "If it's set, only this branch's reports belonging to the given repository will be deleted.",
      ),
    ),
  ),
  configId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description("The Config's identifier from where the reports should be deleted."),
  ),
  repository: v.pipe(
    v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
    v.description("The source control repository which's reports should be deleted."),
  ),
  settingId: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        "If it's set, only this setting's reports belonging to the given repository will be deleted.",
      ),
    ),
  ),
})

export type DeleteRepositoryReportsRequest = v.InferOutput<
  typeof DeleteRepositoryReportsRequestSchema
>

export const EnvironmentAccessModelSchema = v.partial(
  v.strictObject({
    color: v.nullable(v.string()),
    description: v.nullable(v.string()),
    environmentAccessType: EnvironmentAccessTypeSchema,
    environmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.nullable(v.string()),
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    reasonRequired: v.boolean(),
  }),
)

export type EnvironmentAccessModel = v.InferOutput<typeof EnvironmentAccessModelSchema>

export const EnvironmentModelHaljsonSchema = v.partial(
  v.object({
    _embedded: v.partial(
      v.object({
        product: v.partial(
          v.object({
            _embedded: v.partial(
              v.object({
                organization: v.partial(
                  v.object({
                    _links: v.partial(v.object({ members: v.string(), products: v.string() })),
                    name: v.nullable(v.string()),
                    organizationId: v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                  }),
                ),
              }),
            ),
            _links: v.partial(
              v.object({
                configs: v.string(),
                environments: v.string(),
                members: v.string(),
                'permission-groups': v.string(),
                segments: v.string(),
                self: v.string(),
                tags: v.string(),
              }),
            ),
            description: v.nullable(v.string()),
            name: v.nullable(v.string()),
            order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            productId: v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            reasonRequired: v.boolean(),
          }),
        ),
      }),
    ),
    _links: v.partial(v.object({ self: v.string() })),
    color: v.nullable(v.string()),
    description: v.nullable(v.string()),
    environmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.nullable(v.string()),
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    reasonRequired: v.boolean(),
  }),
)

export type EnvironmentModelHaljson = v.InferOutput<typeof EnvironmentModelHaljsonSchema>

export const IntegrationLinkDetailSchema = v.partial(
  v.strictObject({
    config: ConfigModelSchema,
    environment: EnvironmentModelSchema,
    product: ProductModelSchema,
    readOnly: v.boolean(),
    setting: SettingDataModelSchema,
    status: v.nullable(v.string()),
  }),
)

export type IntegrationLinkDetail = v.InferOutput<typeof IntegrationLinkDetailSchema>

export const IntegrationLinkDetailsModelSchema = v.partial(
  v.strictObject({
    allIntegrationLinkCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    details: v.pipe(
      v.nullable(v.array(IntegrationLinkDetailSchema)),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type IntegrationLinkDetailsModel = v.InferOutput<typeof IntegrationLinkDetailsModelSchema>

export const InviteMembersRequestSchema = v.strictObject({
  emails: v.array(v.string()),
  permissionGroupId: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type InviteMembersRequest = v.InferOutput<typeof InviteMembersRequestSchema>

export const JsonNodeOptionsSchema = v.partial(
  v.strictObject({ propertyNameCaseInsensitive: v.boolean() }),
)

export type JsonNodeOptions = v.InferOutput<typeof JsonNodeOptionsSchema>

type JsonNodeType = {
  options?: v.InferOutput<typeof JsonNodeOptionsSchema> | undefined
  parent?: JsonNodeType | undefined
  root?: JsonNodeType | undefined
}

export const JsonNodeSchema: v.GenericSchema<JsonNodeType> = v.partial(
  v.strictObject({
    options: JsonNodeOptionsSchema,
    parent: v.lazy(() => JsonNodeSchema),
    root: v.lazy(() => JsonNodeSchema),
  }),
)

export type JsonNode = v.InferOutput<typeof JsonNodeSchema>

export const JsonPointerKindSchema = v.picklist(['unspecified', 'plain', 'uriEncoded'])

export type JsonPointerKind = v.InferOutput<typeof JsonPointerKindSchema>

export const PointerSegmentSchema = v.partial(
  v.strictObject({
    source: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    value: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
  }),
)

export type PointerSegment = v.InferOutput<typeof PointerSegmentSchema>

export const JsonPointerSchema = v.partial(
  v.strictObject({
    isUriEncoded: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    kind: JsonPointerKindSchema,
    segments: v.pipe(v.nullable(v.array(PointerSegmentSchema)), v.metadata({ readOnly: true })),
    source: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
  }),
)

export type JsonPointer = v.InferOutput<typeof JsonPointerSchema>

export const OperationTypeSchema = v.picklist([
  'unknown',
  'add',
  'remove',
  'replace',
  'move',
  'copy',
  'test',
])

export type OperationType = v.InferOutput<typeof OperationTypeSchema>

export const PatchOperationSchema = v.partial(
  v.strictObject({
    from: JsonPointerSchema,
    op: OperationTypeSchema,
    path: JsonPointerSchema,
    value: JsonNodeSchema,
  }),
)

export type PatchOperation = v.InferOutput<typeof PatchOperationSchema>

export const JsonPatchSchema = v.partial(
  v.strictObject({ operations: v.nullable(v.array(PatchOperationSchema)) }),
)

export type JsonPatch = v.InferOutput<typeof JsonPatchSchema>

export const MeModelSchema = v.partial(
  v.strictObject({
    email: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    fullName: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
  }),
)

export type MeModel = v.InferOutput<typeof MeModelSchema>

export const MemberModelSchema = v.partial(
  v.strictObject({
    email: v.nullable(v.string()),
    fullName: v.nullable(v.string()),
    permissionGroupId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    productId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    userId: v.nullable(v.string()),
  }),
)

export type MemberModel = v.InferOutput<typeof MemberModelSchema>

export const OrganizationModelHaljsonSchema = v.partial(
  v.object({
    _links: v.partial(v.object({ members: v.string(), products: v.string() })),
    name: v.nullable(v.string()),
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type OrganizationModelHaljson = v.InferOutput<typeof OrganizationModelHaljsonSchema>

export const PermissionGroupModelSchema = v.partial(
  v.strictObject({
    accessType: AccessTypeSchema,
    canCreateOrUpdateConfig: v.boolean(),
    canCreateOrUpdateEnvironment: v.boolean(),
    canCreateOrUpdateSegments: v.boolean(),
    canCreateOrUpdateSetting: v.boolean(),
    canCreateOrUpdateTag: v.boolean(),
    canDeleteConfig: v.boolean(),
    canDeleteEnvironment: v.boolean(),
    canDeleteSegments: v.boolean(),
    canDeleteSetting: v.boolean(),
    canDeleteTag: v.boolean(),
    canManageIntegrations: v.boolean(),
    canManageMembers: v.boolean(),
    canManageProductPreferences: v.boolean(),
    canManageWebhook: v.boolean(),
    canRotateSdkKey: v.boolean(),
    canTagSetting: v.boolean(),
    canUseExportImport: v.boolean(),
    canViewProductAuditLog: v.boolean(),
    canViewProductStatistics: v.boolean(),
    canViewSdkKey: v.boolean(),
    environmentAccesses: v.nullable(v.array(EnvironmentAccessModelSchema)),
    name: v.nullable(v.string()),
    newEnvironmentAccessType: EnvironmentAccessTypeSchema,
    permissionGroupId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    product: ProductModelSchema,
  }),
)

export type PermissionGroupModel = v.InferOutput<typeof PermissionGroupModelSchema>

export const PermissionGroupModelHaljsonSchema = v.partial(
  v.object({
    _embedded: v.partial(
      v.object({
        product: v.partial(
          v.object({
            _embedded: v.partial(
              v.object({
                organization: v.partial(
                  v.object({
                    _links: v.partial(v.object({ members: v.string(), products: v.string() })),
                    name: v.nullable(v.string()),
                    organizationId: v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                  }),
                ),
              }),
            ),
            _links: v.partial(
              v.object({
                configs: v.string(),
                environments: v.string(),
                members: v.string(),
                'permission-groups': v.string(),
                segments: v.string(),
                self: v.string(),
                tags: v.string(),
              }),
            ),
            description: v.nullable(v.string()),
            name: v.nullable(v.string()),
            order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            productId: v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            reasonRequired: v.boolean(),
          }),
        ),
      }),
    ),
    _links: v.partial(v.object({ self: v.string() })),
    accessType: AccessTypeSchema,
    canCreateOrUpdateConfig: v.boolean(),
    canCreateOrUpdateEnvironment: v.boolean(),
    canCreateOrUpdateSegments: v.boolean(),
    canCreateOrUpdateSetting: v.boolean(),
    canCreateOrUpdateTag: v.boolean(),
    canDeleteConfig: v.boolean(),
    canDeleteEnvironment: v.boolean(),
    canDeleteSegments: v.boolean(),
    canDeleteSetting: v.boolean(),
    canDeleteTag: v.boolean(),
    canManageIntegrations: v.boolean(),
    canManageMembers: v.boolean(),
    canManageProductPreferences: v.boolean(),
    canManageWebhook: v.boolean(),
    canRotateSdkKey: v.boolean(),
    canTagSetting: v.boolean(),
    canUseExportImport: v.boolean(),
    canViewProductAuditLog: v.boolean(),
    canViewProductStatistics: v.boolean(),
    canViewSdkKey: v.boolean(),
    environmentAccesses: v.nullable(v.array(EnvironmentAccessModelSchema)),
    name: v.nullable(v.string()),
    newEnvironmentAccessType: EnvironmentAccessTypeSchema,
    permissionGroupId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type PermissionGroupModelHaljson = v.InferOutput<typeof PermissionGroupModelHaljsonSchema>

export const ProductModelHaljsonSchema = v.partial(
  v.object({
    _embedded: v.partial(
      v.object({
        organization: v.partial(
          v.object({
            _links: v.partial(v.object({ members: v.string(), products: v.string() })),
            name: v.nullable(v.string()),
            organizationId: v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          }),
        ),
      }),
    ),
    _links: v.partial(
      v.object({
        configs: v.string(),
        environments: v.string(),
        members: v.string(),
        'permission-groups': v.string(),
        segments: v.string(),
        self: v.string(),
        tags: v.string(),
      }),
    ),
    description: v.nullable(v.string()),
    name: v.nullable(v.string()),
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    productId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    reasonRequired: v.boolean(),
  }),
)

export type ProductModelHaljson = v.InferOutput<typeof ProductModelHaljsonSchema>

export const SdkKeysModelSchema = v.partial(
  v.strictObject({ primary: v.nullable(v.string()), secondary: v.nullable(v.string()) }),
)

export type SdkKeysModel = v.InferOutput<typeof SdkKeysModelSchema>

export const SegmentListModelSchema = v.partial(
  v.strictObject({
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    creatorEmail: v.nullable(v.string()),
    creatorFullName: v.nullable(v.string()),
    description: v.nullable(v.string()),
    lastUpdaterEmail: v.nullable(v.string()),
    lastUpdaterFullName: v.nullable(v.string()),
    name: v.nullable(v.string()),
    product: ProductModelSchema,
    segmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    usage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SegmentListModel = v.InferOutput<typeof SegmentListModelSchema>

export const SegmentListModelHaljsonSchema = v.partial(
  v.object({
    _embedded: v.partial(
      v.object({
        product: v.partial(
          v.object({
            _embedded: v.partial(
              v.object({
                organization: v.partial(
                  v.object({
                    _links: v.partial(v.object({ members: v.string(), products: v.string() })),
                    name: v.nullable(v.string()),
                    organizationId: v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                  }),
                ),
              }),
            ),
            _links: v.partial(
              v.object({
                configs: v.string(),
                environments: v.string(),
                members: v.string(),
                'permission-groups': v.string(),
                segments: v.string(),
                self: v.string(),
                tags: v.string(),
              }),
            ),
            description: v.nullable(v.string()),
            name: v.nullable(v.string()),
            order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            productId: v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            reasonRequired: v.boolean(),
          }),
        ),
      }),
    ),
    _links: v.partial(v.object({ self: v.string() })),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    creatorEmail: v.nullable(v.string()),
    creatorFullName: v.nullable(v.string()),
    description: v.nullable(v.string()),
    lastUpdaterEmail: v.nullable(v.string()),
    lastUpdaterFullName: v.nullable(v.string()),
    name: v.nullable(v.string()),
    segmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    usage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SegmentListModelHaljson = v.InferOutput<typeof SegmentListModelHaljsonSchema>

export const SegmentModelSchema = v.partial(
  v.strictObject({
    comparator: RolloutRuleComparatorSchema,
    comparisonAttribute: v.nullable(v.string()),
    comparisonValue: v.nullable(v.string()),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    creatorEmail: v.nullable(v.string()),
    creatorFullName: v.nullable(v.string()),
    description: v.nullable(v.string()),
    lastUpdaterEmail: v.nullable(v.string()),
    lastUpdaterFullName: v.nullable(v.string()),
    name: v.nullable(v.string()),
    product: ProductModelSchema,
    segmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type SegmentModel = v.InferOutput<typeof SegmentModelSchema>

export const SegmentModelHaljsonSchema = v.partial(
  v.object({
    _embedded: v.partial(
      v.object({
        product: v.partial(
          v.object({
            _embedded: v.partial(
              v.object({
                organization: v.partial(
                  v.object({
                    _links: v.partial(v.object({ members: v.string(), products: v.string() })),
                    name: v.nullable(v.string()),
                    organizationId: v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                  }),
                ),
              }),
            ),
            _links: v.partial(
              v.object({
                configs: v.string(),
                environments: v.string(),
                members: v.string(),
                'permission-groups': v.string(),
                segments: v.string(),
                self: v.string(),
                tags: v.string(),
              }),
            ),
            description: v.nullable(v.string()),
            name: v.nullable(v.string()),
            order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            productId: v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            reasonRequired: v.boolean(),
          }),
        ),
      }),
    ),
    _links: v.partial(v.object({ self: v.string() })),
    comparator: RolloutRuleComparatorSchema,
    comparisonAttribute: v.nullable(v.string()),
    comparisonValue: v.nullable(v.string()),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    creatorEmail: v.nullable(v.string()),
    creatorFullName: v.nullable(v.string()),
    description: v.nullable(v.string()),
    lastUpdaterEmail: v.nullable(v.string()),
    lastUpdaterFullName: v.nullable(v.string()),
    name: v.nullable(v.string()),
    segmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type SegmentModelHaljson = v.InferOutput<typeof SegmentModelHaljsonSchema>

export const TagModelSchema = v.partial(
  v.strictObject({
    color: v.nullable(v.string()),
    name: v.nullable(v.string()),
    product: ProductModelSchema,
    tagId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type TagModel = v.InferOutput<typeof TagModelSchema>

export const SettingModelSchema = v.partial(
  v.strictObject({
    configId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    configName: v.nullable(v.string()),
    hint: v.nullable(v.string()),
    key: v.nullable(v.string()),
    name: v.nullable(v.string()),
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    settingId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    settingType: SettingTypeSchema,
    tags: v.nullable(v.array(TagModelSchema)),
  }),
)

export type SettingModel = v.InferOutput<typeof SettingModelSchema>

export const SettingModelHaljsonSchema = v.partial(
  v.object({
    _embedded: v.partial(
      v.object({
        tags: v.array(
          v.partial(
            v.object({
              _embedded: v.partial(
                v.object({
                  product: v.partial(
                    v.object({
                      _embedded: v.partial(
                        v.object({
                          organization: v.partial(
                            v.object({
                              _links: v.partial(
                                v.object({ members: v.string(), products: v.string() }),
                              ),
                              name: v.nullable(v.string()),
                              organizationId: v.pipe(
                                v.string(),
                                v.regex(
                                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      _links: v.partial(
                        v.object({
                          configs: v.string(),
                          environments: v.string(),
                          members: v.string(),
                          'permission-groups': v.string(),
                          segments: v.string(),
                          self: v.string(),
                          tags: v.string(),
                        }),
                      ),
                      description: v.nullable(v.string()),
                      name: v.nullable(v.string()),
                      order: v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      productId: v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      reasonRequired: v.boolean(),
                    }),
                  ),
                }),
              ),
              _links: v.partial(v.object({ self: v.string() })),
              color: v.nullable(v.string()),
              name: v.nullable(v.string()),
              tagId: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            }),
          ),
        ),
      }),
    ),
    _links: v.partial(v.object({ self: v.string() })),
    configId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    configName: v.nullable(v.string()),
    hint: v.nullable(v.string()),
    key: v.nullable(v.string()),
    name: v.nullable(v.string()),
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    settingId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    settingType: SettingTypeSchema,
  }),
)

export type SettingModelHaljson = v.InferOutput<typeof SettingModelHaljsonSchema>

export const SettingValueModelSchema = v.partial(
  v.strictObject({
    config: ConfigModelSchema,
    environment: EnvironmentModelSchema,
    integrationLinks: v.nullable(v.array(IntegrationLinkModelSchema)),
    lastUpdaterUserEmail: v.nullable(v.string()),
    lastUpdaterUserFullName: v.nullable(v.string()),
    readOnly: v.boolean(),
    rolloutPercentageItems: v.pipe(
      v.nullable(v.array(RolloutPercentageItemModelSchema)),
      v.description('The percentage rule collection.'),
    ),
    rolloutRules: v.pipe(
      v.nullable(v.array(RolloutRuleModelSchema)),
      v.description('The targeting rule collection.'),
    ),
    setting: SettingDataModelSchema,
    settingTags: v.nullable(v.array(SettingTagModelSchema)),
    updatedAt: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    value: v.pipe(
      v.nullable(v.any()),
      v.description('The value to serve. It must respect the setting type.'),
    ),
  }),
)

export type SettingValueModel = v.InferOutput<typeof SettingValueModelSchema>

export const SettingValueModelHaljsonSchema = v.partial(
  v.object({
    _embedded: v.partial(
      v.object({
        config: v.partial(
          v.object({
            _embedded: v.partial(
              v.object({
                product: v.partial(
                  v.object({
                    _embedded: v.partial(
                      v.object({
                        organization: v.partial(
                          v.object({
                            _links: v.partial(
                              v.object({ members: v.string(), products: v.string() }),
                            ),
                            name: v.nullable(v.string()),
                            organizationId: v.pipe(
                              v.string(),
                              v.regex(
                                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                              ),
                            ),
                          }),
                        ),
                      }),
                    ),
                    _links: v.partial(
                      v.object({
                        configs: v.string(),
                        environments: v.string(),
                        members: v.string(),
                        'permission-groups': v.string(),
                        segments: v.string(),
                        self: v.string(),
                        tags: v.string(),
                      }),
                    ),
                    description: v.nullable(v.string()),
                    name: v.nullable(v.string()),
                    order: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    productId: v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    reasonRequired: v.boolean(),
                  }),
                ),
              }),
            ),
            _links: v.partial(v.object({ self: v.string(), settings: v.string() })),
            configId: v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            description: v.nullable(v.string()),
            name: v.nullable(v.string()),
            order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          }),
        ),
        environment: v.partial(
          v.object({
            _embedded: v.partial(
              v.object({
                product: v.partial(
                  v.object({
                    _embedded: v.partial(
                      v.object({
                        organization: v.partial(
                          v.object({
                            _links: v.partial(
                              v.object({ members: v.string(), products: v.string() }),
                            ),
                            name: v.nullable(v.string()),
                            organizationId: v.pipe(
                              v.string(),
                              v.regex(
                                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                              ),
                            ),
                          }),
                        ),
                      }),
                    ),
                    _links: v.partial(
                      v.object({
                        configs: v.string(),
                        environments: v.string(),
                        members: v.string(),
                        'permission-groups': v.string(),
                        segments: v.string(),
                        self: v.string(),
                        tags: v.string(),
                      }),
                    ),
                    description: v.nullable(v.string()),
                    name: v.nullable(v.string()),
                    order: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    productId: v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    reasonRequired: v.boolean(),
                  }),
                ),
              }),
            ),
            _links: v.partial(v.object({ self: v.string() })),
            color: v.nullable(v.string()),
            description: v.nullable(v.string()),
            environmentId: v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            name: v.nullable(v.string()),
            order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            reasonRequired: v.boolean(),
          }),
        ),
        integrationLinks: v.array(
          v.partial(
            v.strictObject({
              description: v.nullable(v.string()),
              integrationLinkType: IntegrationLinkTypeSchema,
              key: v.nullable(v.string()),
              url: v.nullable(v.string()),
            }),
          ),
        ),
        setting: v.partial(
          v.strictObject({
            createdAt: v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            creatorEmail: v.nullable(v.string()),
            creatorFullName: v.nullable(v.string()),
            hint: v.nullable(v.string()),
            isWatching: v.boolean(),
            key: v.nullable(v.string()),
            name: v.nullable(v.string()),
            order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            settingId: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            settingType: SettingTypeSchema,
          }),
        ),
        settingTags: v.array(
          v.partial(
            v.strictObject({
              color: v.nullable(v.string()),
              name: v.nullable(v.string()),
              settingTagId: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              tagId: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            }),
          ),
        ),
      }),
    ),
    _links: v.partial(v.object({ self: v.string() })),
    lastUpdaterUserEmail: v.nullable(v.string()),
    lastUpdaterUserFullName: v.nullable(v.string()),
    readOnly: v.boolean(),
    rolloutPercentageItems: v.pipe(
      v.nullable(v.array(RolloutPercentageItemModelSchema)),
      v.description('The percentage rule collection.'),
    ),
    rolloutRules: v.pipe(
      v.nullable(v.array(RolloutRuleModelSchema)),
      v.description('The targeting rule collection.'),
    ),
    updatedAt: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    value: v.pipe(
      v.nullable(v.any()),
      v.description('The value to serve. It must respect the setting type.'),
    ),
  }),
)

export type SettingValueModelHaljson = v.InferOutput<typeof SettingValueModelHaljsonSchema>

export const TagModelHaljsonSchema = v.partial(
  v.object({
    _embedded: v.partial(
      v.object({
        product: v.partial(
          v.object({
            _embedded: v.partial(
              v.object({
                organization: v.partial(
                  v.object({
                    _links: v.partial(v.object({ members: v.string(), products: v.string() })),
                    name: v.nullable(v.string()),
                    organizationId: v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                  }),
                ),
              }),
            ),
            _links: v.partial(
              v.object({
                configs: v.string(),
                environments: v.string(),
                members: v.string(),
                'permission-groups': v.string(),
                segments: v.string(),
                self: v.string(),
                tags: v.string(),
              }),
            ),
            description: v.nullable(v.string()),
            name: v.nullable(v.string()),
            order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            productId: v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            reasonRequired: v.boolean(),
          }),
        ),
      }),
    ),
    _links: v.partial(v.object({ self: v.string() })),
    color: v.nullable(v.string()),
    name: v.nullable(v.string()),
    tagId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type TagModelHaljson = v.InferOutput<typeof TagModelHaljsonSchema>

export const UpdateConfigRequestSchema = v.partial(
  v.strictObject({
    description: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
    name: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
  }),
)

export type UpdateConfigRequest = v.InferOutput<typeof UpdateConfigRequestSchema>

export const UpdateEnvironmentModelSchema = v.partial(
  v.strictObject({
    color: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
    description: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
    name: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
  }),
)

export type UpdateEnvironmentModel = v.InferOutput<typeof UpdateEnvironmentModelSchema>

export const UpdatePermissionGroupRequestSchema = v.partial(
  v.strictObject({
    accessType: AccessTypeSchema,
    canCreateOrUpdateConfig: v.nullable(v.boolean()),
    canCreateOrUpdateEnvironment: v.nullable(v.boolean()),
    canCreateOrUpdateSegments: v.nullable(v.boolean()),
    canCreateOrUpdateSetting: v.nullable(v.boolean()),
    canCreateOrUpdateTag: v.nullable(v.boolean()),
    canDeleteConfig: v.nullable(v.boolean()),
    canDeleteEnvironment: v.nullable(v.boolean()),
    canDeleteSegments: v.nullable(v.boolean()),
    canDeleteSetting: v.nullable(v.boolean()),
    canDeleteTag: v.nullable(v.boolean()),
    canManageIntegrations: v.nullable(v.boolean()),
    canManageMembers: v.nullable(v.boolean()),
    canManageProductPreferences: v.nullable(v.boolean()),
    canManageWebhook: v.nullable(v.boolean()),
    canRotateSdkKey: v.nullable(v.boolean()),
    canTagSetting: v.nullable(v.boolean()),
    canUseExportImport: v.nullable(v.boolean()),
    canViewProductAuditLog: v.nullable(v.boolean()),
    canViewProductStatistics: v.nullable(v.boolean()),
    canViewSdkKey: v.nullable(v.boolean()),
    environmentAccesses: v.nullable(v.array(CreateOrUpdateEnvironmentAccessModelSchema)),
    name: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
    newEnvironmentAccessType: EnvironmentAccessTypeSchema,
  }),
)

export type UpdatePermissionGroupRequest = v.InferOutput<typeof UpdatePermissionGroupRequestSchema>

export const UpdateProductRequestSchema = v.partial(
  v.strictObject({
    description: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
    name: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
  }),
)

export type UpdateProductRequest = v.InferOutput<typeof UpdateProductRequestSchema>

export const UpdateSegmentModelSchema = v.partial(
  v.strictObject({
    comparator: RolloutRuleComparatorSchema,
    comparisonAttribute: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
    comparisonValue: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(65535))),
    description: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
    name: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
  }),
)

export type UpdateSegmentModel = v.InferOutput<typeof UpdateSegmentModelSchema>

export const UpdateSettingValueModelSchema = v.partial(
  v.strictObject({
    rolloutPercentageItems: v.pipe(
      v.nullable(v.array(RolloutPercentageItemModelSchema)),
      v.description('The percentage rule collection.'),
    ),
    rolloutRules: v.pipe(
      v.nullable(v.array(RolloutRuleModelSchema)),
      v.description('The targeting rule collection.'),
    ),
    value: v.pipe(
      v.nullable(v.any()),
      v.description('The value to serve. It must respect the setting type.'),
    ),
  }),
)

export type UpdateSettingValueModel = v.InferOutput<typeof UpdateSettingValueModelSchema>

export const UpdateTagModelSchema = v.partial(
  v.strictObject({
    color: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
    name: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
  }),
)

export type UpdateTagModel = v.InferOutput<typeof UpdateTagModelSchema>

export const UserModelSchema = v.partial(
  v.strictObject({
    email: v.nullable(v.string()),
    fullName: v.nullable(v.string()),
    userId: v.nullable(v.string()),
  }),
)

export type UserModel = v.InferOutput<typeof UserModelSchema>

export const BasicSecurityScheme = {
  description:
    'To authenticate with the API you have to fill the `Authorization` HTTP request header with your Public API credentials.\n\nYou can create your credentials on the <a target="_blank" href="https://app.configcat.com/my-account/public-api-credentials">Public API credentials management page</a>.',
  scheme: 'basic',
  type: 'http',
}

export const postV1CodeReferencesHandler = defineHandler({ json: CodeReferenceRequestSchema })

export const postV1CodeReferencesDeleteReportsHandler = defineHandler({
  json: DeleteRepositoryReportsRequestSchema,
})

export const getV1ConfigsConfigIdHandler = defineHandler({
  param: v.object({
    configId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.union([ConfigModelHaljsonSchema, ConfigModelSchema]),
})

export const putV1ConfigsConfigIdHandler = defineHandler({
  param: v.object({
    configId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: UpdateConfigRequestSchema,
  response: v.union([ConfigModelHaljsonSchema, ConfigModelSchema]),
})

export const deleteV1ConfigsConfigIdHandler = defineHandler({
  param: v.object({
    configId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getV1ConfigsConfigIdDeletedSettingsHandler = defineHandler({
  param: v.object({
    configId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.union([v.array(SettingModelHaljsonSchema), v.array(SettingModelSchema)]),
})

export const getV1ConfigsConfigIdEnvironmentsEnvironmentIdHandler = defineHandler({
  param: v.object({
    configId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    environmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: SdkKeysModelSchema,
})

export const getV1ConfigsConfigIdEnvironmentsEnvironmentIdValuesHandler = defineHandler({
  param: v.object({
    configId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    environmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: ConfigSettingValuesModelSchema,
})

export const getV1ConfigsConfigIdSettingsHandler = defineHandler({
  param: v.object({
    configId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.union([v.array(SettingModelHaljsonSchema), v.array(SettingModelSchema)]),
})

export const postV1ConfigsConfigIdSettingsHandler = defineHandler({
  param: v.object({
    configId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: CreateSettingInitialValuesSchema,
  response: v.union([SettingModelHaljsonSchema, SettingModelSchema]),
})

export const getV1EnvironmentsEnvironmentIdHandler = defineHandler({
  param: v.object({
    environmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.union([EnvironmentModelHaljsonSchema, EnvironmentModelSchema]),
})

export const putV1EnvironmentsEnvironmentIdHandler = defineHandler({
  param: v.object({
    environmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: UpdateEnvironmentModelSchema,
  response: v.union([EnvironmentModelHaljsonSchema, EnvironmentModelSchema]),
})

export const deleteV1EnvironmentsEnvironmentIdHandler = defineHandler({
  param: v.object({
    environmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const postV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKeyHandler =
  defineHandler({
    param: v.object({
      environmentId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      settingId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      integrationLinkType: IntegrationLinkTypeSchema,
      key: v.string(),
    }),
    json: AddOrUpdateIntegrationLinkModelSchema,
    response: IntegrationLinkModelSchema,
  })

export const deleteV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKeyHandler =
  defineHandler({
    param: v.object({
      environmentId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      settingId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      integrationLinkType: IntegrationLinkTypeSchema,
      key: v.string(),
    }),
    response: DeleteIntegrationLinkModelSchema,
  })

export const getV1EnvironmentsEnvironmentIdSettingsSettingIdValueHandler = defineHandler({
  param: v.object({
    environmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    settingId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: v.union([SettingValueModelHaljsonSchema, SettingValueModelSchema]),
})

export const putV1EnvironmentsEnvironmentIdSettingsSettingIdValueHandler = defineHandler({
  param: v.object({
    environmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    settingId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(v.object({ reason: v.string() })),
  json: UpdateSettingValueModelSchema,
  response: v.union([SettingValueModelHaljsonSchema, SettingValueModelSchema]),
})

export const patchV1EnvironmentsEnvironmentIdSettingsSettingIdValueHandler = defineHandler({
  param: v.object({
    environmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    settingId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(v.object({ reason: v.string() })),
  json: JsonPatchSchema,
  response: v.union([SettingValueModelHaljsonSchema, SettingValueModelSchema]),
})

export const getV1IntegrationLinkIntegrationLinkTypeKeyDetailsHandler = defineHandler({
  param: v.object({ integrationLinkType: IntegrationLinkTypeSchema, key: v.string() }),
  response: IntegrationLinkDetailsModelSchema,
})

export const postV1JiraConnectHandler = defineHandler({ json: ConnectRequestSchema })

export const postV1JiraEnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksKeyHandler =
  defineHandler({
    param: v.object({
      environmentId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      settingId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      key: v.string(),
    }),
    json: AddOrUpdateJiraIntegrationLinkModelSchema,
    response: IntegrationLinkModelSchema,
  })

export const getV1MeHandler = defineHandler({ response: MeModelSchema })

export const getV1OrganizationsHandler = defineHandler({
  response: v.union([v.array(OrganizationModelHaljsonSchema), v.array(OrganizationModelSchema)]),
})

export const getV1OrganizationsOrganizationIdAuditlogsHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      productId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      configId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      environmentId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      auditLogType: v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(AuditLogTypeSchema),
      ),
      fromUtcDateTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      toUtcDateTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: v.array(AuditLogItemModelSchema),
})

export const getV1OrganizationsOrganizationIdMembersHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.array(UserModelSchema),
})

export const postV1OrganizationsOrganizationIdMembersUserIdHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    userId: v.string(),
  }),
  json: AddUserToGroupRequestSchema,
})

export const deleteV1OrganizationsOrganizationIdMembersUserIdHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    userId: v.string(),
  }),
})

export const postV1OrganizationsOrganizationIdProductsHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: CreateProductRequestSchema,
  response: v.union([ProductModelHaljsonSchema, ProductModelSchema]),
})

export const getV1PermissionsPermissionGroupIdHandler = defineHandler({
  param: v.object({
    permissionGroupId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.union([PermissionGroupModelHaljsonSchema, PermissionGroupModelSchema]),
})

export const putV1PermissionsPermissionGroupIdHandler = defineHandler({
  param: v.object({
    permissionGroupId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: UpdatePermissionGroupRequestSchema,
  response: v.union([PermissionGroupModelHaljsonSchema, PermissionGroupModelSchema]),
})

export const deleteV1PermissionsPermissionGroupIdHandler = defineHandler({
  param: v.object({
    permissionGroupId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getV1ProductsHandler = defineHandler({
  response: v.union([v.array(ProductModelHaljsonSchema), v.array(ProductModelSchema)]),
})

export const getV1ProductsProductIdHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.union([ProductModelHaljsonSchema, ProductModelSchema]),
})

export const putV1ProductsProductIdHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: UpdateProductRequestSchema,
  response: v.union([ProductModelHaljsonSchema, ProductModelSchema]),
})

export const deleteV1ProductsProductIdHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getV1ProductsProductIdAuditlogsHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      configId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      environmentId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      auditLogType: v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(AuditLogTypeSchema),
      ),
      fromUtcDateTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      toUtcDateTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: v.array(AuditLogItemModelSchema),
})

export const getV1ProductsProductIdConfigsHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.union([v.array(ConfigModelHaljsonSchema), v.array(ConfigModelSchema)]),
})

export const postV1ProductsProductIdConfigsHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: CreateConfigRequestSchema,
  response: v.union([ConfigModelHaljsonSchema, ConfigModelSchema]),
})

export const getV1ProductsProductIdEnvironmentsHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.union([v.array(EnvironmentModelHaljsonSchema), v.array(EnvironmentModelSchema)]),
})

export const postV1ProductsProductIdEnvironmentsHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: CreateEnvironmentModelSchema,
  response: v.union([EnvironmentModelHaljsonSchema, EnvironmentModelSchema]),
})

export const getV1ProductsProductIdMembersHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.array(MemberModelSchema),
})

export const postV1ProductsProductIdMembersInviteHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: InviteMembersRequestSchema,
})

export const deleteV1ProductsProductIdMembersUserIdHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    userId: v.string(),
  }),
})

export const getV1ProductsProductIdPermissionsHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.union([
    v.array(PermissionGroupModelHaljsonSchema),
    v.array(PermissionGroupModelSchema),
  ]),
})

export const postV1ProductsProductIdPermissionsHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: CreatePermissionGroupRequestSchema,
  response: v.union([PermissionGroupModelHaljsonSchema, PermissionGroupModelSchema]),
})

export const getV1ProductsProductIdSegmentsHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.union([v.array(SegmentListModelHaljsonSchema), v.array(SegmentListModelSchema)]),
})

export const postV1ProductsProductIdSegmentsHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: CreateSegmentModelSchema,
  response: v.union([SegmentModelHaljsonSchema, SegmentModelSchema]),
})

export const getV1ProductsProductIdTagsHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.union([v.array(TagModelHaljsonSchema), v.array(TagModelSchema)]),
})

export const postV1ProductsProductIdTagsHandler = defineHandler({
  param: v.object({
    productId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: CreateTagModelSchema,
  response: v.union([TagModelHaljsonSchema, TagModelSchema]),
})

export const getV1SegmentsSegmentIdHandler = defineHandler({
  param: v.object({
    segmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.union([SegmentModelHaljsonSchema, SegmentModelSchema]),
})

export const putV1SegmentsSegmentIdHandler = defineHandler({
  param: v.object({
    segmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: UpdateSegmentModelSchema,
  response: v.union([SegmentModelHaljsonSchema, SegmentModelSchema]),
})

export const deleteV1SegmentsSegmentIdHandler = defineHandler({
  param: v.object({
    segmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getV1SettingsSettingIdHandler = defineHandler({
  param: v.object({
    settingId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: v.union([SettingModelHaljsonSchema, SettingModelSchema]),
})

export const deleteV1SettingsSettingIdHandler = defineHandler({
  param: v.object({
    settingId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const patchV1SettingsSettingIdHandler = defineHandler({
  param: v.object({
    settingId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  json: JsonPatchSchema,
  response: v.union([SettingModelHaljsonSchema, SettingModelSchema]),
})

export const getV1SettingsSettingKeyOrIdValueHandler = defineHandler({
  param: v.object({ settingKeyOrId: v.string() }),
  header: v.partial(v.object({ 'x-configcat-sdkkey': v.string() })),
  response: v.union([SettingValueModelHaljsonSchema, SettingValueModelSchema]),
})

export const putV1SettingsSettingKeyOrIdValueHandler = defineHandler({
  param: v.object({ settingKeyOrId: v.string() }),
  query: v.partial(v.object({ reason: v.string() })),
  header: v.partial(v.object({ 'x-configcat-sdkkey': v.string() })),
  json: UpdateSettingValueModelSchema,
  response: v.union([SettingValueModelHaljsonSchema, SettingValueModelSchema]),
})

export const patchV1SettingsSettingKeyOrIdValueHandler = defineHandler({
  param: v.object({ settingKeyOrId: v.string() }),
  query: v.partial(v.object({ reason: v.string() })),
  header: v.partial(v.object({ 'x-configcat-sdkkey': v.string() })),
  json: JsonPatchSchema,
  response: v.union([SettingValueModelHaljsonSchema, SettingValueModelSchema]),
})

export const getV1TagsTagIdHandler = defineHandler({
  param: v.object({
    tagId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.union([TagModelHaljsonSchema, TagModelSchema]),
})

export const putV1TagsTagIdHandler = defineHandler({
  param: v.object({
    tagId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: UpdateTagModelSchema,
  response: v.union([TagModelHaljsonSchema, TagModelSchema]),
})

export const deleteV1TagsTagIdHandler = defineHandler({
  param: v.object({
    tagId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getV1TagsTagIdSettingsHandler = defineHandler({
  param: v.object({
    tagId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.union([v.array(SettingModelHaljsonSchema), v.array(SettingModelSchema)]),
})
