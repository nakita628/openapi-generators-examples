import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccessTypeSchema = z.enum(['readOnly', 'full', 'custom'])

export type AccessType = z.infer<typeof AccessTypeSchema>

export const AddOrUpdateIntegrationLinkModelSchema = z.strictObject({
  description: z.string().max(1000).nullable().exactOptional(),
  url: z.string().max(1000).nullable().exactOptional(),
})

export type AddOrUpdateIntegrationLinkModel = z.infer<typeof AddOrUpdateIntegrationLinkModelSchema>

export const AddOrUpdateJiraIntegrationLinkModelSchema = z.strictObject({
  clientKey: z.string().min(0).max(255),
  description: z.string().min(0).max(1000).nullable().exactOptional(),
  jiraJwtToken: z.string().min(0).max(15000),
  url: z.string().min(0).max(1000).nullable().exactOptional(),
})

export type AddOrUpdateJiraIntegrationLinkModel = z.infer<
  typeof AddOrUpdateJiraIntegrationLinkModelSchema
>

export const AddUserToGroupRequestSchema = z.strictObject({
  permissionGroupIds: z.array(
    z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  ),
})

export type AddUserToGroupRequest = z.infer<typeof AddUserToGroupRequestSchema>

export const AuditLogTypeSchema = z.enum([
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

export type AuditLogType = z.infer<typeof AuditLogTypeSchema>

export const AuditLogItemModelSchema = z.strictObject({
  actionTarget: z.string().nullable().exactOptional(),
  auditLogDateTime: z.iso.datetime({ offset: true }).exactOptional(),
  auditLogId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  auditLogType: z.string().nullable().exactOptional(),
  auditLogTypeEnum: AuditLogTypeSchema.exactOptional(),
  details: z.string().nullable().exactOptional(),
  userEmail: z.string().nullable().exactOptional(),
  userName: z.string().nullable().exactOptional(),
  where: z.string().nullable().exactOptional(),
  why: z.string().nullable().exactOptional(),
})

export type AuditLogItemModel = z.infer<typeof AuditLogItemModelSchema>

export const ReferenceLineSchema = z.strictObject({
  lineNumber: z.int32().meta({ description: 'The line number of the reference line.' }),
  lineText: z
    .string()
    .min(0)
    .max(1000)
    .nullable()
    .meta({ description: 'The content of the reference line.' })
    .exactOptional(),
})

export type ReferenceLine = z.infer<typeof ReferenceLineSchema>

export const ReferenceLinesSchema = z.strictObject({
  file: z
    .string()
    .min(0)
    .max(255)
    .meta({
      description:
        "The file's name in where the code reference has been found. (Appears on the ConfigCat Dashboard)",
    }),
  fileUrl: z
    .string()
    .min(0)
    .max(1000)
    .nullable()
    .meta({
      description: "The file's url. (Used to point to the file on the repository's website)",
    })
    .exactOptional(),
  postLines: z
    .array(ReferenceLineSchema)
    .nullable()
    .meta({ description: 'The lines after the actual reference line.' })
    .exactOptional(),
  preLines: z
    .array(ReferenceLineSchema)
    .nullable()
    .meta({ description: 'The lines before the actual reference line.' })
    .exactOptional(),
  referenceLine: ReferenceLineSchema,
})

export type ReferenceLines = z.infer<typeof ReferenceLinesSchema>

export const FlagReferenceSchema = z.strictObject({
  references: z
    .array(ReferenceLinesSchema)
    .meta({ description: 'The actual references to the given Feature Flag or Setting.' }),
  settingId: z
    .int32()
    .meta({
      description: 'The identifier of the Feature Flag or Setting the code reference belongs to.',
    }),
})

export type FlagReference = z.infer<typeof FlagReferenceSchema>

export const CodeReferenceRequestSchema = z.strictObject({
  activeBranches: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        'The currently active branches of the repository. Each previously uploaded report that belongs to a non-reported active branch is being deleted.',
    })
    .exactOptional(),
  branch: z
    .string()
    .min(0)
    .max(255)
    .meta({
      description:
        'The source control branch on where the scan was performed. (Source of the branch selector on the ConfigCat Dashboard)',
    }),
  commitHash: z
    .string()
    .min(0)
    .max(255)
    .nullable()
    .meta({ description: "The related commit's hash. (Appears on the ConfigCat Dashboard)" })
    .exactOptional(),
  commitUrl: z
    .string()
    .min(0)
    .max(1000)
    .nullable()
    .meta({ description: "The related commit's URL. (Appears on the ConfigCat Dashboard)" })
    .exactOptional(),
  configId: z
    .uuid()
    .meta({ description: "The Config's identifier the scanning was performed against." }),
  flagReferences: z
    .array(FlagReferenceSchema)
    .nullable()
    .meta({ description: 'The actual code reference collection.' })
    .exactOptional(),
  repository: z
    .string()
    .min(0)
    .max(255)
    .meta({
      description:
        'The source control repository that contains the scanned code. (Source of the repository selector on the ConfigCat Dashboard)',
    }),
  uploader: z
    .string()
    .min(0)
    .max(255)
    .nullable()
    .meta({ description: "The scanning tool's name. (Appears on the ConfigCat Dashboard)" })
    .exactOptional(),
})

export type CodeReferenceRequest = z.infer<typeof CodeReferenceRequestSchema>

export const OrganizationModelSchema = z.strictObject({
  name: z.string().nullable().exactOptional(),
  organizationId: z.uuid().exactOptional(),
})

export type OrganizationModel = z.infer<typeof OrganizationModelSchema>

export const ProductModelSchema = z.strictObject({
  description: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  order: z.int32().exactOptional(),
  organization: OrganizationModelSchema.exactOptional(),
  productId: z.uuid().exactOptional(),
  reasonRequired: z.boolean().exactOptional(),
})

export type ProductModel = z.infer<typeof ProductModelSchema>

export const ConfigModelSchema = z.strictObject({
  configId: z.uuid().exactOptional(),
  description: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  order: z.int32().exactOptional(),
  product: ProductModelSchema.exactOptional(),
})

export type ConfigModel = z.infer<typeof ConfigModelSchema>

export const ConfigModelHaljsonSchema = z.object({
  _embedded: z
    .object({
      product: z
        .object({
          _embedded: z
            .object({
              organization: z
                .object({
                  _links: z
                    .object({
                      members: z.string().exactOptional(),
                      products: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  name: z.string().nullable().exactOptional(),
                  organizationId: z.uuid().exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          _links: z
            .object({
              configs: z.string().exactOptional(),
              environments: z.string().exactOptional(),
              members: z.string().exactOptional(),
              'permission-groups': z.string().exactOptional(),
              segments: z.string().exactOptional(),
              self: z.string().exactOptional(),
              tags: z.string().exactOptional(),
            })
            .exactOptional(),
          description: z.string().nullable().exactOptional(),
          name: z.string().nullable().exactOptional(),
          order: z.int32().exactOptional(),
          productId: z.uuid().exactOptional(),
          reasonRequired: z.boolean().exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  _links: z
    .object({ self: z.string().exactOptional(), settings: z.string().exactOptional() })
    .exactOptional(),
  configId: z.uuid().exactOptional(),
  description: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  order: z.int32().exactOptional(),
})

export type ConfigModelHaljson = z.infer<typeof ConfigModelHaljsonSchema>

export const IntegrationLinkTypeSchema = z.enum(['trello', 'jira', 'monday'])

export type IntegrationLinkType = z.infer<typeof IntegrationLinkTypeSchema>

export const IntegrationLinkModelSchema = z.strictObject({
  description: z.string().nullable().exactOptional(),
  integrationLinkType: IntegrationLinkTypeSchema.exactOptional(),
  key: z.string().nullable().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type IntegrationLinkModel = z.infer<typeof IntegrationLinkModelSchema>

export const RolloutPercentageItemModelSchema = z.strictObject({
  percentage: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The percentage value for the rule.' }),
  value: z
    .any()
    .nullable()
    .meta({
      description:
        'The value to serve when the user falls in the percentage rule. It must respect the setting type.',
    })
    .exactOptional(),
})

export type RolloutPercentageItemModel = z.infer<typeof RolloutPercentageItemModelSchema>

export const RolloutRuleComparatorSchema = z.enum([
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

export type RolloutRuleComparator = z.infer<typeof RolloutRuleComparatorSchema>

export const SegmentComparatorSchema = z.enum(['isIn', 'isNotIn'])

export type SegmentComparator = z.infer<typeof SegmentComparatorSchema>

export const RolloutRuleModelSchema = z.strictObject({
  comparator: RolloutRuleComparatorSchema.exactOptional(),
  comparisonAttribute: z
    .string()
    .min(0)
    .max(1000)
    .nullable()
    .meta({ description: 'The user attribute to compare.' })
    .exactOptional(),
  comparisonValue: z
    .string()
    .min(0)
    .max(65535)
    .nullable()
    .meta({ description: 'The value to compare against.' })
    .exactOptional(),
  segmentComparator: SegmentComparatorSchema.exactOptional(),
  segmentId: z
    .uuid()
    .nullable()
    .meta({ description: 'The segment to compare against.' })
    .exactOptional(),
  value: z
    .any()
    .nullable()
    .meta({
      description:
        'The value to serve when the comparison matches. It must respect the setting type.',
    })
    .exactOptional(),
})

export type RolloutRuleModel = z.infer<typeof RolloutRuleModelSchema>

export const SettingTypeSchema = z.enum(['boolean', 'string', 'int', 'double'])

export type SettingType = z.infer<typeof SettingTypeSchema>

export const SettingDataModelSchema = z.strictObject({
  createdAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  creatorEmail: z.string().nullable().exactOptional(),
  creatorFullName: z.string().nullable().exactOptional(),
  hint: z.string().nullable().exactOptional(),
  isWatching: z.boolean().exactOptional(),
  key: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  order: z.int32().exactOptional(),
  settingId: z.int32().exactOptional(),
  settingType: SettingTypeSchema.exactOptional(),
})

export type SettingDataModel = z.infer<typeof SettingDataModelSchema>

export const SettingTagModelSchema = z.strictObject({
  color: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  settingTagId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  tagId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type SettingTagModel = z.infer<typeof SettingTagModelSchema>

export const ConfigSettingValueModelSchema = z.strictObject({
  integrationLinks: z.array(IntegrationLinkModelSchema).nullable().exactOptional(),
  lastUpdaterUserEmail: z.string().nullable().exactOptional(),
  lastUpdaterUserFullName: z.string().nullable().exactOptional(),
  rolloutPercentageItems: z
    .array(RolloutPercentageItemModelSchema)
    .nullable()
    .meta({ description: 'The percentage rule collection.' })
    .exactOptional(),
  rolloutRules: z
    .array(RolloutRuleModelSchema)
    .nullable()
    .meta({ description: 'The targeting rule collection.' })
    .exactOptional(),
  setting: SettingDataModelSchema.exactOptional(),
  settingTags: z.array(SettingTagModelSchema).nullable().exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  value: z
    .any()
    .nullable()
    .meta({ description: 'The value to serve. It must respect the setting type.' })
    .exactOptional(),
})

export type ConfigSettingValueModel = z.infer<typeof ConfigSettingValueModelSchema>

export const EnvironmentModelSchema = z.strictObject({
  color: z.string().nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  environmentId: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  order: z.int32().exactOptional(),
  product: ProductModelSchema.exactOptional(),
  reasonRequired: z.boolean().exactOptional(),
})

export type EnvironmentModel = z.infer<typeof EnvironmentModelSchema>

export const ConfigSettingValuesModelSchema = z.strictObject({
  config: ConfigModelSchema.exactOptional(),
  environment: EnvironmentModelSchema.exactOptional(),
  readOnly: z.boolean().exactOptional(),
  settingValues: z.array(ConfigSettingValueModelSchema).nullable().exactOptional(),
})

export type ConfigSettingValuesModel = z.infer<typeof ConfigSettingValuesModelSchema>

export const ConnectRequestSchema = z.strictObject({
  clientKey: z.string().min(0).max(255),
  jiraJwtToken: z.string().min(0).max(15000),
})

export type ConnectRequest = z.infer<typeof ConnectRequestSchema>

export const CreateConfigRequestSchema = z.strictObject({
  description: z.string().min(0).max(1000).nullable().exactOptional(),
  name: z.string().min(0).max(255),
})

export type CreateConfigRequest = z.infer<typeof CreateConfigRequestSchema>

export const CreateEnvironmentModelSchema = z.strictObject({
  color: z.string().min(0).max(255).nullable().exactOptional(),
  description: z.string().min(0).max(1000).nullable().exactOptional(),
  name: z.string().min(0).max(255),
})

export type CreateEnvironmentModel = z.infer<typeof CreateEnvironmentModelSchema>

export const EnvironmentAccessTypeSchema = z.enum(['full', 'readOnly', 'none'])

export type EnvironmentAccessType = z.infer<typeof EnvironmentAccessTypeSchema>

export const CreateOrUpdateEnvironmentAccessModelSchema = z.strictObject({
  color: z.string().nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  environmentAccessType: EnvironmentAccessTypeSchema.exactOptional(),
  environmentId: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  order: z.int32().exactOptional(),
  reasonRequired: z.boolean().exactOptional(),
})

export type CreateOrUpdateEnvironmentAccessModel = z.infer<
  typeof CreateOrUpdateEnvironmentAccessModelSchema
>

export const CreatePermissionGroupRequestSchema = z.strictObject({
  accessType: AccessTypeSchema.exactOptional(),
  canCreateOrUpdateConfig: z.boolean().exactOptional(),
  canCreateOrUpdateEnvironment: z.boolean().exactOptional(),
  canCreateOrUpdateSegments: z.boolean().exactOptional(),
  canCreateOrUpdateSetting: z.boolean().exactOptional(),
  canCreateOrUpdateTag: z.boolean().exactOptional(),
  canDeleteConfig: z.boolean().exactOptional(),
  canDeleteEnvironment: z.boolean().exactOptional(),
  canDeleteSegments: z.boolean().exactOptional(),
  canDeleteSetting: z.boolean().exactOptional(),
  canDeleteTag: z.boolean().exactOptional(),
  canManageIntegrations: z.boolean().exactOptional(),
  canManageMembers: z.boolean().exactOptional(),
  canManageProductPreferences: z.boolean().exactOptional(),
  canManageWebhook: z.boolean().exactOptional(),
  canRotateSdkKey: z.boolean().exactOptional(),
  canTagSetting: z.boolean().exactOptional(),
  canUseExportImport: z.boolean().exactOptional(),
  canViewProductAuditLog: z.boolean().exactOptional(),
  canViewProductStatistics: z.boolean().exactOptional(),
  canViewSdkKey: z.boolean().exactOptional(),
  environmentAccesses: z
    .array(CreateOrUpdateEnvironmentAccessModelSchema)
    .nullable()
    .exactOptional(),
  name: z.string().min(0).max(255),
  newEnvironmentAccessType: EnvironmentAccessTypeSchema.exactOptional(),
})

export type CreatePermissionGroupRequest = z.infer<typeof CreatePermissionGroupRequestSchema>

export const CreateProductRequestSchema = z.strictObject({
  description: z.string().min(0).max(1000).nullable().exactOptional(),
  name: z.string().min(0).max(1000),
})

export type CreateProductRequest = z.infer<typeof CreateProductRequestSchema>

export const CreateSegmentModelSchema = z.strictObject({
  comparator: RolloutRuleComparatorSchema,
  comparisonAttribute: z.string().min(0).max(1000),
  comparisonValue: z.string().min(0).max(65535),
  description: z.string().min(0).max(1000).nullable().exactOptional(),
  name: z.string().min(0).max(255),
})

export type CreateSegmentModel = z.infer<typeof CreateSegmentModelSchema>

export const InitialValueSchema = z.strictObject({
  environmentId: z
    .uuid()
    .meta({ description: 'The ID of the Environment where the initial value should be set.' })
    .exactOptional(),
  value: z
    .any()
    .nullable()
    .meta({
      description: 'The initial value in the given Environment. It must respect the setting type.',
    })
    .exactOptional(),
})

export type InitialValue = z.infer<typeof InitialValueSchema>

export const CreateSettingInitialValuesSchema = z.strictObject({
  hint: z
    .string()
    .min(0)
    .max(1000)
    .nullable()
    .meta({ description: 'A short description for the setting, shown on the Dashboard UI.' })
    .exactOptional(),
  initialValues: z
    .array(InitialValueSchema)
    .nullable()
    .meta({
      description:
        'Optional, initial values of the feature flag or setting in the given Environments.',
    })
    .exactOptional(),
  key: z
    .string()
    .regex(/^[a-zA-Z]+[a-zA-Z0-9_]*/)
    .min(0)
    .max(255)
    .meta({ description: 'The key of the setting.' }),
  name: z
    .string()
    .min(0)
    .max(255)
    .meta({ description: 'The name of the setting, shown on the Dashboard UI.' }),
  settingType: SettingTypeSchema,
  tags: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .nullable()
    .meta({ description: 'The IDs of the tags which are attached to the setting.' })
    .exactOptional(),
})

export type CreateSettingInitialValues = z.infer<typeof CreateSettingInitialValuesSchema>

export const CreateTagModelSchema = z.strictObject({
  color: z.string().min(0).max(255).nullable().exactOptional(),
  name: z.string().min(0).max(255),
})

export type CreateTagModel = z.infer<typeof CreateTagModelSchema>

export const DeleteIntegrationLinkModelSchema = z.strictObject({
  hasRemainingIntegrationLink: z.boolean().exactOptional(),
})

export type DeleteIntegrationLinkModel = z.infer<typeof DeleteIntegrationLinkModelSchema>

export const DeleteRepositoryReportsRequestSchema = z.strictObject({
  branch: z
    .string()
    .min(0)
    .max(255)
    .nullable()
    .meta({
      description:
        "If it's set, only this branch's reports belonging to the given repository will be deleted.",
    })
    .exactOptional(),
  configId: z
    .uuid()
    .meta({ description: "The Config's identifier from where the reports should be deleted." }),
  repository: z
    .string()
    .min(0)
    .max(255)
    .meta({ description: "The source control repository which's reports should be deleted." }),
  settingId: z
    .int32()
    .nullable()
    .meta({
      description:
        "If it's set, only this setting's reports belonging to the given repository will be deleted.",
    })
    .exactOptional(),
})

export type DeleteRepositoryReportsRequest = z.infer<typeof DeleteRepositoryReportsRequestSchema>

export const EnvironmentAccessModelSchema = z.strictObject({
  color: z.string().nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  environmentAccessType: EnvironmentAccessTypeSchema.exactOptional(),
  environmentId: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  order: z.int32().exactOptional(),
  reasonRequired: z.boolean().exactOptional(),
})

export type EnvironmentAccessModel = z.infer<typeof EnvironmentAccessModelSchema>

export const EnvironmentModelHaljsonSchema = z.object({
  _embedded: z
    .object({
      product: z
        .object({
          _embedded: z
            .object({
              organization: z
                .object({
                  _links: z
                    .object({
                      members: z.string().exactOptional(),
                      products: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  name: z.string().nullable().exactOptional(),
                  organizationId: z.uuid().exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          _links: z
            .object({
              configs: z.string().exactOptional(),
              environments: z.string().exactOptional(),
              members: z.string().exactOptional(),
              'permission-groups': z.string().exactOptional(),
              segments: z.string().exactOptional(),
              self: z.string().exactOptional(),
              tags: z.string().exactOptional(),
            })
            .exactOptional(),
          description: z.string().nullable().exactOptional(),
          name: z.string().nullable().exactOptional(),
          order: z.int32().exactOptional(),
          productId: z.uuid().exactOptional(),
          reasonRequired: z.boolean().exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  _links: z.object({ self: z.string().exactOptional() }).exactOptional(),
  color: z.string().nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  environmentId: z.uuid().exactOptional(),
  name: z.string().nullable().exactOptional(),
  order: z.int32().exactOptional(),
  reasonRequired: z.boolean().exactOptional(),
})

export type EnvironmentModelHaljson = z.infer<typeof EnvironmentModelHaljsonSchema>

export const IntegrationLinkDetailSchema = z.strictObject({
  config: ConfigModelSchema.exactOptional(),
  environment: EnvironmentModelSchema.exactOptional(),
  product: ProductModelSchema.exactOptional(),
  readOnly: z.boolean().exactOptional(),
  setting: SettingDataModelSchema.exactOptional(),
  status: z.string().nullable().exactOptional(),
})

export type IntegrationLinkDetail = z.infer<typeof IntegrationLinkDetailSchema>

export const IntegrationLinkDetailsModelSchema = z.strictObject({
  allIntegrationLinkCount: z.int32().exactOptional(),
  details: z.array(IntegrationLinkDetailSchema).nullable().meta({ readOnly: true }).exactOptional(),
})

export type IntegrationLinkDetailsModel = z.infer<typeof IntegrationLinkDetailsModelSchema>

export const InviteMembersRequestSchema = z.strictObject({
  emails: z.array(z.string()),
  permissionGroupId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type InviteMembersRequest = z.infer<typeof InviteMembersRequestSchema>

export const JsonNodeOptionsSchema = z.strictObject({
  propertyNameCaseInsensitive: z.boolean().exactOptional(),
})

export type JsonNodeOptions = z.infer<typeof JsonNodeOptionsSchema>

type JsonNodeType = {
  options?: z.infer<typeof JsonNodeOptionsSchema>
  parent?: JsonNodeType
  root?: JsonNodeType
}

export const JsonNodeSchema: z.ZodType<JsonNodeType> = z.strictObject({
  options: JsonNodeOptionsSchema.exactOptional(),
  parent: z.lazy(() => JsonNodeSchema).exactOptional(),
  root: z.lazy(() => JsonNodeSchema).exactOptional(),
})

export type JsonNode = z.infer<typeof JsonNodeSchema>

export const JsonPointerKindSchema = z.enum(['unspecified', 'plain', 'uriEncoded'])

export type JsonPointerKind = z.infer<typeof JsonPointerKindSchema>

export const PointerSegmentSchema = z.strictObject({
  source: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  value: z.string().nullable().meta({ readOnly: true }).exactOptional(),
})

export type PointerSegment = z.infer<typeof PointerSegmentSchema>

export const JsonPointerSchema = z.strictObject({
  isUriEncoded: z.boolean().meta({ readOnly: true }).exactOptional(),
  kind: JsonPointerKindSchema.exactOptional(),
  segments: z.array(PointerSegmentSchema).nullable().meta({ readOnly: true }).exactOptional(),
  source: z.string().nullable().meta({ readOnly: true }).exactOptional(),
})

export type JsonPointer = z.infer<typeof JsonPointerSchema>

export const OperationTypeSchema = z.enum([
  'unknown',
  'add',
  'remove',
  'replace',
  'move',
  'copy',
  'test',
])

export type OperationType = z.infer<typeof OperationTypeSchema>

export const PatchOperationSchema = z.strictObject({
  from: JsonPointerSchema.exactOptional(),
  op: OperationTypeSchema.exactOptional(),
  path: JsonPointerSchema.exactOptional(),
  value: JsonNodeSchema.exactOptional(),
})

export type PatchOperation = z.infer<typeof PatchOperationSchema>

export const JsonPatchSchema = z.strictObject({
  operations: z.array(PatchOperationSchema).nullable().exactOptional(),
})

export type JsonPatch = z.infer<typeof JsonPatchSchema>

export const MeModelSchema = z.strictObject({
  email: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  fullName: z.string().nullable().meta({ readOnly: true }).exactOptional(),
})

export type MeModel = z.infer<typeof MeModelSchema>

export const MemberModelSchema = z.strictObject({
  email: z.string().nullable().exactOptional(),
  fullName: z.string().nullable().exactOptional(),
  permissionGroupId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  productId: z.uuid().exactOptional(),
  userId: z.string().nullable().exactOptional(),
})

export type MemberModel = z.infer<typeof MemberModelSchema>

export const OrganizationModelHaljsonSchema = z.object({
  _links: z
    .object({ members: z.string().exactOptional(), products: z.string().exactOptional() })
    .exactOptional(),
  name: z.string().nullable().exactOptional(),
  organizationId: z.uuid().exactOptional(),
})

export type OrganizationModelHaljson = z.infer<typeof OrganizationModelHaljsonSchema>

export const PermissionGroupModelSchema = z.strictObject({
  accessType: AccessTypeSchema.exactOptional(),
  canCreateOrUpdateConfig: z.boolean().exactOptional(),
  canCreateOrUpdateEnvironment: z.boolean().exactOptional(),
  canCreateOrUpdateSegments: z.boolean().exactOptional(),
  canCreateOrUpdateSetting: z.boolean().exactOptional(),
  canCreateOrUpdateTag: z.boolean().exactOptional(),
  canDeleteConfig: z.boolean().exactOptional(),
  canDeleteEnvironment: z.boolean().exactOptional(),
  canDeleteSegments: z.boolean().exactOptional(),
  canDeleteSetting: z.boolean().exactOptional(),
  canDeleteTag: z.boolean().exactOptional(),
  canManageIntegrations: z.boolean().exactOptional(),
  canManageMembers: z.boolean().exactOptional(),
  canManageProductPreferences: z.boolean().exactOptional(),
  canManageWebhook: z.boolean().exactOptional(),
  canRotateSdkKey: z.boolean().exactOptional(),
  canTagSetting: z.boolean().exactOptional(),
  canUseExportImport: z.boolean().exactOptional(),
  canViewProductAuditLog: z.boolean().exactOptional(),
  canViewProductStatistics: z.boolean().exactOptional(),
  canViewSdkKey: z.boolean().exactOptional(),
  environmentAccesses: z.array(EnvironmentAccessModelSchema).nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  newEnvironmentAccessType: EnvironmentAccessTypeSchema.exactOptional(),
  permissionGroupId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  product: ProductModelSchema.exactOptional(),
})

export type PermissionGroupModel = z.infer<typeof PermissionGroupModelSchema>

export const PermissionGroupModelHaljsonSchema = z.object({
  _embedded: z
    .object({
      product: z
        .object({
          _embedded: z
            .object({
              organization: z
                .object({
                  _links: z
                    .object({
                      members: z.string().exactOptional(),
                      products: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  name: z.string().nullable().exactOptional(),
                  organizationId: z.uuid().exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          _links: z
            .object({
              configs: z.string().exactOptional(),
              environments: z.string().exactOptional(),
              members: z.string().exactOptional(),
              'permission-groups': z.string().exactOptional(),
              segments: z.string().exactOptional(),
              self: z.string().exactOptional(),
              tags: z.string().exactOptional(),
            })
            .exactOptional(),
          description: z.string().nullable().exactOptional(),
          name: z.string().nullable().exactOptional(),
          order: z.int32().exactOptional(),
          productId: z.uuid().exactOptional(),
          reasonRequired: z.boolean().exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  _links: z.object({ self: z.string().exactOptional() }).exactOptional(),
  accessType: AccessTypeSchema.exactOptional(),
  canCreateOrUpdateConfig: z.boolean().exactOptional(),
  canCreateOrUpdateEnvironment: z.boolean().exactOptional(),
  canCreateOrUpdateSegments: z.boolean().exactOptional(),
  canCreateOrUpdateSetting: z.boolean().exactOptional(),
  canCreateOrUpdateTag: z.boolean().exactOptional(),
  canDeleteConfig: z.boolean().exactOptional(),
  canDeleteEnvironment: z.boolean().exactOptional(),
  canDeleteSegments: z.boolean().exactOptional(),
  canDeleteSetting: z.boolean().exactOptional(),
  canDeleteTag: z.boolean().exactOptional(),
  canManageIntegrations: z.boolean().exactOptional(),
  canManageMembers: z.boolean().exactOptional(),
  canManageProductPreferences: z.boolean().exactOptional(),
  canManageWebhook: z.boolean().exactOptional(),
  canRotateSdkKey: z.boolean().exactOptional(),
  canTagSetting: z.boolean().exactOptional(),
  canUseExportImport: z.boolean().exactOptional(),
  canViewProductAuditLog: z.boolean().exactOptional(),
  canViewProductStatistics: z.boolean().exactOptional(),
  canViewSdkKey: z.boolean().exactOptional(),
  environmentAccesses: z.array(EnvironmentAccessModelSchema).nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  newEnvironmentAccessType: EnvironmentAccessTypeSchema.exactOptional(),
  permissionGroupId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type PermissionGroupModelHaljson = z.infer<typeof PermissionGroupModelHaljsonSchema>

export const ProductModelHaljsonSchema = z.object({
  _embedded: z
    .object({
      organization: z
        .object({
          _links: z
            .object({ members: z.string().exactOptional(), products: z.string().exactOptional() })
            .exactOptional(),
          name: z.string().nullable().exactOptional(),
          organizationId: z.uuid().exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  _links: z
    .object({
      configs: z.string().exactOptional(),
      environments: z.string().exactOptional(),
      members: z.string().exactOptional(),
      'permission-groups': z.string().exactOptional(),
      segments: z.string().exactOptional(),
      self: z.string().exactOptional(),
      tags: z.string().exactOptional(),
    })
    .exactOptional(),
  description: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  order: z.int32().exactOptional(),
  productId: z.uuid().exactOptional(),
  reasonRequired: z.boolean().exactOptional(),
})

export type ProductModelHaljson = z.infer<typeof ProductModelHaljsonSchema>

export const SdkKeysModelSchema = z.strictObject({
  primary: z.string().nullable().exactOptional(),
  secondary: z.string().nullable().exactOptional(),
})

export type SdkKeysModel = z.infer<typeof SdkKeysModelSchema>

export const SegmentListModelSchema = z.strictObject({
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  creatorEmail: z.string().nullable().exactOptional(),
  creatorFullName: z.string().nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  lastUpdaterEmail: z.string().nullable().exactOptional(),
  lastUpdaterFullName: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  product: ProductModelSchema.exactOptional(),
  segmentId: z.uuid().exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
  usage: z.int32().exactOptional(),
})

export type SegmentListModel = z.infer<typeof SegmentListModelSchema>

export const SegmentListModelHaljsonSchema = z.object({
  _embedded: z
    .object({
      product: z
        .object({
          _embedded: z
            .object({
              organization: z
                .object({
                  _links: z
                    .object({
                      members: z.string().exactOptional(),
                      products: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  name: z.string().nullable().exactOptional(),
                  organizationId: z.uuid().exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          _links: z
            .object({
              configs: z.string().exactOptional(),
              environments: z.string().exactOptional(),
              members: z.string().exactOptional(),
              'permission-groups': z.string().exactOptional(),
              segments: z.string().exactOptional(),
              self: z.string().exactOptional(),
              tags: z.string().exactOptional(),
            })
            .exactOptional(),
          description: z.string().nullable().exactOptional(),
          name: z.string().nullable().exactOptional(),
          order: z.int32().exactOptional(),
          productId: z.uuid().exactOptional(),
          reasonRequired: z.boolean().exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  _links: z.object({ self: z.string().exactOptional() }).exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  creatorEmail: z.string().nullable().exactOptional(),
  creatorFullName: z.string().nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  lastUpdaterEmail: z.string().nullable().exactOptional(),
  lastUpdaterFullName: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  segmentId: z.uuid().exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
  usage: z.int32().exactOptional(),
})

export type SegmentListModelHaljson = z.infer<typeof SegmentListModelHaljsonSchema>

export const SegmentModelSchema = z.strictObject({
  comparator: RolloutRuleComparatorSchema.exactOptional(),
  comparisonAttribute: z.string().nullable().exactOptional(),
  comparisonValue: z.string().nullable().exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  creatorEmail: z.string().nullable().exactOptional(),
  creatorFullName: z.string().nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  lastUpdaterEmail: z.string().nullable().exactOptional(),
  lastUpdaterFullName: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  product: ProductModelSchema.exactOptional(),
  segmentId: z.uuid().exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
})

export type SegmentModel = z.infer<typeof SegmentModelSchema>

export const SegmentModelHaljsonSchema = z.object({
  _embedded: z
    .object({
      product: z
        .object({
          _embedded: z
            .object({
              organization: z
                .object({
                  _links: z
                    .object({
                      members: z.string().exactOptional(),
                      products: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  name: z.string().nullable().exactOptional(),
                  organizationId: z.uuid().exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          _links: z
            .object({
              configs: z.string().exactOptional(),
              environments: z.string().exactOptional(),
              members: z.string().exactOptional(),
              'permission-groups': z.string().exactOptional(),
              segments: z.string().exactOptional(),
              self: z.string().exactOptional(),
              tags: z.string().exactOptional(),
            })
            .exactOptional(),
          description: z.string().nullable().exactOptional(),
          name: z.string().nullable().exactOptional(),
          order: z.int32().exactOptional(),
          productId: z.uuid().exactOptional(),
          reasonRequired: z.boolean().exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  _links: z.object({ self: z.string().exactOptional() }).exactOptional(),
  comparator: RolloutRuleComparatorSchema.exactOptional(),
  comparisonAttribute: z.string().nullable().exactOptional(),
  comparisonValue: z.string().nullable().exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  creatorEmail: z.string().nullable().exactOptional(),
  creatorFullName: z.string().nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  lastUpdaterEmail: z.string().nullable().exactOptional(),
  lastUpdaterFullName: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  segmentId: z.uuid().exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
})

export type SegmentModelHaljson = z.infer<typeof SegmentModelHaljsonSchema>

export const TagModelSchema = z.strictObject({
  color: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  product: ProductModelSchema.exactOptional(),
  tagId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type TagModel = z.infer<typeof TagModelSchema>

export const SettingModelSchema = z.strictObject({
  configId: z.uuid().exactOptional(),
  configName: z.string().nullable().exactOptional(),
  hint: z.string().nullable().exactOptional(),
  key: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  order: z.int32().exactOptional(),
  settingId: z.int32().exactOptional(),
  settingType: SettingTypeSchema.exactOptional(),
  tags: z.array(TagModelSchema).nullable().exactOptional(),
})

export type SettingModel = z.infer<typeof SettingModelSchema>

export const SettingModelHaljsonSchema = z.object({
  _embedded: z
    .object({
      tags: z
        .array(
          z.object({
            _embedded: z
              .object({
                product: z
                  .object({
                    _embedded: z
                      .object({
                        organization: z
                          .object({
                            _links: z
                              .object({
                                members: z.string().exactOptional(),
                                products: z.string().exactOptional(),
                              })
                              .exactOptional(),
                            name: z.string().nullable().exactOptional(),
                            organizationId: z.uuid().exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    _links: z
                      .object({
                        configs: z.string().exactOptional(),
                        environments: z.string().exactOptional(),
                        members: z.string().exactOptional(),
                        'permission-groups': z.string().exactOptional(),
                        segments: z.string().exactOptional(),
                        self: z.string().exactOptional(),
                        tags: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    description: z.string().nullable().exactOptional(),
                    name: z.string().nullable().exactOptional(),
                    order: z.int32().exactOptional(),
                    productId: z.uuid().exactOptional(),
                    reasonRequired: z.boolean().exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            _links: z.object({ self: z.string().exactOptional() }).exactOptional(),
            color: z.string().nullable().exactOptional(),
            name: z.string().nullable().exactOptional(),
            tagId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .exactOptional(),
          }),
        )
        .exactOptional(),
    })
    .exactOptional(),
  _links: z.object({ self: z.string().exactOptional() }).exactOptional(),
  configId: z.uuid().exactOptional(),
  configName: z.string().nullable().exactOptional(),
  hint: z.string().nullable().exactOptional(),
  key: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  order: z.int32().exactOptional(),
  settingId: z.int32().exactOptional(),
  settingType: SettingTypeSchema.exactOptional(),
})

export type SettingModelHaljson = z.infer<typeof SettingModelHaljsonSchema>

export const SettingValueModelSchema = z.strictObject({
  config: ConfigModelSchema.exactOptional(),
  environment: EnvironmentModelSchema.exactOptional(),
  integrationLinks: z.array(IntegrationLinkModelSchema).nullable().exactOptional(),
  lastUpdaterUserEmail: z.string().nullable().exactOptional(),
  lastUpdaterUserFullName: z.string().nullable().exactOptional(),
  readOnly: z.boolean().exactOptional(),
  rolloutPercentageItems: z
    .array(RolloutPercentageItemModelSchema)
    .nullable()
    .meta({ description: 'The percentage rule collection.' })
    .exactOptional(),
  rolloutRules: z
    .array(RolloutRuleModelSchema)
    .nullable()
    .meta({ description: 'The targeting rule collection.' })
    .exactOptional(),
  setting: SettingDataModelSchema.exactOptional(),
  settingTags: z.array(SettingTagModelSchema).nullable().exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  value: z
    .any()
    .nullable()
    .meta({ description: 'The value to serve. It must respect the setting type.' })
    .exactOptional(),
})

export type SettingValueModel = z.infer<typeof SettingValueModelSchema>

export const SettingValueModelHaljsonSchema = z.object({
  _embedded: z
    .object({
      config: z
        .object({
          _embedded: z
            .object({
              product: z
                .object({
                  _embedded: z
                    .object({
                      organization: z
                        .object({
                          _links: z
                            .object({
                              members: z.string().exactOptional(),
                              products: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          name: z.string().nullable().exactOptional(),
                          organizationId: z.uuid().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  _links: z
                    .object({
                      configs: z.string().exactOptional(),
                      environments: z.string().exactOptional(),
                      members: z.string().exactOptional(),
                      'permission-groups': z.string().exactOptional(),
                      segments: z.string().exactOptional(),
                      self: z.string().exactOptional(),
                      tags: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  description: z.string().nullable().exactOptional(),
                  name: z.string().nullable().exactOptional(),
                  order: z.int32().exactOptional(),
                  productId: z.uuid().exactOptional(),
                  reasonRequired: z.boolean().exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          _links: z
            .object({ self: z.string().exactOptional(), settings: z.string().exactOptional() })
            .exactOptional(),
          configId: z.uuid().exactOptional(),
          description: z.string().nullable().exactOptional(),
          name: z.string().nullable().exactOptional(),
          order: z.int32().exactOptional(),
        })
        .exactOptional(),
      environment: z
        .object({
          _embedded: z
            .object({
              product: z
                .object({
                  _embedded: z
                    .object({
                      organization: z
                        .object({
                          _links: z
                            .object({
                              members: z.string().exactOptional(),
                              products: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          name: z.string().nullable().exactOptional(),
                          organizationId: z.uuid().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  _links: z
                    .object({
                      configs: z.string().exactOptional(),
                      environments: z.string().exactOptional(),
                      members: z.string().exactOptional(),
                      'permission-groups': z.string().exactOptional(),
                      segments: z.string().exactOptional(),
                      self: z.string().exactOptional(),
                      tags: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  description: z.string().nullable().exactOptional(),
                  name: z.string().nullable().exactOptional(),
                  order: z.int32().exactOptional(),
                  productId: z.uuid().exactOptional(),
                  reasonRequired: z.boolean().exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          _links: z.object({ self: z.string().exactOptional() }).exactOptional(),
          color: z.string().nullable().exactOptional(),
          description: z.string().nullable().exactOptional(),
          environmentId: z.uuid().exactOptional(),
          name: z.string().nullable().exactOptional(),
          order: z.int32().exactOptional(),
          reasonRequired: z.boolean().exactOptional(),
        })
        .exactOptional(),
      integrationLinks: z
        .array(
          z.strictObject({
            description: z.string().nullable().exactOptional(),
            integrationLinkType: IntegrationLinkTypeSchema.exactOptional(),
            key: z.string().nullable().exactOptional(),
            url: z.string().nullable().exactOptional(),
          }),
        )
        .exactOptional(),
      setting: z
        .strictObject({
          createdAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
          creatorEmail: z.string().nullable().exactOptional(),
          creatorFullName: z.string().nullable().exactOptional(),
          hint: z.string().nullable().exactOptional(),
          isWatching: z.boolean().exactOptional(),
          key: z.string().nullable().exactOptional(),
          name: z.string().nullable().exactOptional(),
          order: z.int32().exactOptional(),
          settingId: z.int32().exactOptional(),
          settingType: SettingTypeSchema.exactOptional(),
        })
        .exactOptional(),
      settingTags: z
        .array(
          z.strictObject({
            color: z.string().nullable().exactOptional(),
            name: z.string().nullable().exactOptional(),
            settingTagId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .exactOptional(),
            tagId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .exactOptional(),
          }),
        )
        .exactOptional(),
    })
    .exactOptional(),
  _links: z.object({ self: z.string().exactOptional() }).exactOptional(),
  lastUpdaterUserEmail: z.string().nullable().exactOptional(),
  lastUpdaterUserFullName: z.string().nullable().exactOptional(),
  readOnly: z.boolean().exactOptional(),
  rolloutPercentageItems: z
    .array(RolloutPercentageItemModelSchema)
    .nullable()
    .meta({ description: 'The percentage rule collection.' })
    .exactOptional(),
  rolloutRules: z
    .array(RolloutRuleModelSchema)
    .nullable()
    .meta({ description: 'The targeting rule collection.' })
    .exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  value: z
    .any()
    .nullable()
    .meta({ description: 'The value to serve. It must respect the setting type.' })
    .exactOptional(),
})

export type SettingValueModelHaljson = z.infer<typeof SettingValueModelHaljsonSchema>

export const TagModelHaljsonSchema = z.object({
  _embedded: z
    .object({
      product: z
        .object({
          _embedded: z
            .object({
              organization: z
                .object({
                  _links: z
                    .object({
                      members: z.string().exactOptional(),
                      products: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  name: z.string().nullable().exactOptional(),
                  organizationId: z.uuid().exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          _links: z
            .object({
              configs: z.string().exactOptional(),
              environments: z.string().exactOptional(),
              members: z.string().exactOptional(),
              'permission-groups': z.string().exactOptional(),
              segments: z.string().exactOptional(),
              self: z.string().exactOptional(),
              tags: z.string().exactOptional(),
            })
            .exactOptional(),
          description: z.string().nullable().exactOptional(),
          name: z.string().nullable().exactOptional(),
          order: z.int32().exactOptional(),
          productId: z.uuid().exactOptional(),
          reasonRequired: z.boolean().exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  _links: z.object({ self: z.string().exactOptional() }).exactOptional(),
  color: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  tagId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type TagModelHaljson = z.infer<typeof TagModelHaljsonSchema>

export const UpdateConfigRequestSchema = z.strictObject({
  description: z.string().min(0).max(1000).nullable().exactOptional(),
  name: z.string().min(0).max(255).nullable().exactOptional(),
})

export type UpdateConfigRequest = z.infer<typeof UpdateConfigRequestSchema>

export const UpdateEnvironmentModelSchema = z.strictObject({
  color: z.string().min(0).max(255).nullable().exactOptional(),
  description: z.string().min(0).max(1000).nullable().exactOptional(),
  name: z.string().min(0).max(255).nullable().exactOptional(),
})

export type UpdateEnvironmentModel = z.infer<typeof UpdateEnvironmentModelSchema>

export const UpdatePermissionGroupRequestSchema = z.strictObject({
  accessType: AccessTypeSchema.exactOptional(),
  canCreateOrUpdateConfig: z.boolean().nullable().exactOptional(),
  canCreateOrUpdateEnvironment: z.boolean().nullable().exactOptional(),
  canCreateOrUpdateSegments: z.boolean().nullable().exactOptional(),
  canCreateOrUpdateSetting: z.boolean().nullable().exactOptional(),
  canCreateOrUpdateTag: z.boolean().nullable().exactOptional(),
  canDeleteConfig: z.boolean().nullable().exactOptional(),
  canDeleteEnvironment: z.boolean().nullable().exactOptional(),
  canDeleteSegments: z.boolean().nullable().exactOptional(),
  canDeleteSetting: z.boolean().nullable().exactOptional(),
  canDeleteTag: z.boolean().nullable().exactOptional(),
  canManageIntegrations: z.boolean().nullable().exactOptional(),
  canManageMembers: z.boolean().nullable().exactOptional(),
  canManageProductPreferences: z.boolean().nullable().exactOptional(),
  canManageWebhook: z.boolean().nullable().exactOptional(),
  canRotateSdkKey: z.boolean().nullable().exactOptional(),
  canTagSetting: z.boolean().nullable().exactOptional(),
  canUseExportImport: z.boolean().nullable().exactOptional(),
  canViewProductAuditLog: z.boolean().nullable().exactOptional(),
  canViewProductStatistics: z.boolean().nullable().exactOptional(),
  canViewSdkKey: z.boolean().nullable().exactOptional(),
  environmentAccesses: z
    .array(CreateOrUpdateEnvironmentAccessModelSchema)
    .nullable()
    .exactOptional(),
  name: z.string().min(0).max(255).nullable().exactOptional(),
  newEnvironmentAccessType: EnvironmentAccessTypeSchema.exactOptional(),
})

export type UpdatePermissionGroupRequest = z.infer<typeof UpdatePermissionGroupRequestSchema>

export const UpdateProductRequestSchema = z.strictObject({
  description: z.string().min(0).max(1000).nullable().exactOptional(),
  name: z.string().min(0).max(1000).nullable().exactOptional(),
})

export type UpdateProductRequest = z.infer<typeof UpdateProductRequestSchema>

export const UpdateSegmentModelSchema = z.strictObject({
  comparator: RolloutRuleComparatorSchema.exactOptional(),
  comparisonAttribute: z.string().min(0).max(1000).nullable().exactOptional(),
  comparisonValue: z.string().min(0).max(65535).nullable().exactOptional(),
  description: z.string().min(0).max(1000).nullable().exactOptional(),
  name: z.string().min(0).max(255).nullable().exactOptional(),
})

export type UpdateSegmentModel = z.infer<typeof UpdateSegmentModelSchema>

export const UpdateSettingValueModelSchema = z.strictObject({
  rolloutPercentageItems: z
    .array(RolloutPercentageItemModelSchema)
    .nullable()
    .meta({ description: 'The percentage rule collection.' })
    .exactOptional(),
  rolloutRules: z
    .array(RolloutRuleModelSchema)
    .nullable()
    .meta({ description: 'The targeting rule collection.' })
    .exactOptional(),
  value: z
    .any()
    .nullable()
    .meta({ description: 'The value to serve. It must respect the setting type.' })
    .exactOptional(),
})

export type UpdateSettingValueModel = z.infer<typeof UpdateSettingValueModelSchema>

export const UpdateTagModelSchema = z.strictObject({
  color: z.string().min(0).max(255).nullable().exactOptional(),
  name: z.string().min(0).max(255).nullable().exactOptional(),
})

export type UpdateTagModel = z.infer<typeof UpdateTagModelSchema>

export const UserModelSchema = z.strictObject({
  email: z.string().nullable().exactOptional(),
  fullName: z.string().nullable().exactOptional(),
  userId: z.string().nullable().exactOptional(),
})

export type UserModel = z.infer<typeof UserModelSchema>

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
  param: z.object({ configId: z.uuid() }),
  response: z.union([ConfigModelHaljsonSchema, ConfigModelSchema]),
})

export const putV1ConfigsConfigIdHandler = defineHandler({
  param: z.object({ configId: z.uuid() }),
  json: UpdateConfigRequestSchema,
  response: z.union([ConfigModelHaljsonSchema, ConfigModelSchema]),
})

export const deleteV1ConfigsConfigIdHandler = defineHandler({
  param: z.object({ configId: z.uuid() }),
})

export const getV1ConfigsConfigIdDeletedSettingsHandler = defineHandler({
  param: z.object({ configId: z.uuid() }),
  response: z.union([z.array(SettingModelHaljsonSchema), z.array(SettingModelSchema)]),
})

export const getV1ConfigsConfigIdEnvironmentsEnvironmentIdHandler = defineHandler({
  param: z.object({ configId: z.uuid(), environmentId: z.uuid() }),
  response: SdkKeysModelSchema,
})

export const getV1ConfigsConfigIdEnvironmentsEnvironmentIdValuesHandler = defineHandler({
  param: z.object({ configId: z.uuid(), environmentId: z.uuid() }),
  response: ConfigSettingValuesModelSchema,
})

export const getV1ConfigsConfigIdSettingsHandler = defineHandler({
  param: z.object({ configId: z.uuid() }),
  response: z.union([z.array(SettingModelHaljsonSchema), z.array(SettingModelSchema)]),
})

export const postV1ConfigsConfigIdSettingsHandler = defineHandler({
  param: z.object({ configId: z.uuid() }),
  json: CreateSettingInitialValuesSchema,
  response: z.union([SettingModelHaljsonSchema, SettingModelSchema]),
})

export const getV1EnvironmentsEnvironmentIdHandler = defineHandler({
  param: z.object({ environmentId: z.uuid() }),
  response: z.union([EnvironmentModelHaljsonSchema, EnvironmentModelSchema]),
})

export const putV1EnvironmentsEnvironmentIdHandler = defineHandler({
  param: z.object({ environmentId: z.uuid() }),
  json: UpdateEnvironmentModelSchema,
  response: z.union([EnvironmentModelHaljsonSchema, EnvironmentModelSchema]),
})

export const deleteV1EnvironmentsEnvironmentIdHandler = defineHandler({
  param: z.object({ environmentId: z.uuid() }),
})

export const postV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKeyHandler =
  defineHandler({
    param: z.object({
      environmentId: z.uuid(),
      settingId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      integrationLinkType: IntegrationLinkTypeSchema,
      key: z.string(),
    }),
    json: AddOrUpdateIntegrationLinkModelSchema,
    response: IntegrationLinkModelSchema,
  })

export const deleteV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKeyHandler =
  defineHandler({
    param: z.object({
      environmentId: z.uuid(),
      settingId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      integrationLinkType: IntegrationLinkTypeSchema,
      key: z.string(),
    }),
    response: DeleteIntegrationLinkModelSchema,
  })

export const getV1EnvironmentsEnvironmentIdSettingsSettingIdValueHandler = defineHandler({
  param: z.object({
    environmentId: z.uuid(),
    settingId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.union([SettingValueModelHaljsonSchema, SettingValueModelSchema]),
})

export const putV1EnvironmentsEnvironmentIdSettingsSettingIdValueHandler = defineHandler({
  param: z.object({
    environmentId: z.uuid(),
    settingId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({ reason: z.string().exactOptional() }),
  json: UpdateSettingValueModelSchema,
  response: z.union([SettingValueModelHaljsonSchema, SettingValueModelSchema]),
})

export const patchV1EnvironmentsEnvironmentIdSettingsSettingIdValueHandler = defineHandler({
  param: z.object({
    environmentId: z.uuid(),
    settingId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({ reason: z.string().exactOptional() }),
  json: JsonPatchSchema,
  response: z.union([SettingValueModelHaljsonSchema, SettingValueModelSchema]),
})

export const getV1IntegrationLinkIntegrationLinkTypeKeyDetailsHandler = defineHandler({
  param: z.object({ integrationLinkType: IntegrationLinkTypeSchema, key: z.string() }),
  response: IntegrationLinkDetailsModelSchema,
})

export const postV1JiraConnectHandler = defineHandler({ json: ConnectRequestSchema })

export const postV1JiraEnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksKeyHandler =
  defineHandler({
    param: z.object({
      environmentId: z.uuid(),
      settingId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      key: z.string(),
    }),
    json: AddOrUpdateJiraIntegrationLinkModelSchema,
    response: IntegrationLinkModelSchema,
  })

export const getV1MeHandler = defineHandler({ response: MeModelSchema })

export const getV1OrganizationsHandler = defineHandler({
  response: z.union([z.array(OrganizationModelHaljsonSchema), z.array(OrganizationModelSchema)]),
})

export const getV1OrganizationsOrganizationIdAuditlogsHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  query: z.object({
    productId: z.uuid().exactOptional(),
    configId: z.uuid().exactOptional(),
    environmentId: z.uuid().exactOptional(),
    auditLogType: z
      .preprocess((val) => (val === 'null' ? null : val), AuditLogTypeSchema.nullable())
      .exactOptional(),
    fromUtcDateTime: z.iso.datetime({ offset: true }).exactOptional(),
    toUtcDateTime: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: z.array(AuditLogItemModelSchema),
})

export const getV1OrganizationsOrganizationIdMembersHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  response: z.array(UserModelSchema),
})

export const postV1OrganizationsOrganizationIdMembersUserIdHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), userId: z.string() }),
  json: AddUserToGroupRequestSchema,
})

export const deleteV1OrganizationsOrganizationIdMembersUserIdHandler = defineHandler({
  param: z.object({ organizationId: z.uuid(), userId: z.string() }),
})

export const postV1OrganizationsOrganizationIdProductsHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  json: CreateProductRequestSchema,
  response: z.union([ProductModelHaljsonSchema, ProductModelSchema]),
})

export const getV1PermissionsPermissionGroupIdHandler = defineHandler({
  param: z.object({ permissionGroupId: z.coerce.bigint().pipe(z.int64()) }),
  response: z.union([PermissionGroupModelHaljsonSchema, PermissionGroupModelSchema]),
})

export const putV1PermissionsPermissionGroupIdHandler = defineHandler({
  param: z.object({ permissionGroupId: z.coerce.bigint().pipe(z.int64()) }),
  json: UpdatePermissionGroupRequestSchema,
  response: z.union([PermissionGroupModelHaljsonSchema, PermissionGroupModelSchema]),
})

export const deleteV1PermissionsPermissionGroupIdHandler = defineHandler({
  param: z.object({ permissionGroupId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getV1ProductsHandler = defineHandler({
  response: z.union([z.array(ProductModelHaljsonSchema), z.array(ProductModelSchema)]),
})

export const getV1ProductsProductIdHandler = defineHandler({
  param: z.object({ productId: z.uuid() }),
  response: z.union([ProductModelHaljsonSchema, ProductModelSchema]),
})

export const putV1ProductsProductIdHandler = defineHandler({
  param: z.object({ productId: z.uuid() }),
  json: UpdateProductRequestSchema,
  response: z.union([ProductModelHaljsonSchema, ProductModelSchema]),
})

export const deleteV1ProductsProductIdHandler = defineHandler({
  param: z.object({ productId: z.uuid() }),
})

export const getV1ProductsProductIdAuditlogsHandler = defineHandler({
  param: z.object({ productId: z.uuid() }),
  query: z.object({
    configId: z.uuid().exactOptional(),
    environmentId: z.uuid().exactOptional(),
    auditLogType: z
      .preprocess((val) => (val === 'null' ? null : val), AuditLogTypeSchema.nullable())
      .exactOptional(),
    fromUtcDateTime: z.iso.datetime({ offset: true }).exactOptional(),
    toUtcDateTime: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: z.array(AuditLogItemModelSchema),
})

export const getV1ProductsProductIdConfigsHandler = defineHandler({
  param: z.object({ productId: z.uuid() }),
  response: z.union([z.array(ConfigModelHaljsonSchema), z.array(ConfigModelSchema)]),
})

export const postV1ProductsProductIdConfigsHandler = defineHandler({
  param: z.object({ productId: z.uuid() }),
  json: CreateConfigRequestSchema,
  response: z.union([ConfigModelHaljsonSchema, ConfigModelSchema]),
})

export const getV1ProductsProductIdEnvironmentsHandler = defineHandler({
  param: z.object({ productId: z.uuid() }),
  response: z.union([z.array(EnvironmentModelHaljsonSchema), z.array(EnvironmentModelSchema)]),
})

export const postV1ProductsProductIdEnvironmentsHandler = defineHandler({
  param: z.object({ productId: z.uuid() }),
  json: CreateEnvironmentModelSchema,
  response: z.union([EnvironmentModelHaljsonSchema, EnvironmentModelSchema]),
})

export const getV1ProductsProductIdMembersHandler = defineHandler({
  param: z.object({ productId: z.uuid() }),
  response: z.array(MemberModelSchema),
})

export const postV1ProductsProductIdMembersInviteHandler = defineHandler({
  param: z.object({ productId: z.uuid() }),
  json: InviteMembersRequestSchema,
})

export const deleteV1ProductsProductIdMembersUserIdHandler = defineHandler({
  param: z.object({ productId: z.uuid(), userId: z.string() }),
})

export const getV1ProductsProductIdPermissionsHandler = defineHandler({
  param: z.object({ productId: z.uuid() }),
  response: z.union([
    z.array(PermissionGroupModelHaljsonSchema),
    z.array(PermissionGroupModelSchema),
  ]),
})

export const postV1ProductsProductIdPermissionsHandler = defineHandler({
  param: z.object({ productId: z.uuid() }),
  json: CreatePermissionGroupRequestSchema,
  response: z.union([PermissionGroupModelHaljsonSchema, PermissionGroupModelSchema]),
})

export const getV1ProductsProductIdSegmentsHandler = defineHandler({
  param: z.object({ productId: z.uuid() }),
  response: z.union([z.array(SegmentListModelHaljsonSchema), z.array(SegmentListModelSchema)]),
})

export const postV1ProductsProductIdSegmentsHandler = defineHandler({
  param: z.object({ productId: z.uuid() }),
  json: CreateSegmentModelSchema,
  response: z.union([SegmentModelHaljsonSchema, SegmentModelSchema]),
})

export const getV1ProductsProductIdTagsHandler = defineHandler({
  param: z.object({ productId: z.uuid() }),
  response: z.union([z.array(TagModelHaljsonSchema), z.array(TagModelSchema)]),
})

export const postV1ProductsProductIdTagsHandler = defineHandler({
  param: z.object({ productId: z.uuid() }),
  json: CreateTagModelSchema,
  response: z.union([TagModelHaljsonSchema, TagModelSchema]),
})

export const getV1SegmentsSegmentIdHandler = defineHandler({
  param: z.object({ segmentId: z.uuid() }),
  response: z.union([SegmentModelHaljsonSchema, SegmentModelSchema]),
})

export const putV1SegmentsSegmentIdHandler = defineHandler({
  param: z.object({ segmentId: z.uuid() }),
  json: UpdateSegmentModelSchema,
  response: z.union([SegmentModelHaljsonSchema, SegmentModelSchema]),
})

export const deleteV1SegmentsSegmentIdHandler = defineHandler({
  param: z.object({ segmentId: z.uuid() }),
})

export const getV1SettingsSettingIdHandler = defineHandler({
  param: z.object({
    settingId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.union([SettingModelHaljsonSchema, SettingModelSchema]),
})

export const deleteV1SettingsSettingIdHandler = defineHandler({
  param: z.object({
    settingId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const patchV1SettingsSettingIdHandler = defineHandler({
  param: z.object({
    settingId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: JsonPatchSchema,
  response: z.union([SettingModelHaljsonSchema, SettingModelSchema]),
})

export const getV1SettingsSettingKeyOrIdValueHandler = defineHandler({
  param: z.object({ settingKeyOrId: z.string() }),
  header: z.object({ 'x-configcat-sdkkey': z.string().exactOptional() }),
  response: z.union([SettingValueModelHaljsonSchema, SettingValueModelSchema]),
})

export const putV1SettingsSettingKeyOrIdValueHandler = defineHandler({
  param: z.object({ settingKeyOrId: z.string() }),
  query: z.object({ reason: z.string().exactOptional() }),
  header: z.object({ 'x-configcat-sdkkey': z.string().exactOptional() }),
  json: UpdateSettingValueModelSchema,
  response: z.union([SettingValueModelHaljsonSchema, SettingValueModelSchema]),
})

export const patchV1SettingsSettingKeyOrIdValueHandler = defineHandler({
  param: z.object({ settingKeyOrId: z.string() }),
  query: z.object({ reason: z.string().exactOptional() }),
  header: z.object({ 'x-configcat-sdkkey': z.string().exactOptional() }),
  json: JsonPatchSchema,
  response: z.union([SettingValueModelHaljsonSchema, SettingValueModelSchema]),
})

export const getV1TagsTagIdHandler = defineHandler({
  param: z.object({ tagId: z.coerce.bigint().pipe(z.int64()) }),
  response: z.union([TagModelHaljsonSchema, TagModelSchema]),
})

export const putV1TagsTagIdHandler = defineHandler({
  param: z.object({ tagId: z.coerce.bigint().pipe(z.int64()) }),
  json: UpdateTagModelSchema,
  response: z.union([TagModelHaljsonSchema, TagModelSchema]),
})

export const deleteV1TagsTagIdHandler = defineHandler({
  param: z.object({ tagId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getV1TagsTagIdSettingsHandler = defineHandler({
  param: z.object({ tagId: z.coerce.bigint().pipe(z.int64()) }),
  response: z.union([z.array(SettingModelHaljsonSchema), z.array(SettingModelSchema)]),
})
