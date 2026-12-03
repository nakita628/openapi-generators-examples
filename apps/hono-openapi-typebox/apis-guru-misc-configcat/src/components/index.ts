import { Type, type Static } from 'typebox'

export const AccessTypeSchema = Type.Union(
  [Type.Literal('readOnly'), Type.Literal('full'), Type.Literal('custom')],
  { ref: 'AccessType' },
)

export type AccessType = Static<typeof AccessTypeSchema>

export const AddOrUpdateIntegrationLinkModelSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String({ maxLength: 1000 }), Type.Null()])),
    url: Type.Optional(Type.Union([Type.String({ maxLength: 1000 }), Type.Null()])),
  },
  { ref: 'AddOrUpdateIntegrationLinkModel', additionalProperties: false },
)

export type AddOrUpdateIntegrationLinkModel = Static<typeof AddOrUpdateIntegrationLinkModelSchema>

export const AddOrUpdateJiraIntegrationLinkModelSchema = Type.Object(
  {
    clientKey: Type.String({ minLength: 0, maxLength: 255 }),
    description: Type.Optional(
      Type.Union([Type.String({ minLength: 0, maxLength: 1000 }), Type.Null()]),
    ),
    jiraJwtToken: Type.String({ minLength: 0, maxLength: 15000 }),
    url: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 1000 }), Type.Null()])),
  },
  { ref: 'AddOrUpdateJiraIntegrationLinkModel', additionalProperties: false },
)

export type AddOrUpdateJiraIntegrationLinkModel = Static<
  typeof AddOrUpdateJiraIntegrationLinkModelSchema
>

export const AddUserToGroupRequestSchema = Type.Object(
  { permissionGroupIds: Type.Array(Type.Integer()) },
  { ref: 'AddUserToGroupRequest', additionalProperties: false },
)

export type AddUserToGroupRequest = Static<typeof AddUserToGroupRequestSchema>

export const AuditLogTypeSchema = Type.Union(
  [
    Type.Literal('productCreated'),
    Type.Literal('productChanged'),
    Type.Literal('productOwnershipTransferred'),
    Type.Literal('productDeleted'),
    Type.Literal('productsReordered'),
    Type.Literal('teamMemberInvited'),
    Type.Literal('teamMemberInvitationRevoked'),
    Type.Literal('teamMemberJoined'),
    Type.Literal('teamMemberPermissionGroupChanged'),
    Type.Literal('teamMemberRemoved'),
    Type.Literal('teamMemberLeft'),
    Type.Literal('teamMemberInvitationChanged'),
    Type.Literal('teamMemberInvitationResent'),
    Type.Literal('teamMemberInvitationRejected'),
    Type.Literal('configCreated'),
    Type.Literal('configChanged'),
    Type.Literal('configDeleted'),
    Type.Literal('configsReordered'),
    Type.Literal('environmentCreated'),
    Type.Literal('environmentChanged'),
    Type.Literal('environmentDeleted'),
    Type.Literal('environmentsReordered'),
    Type.Literal('settingCreated'),
    Type.Literal('settingChanged'),
    Type.Literal('settingDeleted'),
    Type.Literal('settingsReordered'),
    Type.Literal('settingValueChanged'),
    Type.Literal('webHookCreated'),
    Type.Literal('webHookChanged'),
    Type.Literal('webHookDeleted'),
    Type.Literal('subscriptionChanged'),
    Type.Literal('permissionGroupCreated'),
    Type.Literal('permissionGroupChanged'),
    Type.Literal('permissionGroupDeleted'),
    Type.Literal('permissionGroupDefault'),
    Type.Literal('apiKeyAdded'),
    Type.Literal('apiKeyRemoved'),
    Type.Literal('integrationAdded'),
    Type.Literal('integrationChanged'),
    Type.Literal('integrationRemoved'),
    Type.Literal('apiKeyConnected'),
    Type.Literal('integrationLinkAdded'),
    Type.Literal('integrationLinkRemoved'),
    Type.Literal('organizationAdded'),
    Type.Literal('organizationRemoved'),
    Type.Literal('organizationChanged'),
    Type.Literal('organizationSubscriptionTypeChanged'),
    Type.Literal('organizationAdminChanged'),
    Type.Literal('organizationAdminLeft'),
    Type.Literal('organizationAdminDisabled2FA'),
    Type.Literal('tagAdded'),
    Type.Literal('tagChanged'),
    Type.Literal('tagRemoved'),
    Type.Literal('settingTagAdded'),
    Type.Literal('settingTagRemoved'),
    Type.Literal('publicApiAccessTokenAdded'),
    Type.Literal('publicApiAccessTokenRemoved'),
    Type.Literal('domainAdded'),
    Type.Literal('domainVerified'),
    Type.Literal('domainRemoved'),
    Type.Literal('domainSamlConfigured'),
    Type.Literal('domainSamlDeleted'),
    Type.Literal('autoProvisioningConfigurationChanged'),
    Type.Literal('organizationMemberJoined'),
    Type.Literal('organizationMemberProductJoinRequested'),
    Type.Literal('organizationMemberProductJoinRequestRejected'),
    Type.Literal('organizationMemberProductJoinRequestApproved'),
    Type.Literal('codeReferencesUploaded'),
    Type.Literal('codeReferenceDeleted'),
    Type.Literal('codeReferenceStaleBranchDeleted'),
    Type.Literal('segmentCreated'),
    Type.Literal('segmentChanged'),
    Type.Literal('segmentDeleted'),
    Type.Literal('webhookSigningKeyDeleted'),
    Type.Literal('webhookSigningKeyCreated'),
  ],
  { ref: 'AuditLogType' },
)

export type AuditLogType = Static<typeof AuditLogTypeSchema>

export const AuditLogItemModelSchema = Type.Object(
  {
    actionTarget: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    auditLogDateTime: Type.Optional(Type.String({ format: 'date-time' })),
    auditLogId: Type.Optional(Type.Integer()),
    auditLogType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    auditLogTypeEnum: Type.Optional(AuditLogTypeSchema),
    details: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    userEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    userName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    where: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    why: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AuditLogItemModel', additionalProperties: false },
)

export type AuditLogItemModel = Static<typeof AuditLogItemModelSchema>

export const ReferenceLineSchema = Type.Object(
  {
    lineNumber: Type.Integer({ description: 'The line number of the reference line.' }),
    lineText: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 0,
          maxLength: 1000,
          description: 'The content of the reference line.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ReferenceLine', additionalProperties: false },
)

export type ReferenceLine = Static<typeof ReferenceLineSchema>

export const ReferenceLinesSchema = Type.Object(
  {
    file: Type.String({
      minLength: 0,
      maxLength: 255,
      description:
        "The file's name in where the code reference has been found. (Appears on the ConfigCat Dashboard)",
    }),
    fileUrl: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 0,
          maxLength: 1000,
          description: "The file's url. (Used to point to the file on the repository's website)",
        }),
        Type.Null(),
      ]),
    ),
    postLines: Type.Optional(
      Type.Union([
        Type.Array(ReferenceLineSchema, {
          description: 'The lines after the actual reference line.',
        }),
        Type.Null(),
      ]),
    ),
    preLines: Type.Optional(
      Type.Union([
        Type.Array(ReferenceLineSchema, {
          description: 'The lines before the actual reference line.',
        }),
        Type.Null(),
      ]),
    ),
    referenceLine: ReferenceLineSchema,
  },
  { ref: 'ReferenceLines', additionalProperties: false },
)

export type ReferenceLines = Static<typeof ReferenceLinesSchema>

export const FlagReferenceSchema = Type.Object(
  {
    references: Type.Array(ReferenceLinesSchema, {
      description: 'The actual references to the given Feature Flag or Setting.',
    }),
    settingId: Type.Integer({
      description: 'The identifier of the Feature Flag or Setting the code reference belongs to.',
    }),
  },
  { ref: 'FlagReference', additionalProperties: false },
)

export type FlagReference = Static<typeof FlagReferenceSchema>

export const CodeReferenceRequestSchema = Type.Object(
  {
    activeBranches: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'The currently active branches of the repository. Each previously uploaded report that belongs to a non-reported active branch is being deleted.',
        }),
        Type.Null(),
      ]),
    ),
    branch: Type.String({
      minLength: 0,
      maxLength: 255,
      description:
        'The source control branch on where the scan was performed. (Source of the branch selector on the ConfigCat Dashboard)',
    }),
    commitHash: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 0,
          maxLength: 255,
          description: "The related commit's hash. (Appears on the ConfigCat Dashboard)",
        }),
        Type.Null(),
      ]),
    ),
    commitUrl: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 0,
          maxLength: 1000,
          description: "The related commit's URL. (Appears on the ConfigCat Dashboard)",
        }),
        Type.Null(),
      ]),
    ),
    configId: Type.String({
      format: 'uuid',
      description: "The Config's identifier the scanning was performed against.",
    }),
    flagReferences: Type.Optional(
      Type.Union([
        Type.Array(FlagReferenceSchema, { description: 'The actual code reference collection.' }),
        Type.Null(),
      ]),
    ),
    repository: Type.String({
      minLength: 0,
      maxLength: 255,
      description:
        'The source control repository that contains the scanned code. (Source of the repository selector on the ConfigCat Dashboard)',
    }),
    uploader: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 0,
          maxLength: 255,
          description: "The scanning tool's name. (Appears on the ConfigCat Dashboard)",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CodeReferenceRequest', additionalProperties: false },
)

export type CodeReferenceRequest = Static<typeof CodeReferenceRequestSchema>

export const OrganizationModelSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    organizationId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'OrganizationModel', additionalProperties: false },
)

export type OrganizationModel = Static<typeof OrganizationModelSchema>

export const ProductModelSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    order: Type.Optional(Type.Integer()),
    organization: Type.Optional(OrganizationModelSchema),
    productId: Type.Optional(Type.String({ format: 'uuid' })),
    reasonRequired: Type.Optional(Type.Boolean()),
  },
  { ref: 'ProductModel', additionalProperties: false },
)

export type ProductModel = Static<typeof ProductModelSchema>

export const ConfigModelSchema = Type.Object(
  {
    configId: Type.Optional(Type.String({ format: 'uuid' })),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    order: Type.Optional(Type.Integer()),
    product: Type.Optional(ProductModelSchema),
  },
  { ref: 'ConfigModel', additionalProperties: false },
)

export type ConfigModel = Static<typeof ConfigModelSchema>

export const ConfigModelHaljsonSchema = Type.Object(
  {
    _embedded: Type.Optional(
      Type.Object({
        product: Type.Optional(
          Type.Object({
            _embedded: Type.Optional(
              Type.Object({
                organization: Type.Optional(
                  Type.Object({
                    _links: Type.Optional(
                      Type.Object({
                        members: Type.Optional(Type.String()),
                        products: Type.Optional(Type.String()),
                      }),
                    ),
                    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    organizationId: Type.Optional(Type.String({ format: 'uuid' })),
                  }),
                ),
              }),
            ),
            _links: Type.Optional(
              Type.Object({
                configs: Type.Optional(Type.String()),
                environments: Type.Optional(Type.String()),
                members: Type.Optional(Type.String()),
                'permission-groups': Type.Optional(Type.String()),
                segments: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
                tags: Type.Optional(Type.String()),
              }),
            ),
            description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            order: Type.Optional(Type.Integer()),
            productId: Type.Optional(Type.String({ format: 'uuid' })),
            reasonRequired: Type.Optional(Type.Boolean()),
          }),
        ),
      }),
    ),
    _links: Type.Optional(
      Type.Object({ self: Type.Optional(Type.String()), settings: Type.Optional(Type.String()) }),
    ),
    configId: Type.Optional(Type.String({ format: 'uuid' })),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    order: Type.Optional(Type.Integer()),
  },
  { ref: 'ConfigModel-haljson' },
)

export type ConfigModelHaljson = Static<typeof ConfigModelHaljsonSchema>

export const IntegrationLinkTypeSchema = Type.Union(
  [Type.Literal('trello'), Type.Literal('jira'), Type.Literal('monday')],
  { ref: 'IntegrationLinkType' },
)

export type IntegrationLinkType = Static<typeof IntegrationLinkTypeSchema>

export const IntegrationLinkModelSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    integrationLinkType: Type.Optional(IntegrationLinkTypeSchema),
    key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'IntegrationLinkModel', additionalProperties: false },
)

export type IntegrationLinkModel = Static<typeof IntegrationLinkModelSchema>

export const RolloutPercentageItemModelSchema = Type.Object(
  {
    percentage: Type.Integer({ description: 'The percentage value for the rule.' }),
    value: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            'The value to serve when the user falls in the percentage rule. It must respect the setting type.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'RolloutPercentageItemModel', additionalProperties: false },
)

export type RolloutPercentageItemModel = Static<typeof RolloutPercentageItemModelSchema>

export const RolloutRuleComparatorSchema = Type.Union(
  [
    Type.Literal('isOneOf'),
    Type.Literal('isNotOneOf'),
    Type.Literal('contains'),
    Type.Literal('doesNotContain'),
    Type.Literal('semVerIsOneOf'),
    Type.Literal('semVerIsNotOneOf'),
    Type.Literal('semVerLess'),
    Type.Literal('semVerLessOrEquals'),
    Type.Literal('semVerGreater'),
    Type.Literal('semVerGreaterOrEquals'),
    Type.Literal('numberEquals'),
    Type.Literal('numberDoesNotEqual'),
    Type.Literal('numberLess'),
    Type.Literal('numberLessOrEquals'),
    Type.Literal('numberGreater'),
    Type.Literal('numberGreaterOrEquals'),
    Type.Literal('sensitiveIsOneOf'),
    Type.Literal('sensitiveIsNotOneOf'),
  ],
  { ref: 'RolloutRuleComparator' },
)

export type RolloutRuleComparator = Static<typeof RolloutRuleComparatorSchema>

export const SegmentComparatorSchema = Type.Union([Type.Literal('isIn'), Type.Literal('isNotIn')], {
  ref: 'SegmentComparator',
})

export type SegmentComparator = Static<typeof SegmentComparatorSchema>

export const RolloutRuleModelSchema = Type.Object(
  {
    comparator: Type.Optional(RolloutRuleComparatorSchema),
    comparisonAttribute: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 0,
          maxLength: 1000,
          description: 'The user attribute to compare.',
        }),
        Type.Null(),
      ]),
    ),
    comparisonValue: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 0,
          maxLength: 65535,
          description: 'The value to compare against.',
        }),
        Type.Null(),
      ]),
    ),
    segmentComparator: Type.Optional(SegmentComparatorSchema),
    segmentId: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'The segment to compare against.' }),
        Type.Null(),
      ]),
    ),
    value: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            'The value to serve when the comparison matches. It must respect the setting type.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'RolloutRuleModel', additionalProperties: false },
)

export type RolloutRuleModel = Static<typeof RolloutRuleModelSchema>

export const SettingTypeSchema = Type.Union(
  [Type.Literal('boolean'), Type.Literal('string'), Type.Literal('int'), Type.Literal('double')],
  { ref: 'SettingType' },
)

export type SettingType = Static<typeof SettingTypeSchema>

export const SettingDataModelSchema = Type.Object(
  {
    createdAt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    creatorEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    creatorFullName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hint: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isWatching: Type.Optional(Type.Boolean()),
    key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    order: Type.Optional(Type.Integer()),
    settingId: Type.Optional(Type.Integer()),
    settingType: Type.Optional(SettingTypeSchema),
  },
  { ref: 'SettingDataModel', additionalProperties: false },
)

export type SettingDataModel = Static<typeof SettingDataModelSchema>

export const SettingTagModelSchema = Type.Object(
  {
    color: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    settingTagId: Type.Optional(Type.Integer()),
    tagId: Type.Optional(Type.Integer()),
  },
  { ref: 'SettingTagModel', additionalProperties: false },
)

export type SettingTagModel = Static<typeof SettingTagModelSchema>

export const ConfigSettingValueModelSchema = Type.Object(
  {
    integrationLinks: Type.Optional(
      Type.Union([Type.Array(IntegrationLinkModelSchema), Type.Null()]),
    ),
    lastUpdaterUserEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastUpdaterUserFullName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    rolloutPercentageItems: Type.Optional(
      Type.Union([
        Type.Array(RolloutPercentageItemModelSchema, {
          description: 'The percentage rule collection.',
        }),
        Type.Null(),
      ]),
    ),
    rolloutRules: Type.Optional(
      Type.Union([
        Type.Array(RolloutRuleModelSchema, { description: 'The targeting rule collection.' }),
        Type.Null(),
      ]),
    ),
    setting: Type.Optional(SettingDataModelSchema),
    settingTags: Type.Optional(Type.Union([Type.Array(SettingTagModelSchema), Type.Null()])),
    updatedAt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    value: Type.Optional(
      Type.Union([
        Type.Any({ description: 'The value to serve. It must respect the setting type.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ConfigSettingValueModel', additionalProperties: false },
)

export type ConfigSettingValueModel = Static<typeof ConfigSettingValueModelSchema>

export const EnvironmentModelSchema = Type.Object(
  {
    color: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    environmentId: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    order: Type.Optional(Type.Integer()),
    product: Type.Optional(ProductModelSchema),
    reasonRequired: Type.Optional(Type.Boolean()),
  },
  { ref: 'EnvironmentModel', additionalProperties: false },
)

export type EnvironmentModel = Static<typeof EnvironmentModelSchema>

export const ConfigSettingValuesModelSchema = Type.Object(
  {
    config: Type.Optional(ConfigModelSchema),
    environment: Type.Optional(EnvironmentModelSchema),
    readOnly: Type.Optional(Type.Boolean()),
    settingValues: Type.Optional(
      Type.Union([Type.Array(ConfigSettingValueModelSchema), Type.Null()]),
    ),
  },
  { ref: 'ConfigSettingValuesModel', additionalProperties: false },
)

export type ConfigSettingValuesModel = Static<typeof ConfigSettingValuesModelSchema>

export const ConnectRequestSchema = Type.Object(
  {
    clientKey: Type.String({ minLength: 0, maxLength: 255 }),
    jiraJwtToken: Type.String({ minLength: 0, maxLength: 15000 }),
  },
  { ref: 'ConnectRequest', additionalProperties: false },
)

export type ConnectRequest = Static<typeof ConnectRequestSchema>

export const CreateConfigRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([Type.String({ minLength: 0, maxLength: 1000 }), Type.Null()]),
    ),
    name: Type.String({ minLength: 0, maxLength: 255 }),
  },
  { ref: 'CreateConfigRequest', additionalProperties: false },
)

export type CreateConfigRequest = Static<typeof CreateConfigRequestSchema>

export const CreateEnvironmentModelSchema = Type.Object(
  {
    color: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 255 }), Type.Null()])),
    description: Type.Optional(
      Type.Union([Type.String({ minLength: 0, maxLength: 1000 }), Type.Null()]),
    ),
    name: Type.String({ minLength: 0, maxLength: 255 }),
  },
  { ref: 'CreateEnvironmentModel', additionalProperties: false },
)

export type CreateEnvironmentModel = Static<typeof CreateEnvironmentModelSchema>

export const EnvironmentAccessTypeSchema = Type.Union(
  [Type.Literal('full'), Type.Literal('readOnly'), Type.Literal('none')],
  { ref: 'EnvironmentAccessType' },
)

export type EnvironmentAccessType = Static<typeof EnvironmentAccessTypeSchema>

export const CreateOrUpdateEnvironmentAccessModelSchema = Type.Object(
  {
    color: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    environmentAccessType: Type.Optional(EnvironmentAccessTypeSchema),
    environmentId: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    order: Type.Optional(Type.Integer()),
    reasonRequired: Type.Optional(Type.Boolean()),
  },
  { ref: 'CreateOrUpdateEnvironmentAccessModel', additionalProperties: false },
)

export type CreateOrUpdateEnvironmentAccessModel = Static<
  typeof CreateOrUpdateEnvironmentAccessModelSchema
>

export const CreatePermissionGroupRequestSchema = Type.Object(
  {
    accessType: Type.Optional(AccessTypeSchema),
    canCreateOrUpdateConfig: Type.Optional(Type.Boolean()),
    canCreateOrUpdateEnvironment: Type.Optional(Type.Boolean()),
    canCreateOrUpdateSegments: Type.Optional(Type.Boolean()),
    canCreateOrUpdateSetting: Type.Optional(Type.Boolean()),
    canCreateOrUpdateTag: Type.Optional(Type.Boolean()),
    canDeleteConfig: Type.Optional(Type.Boolean()),
    canDeleteEnvironment: Type.Optional(Type.Boolean()),
    canDeleteSegments: Type.Optional(Type.Boolean()),
    canDeleteSetting: Type.Optional(Type.Boolean()),
    canDeleteTag: Type.Optional(Type.Boolean()),
    canManageIntegrations: Type.Optional(Type.Boolean()),
    canManageMembers: Type.Optional(Type.Boolean()),
    canManageProductPreferences: Type.Optional(Type.Boolean()),
    canManageWebhook: Type.Optional(Type.Boolean()),
    canRotateSdkKey: Type.Optional(Type.Boolean()),
    canTagSetting: Type.Optional(Type.Boolean()),
    canUseExportImport: Type.Optional(Type.Boolean()),
    canViewProductAuditLog: Type.Optional(Type.Boolean()),
    canViewProductStatistics: Type.Optional(Type.Boolean()),
    canViewSdkKey: Type.Optional(Type.Boolean()),
    environmentAccesses: Type.Optional(
      Type.Union([Type.Array(CreateOrUpdateEnvironmentAccessModelSchema), Type.Null()]),
    ),
    name: Type.String({ minLength: 0, maxLength: 255 }),
    newEnvironmentAccessType: Type.Optional(EnvironmentAccessTypeSchema),
  },
  { ref: 'CreatePermissionGroupRequest', additionalProperties: false },
)

export type CreatePermissionGroupRequest = Static<typeof CreatePermissionGroupRequestSchema>

export const CreateProductRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([Type.String({ minLength: 0, maxLength: 1000 }), Type.Null()]),
    ),
    name: Type.String({ minLength: 0, maxLength: 1000 }),
  },
  { ref: 'CreateProductRequest', additionalProperties: false },
)

export type CreateProductRequest = Static<typeof CreateProductRequestSchema>

export const CreateSegmentModelSchema = Type.Object(
  {
    comparator: RolloutRuleComparatorSchema,
    comparisonAttribute: Type.String({ minLength: 0, maxLength: 1000 }),
    comparisonValue: Type.String({ minLength: 0, maxLength: 65535 }),
    description: Type.Optional(
      Type.Union([Type.String({ minLength: 0, maxLength: 1000 }), Type.Null()]),
    ),
    name: Type.String({ minLength: 0, maxLength: 255 }),
  },
  { ref: 'CreateSegmentModel', additionalProperties: false },
)

export type CreateSegmentModel = Static<typeof CreateSegmentModelSchema>

export const InitialValueSchema = Type.Object(
  {
    environmentId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The ID of the Environment where the initial value should be set.',
      }),
    ),
    value: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            'The initial value in the given Environment. It must respect the setting type.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'InitialValue', additionalProperties: false },
)

export type InitialValue = Static<typeof InitialValueSchema>

export const CreateSettingInitialValuesSchema = Type.Object(
  {
    hint: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 0,
          maxLength: 1000,
          description: 'A short description for the setting, shown on the Dashboard UI.',
        }),
        Type.Null(),
      ]),
    ),
    initialValues: Type.Optional(
      Type.Union([
        Type.Array(InitialValueSchema, {
          description:
            'Optional, initial values of the feature flag or setting in the given Environments.',
        }),
        Type.Null(),
      ]),
    ),
    key: Type.String({
      pattern: '^[a-zA-Z]+[a-zA-Z0-9_]*',
      minLength: 0,
      maxLength: 255,
      description: 'The key of the setting.',
    }),
    name: Type.String({
      minLength: 0,
      maxLength: 255,
      description: 'The name of the setting, shown on the Dashboard UI.',
    }),
    settingType: SettingTypeSchema,
    tags: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description: 'The IDs of the tags which are attached to the setting.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CreateSettingInitialValues', additionalProperties: false },
)

export type CreateSettingInitialValues = Static<typeof CreateSettingInitialValuesSchema>

export const CreateTagModelSchema = Type.Object(
  {
    color: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 255 }), Type.Null()])),
    name: Type.String({ minLength: 0, maxLength: 255 }),
  },
  { ref: 'CreateTagModel', additionalProperties: false },
)

export type CreateTagModel = Static<typeof CreateTagModelSchema>

export const DeleteIntegrationLinkModelSchema = Type.Object(
  { hasRemainingIntegrationLink: Type.Optional(Type.Boolean()) },
  { ref: 'DeleteIntegrationLinkModel', additionalProperties: false },
)

export type DeleteIntegrationLinkModel = Static<typeof DeleteIntegrationLinkModelSchema>

export const DeleteRepositoryReportsRequestSchema = Type.Object(
  {
    branch: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 0,
          maxLength: 255,
          description:
            "If it's set, only this branch's reports belonging to the given repository will be deleted.",
        }),
        Type.Null(),
      ]),
    ),
    configId: Type.String({
      format: 'uuid',
      description: "The Config's identifier from where the reports should be deleted.",
    }),
    repository: Type.String({
      minLength: 0,
      maxLength: 255,
      description: "The source control repository which's reports should be deleted.",
    }),
    settingId: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "If it's set, only this setting's reports belonging to the given repository will be deleted.",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'DeleteRepositoryReportsRequest', additionalProperties: false },
)

export type DeleteRepositoryReportsRequest = Static<typeof DeleteRepositoryReportsRequestSchema>

export const EnvironmentAccessModelSchema = Type.Object(
  {
    color: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    environmentAccessType: Type.Optional(EnvironmentAccessTypeSchema),
    environmentId: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    order: Type.Optional(Type.Integer()),
    reasonRequired: Type.Optional(Type.Boolean()),
  },
  { ref: 'EnvironmentAccessModel', additionalProperties: false },
)

export type EnvironmentAccessModel = Static<typeof EnvironmentAccessModelSchema>

export const EnvironmentModelHaljsonSchema = Type.Object(
  {
    _embedded: Type.Optional(
      Type.Object({
        product: Type.Optional(
          Type.Object({
            _embedded: Type.Optional(
              Type.Object({
                organization: Type.Optional(
                  Type.Object({
                    _links: Type.Optional(
                      Type.Object({
                        members: Type.Optional(Type.String()),
                        products: Type.Optional(Type.String()),
                      }),
                    ),
                    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    organizationId: Type.Optional(Type.String({ format: 'uuid' })),
                  }),
                ),
              }),
            ),
            _links: Type.Optional(
              Type.Object({
                configs: Type.Optional(Type.String()),
                environments: Type.Optional(Type.String()),
                members: Type.Optional(Type.String()),
                'permission-groups': Type.Optional(Type.String()),
                segments: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
                tags: Type.Optional(Type.String()),
              }),
            ),
            description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            order: Type.Optional(Type.Integer()),
            productId: Type.Optional(Type.String({ format: 'uuid' })),
            reasonRequired: Type.Optional(Type.Boolean()),
          }),
        ),
      }),
    ),
    _links: Type.Optional(Type.Object({ self: Type.Optional(Type.String()) })),
    color: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    environmentId: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    order: Type.Optional(Type.Integer()),
    reasonRequired: Type.Optional(Type.Boolean()),
  },
  { ref: 'EnvironmentModel-haljson' },
)

export type EnvironmentModelHaljson = Static<typeof EnvironmentModelHaljsonSchema>

export const IntegrationLinkDetailSchema = Type.Object(
  {
    config: Type.Optional(ConfigModelSchema),
    environment: Type.Optional(EnvironmentModelSchema),
    product: Type.Optional(ProductModelSchema),
    readOnly: Type.Optional(Type.Boolean()),
    setting: Type.Optional(SettingDataModelSchema),
    status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'IntegrationLinkDetail', additionalProperties: false },
)

export type IntegrationLinkDetail = Static<typeof IntegrationLinkDetailSchema>

export const IntegrationLinkDetailsModelSchema = Type.Object(
  {
    allIntegrationLinkCount: Type.Optional(Type.Integer()),
    details: Type.Optional(
      Type.Union([Type.Array(IntegrationLinkDetailSchema, { readOnly: true }), Type.Null()]),
    ),
  },
  { ref: 'IntegrationLinkDetailsModel', additionalProperties: false },
)

export type IntegrationLinkDetailsModel = Static<typeof IntegrationLinkDetailsModelSchema>

export const InviteMembersRequestSchema = Type.Object(
  { emails: Type.Array(Type.String()), permissionGroupId: Type.Integer() },
  { ref: 'InviteMembersRequest', additionalProperties: false },
)

export type InviteMembersRequest = Static<typeof InviteMembersRequestSchema>

export const JsonNodeOptionsSchema = Type.Object(
  { propertyNameCaseInsensitive: Type.Optional(Type.Boolean()) },
  { ref: 'JsonNodeOptions', additionalProperties: false },
)

export type JsonNodeOptions = Static<typeof JsonNodeOptionsSchema>

export const JsonNodeSchema = Type.Cyclic(
  {
    JsonNodeSchema: Type.Object(
      {
        options: Type.Optional(JsonNodeOptionsSchema),
        parent: Type.Optional(Type.Ref('JsonNodeSchema')),
        root: Type.Optional(Type.Ref('JsonNodeSchema')),
      },
      { additionalProperties: false },
    ),
  },
  'JsonNodeSchema',
  { ref: 'JsonNode' },
)

export type JsonNode = Static<typeof JsonNodeSchema>

export const JsonPointerKindSchema = Type.Union(
  [Type.Literal('unspecified'), Type.Literal('plain'), Type.Literal('uriEncoded')],
  { ref: 'JsonPointerKind' },
)

export type JsonPointerKind = Static<typeof JsonPointerKindSchema>

export const PointerSegmentSchema = Type.Object(
  {
    source: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    value: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
  },
  { ref: 'PointerSegment', additionalProperties: false },
)

export type PointerSegment = Static<typeof PointerSegmentSchema>

export const JsonPointerSchema = Type.Object(
  {
    isUriEncoded: Type.Optional(Type.Boolean({ readOnly: true })),
    kind: Type.Optional(JsonPointerKindSchema),
    segments: Type.Optional(
      Type.Union([Type.Array(PointerSegmentSchema, { readOnly: true }), Type.Null()]),
    ),
    source: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
  },
  { ref: 'JsonPointer', additionalProperties: false },
)

export type JsonPointer = Static<typeof JsonPointerSchema>

export const OperationTypeSchema = Type.Union(
  [
    Type.Literal('unknown'),
    Type.Literal('add'),
    Type.Literal('remove'),
    Type.Literal('replace'),
    Type.Literal('move'),
    Type.Literal('copy'),
    Type.Literal('test'),
  ],
  { ref: 'OperationType' },
)

export type OperationType = Static<typeof OperationTypeSchema>

export const PatchOperationSchema = Type.Object(
  {
    from: Type.Optional(JsonPointerSchema),
    op: Type.Optional(OperationTypeSchema),
    path: Type.Optional(JsonPointerSchema),
    value: Type.Optional(JsonNodeSchema),
  },
  { ref: 'PatchOperation', additionalProperties: false },
)

export type PatchOperation = Static<typeof PatchOperationSchema>

export const JsonPatchSchema = Type.Object(
  { operations: Type.Optional(Type.Union([Type.Array(PatchOperationSchema), Type.Null()])) },
  { ref: 'JsonPatch', additionalProperties: false },
)

export type JsonPatch = Static<typeof JsonPatchSchema>

export const MeModelSchema = Type.Object(
  {
    email: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    fullName: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
  },
  { ref: 'MeModel', additionalProperties: false },
)

export type MeModel = Static<typeof MeModelSchema>

export const MemberModelSchema = Type.Object(
  {
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fullName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    permissionGroupId: Type.Optional(Type.Integer()),
    productId: Type.Optional(Type.String({ format: 'uuid' })),
    userId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'MemberModel', additionalProperties: false },
)

export type MemberModel = Static<typeof MemberModelSchema>

export const OrganizationModelHaljsonSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Object({
        members: Type.Optional(Type.String()),
        products: Type.Optional(Type.String()),
      }),
    ),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    organizationId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'OrganizationModel-haljson' },
)

export type OrganizationModelHaljson = Static<typeof OrganizationModelHaljsonSchema>

export const PermissionGroupModelSchema = Type.Object(
  {
    accessType: Type.Optional(AccessTypeSchema),
    canCreateOrUpdateConfig: Type.Optional(Type.Boolean()),
    canCreateOrUpdateEnvironment: Type.Optional(Type.Boolean()),
    canCreateOrUpdateSegments: Type.Optional(Type.Boolean()),
    canCreateOrUpdateSetting: Type.Optional(Type.Boolean()),
    canCreateOrUpdateTag: Type.Optional(Type.Boolean()),
    canDeleteConfig: Type.Optional(Type.Boolean()),
    canDeleteEnvironment: Type.Optional(Type.Boolean()),
    canDeleteSegments: Type.Optional(Type.Boolean()),
    canDeleteSetting: Type.Optional(Type.Boolean()),
    canDeleteTag: Type.Optional(Type.Boolean()),
    canManageIntegrations: Type.Optional(Type.Boolean()),
    canManageMembers: Type.Optional(Type.Boolean()),
    canManageProductPreferences: Type.Optional(Type.Boolean()),
    canManageWebhook: Type.Optional(Type.Boolean()),
    canRotateSdkKey: Type.Optional(Type.Boolean()),
    canTagSetting: Type.Optional(Type.Boolean()),
    canUseExportImport: Type.Optional(Type.Boolean()),
    canViewProductAuditLog: Type.Optional(Type.Boolean()),
    canViewProductStatistics: Type.Optional(Type.Boolean()),
    canViewSdkKey: Type.Optional(Type.Boolean()),
    environmentAccesses: Type.Optional(
      Type.Union([Type.Array(EnvironmentAccessModelSchema), Type.Null()]),
    ),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    newEnvironmentAccessType: Type.Optional(EnvironmentAccessTypeSchema),
    permissionGroupId: Type.Optional(Type.Integer()),
    product: Type.Optional(ProductModelSchema),
  },
  { ref: 'PermissionGroupModel', additionalProperties: false },
)

export type PermissionGroupModel = Static<typeof PermissionGroupModelSchema>

export const PermissionGroupModelHaljsonSchema = Type.Object(
  {
    _embedded: Type.Optional(
      Type.Object({
        product: Type.Optional(
          Type.Object({
            _embedded: Type.Optional(
              Type.Object({
                organization: Type.Optional(
                  Type.Object({
                    _links: Type.Optional(
                      Type.Object({
                        members: Type.Optional(Type.String()),
                        products: Type.Optional(Type.String()),
                      }),
                    ),
                    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    organizationId: Type.Optional(Type.String({ format: 'uuid' })),
                  }),
                ),
              }),
            ),
            _links: Type.Optional(
              Type.Object({
                configs: Type.Optional(Type.String()),
                environments: Type.Optional(Type.String()),
                members: Type.Optional(Type.String()),
                'permission-groups': Type.Optional(Type.String()),
                segments: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
                tags: Type.Optional(Type.String()),
              }),
            ),
            description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            order: Type.Optional(Type.Integer()),
            productId: Type.Optional(Type.String({ format: 'uuid' })),
            reasonRequired: Type.Optional(Type.Boolean()),
          }),
        ),
      }),
    ),
    _links: Type.Optional(Type.Object({ self: Type.Optional(Type.String()) })),
    accessType: Type.Optional(AccessTypeSchema),
    canCreateOrUpdateConfig: Type.Optional(Type.Boolean()),
    canCreateOrUpdateEnvironment: Type.Optional(Type.Boolean()),
    canCreateOrUpdateSegments: Type.Optional(Type.Boolean()),
    canCreateOrUpdateSetting: Type.Optional(Type.Boolean()),
    canCreateOrUpdateTag: Type.Optional(Type.Boolean()),
    canDeleteConfig: Type.Optional(Type.Boolean()),
    canDeleteEnvironment: Type.Optional(Type.Boolean()),
    canDeleteSegments: Type.Optional(Type.Boolean()),
    canDeleteSetting: Type.Optional(Type.Boolean()),
    canDeleteTag: Type.Optional(Type.Boolean()),
    canManageIntegrations: Type.Optional(Type.Boolean()),
    canManageMembers: Type.Optional(Type.Boolean()),
    canManageProductPreferences: Type.Optional(Type.Boolean()),
    canManageWebhook: Type.Optional(Type.Boolean()),
    canRotateSdkKey: Type.Optional(Type.Boolean()),
    canTagSetting: Type.Optional(Type.Boolean()),
    canUseExportImport: Type.Optional(Type.Boolean()),
    canViewProductAuditLog: Type.Optional(Type.Boolean()),
    canViewProductStatistics: Type.Optional(Type.Boolean()),
    canViewSdkKey: Type.Optional(Type.Boolean()),
    environmentAccesses: Type.Optional(
      Type.Union([Type.Array(EnvironmentAccessModelSchema), Type.Null()]),
    ),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    newEnvironmentAccessType: Type.Optional(EnvironmentAccessTypeSchema),
    permissionGroupId: Type.Optional(Type.Integer()),
  },
  { ref: 'PermissionGroupModel-haljson' },
)

export type PermissionGroupModelHaljson = Static<typeof PermissionGroupModelHaljsonSchema>

export const ProductModelHaljsonSchema = Type.Object(
  {
    _embedded: Type.Optional(
      Type.Object({
        organization: Type.Optional(
          Type.Object({
            _links: Type.Optional(
              Type.Object({
                members: Type.Optional(Type.String()),
                products: Type.Optional(Type.String()),
              }),
            ),
            name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            organizationId: Type.Optional(Type.String({ format: 'uuid' })),
          }),
        ),
      }),
    ),
    _links: Type.Optional(
      Type.Object({
        configs: Type.Optional(Type.String()),
        environments: Type.Optional(Type.String()),
        members: Type.Optional(Type.String()),
        'permission-groups': Type.Optional(Type.String()),
        segments: Type.Optional(Type.String()),
        self: Type.Optional(Type.String()),
        tags: Type.Optional(Type.String()),
      }),
    ),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    order: Type.Optional(Type.Integer()),
    productId: Type.Optional(Type.String({ format: 'uuid' })),
    reasonRequired: Type.Optional(Type.Boolean()),
  },
  { ref: 'ProductModel-haljson' },
)

export type ProductModelHaljson = Static<typeof ProductModelHaljsonSchema>

export const SdkKeysModelSchema = Type.Object(
  {
    primary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    secondary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SdkKeysModel', additionalProperties: false },
)

export type SdkKeysModel = Static<typeof SdkKeysModelSchema>

export const SegmentListModelSchema = Type.Object(
  {
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    creatorEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    creatorFullName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastUpdaterEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastUpdaterFullName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    product: Type.Optional(ProductModelSchema),
    segmentId: Type.Optional(Type.String({ format: 'uuid' })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
    usage: Type.Optional(Type.Integer()),
  },
  { ref: 'SegmentListModel', additionalProperties: false },
)

export type SegmentListModel = Static<typeof SegmentListModelSchema>

export const SegmentListModelHaljsonSchema = Type.Object(
  {
    _embedded: Type.Optional(
      Type.Object({
        product: Type.Optional(
          Type.Object({
            _embedded: Type.Optional(
              Type.Object({
                organization: Type.Optional(
                  Type.Object({
                    _links: Type.Optional(
                      Type.Object({
                        members: Type.Optional(Type.String()),
                        products: Type.Optional(Type.String()),
                      }),
                    ),
                    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    organizationId: Type.Optional(Type.String({ format: 'uuid' })),
                  }),
                ),
              }),
            ),
            _links: Type.Optional(
              Type.Object({
                configs: Type.Optional(Type.String()),
                environments: Type.Optional(Type.String()),
                members: Type.Optional(Type.String()),
                'permission-groups': Type.Optional(Type.String()),
                segments: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
                tags: Type.Optional(Type.String()),
              }),
            ),
            description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            order: Type.Optional(Type.Integer()),
            productId: Type.Optional(Type.String({ format: 'uuid' })),
            reasonRequired: Type.Optional(Type.Boolean()),
          }),
        ),
      }),
    ),
    _links: Type.Optional(Type.Object({ self: Type.Optional(Type.String()) })),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    creatorEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    creatorFullName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastUpdaterEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastUpdaterFullName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    segmentId: Type.Optional(Type.String({ format: 'uuid' })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
    usage: Type.Optional(Type.Integer()),
  },
  { ref: 'SegmentListModel-haljson' },
)

export type SegmentListModelHaljson = Static<typeof SegmentListModelHaljsonSchema>

export const SegmentModelSchema = Type.Object(
  {
    comparator: Type.Optional(RolloutRuleComparatorSchema),
    comparisonAttribute: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    comparisonValue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    creatorEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    creatorFullName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastUpdaterEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastUpdaterFullName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    product: Type.Optional(ProductModelSchema),
    segmentId: Type.Optional(Type.String({ format: 'uuid' })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'SegmentModel', additionalProperties: false },
)

export type SegmentModel = Static<typeof SegmentModelSchema>

export const SegmentModelHaljsonSchema = Type.Object(
  {
    _embedded: Type.Optional(
      Type.Object({
        product: Type.Optional(
          Type.Object({
            _embedded: Type.Optional(
              Type.Object({
                organization: Type.Optional(
                  Type.Object({
                    _links: Type.Optional(
                      Type.Object({
                        members: Type.Optional(Type.String()),
                        products: Type.Optional(Type.String()),
                      }),
                    ),
                    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    organizationId: Type.Optional(Type.String({ format: 'uuid' })),
                  }),
                ),
              }),
            ),
            _links: Type.Optional(
              Type.Object({
                configs: Type.Optional(Type.String()),
                environments: Type.Optional(Type.String()),
                members: Type.Optional(Type.String()),
                'permission-groups': Type.Optional(Type.String()),
                segments: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
                tags: Type.Optional(Type.String()),
              }),
            ),
            description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            order: Type.Optional(Type.Integer()),
            productId: Type.Optional(Type.String({ format: 'uuid' })),
            reasonRequired: Type.Optional(Type.Boolean()),
          }),
        ),
      }),
    ),
    _links: Type.Optional(Type.Object({ self: Type.Optional(Type.String()) })),
    comparator: Type.Optional(RolloutRuleComparatorSchema),
    comparisonAttribute: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    comparisonValue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    creatorEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    creatorFullName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastUpdaterEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastUpdaterFullName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    segmentId: Type.Optional(Type.String({ format: 'uuid' })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'SegmentModel-haljson' },
)

export type SegmentModelHaljson = Static<typeof SegmentModelHaljsonSchema>

export const TagModelSchema = Type.Object(
  {
    color: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    product: Type.Optional(ProductModelSchema),
    tagId: Type.Optional(Type.Integer()),
  },
  { ref: 'TagModel', additionalProperties: false },
)

export type TagModel = Static<typeof TagModelSchema>

export const SettingModelSchema = Type.Object(
  {
    configId: Type.Optional(Type.String({ format: 'uuid' })),
    configName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hint: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    order: Type.Optional(Type.Integer()),
    settingId: Type.Optional(Type.Integer()),
    settingType: Type.Optional(SettingTypeSchema),
    tags: Type.Optional(Type.Union([Type.Array(TagModelSchema), Type.Null()])),
  },
  { ref: 'SettingModel', additionalProperties: false },
)

export type SettingModel = Static<typeof SettingModelSchema>

export const SettingModelHaljsonSchema = Type.Object(
  {
    _embedded: Type.Optional(
      Type.Object({
        tags: Type.Optional(
          Type.Array(
            Type.Object({
              _embedded: Type.Optional(
                Type.Object({
                  product: Type.Optional(
                    Type.Object({
                      _embedded: Type.Optional(
                        Type.Object({
                          organization: Type.Optional(
                            Type.Object({
                              _links: Type.Optional(
                                Type.Object({
                                  members: Type.Optional(Type.String()),
                                  products: Type.Optional(Type.String()),
                                }),
                              ),
                              name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              organizationId: Type.Optional(Type.String({ format: 'uuid' })),
                            }),
                          ),
                        }),
                      ),
                      _links: Type.Optional(
                        Type.Object({
                          configs: Type.Optional(Type.String()),
                          environments: Type.Optional(Type.String()),
                          members: Type.Optional(Type.String()),
                          'permission-groups': Type.Optional(Type.String()),
                          segments: Type.Optional(Type.String()),
                          self: Type.Optional(Type.String()),
                          tags: Type.Optional(Type.String()),
                        }),
                      ),
                      description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      order: Type.Optional(Type.Integer()),
                      productId: Type.Optional(Type.String({ format: 'uuid' })),
                      reasonRequired: Type.Optional(Type.Boolean()),
                    }),
                  ),
                }),
              ),
              _links: Type.Optional(Type.Object({ self: Type.Optional(Type.String()) })),
              color: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              tagId: Type.Optional(Type.Integer()),
            }),
          ),
        ),
      }),
    ),
    _links: Type.Optional(Type.Object({ self: Type.Optional(Type.String()) })),
    configId: Type.Optional(Type.String({ format: 'uuid' })),
    configName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hint: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    order: Type.Optional(Type.Integer()),
    settingId: Type.Optional(Type.Integer()),
    settingType: Type.Optional(SettingTypeSchema),
  },
  { ref: 'SettingModel-haljson' },
)

export type SettingModelHaljson = Static<typeof SettingModelHaljsonSchema>

export const SettingValueModelSchema = Type.Object(
  {
    config: Type.Optional(ConfigModelSchema),
    environment: Type.Optional(EnvironmentModelSchema),
    integrationLinks: Type.Optional(
      Type.Union([Type.Array(IntegrationLinkModelSchema), Type.Null()]),
    ),
    lastUpdaterUserEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastUpdaterUserFullName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    readOnly: Type.Optional(Type.Boolean()),
    rolloutPercentageItems: Type.Optional(
      Type.Union([
        Type.Array(RolloutPercentageItemModelSchema, {
          description: 'The percentage rule collection.',
        }),
        Type.Null(),
      ]),
    ),
    rolloutRules: Type.Optional(
      Type.Union([
        Type.Array(RolloutRuleModelSchema, { description: 'The targeting rule collection.' }),
        Type.Null(),
      ]),
    ),
    setting: Type.Optional(SettingDataModelSchema),
    settingTags: Type.Optional(Type.Union([Type.Array(SettingTagModelSchema), Type.Null()])),
    updatedAt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    value: Type.Optional(
      Type.Union([
        Type.Any({ description: 'The value to serve. It must respect the setting type.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SettingValueModel', additionalProperties: false },
)

export type SettingValueModel = Static<typeof SettingValueModelSchema>

export const SettingValueModelHaljsonSchema = Type.Object(
  {
    _embedded: Type.Optional(
      Type.Object({
        config: Type.Optional(
          Type.Object({
            _embedded: Type.Optional(
              Type.Object({
                product: Type.Optional(
                  Type.Object({
                    _embedded: Type.Optional(
                      Type.Object({
                        organization: Type.Optional(
                          Type.Object({
                            _links: Type.Optional(
                              Type.Object({
                                members: Type.Optional(Type.String()),
                                products: Type.Optional(Type.String()),
                              }),
                            ),
                            name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            organizationId: Type.Optional(Type.String({ format: 'uuid' })),
                          }),
                        ),
                      }),
                    ),
                    _links: Type.Optional(
                      Type.Object({
                        configs: Type.Optional(Type.String()),
                        environments: Type.Optional(Type.String()),
                        members: Type.Optional(Type.String()),
                        'permission-groups': Type.Optional(Type.String()),
                        segments: Type.Optional(Type.String()),
                        self: Type.Optional(Type.String()),
                        tags: Type.Optional(Type.String()),
                      }),
                    ),
                    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    order: Type.Optional(Type.Integer()),
                    productId: Type.Optional(Type.String({ format: 'uuid' })),
                    reasonRequired: Type.Optional(Type.Boolean()),
                  }),
                ),
              }),
            ),
            _links: Type.Optional(
              Type.Object({
                self: Type.Optional(Type.String()),
                settings: Type.Optional(Type.String()),
              }),
            ),
            configId: Type.Optional(Type.String({ format: 'uuid' })),
            description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            order: Type.Optional(Type.Integer()),
          }),
        ),
        environment: Type.Optional(
          Type.Object({
            _embedded: Type.Optional(
              Type.Object({
                product: Type.Optional(
                  Type.Object({
                    _embedded: Type.Optional(
                      Type.Object({
                        organization: Type.Optional(
                          Type.Object({
                            _links: Type.Optional(
                              Type.Object({
                                members: Type.Optional(Type.String()),
                                products: Type.Optional(Type.String()),
                              }),
                            ),
                            name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            organizationId: Type.Optional(Type.String({ format: 'uuid' })),
                          }),
                        ),
                      }),
                    ),
                    _links: Type.Optional(
                      Type.Object({
                        configs: Type.Optional(Type.String()),
                        environments: Type.Optional(Type.String()),
                        members: Type.Optional(Type.String()),
                        'permission-groups': Type.Optional(Type.String()),
                        segments: Type.Optional(Type.String()),
                        self: Type.Optional(Type.String()),
                        tags: Type.Optional(Type.String()),
                      }),
                    ),
                    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    order: Type.Optional(Type.Integer()),
                    productId: Type.Optional(Type.String({ format: 'uuid' })),
                    reasonRequired: Type.Optional(Type.Boolean()),
                  }),
                ),
              }),
            ),
            _links: Type.Optional(Type.Object({ self: Type.Optional(Type.String()) })),
            color: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            environmentId: Type.Optional(Type.String({ format: 'uuid' })),
            name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            order: Type.Optional(Type.Integer()),
            reasonRequired: Type.Optional(Type.Boolean()),
          }),
        ),
        integrationLinks: Type.Optional(
          Type.Array(
            Type.Object(
              {
                description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                integrationLinkType: Type.Optional(IntegrationLinkTypeSchema),
                key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              },
              { additionalProperties: false },
            ),
          ),
        ),
        setting: Type.Optional(
          Type.Object(
            {
              createdAt: Type.Optional(
                Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
              ),
              creatorEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              creatorFullName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              hint: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              isWatching: Type.Optional(Type.Boolean()),
              key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              order: Type.Optional(Type.Integer()),
              settingId: Type.Optional(Type.Integer()),
              settingType: Type.Optional(SettingTypeSchema),
            },
            { additionalProperties: false },
          ),
        ),
        settingTags: Type.Optional(
          Type.Array(
            Type.Object(
              {
                color: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                settingTagId: Type.Optional(Type.Integer()),
                tagId: Type.Optional(Type.Integer()),
              },
              { additionalProperties: false },
            ),
          ),
        ),
      }),
    ),
    _links: Type.Optional(Type.Object({ self: Type.Optional(Type.String()) })),
    lastUpdaterUserEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastUpdaterUserFullName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    readOnly: Type.Optional(Type.Boolean()),
    rolloutPercentageItems: Type.Optional(
      Type.Union([
        Type.Array(RolloutPercentageItemModelSchema, {
          description: 'The percentage rule collection.',
        }),
        Type.Null(),
      ]),
    ),
    rolloutRules: Type.Optional(
      Type.Union([
        Type.Array(RolloutRuleModelSchema, { description: 'The targeting rule collection.' }),
        Type.Null(),
      ]),
    ),
    updatedAt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    value: Type.Optional(
      Type.Union([
        Type.Any({ description: 'The value to serve. It must respect the setting type.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SettingValueModel-haljson' },
)

export type SettingValueModelHaljson = Static<typeof SettingValueModelHaljsonSchema>

export const TagModelHaljsonSchema = Type.Object(
  {
    _embedded: Type.Optional(
      Type.Object({
        product: Type.Optional(
          Type.Object({
            _embedded: Type.Optional(
              Type.Object({
                organization: Type.Optional(
                  Type.Object({
                    _links: Type.Optional(
                      Type.Object({
                        members: Type.Optional(Type.String()),
                        products: Type.Optional(Type.String()),
                      }),
                    ),
                    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    organizationId: Type.Optional(Type.String({ format: 'uuid' })),
                  }),
                ),
              }),
            ),
            _links: Type.Optional(
              Type.Object({
                configs: Type.Optional(Type.String()),
                environments: Type.Optional(Type.String()),
                members: Type.Optional(Type.String()),
                'permission-groups': Type.Optional(Type.String()),
                segments: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
                tags: Type.Optional(Type.String()),
              }),
            ),
            description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            order: Type.Optional(Type.Integer()),
            productId: Type.Optional(Type.String({ format: 'uuid' })),
            reasonRequired: Type.Optional(Type.Boolean()),
          }),
        ),
      }),
    ),
    _links: Type.Optional(Type.Object({ self: Type.Optional(Type.String()) })),
    color: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tagId: Type.Optional(Type.Integer()),
  },
  { ref: 'TagModel-haljson' },
)

export type TagModelHaljson = Static<typeof TagModelHaljsonSchema>

export const UpdateConfigRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([Type.String({ minLength: 0, maxLength: 1000 }), Type.Null()]),
    ),
    name: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 255 }), Type.Null()])),
  },
  { ref: 'UpdateConfigRequest', additionalProperties: false },
)

export type UpdateConfigRequest = Static<typeof UpdateConfigRequestSchema>

export const UpdateEnvironmentModelSchema = Type.Object(
  {
    color: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 255 }), Type.Null()])),
    description: Type.Optional(
      Type.Union([Type.String({ minLength: 0, maxLength: 1000 }), Type.Null()]),
    ),
    name: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 255 }), Type.Null()])),
  },
  { ref: 'UpdateEnvironmentModel', additionalProperties: false },
)

export type UpdateEnvironmentModel = Static<typeof UpdateEnvironmentModelSchema>

export const UpdatePermissionGroupRequestSchema = Type.Object(
  {
    accessType: Type.Optional(AccessTypeSchema),
    canCreateOrUpdateConfig: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    canCreateOrUpdateEnvironment: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    canCreateOrUpdateSegments: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    canCreateOrUpdateSetting: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    canCreateOrUpdateTag: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    canDeleteConfig: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    canDeleteEnvironment: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    canDeleteSegments: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    canDeleteSetting: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    canDeleteTag: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    canManageIntegrations: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    canManageMembers: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    canManageProductPreferences: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    canManageWebhook: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    canRotateSdkKey: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    canTagSetting: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    canUseExportImport: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    canViewProductAuditLog: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    canViewProductStatistics: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    canViewSdkKey: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    environmentAccesses: Type.Optional(
      Type.Union([Type.Array(CreateOrUpdateEnvironmentAccessModelSchema), Type.Null()]),
    ),
    name: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 255 }), Type.Null()])),
    newEnvironmentAccessType: Type.Optional(EnvironmentAccessTypeSchema),
  },
  { ref: 'UpdatePermissionGroupRequest', additionalProperties: false },
)

export type UpdatePermissionGroupRequest = Static<typeof UpdatePermissionGroupRequestSchema>

export const UpdateProductRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([Type.String({ minLength: 0, maxLength: 1000 }), Type.Null()]),
    ),
    name: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 1000 }), Type.Null()])),
  },
  { ref: 'UpdateProductRequest', additionalProperties: false },
)

export type UpdateProductRequest = Static<typeof UpdateProductRequestSchema>

export const UpdateSegmentModelSchema = Type.Object(
  {
    comparator: Type.Optional(RolloutRuleComparatorSchema),
    comparisonAttribute: Type.Optional(
      Type.Union([Type.String({ minLength: 0, maxLength: 1000 }), Type.Null()]),
    ),
    comparisonValue: Type.Optional(
      Type.Union([Type.String({ minLength: 0, maxLength: 65535 }), Type.Null()]),
    ),
    description: Type.Optional(
      Type.Union([Type.String({ minLength: 0, maxLength: 1000 }), Type.Null()]),
    ),
    name: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 255 }), Type.Null()])),
  },
  { ref: 'UpdateSegmentModel', additionalProperties: false },
)

export type UpdateSegmentModel = Static<typeof UpdateSegmentModelSchema>

export const UpdateSettingValueModelSchema = Type.Object(
  {
    rolloutPercentageItems: Type.Optional(
      Type.Union([
        Type.Array(RolloutPercentageItemModelSchema, {
          description: 'The percentage rule collection.',
        }),
        Type.Null(),
      ]),
    ),
    rolloutRules: Type.Optional(
      Type.Union([
        Type.Array(RolloutRuleModelSchema, { description: 'The targeting rule collection.' }),
        Type.Null(),
      ]),
    ),
    value: Type.Optional(
      Type.Union([
        Type.Any({ description: 'The value to serve. It must respect the setting type.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'UpdateSettingValueModel', additionalProperties: false },
)

export type UpdateSettingValueModel = Static<typeof UpdateSettingValueModelSchema>

export const UpdateTagModelSchema = Type.Object(
  {
    color: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 255 }), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 255 }), Type.Null()])),
  },
  { ref: 'UpdateTagModel', additionalProperties: false },
)

export type UpdateTagModel = Static<typeof UpdateTagModelSchema>

export const UserModelSchema = Type.Object(
  {
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fullName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    userId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UserModel', additionalProperties: false },
)

export type UserModel = Static<typeof UserModelSchema>

export const BasicSecurityScheme = {
  description:
    'To authenticate with the API you have to fill the `Authorization` HTTP request header with your Public API credentials.\n\nYou can create your credentials on the <a target="_blank" href="https://app.configcat.com/my-account/public-api-credentials">Public API credentials management page</a>.',
  scheme: 'basic',
  type: 'http',
}
