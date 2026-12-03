import * as v from 'valibot'

export const AccessTypeSchema = v.pipe(
  v.picklist(['readOnly', 'full', 'custom']),
  v.metadata({ ref: 'AccessType' }),
)

export type AccessType = v.InferOutput<typeof AccessTypeSchema>

export const AddOrUpdateIntegrationLinkModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
      url: v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
    }),
  ),
  v.metadata({ ref: 'AddOrUpdateIntegrationLinkModel' }),
)

export type AddOrUpdateIntegrationLinkModel = v.InferOutput<
  typeof AddOrUpdateIntegrationLinkModelSchema
>

export const AddOrUpdateJiraIntegrationLinkModelSchema = v.pipe(
  v.strictObject({
    clientKey: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
    description: v.optional(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
    ),
    jiraJwtToken: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(15000)),
    url: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)))),
  }),
  v.metadata({ ref: 'AddOrUpdateJiraIntegrationLinkModel' }),
)

export type AddOrUpdateJiraIntegrationLinkModel = v.InferOutput<
  typeof AddOrUpdateJiraIntegrationLinkModelSchema
>

export const AddUserToGroupRequestSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'AddUserToGroupRequest' }),
)

export type AddUserToGroupRequest = v.InferOutput<typeof AddUserToGroupRequestSchema>

export const AuditLogTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'AuditLogType' }),
)

export type AuditLogType = v.InferOutput<typeof AuditLogTypeSchema>

export const AuditLogItemModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AuditLogItemModel' }),
)

export type AuditLogItemModel = v.InferOutput<typeof AuditLogItemModelSchema>

export const ReferenceLineSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'ReferenceLine' }),
)

export type ReferenceLine = v.InferOutput<typeof ReferenceLineSchema>

export const ReferenceLinesSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'ReferenceLines' }),
)

export type ReferenceLines = v.InferOutput<typeof ReferenceLinesSchema>

export const FlagReferenceSchema = v.pipe(
  v.strictObject({
    references: v.pipe(
      v.array(ReferenceLinesSchema),
      v.description('The actual references to the given Feature Flag or Setting.'),
    ),
    settingId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The identifier of the Feature Flag or Setting the code reference belongs to.'),
    ),
  }),
  v.metadata({ ref: 'FlagReference' }),
)

export type FlagReference = v.InferOutput<typeof FlagReferenceSchema>

export const CodeReferenceRequestSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'CodeReferenceRequest' }),
)

export type CodeReferenceRequest = v.InferOutput<typeof CodeReferenceRequestSchema>

export const OrganizationModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.nullable(v.string()),
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'OrganizationModel' }),
)

export type OrganizationModel = v.InferOutput<typeof OrganizationModelSchema>

export const ProductModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ProductModel' }),
)

export type ProductModel = v.InferOutput<typeof ProductModelSchema>

export const ConfigModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ConfigModel' }),
)

export type ConfigModel = v.InferOutput<typeof ConfigModelSchema>

export const ConfigModelHaljsonSchema = v.pipe(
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
  v.metadata({ ref: 'ConfigModel-haljson' }),
)

export type ConfigModelHaljson = v.InferOutput<typeof ConfigModelHaljsonSchema>

export const IntegrationLinkTypeSchema = v.pipe(
  v.picklist(['trello', 'jira', 'monday']),
  v.metadata({ ref: 'IntegrationLinkType' }),
)

export type IntegrationLinkType = v.InferOutput<typeof IntegrationLinkTypeSchema>

export const IntegrationLinkModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.nullable(v.string()),
      integrationLinkType: IntegrationLinkTypeSchema,
      key: v.nullable(v.string()),
      url: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'IntegrationLinkModel' }),
)

export type IntegrationLinkModel = v.InferOutput<typeof IntegrationLinkModelSchema>

export const RolloutPercentageItemModelSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'RolloutPercentageItemModel' }),
)

export type RolloutPercentageItemModel = v.InferOutput<typeof RolloutPercentageItemModelSchema>

export const RolloutRuleComparatorSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'RolloutRuleComparator' }),
)

export type RolloutRuleComparator = v.InferOutput<typeof RolloutRuleComparatorSchema>

export const SegmentComparatorSchema = v.pipe(
  v.picklist(['isIn', 'isNotIn']),
  v.metadata({ ref: 'SegmentComparator' }),
)

export type SegmentComparator = v.InferOutput<typeof SegmentComparatorSchema>

export const RolloutRuleModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'RolloutRuleModel' }),
)

export type RolloutRuleModel = v.InferOutput<typeof RolloutRuleModelSchema>

export const SettingTypeSchema = v.pipe(
  v.picklist(['boolean', 'string', 'int', 'double']),
  v.metadata({ ref: 'SettingType' }),
)

export type SettingType = v.InferOutput<typeof SettingTypeSchema>

export const SettingDataModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SettingDataModel' }),
)

export type SettingDataModel = v.InferOutput<typeof SettingDataModelSchema>

export const SettingTagModelSchema = v.pipe(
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
  v.metadata({ ref: 'SettingTagModel' }),
)

export type SettingTagModel = v.InferOutput<typeof SettingTagModelSchema>

export const ConfigSettingValueModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ConfigSettingValueModel' }),
)

export type ConfigSettingValueModel = v.InferOutput<typeof ConfigSettingValueModelSchema>

export const EnvironmentModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'EnvironmentModel' }),
)

export type EnvironmentModel = v.InferOutput<typeof EnvironmentModelSchema>

export const ConfigSettingValuesModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      config: ConfigModelSchema,
      environment: EnvironmentModelSchema,
      readOnly: v.boolean(),
      settingValues: v.nullable(v.array(ConfigSettingValueModelSchema)),
    }),
  ),
  v.metadata({ ref: 'ConfigSettingValuesModel' }),
)

export type ConfigSettingValuesModel = v.InferOutput<typeof ConfigSettingValuesModelSchema>

export const ConnectRequestSchema = v.pipe(
  v.strictObject({
    clientKey: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
    jiraJwtToken: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(15000)),
  }),
  v.metadata({ ref: 'ConnectRequest' }),
)

export type ConnectRequest = v.InferOutput<typeof ConnectRequestSchema>

export const CreateConfigRequestSchema = v.pipe(
  v.strictObject({
    description: v.optional(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
    ),
    name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
  }),
  v.metadata({ ref: 'CreateConfigRequest' }),
)

export type CreateConfigRequest = v.InferOutput<typeof CreateConfigRequestSchema>

export const CreateEnvironmentModelSchema = v.pipe(
  v.strictObject({
    color: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)))),
    description: v.optional(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
    ),
    name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
  }),
  v.metadata({ ref: 'CreateEnvironmentModel' }),
)

export type CreateEnvironmentModel = v.InferOutput<typeof CreateEnvironmentModelSchema>

export const EnvironmentAccessTypeSchema = v.pipe(
  v.picklist(['full', 'readOnly', 'none']),
  v.metadata({ ref: 'EnvironmentAccessType' }),
)

export type EnvironmentAccessType = v.InferOutput<typeof EnvironmentAccessTypeSchema>

export const CreateOrUpdateEnvironmentAccessModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CreateOrUpdateEnvironmentAccessModel' }),
)

export type CreateOrUpdateEnvironmentAccessModel = v.InferOutput<
  typeof CreateOrUpdateEnvironmentAccessModelSchema
>

export const CreatePermissionGroupRequestSchema = v.pipe(
  v.strictObject({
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
    environmentAccesses: v.optional(
      v.nullable(v.array(CreateOrUpdateEnvironmentAccessModelSchema)),
    ),
    name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
    newEnvironmentAccessType: v.optional(EnvironmentAccessTypeSchema),
  }),
  v.metadata({ ref: 'CreatePermissionGroupRequest' }),
)

export type CreatePermissionGroupRequest = v.InferOutput<typeof CreatePermissionGroupRequestSchema>

export const CreateProductRequestSchema = v.pipe(
  v.strictObject({
    description: v.optional(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
    ),
    name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
  }),
  v.metadata({ ref: 'CreateProductRequest' }),
)

export type CreateProductRequest = v.InferOutput<typeof CreateProductRequestSchema>

export const CreateSegmentModelSchema = v.pipe(
  v.strictObject({
    comparator: RolloutRuleComparatorSchema,
    comparisonAttribute: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
    comparisonValue: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(65535)),
    description: v.optional(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
    ),
    name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
  }),
  v.metadata({ ref: 'CreateSegmentModel' }),
)

export type CreateSegmentModel = v.InferOutput<typeof CreateSegmentModelSchema>

export const InitialValueSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'InitialValue' }),
)

export type InitialValue = v.InferOutput<typeof InitialValueSchema>

export const CreateSettingInitialValuesSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'CreateSettingInitialValues' }),
)

export type CreateSettingInitialValues = v.InferOutput<typeof CreateSettingInitialValuesSchema>

export const CreateTagModelSchema = v.pipe(
  v.strictObject({
    color: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)))),
    name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
  }),
  v.metadata({ ref: 'CreateTagModel' }),
)

export type CreateTagModel = v.InferOutput<typeof CreateTagModelSchema>

export const DeleteIntegrationLinkModelSchema = v.pipe(
  v.partial(v.strictObject({ hasRemainingIntegrationLink: v.boolean() })),
  v.metadata({ ref: 'DeleteIntegrationLinkModel' }),
)

export type DeleteIntegrationLinkModel = v.InferOutput<typeof DeleteIntegrationLinkModelSchema>

export const DeleteRepositoryReportsRequestSchema = v.pipe(
  v.strictObject({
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
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description(
          "If it's set, only this setting's reports belonging to the given repository will be deleted.",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'DeleteRepositoryReportsRequest' }),
)

export type DeleteRepositoryReportsRequest = v.InferOutput<
  typeof DeleteRepositoryReportsRequestSchema
>

export const EnvironmentAccessModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'EnvironmentAccessModel' }),
)

export type EnvironmentAccessModel = v.InferOutput<typeof EnvironmentAccessModelSchema>

export const EnvironmentModelHaljsonSchema = v.pipe(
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
  v.metadata({ ref: 'EnvironmentModel-haljson' }),
)

export type EnvironmentModelHaljson = v.InferOutput<typeof EnvironmentModelHaljsonSchema>

export const IntegrationLinkDetailSchema = v.pipe(
  v.partial(
    v.strictObject({
      config: ConfigModelSchema,
      environment: EnvironmentModelSchema,
      product: ProductModelSchema,
      readOnly: v.boolean(),
      setting: SettingDataModelSchema,
      status: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'IntegrationLinkDetail' }),
)

export type IntegrationLinkDetail = v.InferOutput<typeof IntegrationLinkDetailSchema>

export const IntegrationLinkDetailsModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'IntegrationLinkDetailsModel' }),
)

export type IntegrationLinkDetailsModel = v.InferOutput<typeof IntegrationLinkDetailsModelSchema>

export const InviteMembersRequestSchema = v.pipe(
  v.strictObject({
    emails: v.array(v.string()),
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
  v.metadata({ ref: 'InviteMembersRequest' }),
)

export type InviteMembersRequest = v.InferOutput<typeof InviteMembersRequestSchema>

export const JsonNodeOptionsSchema = v.pipe(
  v.partial(v.strictObject({ propertyNameCaseInsensitive: v.boolean() })),
  v.metadata({ ref: 'JsonNodeOptions' }),
)

export type JsonNodeOptions = v.InferOutput<typeof JsonNodeOptionsSchema>

type JsonNodeType = {
  options?: v.InferOutput<typeof JsonNodeOptionsSchema> | undefined
  parent?: JsonNodeType | undefined
  root?: JsonNodeType | undefined
}

export const JsonNodeSchema: v.GenericSchema<JsonNodeType> = v.pipe(
  v.partial(
    v.strictObject({
      options: JsonNodeOptionsSchema,
      parent: v.lazy(() => JsonNodeSchema),
      root: v.lazy(() => JsonNodeSchema),
    }),
  ),
  v.metadata({ ref: 'JsonNode' }),
)

export type JsonNode = v.InferOutput<typeof JsonNodeSchema>

export const JsonPointerKindSchema = v.pipe(
  v.picklist(['unspecified', 'plain', 'uriEncoded']),
  v.metadata({ ref: 'JsonPointerKind' }),
)

export type JsonPointerKind = v.InferOutput<typeof JsonPointerKindSchema>

export const PointerSegmentSchema = v.pipe(
  v.partial(
    v.strictObject({
      source: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
      value: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'PointerSegment' }),
)

export type PointerSegment = v.InferOutput<typeof PointerSegmentSchema>

export const JsonPointerSchema = v.pipe(
  v.partial(
    v.strictObject({
      isUriEncoded: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
      kind: JsonPointerKindSchema,
      segments: v.pipe(v.nullable(v.array(PointerSegmentSchema)), v.metadata({ readOnly: true })),
      source: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'JsonPointer' }),
)

export type JsonPointer = v.InferOutput<typeof JsonPointerSchema>

export const OperationTypeSchema = v.pipe(
  v.picklist(['unknown', 'add', 'remove', 'replace', 'move', 'copy', 'test']),
  v.metadata({ ref: 'OperationType' }),
)

export type OperationType = v.InferOutput<typeof OperationTypeSchema>

export const PatchOperationSchema = v.pipe(
  v.partial(
    v.strictObject({
      from: JsonPointerSchema,
      op: OperationTypeSchema,
      path: JsonPointerSchema,
      value: JsonNodeSchema,
    }),
  ),
  v.metadata({ ref: 'PatchOperation' }),
)

export type PatchOperation = v.InferOutput<typeof PatchOperationSchema>

export const JsonPatchSchema = v.pipe(
  v.partial(v.strictObject({ operations: v.nullable(v.array(PatchOperationSchema)) })),
  v.metadata({ ref: 'JsonPatch' }),
)

export type JsonPatch = v.InferOutput<typeof JsonPatchSchema>

export const MeModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      email: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
      fullName: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'MeModel' }),
)

export type MeModel = v.InferOutput<typeof MeModelSchema>

export const MemberModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MemberModel' }),
)

export type MemberModel = v.InferOutput<typeof MemberModelSchema>

export const OrganizationModelHaljsonSchema = v.pipe(
  v.partial(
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
  v.metadata({ ref: 'OrganizationModel-haljson' }),
)

export type OrganizationModelHaljson = v.InferOutput<typeof OrganizationModelHaljsonSchema>

export const PermissionGroupModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PermissionGroupModel' }),
)

export type PermissionGroupModel = v.InferOutput<typeof PermissionGroupModelSchema>

export const PermissionGroupModelHaljsonSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'PermissionGroupModel-haljson' }),
)

export type PermissionGroupModelHaljson = v.InferOutput<typeof PermissionGroupModelHaljsonSchema>

export const ProductModelHaljsonSchema = v.pipe(
  v.partial(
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
  v.metadata({ ref: 'ProductModel-haljson' }),
)

export type ProductModelHaljson = v.InferOutput<typeof ProductModelHaljsonSchema>

export const SdkKeysModelSchema = v.pipe(
  v.partial(v.strictObject({ primary: v.nullable(v.string()), secondary: v.nullable(v.string()) })),
  v.metadata({ ref: 'SdkKeysModel' }),
)

export type SdkKeysModel = v.InferOutput<typeof SdkKeysModelSchema>

export const SegmentListModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SegmentListModel' }),
)

export type SegmentListModel = v.InferOutput<typeof SegmentListModelSchema>

export const SegmentListModelHaljsonSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'SegmentListModel-haljson' }),
)

export type SegmentListModelHaljson = v.InferOutput<typeof SegmentListModelHaljsonSchema>

export const SegmentModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SegmentModel' }),
)

export type SegmentModel = v.InferOutput<typeof SegmentModelSchema>

export const SegmentModelHaljsonSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'SegmentModel-haljson' }),
)

export type SegmentModelHaljson = v.InferOutput<typeof SegmentModelHaljsonSchema>

export const TagModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'TagModel' }),
)

export type TagModel = v.InferOutput<typeof TagModelSchema>

export const SettingModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SettingModel' }),
)

export type SettingModel = v.InferOutput<typeof SettingModelSchema>

export const SettingModelHaljsonSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SettingModel-haljson' }),
)

export type SettingModelHaljson = v.InferOutput<typeof SettingModelHaljsonSchema>

export const SettingValueModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SettingValueModel' }),
)

export type SettingValueModel = v.InferOutput<typeof SettingValueModelSchema>

export const SettingValueModelHaljsonSchema = v.pipe(
  v.partial(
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
              order: v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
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
              order: v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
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
              order: v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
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
  ),
  v.metadata({ ref: 'SettingValueModel-haljson' }),
)

export type SettingValueModelHaljson = v.InferOutput<typeof SettingValueModelHaljsonSchema>

export const TagModelHaljsonSchema = v.pipe(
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
  v.metadata({ ref: 'TagModel-haljson' }),
)

export type TagModelHaljson = v.InferOutput<typeof TagModelHaljsonSchema>

export const UpdateConfigRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
      name: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
    }),
  ),
  v.metadata({ ref: 'UpdateConfigRequest' }),
)

export type UpdateConfigRequest = v.InferOutput<typeof UpdateConfigRequestSchema>

export const UpdateEnvironmentModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      color: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
      description: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
      name: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
    }),
  ),
  v.metadata({ ref: 'UpdateEnvironmentModel' }),
)

export type UpdateEnvironmentModel = v.InferOutput<typeof UpdateEnvironmentModelSchema>

export const UpdatePermissionGroupRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UpdatePermissionGroupRequest' }),
)

export type UpdatePermissionGroupRequest = v.InferOutput<typeof UpdatePermissionGroupRequestSchema>

export const UpdateProductRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
      name: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
    }),
  ),
  v.metadata({ ref: 'UpdateProductRequest' }),
)

export type UpdateProductRequest = v.InferOutput<typeof UpdateProductRequestSchema>

export const UpdateSegmentModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      comparator: RolloutRuleComparatorSchema,
      comparisonAttribute: v.nullable(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
      ),
      comparisonValue: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(65535))),
      description: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
      name: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
    }),
  ),
  v.metadata({ ref: 'UpdateSegmentModel' }),
)

export type UpdateSegmentModel = v.InferOutput<typeof UpdateSegmentModelSchema>

export const UpdateSettingValueModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UpdateSettingValueModel' }),
)

export type UpdateSettingValueModel = v.InferOutput<typeof UpdateSettingValueModelSchema>

export const UpdateTagModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      color: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
      name: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
    }),
  ),
  v.metadata({ ref: 'UpdateTagModel' }),
)

export type UpdateTagModel = v.InferOutput<typeof UpdateTagModelSchema>

export const UserModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      email: v.nullable(v.string()),
      fullName: v.nullable(v.string()),
      userId: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'UserModel' }),
)

export type UserModel = v.InferOutput<typeof UserModelSchema>

export const BasicSecurityScheme = {
  description:
    'To authenticate with the API you have to fill the `Authorization` HTTP request header with your Public API credentials.\n\nYou can create your credentials on the <a target="_blank" href="https://app.configcat.com/my-account/public-api-credentials">Public API credentials management page</a>.',
  scheme: 'basic',
  type: 'http',
}
