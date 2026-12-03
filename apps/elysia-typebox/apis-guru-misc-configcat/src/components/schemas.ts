import { t } from 'elysia'

export const AccessTypeSchema = t.UnionEnum(['readOnly', 'full', 'custom'], { default: undefined })

export const AddOrUpdateIntegrationLinkModelSchema = t.Object(
  {
    description: t.Optional(t.Union([t.String({ maxLength: 1000 }), t.Null()])),
    url: t.Optional(t.Union([t.String({ maxLength: 1000 }), t.Null()])),
  },
  { additionalProperties: false },
)

export const AddOrUpdateJiraIntegrationLinkModelSchema = t.Object(
  {
    clientKey: t.String({ minLength: 0, maxLength: 255 }),
    description: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 1000 }), t.Null()])),
    jiraJwtToken: t.String({ minLength: 0, maxLength: 15000 }),
    url: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 1000 }), t.Null()])),
  },
  { additionalProperties: false },
)

export const AddUserToGroupRequestSchema = t.Object(
  { permissionGroupIds: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 })) },
  { additionalProperties: false },
)

export const AuditLogTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const AuditLogItemModelSchema = t.Object(
  {
    actionTarget: t.Optional(t.Union([t.String(), t.Null()])),
    auditLogDateTime: t.Optional(t.Date()),
    auditLogId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    auditLogType: t.Optional(t.Union([t.String(), t.Null()])),
    auditLogTypeEnum: t.Optional(AuditLogTypeSchema),
    details: t.Optional(t.Union([t.String(), t.Null()])),
    userEmail: t.Optional(t.Union([t.String(), t.Null()])),
    userName: t.Optional(t.Union([t.String(), t.Null()])),
    where: t.Optional(t.Union([t.String(), t.Null()])),
    why: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ReferenceLineSchema = t.Object(
  {
    lineNumber: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The line number of the reference line.',
    }),
    lineText: t.Optional(
      t.Union([
        t.String({
          minLength: 0,
          maxLength: 1000,
          description: 'The content of the reference line.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ReferenceLinesSchema = t.Object(
  {
    file: t.String({
      minLength: 0,
      maxLength: 255,
      description:
        "The file's name in where the code reference has been found. (Appears on the ConfigCat Dashboard)",
    }),
    fileUrl: t.Optional(
      t.Union([
        t.String({
          minLength: 0,
          maxLength: 1000,
          description: "The file's url. (Used to point to the file on the repository's website)",
        }),
        t.Null(),
      ]),
    ),
    postLines: t.Optional(
      t.Union([
        t.Array(ReferenceLineSchema, { description: 'The lines after the actual reference line.' }),
        t.Null(),
      ]),
    ),
    preLines: t.Optional(
      t.Union([
        t.Array(ReferenceLineSchema, {
          description: 'The lines before the actual reference line.',
        }),
        t.Null(),
      ]),
    ),
    referenceLine: ReferenceLineSchema,
  },
  { additionalProperties: false },
)

export const FlagReferenceSchema = t.Object(
  {
    references: t.Array(ReferenceLinesSchema, {
      description: 'The actual references to the given Feature Flag or Setting.',
    }),
    settingId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The identifier of the Feature Flag or Setting the code reference belongs to.',
    }),
  },
  { additionalProperties: false },
)

export const CodeReferenceRequestSchema = t.Object(
  {
    activeBranches: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'The currently active branches of the repository. Each previously uploaded report that belongs to a non-reported active branch is being deleted.',
        }),
        t.Null(),
      ]),
    ),
    branch: t.String({
      minLength: 0,
      maxLength: 255,
      description:
        'The source control branch on where the scan was performed. (Source of the branch selector on the ConfigCat Dashboard)',
    }),
    commitHash: t.Optional(
      t.Union([
        t.String({
          minLength: 0,
          maxLength: 255,
          description: "The related commit's hash. (Appears on the ConfigCat Dashboard)",
        }),
        t.Null(),
      ]),
    ),
    commitUrl: t.Optional(
      t.Union([
        t.String({
          minLength: 0,
          maxLength: 1000,
          description: "The related commit's URL. (Appears on the ConfigCat Dashboard)",
        }),
        t.Null(),
      ]),
    ),
    configId: t.String({
      format: 'uuid',
      description: "The Config's identifier the scanning was performed against.",
    }),
    flagReferences: t.Optional(
      t.Union([
        t.Array(FlagReferenceSchema, { description: 'The actual code reference collection.' }),
        t.Null(),
      ]),
    ),
    repository: t.String({
      minLength: 0,
      maxLength: 255,
      description:
        'The source control repository that contains the scanned code. (Source of the repository selector on the ConfigCat Dashboard)',
    }),
    uploader: t.Optional(
      t.Union([
        t.String({
          minLength: 0,
          maxLength: 255,
          description: "The scanning tool's name. (Appears on the ConfigCat Dashboard)",
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const OrganizationModelSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String(), t.Null()])),
    organizationId: t.Optional(t.String({ format: 'uuid' })),
  },
  { additionalProperties: false },
)

export const ProductModelSchema = t.Object(
  {
    description: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    organization: t.Optional(OrganizationModelSchema),
    productId: t.Optional(t.String({ format: 'uuid' })),
    reasonRequired: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const ConfigModelSchema = t.Object(
  {
    configId: t.Optional(t.String({ format: 'uuid' })),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    product: t.Optional(ProductModelSchema),
  },
  { additionalProperties: false },
)

export const ConfigModelHaljsonSchema = t.Object({
  _embedded: t.Optional(
    t.Object({
      product: t.Optional(
        t.Object({
          _embedded: t.Optional(
            t.Object({
              organization: t.Optional(
                t.Object({
                  _links: t.Optional(
                    t.Object({ members: t.Optional(t.String()), products: t.Optional(t.String()) }),
                  ),
                  name: t.Optional(t.Union([t.String(), t.Null()])),
                  organizationId: t.Optional(t.String({ format: 'uuid' })),
                }),
              ),
            }),
          ),
          _links: t.Optional(
            t.Object({
              configs: t.Optional(t.String()),
              environments: t.Optional(t.String()),
              members: t.Optional(t.String()),
              'permission-groups': t.Optional(t.String()),
              segments: t.Optional(t.String()),
              self: t.Optional(t.String()),
              tags: t.Optional(t.String()),
            }),
          ),
          description: t.Optional(t.Union([t.String(), t.Null()])),
          name: t.Optional(t.Union([t.String(), t.Null()])),
          order: t.Optional(
            t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          ),
          productId: t.Optional(t.String({ format: 'uuid' })),
          reasonRequired: t.Optional(t.Boolean()),
        }),
      ),
    }),
  ),
  _links: t.Optional(t.Object({ self: t.Optional(t.String()), settings: t.Optional(t.String()) })),
  configId: t.Optional(t.String({ format: 'uuid' })),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  name: t.Optional(t.Union([t.String(), t.Null()])),
  order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const IntegrationLinkTypeSchema = t.UnionEnum(['trello', 'jira', 'monday'], {
  default: undefined,
})

export const IntegrationLinkModelSchema = t.Object(
  {
    description: t.Optional(t.Union([t.String(), t.Null()])),
    integrationLinkType: t.Optional(IntegrationLinkTypeSchema),
    key: t.Optional(t.Union([t.String(), t.Null()])),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const RolloutPercentageItemModelSchema = t.Object(
  {
    percentage: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The percentage value for the rule.',
    }),
    value: t.Optional(t.Unknown()),
  },
  { additionalProperties: false },
)

export const RolloutRuleComparatorSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const SegmentComparatorSchema = t.UnionEnum(['isIn', 'isNotIn'], { default: undefined })

export const RolloutRuleModelSchema = t.Object(
  {
    comparator: t.Optional(RolloutRuleComparatorSchema),
    comparisonAttribute: t.Optional(
      t.Union([
        t.String({ minLength: 0, maxLength: 1000, description: 'The user attribute to compare.' }),
        t.Null(),
      ]),
    ),
    comparisonValue: t.Optional(
      t.Union([
        t.String({ minLength: 0, maxLength: 65535, description: 'The value to compare against.' }),
        t.Null(),
      ]),
    ),
    segmentComparator: t.Optional(SegmentComparatorSchema),
    segmentId: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'The segment to compare against.' }),
        t.Null(),
      ]),
    ),
    value: t.Optional(t.Unknown()),
  },
  { additionalProperties: false },
)

export const SettingTypeSchema = t.UnionEnum(['boolean', 'string', 'int', 'double'], {
  default: undefined,
})

export const SettingDataModelSchema = t.Object(
  {
    createdAt: t.Optional(t.Union([t.Date(), t.Null()])),
    creatorEmail: t.Optional(t.Union([t.String(), t.Null()])),
    creatorFullName: t.Optional(t.Union([t.String(), t.Null()])),
    hint: t.Optional(t.Union([t.String(), t.Null()])),
    isWatching: t.Optional(t.Boolean()),
    key: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    settingId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    settingType: t.Optional(SettingTypeSchema),
  },
  { additionalProperties: false },
)

export const SettingTagModelSchema = t.Object(
  {
    color: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    settingTagId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    tagId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const ConfigSettingValueModelSchema = t.Object(
  {
    integrationLinks: t.Optional(t.Union([t.Array(IntegrationLinkModelSchema), t.Null()])),
    lastUpdaterUserEmail: t.Optional(t.Union([t.String(), t.Null()])),
    lastUpdaterUserFullName: t.Optional(t.Union([t.String(), t.Null()])),
    rolloutPercentageItems: t.Optional(
      t.Union([
        t.Array(RolloutPercentageItemModelSchema, {
          description: 'The percentage rule collection.',
        }),
        t.Null(),
      ]),
    ),
    rolloutRules: t.Optional(
      t.Union([
        t.Array(RolloutRuleModelSchema, { description: 'The targeting rule collection.' }),
        t.Null(),
      ]),
    ),
    setting: t.Optional(SettingDataModelSchema),
    settingTags: t.Optional(t.Union([t.Array(SettingTagModelSchema), t.Null()])),
    updatedAt: t.Optional(t.Union([t.Date(), t.Null()])),
    value: t.Optional(t.Unknown()),
  },
  { additionalProperties: false },
)

export const EnvironmentModelSchema = t.Object(
  {
    color: t.Optional(t.Union([t.String(), t.Null()])),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    environmentId: t.Optional(t.String({ format: 'uuid' })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    product: t.Optional(ProductModelSchema),
    reasonRequired: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const ConfigSettingValuesModelSchema = t.Object(
  {
    config: t.Optional(ConfigModelSchema),
    environment: t.Optional(EnvironmentModelSchema),
    readOnly: t.Optional(t.Boolean()),
    settingValues: t.Optional(t.Union([t.Array(ConfigSettingValueModelSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const ConnectRequestSchema = t.Object(
  {
    clientKey: t.String({ minLength: 0, maxLength: 255 }),
    jiraJwtToken: t.String({ minLength: 0, maxLength: 15000 }),
  },
  { additionalProperties: false },
)

export const CreateConfigRequestSchema = t.Object(
  {
    description: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 1000 }), t.Null()])),
    name: t.String({ minLength: 0, maxLength: 255 }),
  },
  { additionalProperties: false },
)

export const CreateEnvironmentModelSchema = t.Object(
  {
    color: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 255 }), t.Null()])),
    description: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 1000 }), t.Null()])),
    name: t.String({ minLength: 0, maxLength: 255 }),
  },
  { additionalProperties: false },
)

export const EnvironmentAccessTypeSchema = t.UnionEnum(['full', 'readOnly', 'none'], {
  default: undefined,
})

export const CreateOrUpdateEnvironmentAccessModelSchema = t.Object(
  {
    color: t.Optional(t.Union([t.String(), t.Null()])),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    environmentAccessType: t.Optional(EnvironmentAccessTypeSchema),
    environmentId: t.Optional(t.String({ format: 'uuid' })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    reasonRequired: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const CreatePermissionGroupRequestSchema = t.Object(
  {
    accessType: t.Optional(AccessTypeSchema),
    canCreateOrUpdateConfig: t.Optional(t.Boolean()),
    canCreateOrUpdateEnvironment: t.Optional(t.Boolean()),
    canCreateOrUpdateSegments: t.Optional(t.Boolean()),
    canCreateOrUpdateSetting: t.Optional(t.Boolean()),
    canCreateOrUpdateTag: t.Optional(t.Boolean()),
    canDeleteConfig: t.Optional(t.Boolean()),
    canDeleteEnvironment: t.Optional(t.Boolean()),
    canDeleteSegments: t.Optional(t.Boolean()),
    canDeleteSetting: t.Optional(t.Boolean()),
    canDeleteTag: t.Optional(t.Boolean()),
    canManageIntegrations: t.Optional(t.Boolean()),
    canManageMembers: t.Optional(t.Boolean()),
    canManageProductPreferences: t.Optional(t.Boolean()),
    canManageWebhook: t.Optional(t.Boolean()),
    canRotateSdkKey: t.Optional(t.Boolean()),
    canTagSetting: t.Optional(t.Boolean()),
    canUseExportImport: t.Optional(t.Boolean()),
    canViewProductAuditLog: t.Optional(t.Boolean()),
    canViewProductStatistics: t.Optional(t.Boolean()),
    canViewSdkKey: t.Optional(t.Boolean()),
    environmentAccesses: t.Optional(
      t.Union([t.Array(CreateOrUpdateEnvironmentAccessModelSchema), t.Null()]),
    ),
    name: t.String({ minLength: 0, maxLength: 255 }),
    newEnvironmentAccessType: t.Optional(EnvironmentAccessTypeSchema),
  },
  { additionalProperties: false },
)

export const CreateProductRequestSchema = t.Object(
  {
    description: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 1000 }), t.Null()])),
    name: t.String({ minLength: 0, maxLength: 1000 }),
  },
  { additionalProperties: false },
)

export const CreateSegmentModelSchema = t.Object(
  {
    comparator: RolloutRuleComparatorSchema,
    comparisonAttribute: t.String({ minLength: 0, maxLength: 1000 }),
    comparisonValue: t.String({ minLength: 0, maxLength: 65535 }),
    description: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 1000 }), t.Null()])),
    name: t.String({ minLength: 0, maxLength: 255 }),
  },
  { additionalProperties: false },
)

export const InitialValueSchema = t.Object(
  {
    environmentId: t.Optional(
      t.String({
        format: 'uuid',
        description: 'The ID of the Environment where the initial value should be set.',
      }),
    ),
    value: t.Optional(t.Unknown()),
  },
  { additionalProperties: false },
)

export const CreateSettingInitialValuesSchema = t.Object(
  {
    hint: t.Optional(
      t.Union([
        t.String({
          minLength: 0,
          maxLength: 1000,
          description: 'A short description for the setting, shown on the Dashboard UI.',
        }),
        t.Null(),
      ]),
    ),
    initialValues: t.Optional(
      t.Union([
        t.Array(InitialValueSchema, {
          description:
            'Optional, initial values of the feature flag or setting in the given Environments.',
        }),
        t.Null(),
      ]),
    ),
    key: t.String({
      pattern: '^[a-zA-Z]+[a-zA-Z0-9_]*',
      minLength: 0,
      maxLength: 255,
      description: 'The key of the setting.',
    }),
    name: t.String({
      minLength: 0,
      maxLength: 255,
      description: 'The name of the setting, shown on the Dashboard UI.',
    }),
    settingType: SettingTypeSchema,
    tags: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
          description: 'The IDs of the tags which are attached to the setting.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const CreateTagModelSchema = t.Object(
  {
    color: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 255 }), t.Null()])),
    name: t.String({ minLength: 0, maxLength: 255 }),
  },
  { additionalProperties: false },
)

export const DeleteIntegrationLinkModelSchema = t.Object(
  { hasRemainingIntegrationLink: t.Optional(t.Boolean()) },
  { additionalProperties: false },
)

export const DeleteRepositoryReportsRequestSchema = t.Object(
  {
    branch: t.Optional(
      t.Union([
        t.String({
          minLength: 0,
          maxLength: 255,
          description:
            "If it's set, only this branch's reports belonging to the given repository will be deleted.",
        }),
        t.Null(),
      ]),
    ),
    configId: t.String({
      format: 'uuid',
      description: "The Config's identifier from where the reports should be deleted.",
    }),
    repository: t.String({
      minLength: 0,
      maxLength: 255,
      description: "The source control repository which's reports should be deleted.",
    }),
    settingId: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            "If it's set, only this setting's reports belonging to the given repository will be deleted.",
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const EnvironmentAccessModelSchema = t.Object(
  {
    color: t.Optional(t.Union([t.String(), t.Null()])),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    environmentAccessType: t.Optional(EnvironmentAccessTypeSchema),
    environmentId: t.Optional(t.String({ format: 'uuid' })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    reasonRequired: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const EnvironmentModelHaljsonSchema = t.Object({
  _embedded: t.Optional(
    t.Object({
      product: t.Optional(
        t.Object({
          _embedded: t.Optional(
            t.Object({
              organization: t.Optional(
                t.Object({
                  _links: t.Optional(
                    t.Object({ members: t.Optional(t.String()), products: t.Optional(t.String()) }),
                  ),
                  name: t.Optional(t.Union([t.String(), t.Null()])),
                  organizationId: t.Optional(t.String({ format: 'uuid' })),
                }),
              ),
            }),
          ),
          _links: t.Optional(
            t.Object({
              configs: t.Optional(t.String()),
              environments: t.Optional(t.String()),
              members: t.Optional(t.String()),
              'permission-groups': t.Optional(t.String()),
              segments: t.Optional(t.String()),
              self: t.Optional(t.String()),
              tags: t.Optional(t.String()),
            }),
          ),
          description: t.Optional(t.Union([t.String(), t.Null()])),
          name: t.Optional(t.Union([t.String(), t.Null()])),
          order: t.Optional(
            t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          ),
          productId: t.Optional(t.String({ format: 'uuid' })),
          reasonRequired: t.Optional(t.Boolean()),
        }),
      ),
    }),
  ),
  _links: t.Optional(t.Object({ self: t.Optional(t.String()) })),
  color: t.Optional(t.Union([t.String(), t.Null()])),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  environmentId: t.Optional(t.String({ format: 'uuid' })),
  name: t.Optional(t.Union([t.String(), t.Null()])),
  order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  reasonRequired: t.Optional(t.Boolean()),
})

export const IntegrationLinkDetailSchema = t.Object(
  {
    config: t.Optional(ConfigModelSchema),
    environment: t.Optional(EnvironmentModelSchema),
    product: t.Optional(ProductModelSchema),
    readOnly: t.Optional(t.Boolean()),
    setting: t.Optional(SettingDataModelSchema),
    status: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const IntegrationLinkDetailsModelSchema = t.Object(
  {
    allIntegrationLinkCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    details: t.ReadonlyOptional(
      t.Union([t.Array(IntegrationLinkDetailSchema, { readOnly: true }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const InviteMembersRequestSchema = t.Object(
  {
    emails: t.Array(t.String()),
    permissionGroupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  },
  { additionalProperties: false },
)

export const JsonNodeOptionsSchema = t.Object(
  { propertyNameCaseInsensitive: t.Optional(t.Boolean()) },
  { additionalProperties: false },
)

export const JsonNodeSchema = t.Recursive((Self) =>
  t.Object(
    {
      options: t.Optional(JsonNodeOptionsSchema),
      parent: t.Optional(Self),
      root: t.Optional(Self),
    },
    { additionalProperties: false },
  ),
)

export const JsonPointerKindSchema = t.UnionEnum(['unspecified', 'plain', 'uriEncoded'], {
  default: undefined,
})

export const PointerSegmentSchema = t.Object(
  {
    source: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
    value: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
  },
  { additionalProperties: false },
)

export const JsonPointerSchema = t.Object(
  {
    isUriEncoded: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    kind: t.Optional(JsonPointerKindSchema),
    segments: t.ReadonlyOptional(
      t.Union([t.Array(PointerSegmentSchema, { readOnly: true }), t.Null()]),
    ),
    source: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
  },
  { additionalProperties: false },
)

export const OperationTypeSchema = t.UnionEnum(
  ['unknown', 'add', 'remove', 'replace', 'move', 'copy', 'test'],
  { default: undefined },
)

export const PatchOperationSchema = t.Object(
  {
    from: t.Optional(JsonPointerSchema),
    op: t.Optional(OperationTypeSchema),
    path: t.Optional(JsonPointerSchema),
    value: t.Optional(JsonNodeSchema),
  },
  { additionalProperties: false },
)

export const JsonPatchSchema = t.Object(
  { operations: t.Optional(t.Union([t.Array(PatchOperationSchema), t.Null()])) },
  { additionalProperties: false },
)

export const MeModelSchema = t.Object(
  {
    email: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
    fullName: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
  },
  { additionalProperties: false },
)

export const MemberModelSchema = t.Object(
  {
    email: t.Optional(t.Union([t.String(), t.Null()])),
    fullName: t.Optional(t.Union([t.String(), t.Null()])),
    permissionGroupId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    productId: t.Optional(t.String({ format: 'uuid' })),
    userId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const OrganizationModelHaljsonSchema = t.Object({
  _links: t.Optional(
    t.Object({ members: t.Optional(t.String()), products: t.Optional(t.String()) }),
  ),
  name: t.Optional(t.Union([t.String(), t.Null()])),
  organizationId: t.Optional(t.String({ format: 'uuid' })),
})

export const PermissionGroupModelSchema = t.Object(
  {
    accessType: t.Optional(AccessTypeSchema),
    canCreateOrUpdateConfig: t.Optional(t.Boolean()),
    canCreateOrUpdateEnvironment: t.Optional(t.Boolean()),
    canCreateOrUpdateSegments: t.Optional(t.Boolean()),
    canCreateOrUpdateSetting: t.Optional(t.Boolean()),
    canCreateOrUpdateTag: t.Optional(t.Boolean()),
    canDeleteConfig: t.Optional(t.Boolean()),
    canDeleteEnvironment: t.Optional(t.Boolean()),
    canDeleteSegments: t.Optional(t.Boolean()),
    canDeleteSetting: t.Optional(t.Boolean()),
    canDeleteTag: t.Optional(t.Boolean()),
    canManageIntegrations: t.Optional(t.Boolean()),
    canManageMembers: t.Optional(t.Boolean()),
    canManageProductPreferences: t.Optional(t.Boolean()),
    canManageWebhook: t.Optional(t.Boolean()),
    canRotateSdkKey: t.Optional(t.Boolean()),
    canTagSetting: t.Optional(t.Boolean()),
    canUseExportImport: t.Optional(t.Boolean()),
    canViewProductAuditLog: t.Optional(t.Boolean()),
    canViewProductStatistics: t.Optional(t.Boolean()),
    canViewSdkKey: t.Optional(t.Boolean()),
    environmentAccesses: t.Optional(t.Union([t.Array(EnvironmentAccessModelSchema), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    newEnvironmentAccessType: t.Optional(EnvironmentAccessTypeSchema),
    permissionGroupId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    product: t.Optional(ProductModelSchema),
  },
  { additionalProperties: false },
)

export const PermissionGroupModelHaljsonSchema = t.Object({
  _embedded: t.Optional(
    t.Object({
      product: t.Optional(
        t.Object({
          _embedded: t.Optional(
            t.Object({
              organization: t.Optional(
                t.Object({
                  _links: t.Optional(
                    t.Object({ members: t.Optional(t.String()), products: t.Optional(t.String()) }),
                  ),
                  name: t.Optional(t.Union([t.String(), t.Null()])),
                  organizationId: t.Optional(t.String({ format: 'uuid' })),
                }),
              ),
            }),
          ),
          _links: t.Optional(
            t.Object({
              configs: t.Optional(t.String()),
              environments: t.Optional(t.String()),
              members: t.Optional(t.String()),
              'permission-groups': t.Optional(t.String()),
              segments: t.Optional(t.String()),
              self: t.Optional(t.String()),
              tags: t.Optional(t.String()),
            }),
          ),
          description: t.Optional(t.Union([t.String(), t.Null()])),
          name: t.Optional(t.Union([t.String(), t.Null()])),
          order: t.Optional(
            t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          ),
          productId: t.Optional(t.String({ format: 'uuid' })),
          reasonRequired: t.Optional(t.Boolean()),
        }),
      ),
    }),
  ),
  _links: t.Optional(t.Object({ self: t.Optional(t.String()) })),
  accessType: t.Optional(AccessTypeSchema),
  canCreateOrUpdateConfig: t.Optional(t.Boolean()),
  canCreateOrUpdateEnvironment: t.Optional(t.Boolean()),
  canCreateOrUpdateSegments: t.Optional(t.Boolean()),
  canCreateOrUpdateSetting: t.Optional(t.Boolean()),
  canCreateOrUpdateTag: t.Optional(t.Boolean()),
  canDeleteConfig: t.Optional(t.Boolean()),
  canDeleteEnvironment: t.Optional(t.Boolean()),
  canDeleteSegments: t.Optional(t.Boolean()),
  canDeleteSetting: t.Optional(t.Boolean()),
  canDeleteTag: t.Optional(t.Boolean()),
  canManageIntegrations: t.Optional(t.Boolean()),
  canManageMembers: t.Optional(t.Boolean()),
  canManageProductPreferences: t.Optional(t.Boolean()),
  canManageWebhook: t.Optional(t.Boolean()),
  canRotateSdkKey: t.Optional(t.Boolean()),
  canTagSetting: t.Optional(t.Boolean()),
  canUseExportImport: t.Optional(t.Boolean()),
  canViewProductAuditLog: t.Optional(t.Boolean()),
  canViewProductStatistics: t.Optional(t.Boolean()),
  canViewSdkKey: t.Optional(t.Boolean()),
  environmentAccesses: t.Optional(t.Union([t.Array(EnvironmentAccessModelSchema), t.Null()])),
  name: t.Optional(t.Union([t.String(), t.Null()])),
  newEnvironmentAccessType: t.Optional(EnvironmentAccessTypeSchema),
  permissionGroupId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ProductModelHaljsonSchema = t.Object({
  _embedded: t.Optional(
    t.Object({
      organization: t.Optional(
        t.Object({
          _links: t.Optional(
            t.Object({ members: t.Optional(t.String()), products: t.Optional(t.String()) }),
          ),
          name: t.Optional(t.Union([t.String(), t.Null()])),
          organizationId: t.Optional(t.String({ format: 'uuid' })),
        }),
      ),
    }),
  ),
  _links: t.Optional(
    t.Object({
      configs: t.Optional(t.String()),
      environments: t.Optional(t.String()),
      members: t.Optional(t.String()),
      'permission-groups': t.Optional(t.String()),
      segments: t.Optional(t.String()),
      self: t.Optional(t.String()),
      tags: t.Optional(t.String()),
    }),
  ),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  name: t.Optional(t.Union([t.String(), t.Null()])),
  order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  productId: t.Optional(t.String({ format: 'uuid' })),
  reasonRequired: t.Optional(t.Boolean()),
})

export const SdkKeysModelSchema = t.Object(
  {
    primary: t.Optional(t.Union([t.String(), t.Null()])),
    secondary: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const SegmentListModelSchema = t.Object(
  {
    createdAt: t.Optional(t.Date()),
    creatorEmail: t.Optional(t.Union([t.String(), t.Null()])),
    creatorFullName: t.Optional(t.Union([t.String(), t.Null()])),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    lastUpdaterEmail: t.Optional(t.Union([t.String(), t.Null()])),
    lastUpdaterFullName: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    product: t.Optional(ProductModelSchema),
    segmentId: t.Optional(t.String({ format: 'uuid' })),
    updatedAt: t.Optional(t.Date()),
    usage: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const SegmentListModelHaljsonSchema = t.Object({
  _embedded: t.Optional(
    t.Object({
      product: t.Optional(
        t.Object({
          _embedded: t.Optional(
            t.Object({
              organization: t.Optional(
                t.Object({
                  _links: t.Optional(
                    t.Object({ members: t.Optional(t.String()), products: t.Optional(t.String()) }),
                  ),
                  name: t.Optional(t.Union([t.String(), t.Null()])),
                  organizationId: t.Optional(t.String({ format: 'uuid' })),
                }),
              ),
            }),
          ),
          _links: t.Optional(
            t.Object({
              configs: t.Optional(t.String()),
              environments: t.Optional(t.String()),
              members: t.Optional(t.String()),
              'permission-groups': t.Optional(t.String()),
              segments: t.Optional(t.String()),
              self: t.Optional(t.String()),
              tags: t.Optional(t.String()),
            }),
          ),
          description: t.Optional(t.Union([t.String(), t.Null()])),
          name: t.Optional(t.Union([t.String(), t.Null()])),
          order: t.Optional(
            t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          ),
          productId: t.Optional(t.String({ format: 'uuid' })),
          reasonRequired: t.Optional(t.Boolean()),
        }),
      ),
    }),
  ),
  _links: t.Optional(t.Object({ self: t.Optional(t.String()) })),
  createdAt: t.Optional(t.Date()),
  creatorEmail: t.Optional(t.Union([t.String(), t.Null()])),
  creatorFullName: t.Optional(t.Union([t.String(), t.Null()])),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  lastUpdaterEmail: t.Optional(t.Union([t.String(), t.Null()])),
  lastUpdaterFullName: t.Optional(t.Union([t.String(), t.Null()])),
  name: t.Optional(t.Union([t.String(), t.Null()])),
  segmentId: t.Optional(t.String({ format: 'uuid' })),
  updatedAt: t.Optional(t.Date()),
  usage: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const SegmentModelSchema = t.Object(
  {
    comparator: t.Optional(RolloutRuleComparatorSchema),
    comparisonAttribute: t.Optional(t.Union([t.String(), t.Null()])),
    comparisonValue: t.Optional(t.Union([t.String(), t.Null()])),
    createdAt: t.Optional(t.Date()),
    creatorEmail: t.Optional(t.Union([t.String(), t.Null()])),
    creatorFullName: t.Optional(t.Union([t.String(), t.Null()])),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    lastUpdaterEmail: t.Optional(t.Union([t.String(), t.Null()])),
    lastUpdaterFullName: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    product: t.Optional(ProductModelSchema),
    segmentId: t.Optional(t.String({ format: 'uuid' })),
    updatedAt: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const SegmentModelHaljsonSchema = t.Object({
  _embedded: t.Optional(
    t.Object({
      product: t.Optional(
        t.Object({
          _embedded: t.Optional(
            t.Object({
              organization: t.Optional(
                t.Object({
                  _links: t.Optional(
                    t.Object({ members: t.Optional(t.String()), products: t.Optional(t.String()) }),
                  ),
                  name: t.Optional(t.Union([t.String(), t.Null()])),
                  organizationId: t.Optional(t.String({ format: 'uuid' })),
                }),
              ),
            }),
          ),
          _links: t.Optional(
            t.Object({
              configs: t.Optional(t.String()),
              environments: t.Optional(t.String()),
              members: t.Optional(t.String()),
              'permission-groups': t.Optional(t.String()),
              segments: t.Optional(t.String()),
              self: t.Optional(t.String()),
              tags: t.Optional(t.String()),
            }),
          ),
          description: t.Optional(t.Union([t.String(), t.Null()])),
          name: t.Optional(t.Union([t.String(), t.Null()])),
          order: t.Optional(
            t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          ),
          productId: t.Optional(t.String({ format: 'uuid' })),
          reasonRequired: t.Optional(t.Boolean()),
        }),
      ),
    }),
  ),
  _links: t.Optional(t.Object({ self: t.Optional(t.String()) })),
  comparator: t.Optional(RolloutRuleComparatorSchema),
  comparisonAttribute: t.Optional(t.Union([t.String(), t.Null()])),
  comparisonValue: t.Optional(t.Union([t.String(), t.Null()])),
  createdAt: t.Optional(t.Date()),
  creatorEmail: t.Optional(t.Union([t.String(), t.Null()])),
  creatorFullName: t.Optional(t.Union([t.String(), t.Null()])),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  lastUpdaterEmail: t.Optional(t.Union([t.String(), t.Null()])),
  lastUpdaterFullName: t.Optional(t.Union([t.String(), t.Null()])),
  name: t.Optional(t.Union([t.String(), t.Null()])),
  segmentId: t.Optional(t.String({ format: 'uuid' })),
  updatedAt: t.Optional(t.Date()),
})

export const TagModelSchema = t.Object(
  {
    color: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    product: t.Optional(ProductModelSchema),
    tagId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const SettingModelSchema = t.Object(
  {
    configId: t.Optional(t.String({ format: 'uuid' })),
    configName: t.Optional(t.Union([t.String(), t.Null()])),
    hint: t.Optional(t.Union([t.String(), t.Null()])),
    key: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    settingId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    settingType: t.Optional(SettingTypeSchema),
    tags: t.Optional(t.Union([t.Array(TagModelSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const SettingModelHaljsonSchema = t.Object({
  _embedded: t.Optional(
    t.Object({
      tags: t.Optional(
        t.Array(
          t.Object({
            _embedded: t.Optional(
              t.Object({
                product: t.Optional(
                  t.Object({
                    _embedded: t.Optional(
                      t.Object({
                        organization: t.Optional(
                          t.Object({
                            _links: t.Optional(
                              t.Object({
                                members: t.Optional(t.String()),
                                products: t.Optional(t.String()),
                              }),
                            ),
                            name: t.Optional(t.Union([t.String(), t.Null()])),
                            organizationId: t.Optional(t.String({ format: 'uuid' })),
                          }),
                        ),
                      }),
                    ),
                    _links: t.Optional(
                      t.Object({
                        configs: t.Optional(t.String()),
                        environments: t.Optional(t.String()),
                        members: t.Optional(t.String()),
                        'permission-groups': t.Optional(t.String()),
                        segments: t.Optional(t.String()),
                        self: t.Optional(t.String()),
                        tags: t.Optional(t.String()),
                      }),
                    ),
                    description: t.Optional(t.Union([t.String(), t.Null()])),
                    name: t.Optional(t.Union([t.String(), t.Null()])),
                    order: t.Optional(
                      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
                    ),
                    productId: t.Optional(t.String({ format: 'uuid' })),
                    reasonRequired: t.Optional(t.Boolean()),
                  }),
                ),
              }),
            ),
            _links: t.Optional(t.Object({ self: t.Optional(t.String()) })),
            color: t.Optional(t.Union([t.String(), t.Null()])),
            name: t.Optional(t.Union([t.String(), t.Null()])),
            tagId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
          }),
        ),
      ),
    }),
  ),
  _links: t.Optional(t.Object({ self: t.Optional(t.String()) })),
  configId: t.Optional(t.String({ format: 'uuid' })),
  configName: t.Optional(t.Union([t.String(), t.Null()])),
  hint: t.Optional(t.Union([t.String(), t.Null()])),
  key: t.Optional(t.Union([t.String(), t.Null()])),
  name: t.Optional(t.Union([t.String(), t.Null()])),
  order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  settingId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  settingType: t.Optional(SettingTypeSchema),
})

export const SettingValueModelSchema = t.Object(
  {
    config: t.Optional(ConfigModelSchema),
    environment: t.Optional(EnvironmentModelSchema),
    integrationLinks: t.Optional(t.Union([t.Array(IntegrationLinkModelSchema), t.Null()])),
    lastUpdaterUserEmail: t.Optional(t.Union([t.String(), t.Null()])),
    lastUpdaterUserFullName: t.Optional(t.Union([t.String(), t.Null()])),
    readOnly: t.Optional(t.Boolean()),
    rolloutPercentageItems: t.Optional(
      t.Union([
        t.Array(RolloutPercentageItemModelSchema, {
          description: 'The percentage rule collection.',
        }),
        t.Null(),
      ]),
    ),
    rolloutRules: t.Optional(
      t.Union([
        t.Array(RolloutRuleModelSchema, { description: 'The targeting rule collection.' }),
        t.Null(),
      ]),
    ),
    setting: t.Optional(SettingDataModelSchema),
    settingTags: t.Optional(t.Union([t.Array(SettingTagModelSchema), t.Null()])),
    updatedAt: t.Optional(t.Union([t.Date(), t.Null()])),
    value: t.Optional(t.Unknown()),
  },
  { additionalProperties: false },
)

export const SettingValueModelHaljsonSchema = t.Object({
  _embedded: t.Optional(
    t.Object({
      config: t.Optional(
        t.Object({
          _embedded: t.Optional(
            t.Object({
              product: t.Optional(
                t.Object({
                  _embedded: t.Optional(
                    t.Object({
                      organization: t.Optional(
                        t.Object({
                          _links: t.Optional(
                            t.Object({
                              members: t.Optional(t.String()),
                              products: t.Optional(t.String()),
                            }),
                          ),
                          name: t.Optional(t.Union([t.String(), t.Null()])),
                          organizationId: t.Optional(t.String({ format: 'uuid' })),
                        }),
                      ),
                    }),
                  ),
                  _links: t.Optional(
                    t.Object({
                      configs: t.Optional(t.String()),
                      environments: t.Optional(t.String()),
                      members: t.Optional(t.String()),
                      'permission-groups': t.Optional(t.String()),
                      segments: t.Optional(t.String()),
                      self: t.Optional(t.String()),
                      tags: t.Optional(t.String()),
                    }),
                  ),
                  description: t.Optional(t.Union([t.String(), t.Null()])),
                  name: t.Optional(t.Union([t.String(), t.Null()])),
                  order: t.Optional(
                    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
                  ),
                  productId: t.Optional(t.String({ format: 'uuid' })),
                  reasonRequired: t.Optional(t.Boolean()),
                }),
              ),
            }),
          ),
          _links: t.Optional(
            t.Object({ self: t.Optional(t.String()), settings: t.Optional(t.String()) }),
          ),
          configId: t.Optional(t.String({ format: 'uuid' })),
          description: t.Optional(t.Union([t.String(), t.Null()])),
          name: t.Optional(t.Union([t.String(), t.Null()])),
          order: t.Optional(
            t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          ),
        }),
      ),
      environment: t.Optional(
        t.Object({
          _embedded: t.Optional(
            t.Object({
              product: t.Optional(
                t.Object({
                  _embedded: t.Optional(
                    t.Object({
                      organization: t.Optional(
                        t.Object({
                          _links: t.Optional(
                            t.Object({
                              members: t.Optional(t.String()),
                              products: t.Optional(t.String()),
                            }),
                          ),
                          name: t.Optional(t.Union([t.String(), t.Null()])),
                          organizationId: t.Optional(t.String({ format: 'uuid' })),
                        }),
                      ),
                    }),
                  ),
                  _links: t.Optional(
                    t.Object({
                      configs: t.Optional(t.String()),
                      environments: t.Optional(t.String()),
                      members: t.Optional(t.String()),
                      'permission-groups': t.Optional(t.String()),
                      segments: t.Optional(t.String()),
                      self: t.Optional(t.String()),
                      tags: t.Optional(t.String()),
                    }),
                  ),
                  description: t.Optional(t.Union([t.String(), t.Null()])),
                  name: t.Optional(t.Union([t.String(), t.Null()])),
                  order: t.Optional(
                    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
                  ),
                  productId: t.Optional(t.String({ format: 'uuid' })),
                  reasonRequired: t.Optional(t.Boolean()),
                }),
              ),
            }),
          ),
          _links: t.Optional(t.Object({ self: t.Optional(t.String()) })),
          color: t.Optional(t.Union([t.String(), t.Null()])),
          description: t.Optional(t.Union([t.String(), t.Null()])),
          environmentId: t.Optional(t.String({ format: 'uuid' })),
          name: t.Optional(t.Union([t.String(), t.Null()])),
          order: t.Optional(
            t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          ),
          reasonRequired: t.Optional(t.Boolean()),
        }),
      ),
      integrationLinks: t.Optional(
        t.Array(
          t.Object(
            {
              description: t.Optional(t.Union([t.String(), t.Null()])),
              integrationLinkType: t.Optional(IntegrationLinkTypeSchema),
              key: t.Optional(t.Union([t.String(), t.Null()])),
              url: t.Optional(t.Union([t.String(), t.Null()])),
            },
            { additionalProperties: false },
          ),
        ),
      ),
      setting: t.Optional(
        t.Object(
          {
            createdAt: t.Optional(t.Union([t.Date(), t.Null()])),
            creatorEmail: t.Optional(t.Union([t.String(), t.Null()])),
            creatorFullName: t.Optional(t.Union([t.String(), t.Null()])),
            hint: t.Optional(t.Union([t.String(), t.Null()])),
            isWatching: t.Optional(t.Boolean()),
            key: t.Optional(t.Union([t.String(), t.Null()])),
            name: t.Optional(t.Union([t.String(), t.Null()])),
            order: t.Optional(
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
            ),
            settingId: t.Optional(
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
            ),
            settingType: t.Optional(SettingTypeSchema),
          },
          { additionalProperties: false },
        ),
      ),
      settingTags: t.Optional(
        t.Array(
          t.Object(
            {
              color: t.Optional(t.Union([t.String(), t.Null()])),
              name: t.Optional(t.Union([t.String(), t.Null()])),
              settingTagId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
              tagId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
            },
            { additionalProperties: false },
          ),
        ),
      ),
    }),
  ),
  _links: t.Optional(t.Object({ self: t.Optional(t.String()) })),
  lastUpdaterUserEmail: t.Optional(t.Union([t.String(), t.Null()])),
  lastUpdaterUserFullName: t.Optional(t.Union([t.String(), t.Null()])),
  readOnly: t.Optional(t.Boolean()),
  rolloutPercentageItems: t.Optional(
    t.Union([
      t.Array(RolloutPercentageItemModelSchema, { description: 'The percentage rule collection.' }),
      t.Null(),
    ]),
  ),
  rolloutRules: t.Optional(
    t.Union([
      t.Array(RolloutRuleModelSchema, { description: 'The targeting rule collection.' }),
      t.Null(),
    ]),
  ),
  updatedAt: t.Optional(t.Union([t.Date(), t.Null()])),
  value: t.Optional(t.Unknown()),
})

export const TagModelHaljsonSchema = t.Object({
  _embedded: t.Optional(
    t.Object({
      product: t.Optional(
        t.Object({
          _embedded: t.Optional(
            t.Object({
              organization: t.Optional(
                t.Object({
                  _links: t.Optional(
                    t.Object({ members: t.Optional(t.String()), products: t.Optional(t.String()) }),
                  ),
                  name: t.Optional(t.Union([t.String(), t.Null()])),
                  organizationId: t.Optional(t.String({ format: 'uuid' })),
                }),
              ),
            }),
          ),
          _links: t.Optional(
            t.Object({
              configs: t.Optional(t.String()),
              environments: t.Optional(t.String()),
              members: t.Optional(t.String()),
              'permission-groups': t.Optional(t.String()),
              segments: t.Optional(t.String()),
              self: t.Optional(t.String()),
              tags: t.Optional(t.String()),
            }),
          ),
          description: t.Optional(t.Union([t.String(), t.Null()])),
          name: t.Optional(t.Union([t.String(), t.Null()])),
          order: t.Optional(
            t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          ),
          productId: t.Optional(t.String({ format: 'uuid' })),
          reasonRequired: t.Optional(t.Boolean()),
        }),
      ),
    }),
  ),
  _links: t.Optional(t.Object({ self: t.Optional(t.String()) })),
  color: t.Optional(t.Union([t.String(), t.Null()])),
  name: t.Optional(t.Union([t.String(), t.Null()])),
  tagId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const UpdateConfigRequestSchema = t.Object(
  {
    description: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 1000 }), t.Null()])),
    name: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 255 }), t.Null()])),
  },
  { additionalProperties: false },
)

export const UpdateEnvironmentModelSchema = t.Object(
  {
    color: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 255 }), t.Null()])),
    description: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 1000 }), t.Null()])),
    name: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 255 }), t.Null()])),
  },
  { additionalProperties: false },
)

export const UpdatePermissionGroupRequestSchema = t.Object(
  {
    accessType: t.Optional(AccessTypeSchema),
    canCreateOrUpdateConfig: t.Optional(t.Union([t.Boolean(), t.Null()])),
    canCreateOrUpdateEnvironment: t.Optional(t.Union([t.Boolean(), t.Null()])),
    canCreateOrUpdateSegments: t.Optional(t.Union([t.Boolean(), t.Null()])),
    canCreateOrUpdateSetting: t.Optional(t.Union([t.Boolean(), t.Null()])),
    canCreateOrUpdateTag: t.Optional(t.Union([t.Boolean(), t.Null()])),
    canDeleteConfig: t.Optional(t.Union([t.Boolean(), t.Null()])),
    canDeleteEnvironment: t.Optional(t.Union([t.Boolean(), t.Null()])),
    canDeleteSegments: t.Optional(t.Union([t.Boolean(), t.Null()])),
    canDeleteSetting: t.Optional(t.Union([t.Boolean(), t.Null()])),
    canDeleteTag: t.Optional(t.Union([t.Boolean(), t.Null()])),
    canManageIntegrations: t.Optional(t.Union([t.Boolean(), t.Null()])),
    canManageMembers: t.Optional(t.Union([t.Boolean(), t.Null()])),
    canManageProductPreferences: t.Optional(t.Union([t.Boolean(), t.Null()])),
    canManageWebhook: t.Optional(t.Union([t.Boolean(), t.Null()])),
    canRotateSdkKey: t.Optional(t.Union([t.Boolean(), t.Null()])),
    canTagSetting: t.Optional(t.Union([t.Boolean(), t.Null()])),
    canUseExportImport: t.Optional(t.Union([t.Boolean(), t.Null()])),
    canViewProductAuditLog: t.Optional(t.Union([t.Boolean(), t.Null()])),
    canViewProductStatistics: t.Optional(t.Union([t.Boolean(), t.Null()])),
    canViewSdkKey: t.Optional(t.Union([t.Boolean(), t.Null()])),
    environmentAccesses: t.Optional(
      t.Union([t.Array(CreateOrUpdateEnvironmentAccessModelSchema), t.Null()]),
    ),
    name: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 255 }), t.Null()])),
    newEnvironmentAccessType: t.Optional(EnvironmentAccessTypeSchema),
  },
  { additionalProperties: false },
)

export const UpdateProductRequestSchema = t.Object(
  {
    description: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 1000 }), t.Null()])),
    name: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 1000 }), t.Null()])),
  },
  { additionalProperties: false },
)

export const UpdateSegmentModelSchema = t.Object(
  {
    comparator: t.Optional(RolloutRuleComparatorSchema),
    comparisonAttribute: t.Optional(
      t.Union([t.String({ minLength: 0, maxLength: 1000 }), t.Null()]),
    ),
    comparisonValue: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 65535 }), t.Null()])),
    description: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 1000 }), t.Null()])),
    name: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 255 }), t.Null()])),
  },
  { additionalProperties: false },
)

export const UpdateSettingValueModelSchema = t.Object(
  {
    rolloutPercentageItems: t.Optional(
      t.Union([
        t.Array(RolloutPercentageItemModelSchema, {
          description: 'The percentage rule collection.',
        }),
        t.Null(),
      ]),
    ),
    rolloutRules: t.Optional(
      t.Union([
        t.Array(RolloutRuleModelSchema, { description: 'The targeting rule collection.' }),
        t.Null(),
      ]),
    ),
    value: t.Optional(t.Unknown()),
  },
  { additionalProperties: false },
)

export const UpdateTagModelSchema = t.Object(
  {
    color: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 255 }), t.Null()])),
    name: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 255 }), t.Null()])),
  },
  { additionalProperties: false },
)

export const UserModelSchema = t.Object(
  {
    email: t.Optional(t.Union([t.String(), t.Null()])),
    fullName: t.Optional(t.Union([t.String(), t.Null()])),
    userId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)
