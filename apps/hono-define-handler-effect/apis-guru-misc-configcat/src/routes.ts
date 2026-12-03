import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AccessTypeSchema = Schema.Literals(['readOnly', 'full', 'custom'])

export type AccessType = Schema.Schema.Type<typeof AccessTypeSchema>

export const AddOrUpdateIntegrationLinkModelSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
      ),
    ),
    url: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['description', 'url'].includes(key)),
  ),
)

export type AddOrUpdateIntegrationLinkModel = Schema.Schema.Type<
  typeof AddOrUpdateIntegrationLinkModelSchema
>

export const AddOrUpdateJiraIntegrationLinkModelSchema = Schema.StructWithRest(
  Schema.Struct({
    clientKey: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
      ),
    ),
    jiraJwtToken: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 15000, {
        expected: 'a string of at most 15000 characters',
      }),
    ),
    url: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['clientKey', 'description', 'jiraJwtToken', 'url'].includes(key),
    ),
  ),
)

export type AddOrUpdateJiraIntegrationLinkModel = Schema.Schema.Type<
  typeof AddOrUpdateJiraIntegrationLinkModelSchema
>

export const AddUserToGroupRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    permissionGroupIds: Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['permissionGroupIds'].includes(key)),
  ),
)

export type AddUserToGroupRequest = Schema.Schema.Type<typeof AddUserToGroupRequestSchema>

export const AuditLogTypeSchema = Schema.Literals([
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

export type AuditLogType = Schema.Schema.Type<typeof AuditLogTypeSchema>

export const AuditLogItemModelSchema = Schema.StructWithRest(
  Schema.Struct({
    actionTarget: Schema.optionalKey(Schema.NullOr(Schema.String)),
    auditLogDateTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    auditLogId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    auditLogType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    auditLogTypeEnum: Schema.optionalKey(AuditLogTypeSchema),
    details: Schema.optionalKey(Schema.NullOr(Schema.String)),
    userEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
    userName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    where: Schema.optionalKey(Schema.NullOr(Schema.String)),
    why: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'actionTarget',
        'auditLogDateTime',
        'auditLogId',
        'auditLogType',
        'auditLogTypeEnum',
        'details',
        'userEmail',
        'userName',
        'where',
        'why',
      ].includes(key),
    ),
  ),
)

export type AuditLogItemModel = Schema.Schema.Type<typeof AuditLogItemModelSchema>

export const ReferenceLineSchema = Schema.StructWithRest(
  Schema.Struct({
    lineNumber: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The line number of the reference line.',
    }),
    lineText: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
      ).annotate({ description: 'The content of the reference line.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['lineNumber', 'lineText'].includes(key)),
  ),
)

export type ReferenceLine = Schema.Schema.Type<typeof ReferenceLineSchema>

export const ReferenceLinesSchema = Schema.StructWithRest(
  Schema.Struct({
    file: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        "The file's name in where the code reference has been found. (Appears on the ConfigCat Dashboard)",
    }),
    fileUrl: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
      ).annotate({
        description: "The file's url. (Used to point to the file on the repository's website)",
      }),
    ),
    postLines: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ReferenceLineSchema)).annotate({
        description: 'The lines after the actual reference line.',
      }),
    ),
    preLines: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ReferenceLineSchema)).annotate({
        description: 'The lines before the actual reference line.',
      }),
    ),
    referenceLine: ReferenceLineSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['file', 'fileUrl', 'postLines', 'preLines', 'referenceLine'].includes(key),
    ),
  ),
)

export type ReferenceLines = Schema.Schema.Type<typeof ReferenceLinesSchema>

export const FlagReferenceSchema = Schema.StructWithRest(
  Schema.Struct({
    references: Schema.Array(ReferenceLinesSchema).annotate({
      description: 'The actual references to the given Feature Flag or Setting.',
    }),
    settingId: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The identifier of the Feature Flag or Setting the code reference belongs to.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['references', 'settingId'].includes(key)),
  ),
)

export type FlagReference = Schema.Schema.Type<typeof FlagReferenceSchema>

export const CodeReferenceRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    activeBranches: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description:
          'The currently active branches of the repository. Each previously uploaded report that belongs to a non-reported active branch is being deleted.',
      }),
    ),
    branch: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        'The source control branch on where the scan was performed. (Source of the branch selector on the ConfigCat Dashboard)',
    }),
    commitHash: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ).annotate({
        description: "The related commit's hash. (Appears on the ConfigCat Dashboard)",
      }),
    ),
    commitUrl: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
      ).annotate({ description: "The related commit's URL. (Appears on the ConfigCat Dashboard)" }),
    ),
    configId: Schema.String.check(Schema.isUUID()).annotate({
      description: "The Config's identifier the scanning was performed against.",
    }),
    flagReferences: Schema.optionalKey(
      Schema.NullOr(Schema.Array(FlagReferenceSchema)).annotate({
        description: 'The actual code reference collection.',
      }),
    ),
    repository: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        'The source control repository that contains the scanned code. (Source of the repository selector on the ConfigCat Dashboard)',
    }),
    uploader: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ).annotate({ description: "The scanning tool's name. (Appears on the ConfigCat Dashboard)" }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'activeBranches',
        'branch',
        'commitHash',
        'commitUrl',
        'configId',
        'flagReferences',
        'repository',
        'uploader',
      ].includes(key),
    ),
  ),
)

export type CodeReferenceRequest = Schema.Schema.Type<typeof CodeReferenceRequestSchema>

export const OrganizationModelSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    organizationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['name', 'organizationId'].includes(key)),
  ),
)

export type OrganizationModel = Schema.Schema.Type<typeof OrganizationModelSchema>

export const ProductModelSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    organization: Schema.optionalKey(OrganizationModelSchema),
    productId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    reasonRequired: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['description', 'name', 'order', 'organization', 'productId', 'reasonRequired'].includes(key),
    ),
  ),
)

export type ProductModel = Schema.Schema.Type<typeof ProductModelSchema>

export const ConfigModelSchema = Schema.StructWithRest(
  Schema.Struct({
    configId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    product: Schema.optionalKey(ProductModelSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['configId', 'description', 'name', 'order', 'product'].includes(key),
    ),
  ),
)

export type ConfigModel = Schema.Schema.Type<typeof ConfigModelSchema>

export const ConfigModelHaljsonSchema = Schema.Struct({
  _embedded: Schema.optionalKey(
    Schema.Struct({
      product: Schema.optionalKey(
        Schema.Struct({
          _embedded: Schema.optionalKey(
            Schema.Struct({
              organization: Schema.optionalKey(
                Schema.Struct({
                  _links: Schema.optionalKey(
                    Schema.Struct({
                      members: Schema.optionalKey(Schema.String),
                      products: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  organizationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
                }),
              ),
            }),
          ),
          _links: Schema.optionalKey(
            Schema.Struct({
              configs: Schema.optionalKey(Schema.String),
              environments: Schema.optionalKey(Schema.String),
              members: Schema.optionalKey(Schema.String),
              'permission-groups': Schema.optionalKey(Schema.String),
              segments: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
              tags: Schema.optionalKey(Schema.String),
            }),
          ),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          productId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          reasonRequired: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    }),
  ),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(Schema.String),
      settings: Schema.optionalKey(Schema.String),
    }),
  ),
  configId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type ConfigModelHaljson = Schema.Schema.Type<typeof ConfigModelHaljsonSchema>

export const IntegrationLinkTypeSchema = Schema.Literals(['trello', 'jira', 'monday'])

export type IntegrationLinkType = Schema.Schema.Type<typeof IntegrationLinkTypeSchema>

export const IntegrationLinkModelSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    integrationLinkType: Schema.optionalKey(IntegrationLinkTypeSchema),
    key: Schema.optionalKey(Schema.NullOr(Schema.String)),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['description', 'integrationLinkType', 'key', 'url'].includes(key),
    ),
  ),
)

export type IntegrationLinkModel = Schema.Schema.Type<typeof IntegrationLinkModelSchema>

export const RolloutPercentageItemModelSchema = Schema.StructWithRest(
  Schema.Struct({
    percentage: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The percentage value for the rule.' }),
    value: Schema.optionalKey(
      Schema.NullOr(Schema.Unknown).annotate({
        description:
          'The value to serve when the user falls in the percentage rule. It must respect the setting type.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['percentage', 'value'].includes(key)),
  ),
)

export type RolloutPercentageItemModel = Schema.Schema.Type<typeof RolloutPercentageItemModelSchema>

export const RolloutRuleComparatorSchema = Schema.Literals([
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

export type RolloutRuleComparator = Schema.Schema.Type<typeof RolloutRuleComparatorSchema>

export const SegmentComparatorSchema = Schema.Literals(['isIn', 'isNotIn'])

export type SegmentComparator = Schema.Schema.Type<typeof SegmentComparatorSchema>

export const RolloutRuleModelSchema = Schema.StructWithRest(
  Schema.Struct({
    comparator: Schema.optionalKey(RolloutRuleComparatorSchema),
    comparisonAttribute: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
      ).annotate({ description: 'The user attribute to compare.' }),
    ),
    comparisonValue: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 65535, {
            expected: 'a string of at most 65535 characters',
          }),
        ),
      ).annotate({ description: 'The value to compare against.' }),
    ),
    segmentComparator: Schema.optionalKey(SegmentComparatorSchema),
    segmentId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'The segment to compare against.',
      }),
    ),
    value: Schema.optionalKey(
      Schema.NullOr(Schema.Unknown).annotate({
        description:
          'The value to serve when the comparison matches. It must respect the setting type.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'comparator',
        'comparisonAttribute',
        'comparisonValue',
        'segmentComparator',
        'segmentId',
        'value',
      ].includes(key),
    ),
  ),
)

export type RolloutRuleModel = Schema.Schema.Type<typeof RolloutRuleModelSchema>

export const SettingTypeSchema = Schema.Literals(['boolean', 'string', 'int', 'double'])

export type SettingType = Schema.Schema.Type<typeof SettingTypeSchema>

export const SettingDataModelSchema = Schema.StructWithRest(
  Schema.Struct({
    createdAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    creatorEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
    creatorFullName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    hint: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isWatching: Schema.optionalKey(Schema.Boolean),
    key: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    settingId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    settingType: Schema.optionalKey(SettingTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'createdAt',
        'creatorEmail',
        'creatorFullName',
        'hint',
        'isWatching',
        'key',
        'name',
        'order',
        'settingId',
        'settingType',
      ].includes(key),
    ),
  ),
)

export type SettingDataModel = Schema.Schema.Type<typeof SettingDataModelSchema>

export const SettingTagModelSchema = Schema.StructWithRest(
  Schema.Struct({
    color: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    settingTagId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    tagId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['color', 'name', 'settingTagId', 'tagId'].includes(key)),
  ),
)

export type SettingTagModel = Schema.Schema.Type<typeof SettingTagModelSchema>

export const ConfigSettingValueModelSchema = Schema.StructWithRest(
  Schema.Struct({
    integrationLinks: Schema.optionalKey(Schema.NullOr(Schema.Array(IntegrationLinkModelSchema))),
    lastUpdaterUserEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastUpdaterUserFullName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    rolloutPercentageItems: Schema.optionalKey(
      Schema.NullOr(Schema.Array(RolloutPercentageItemModelSchema)).annotate({
        description: 'The percentage rule collection.',
      }),
    ),
    rolloutRules: Schema.optionalKey(
      Schema.NullOr(Schema.Array(RolloutRuleModelSchema)).annotate({
        description: 'The targeting rule collection.',
      }),
    ),
    setting: Schema.optionalKey(SettingDataModelSchema),
    settingTags: Schema.optionalKey(Schema.NullOr(Schema.Array(SettingTagModelSchema))),
    updatedAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    value: Schema.optionalKey(
      Schema.NullOr(Schema.Unknown).annotate({
        description: 'The value to serve. It must respect the setting type.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'integrationLinks',
        'lastUpdaterUserEmail',
        'lastUpdaterUserFullName',
        'rolloutPercentageItems',
        'rolloutRules',
        'setting',
        'settingTags',
        'updatedAt',
        'value',
      ].includes(key),
    ),
  ),
)

export type ConfigSettingValueModel = Schema.Schema.Type<typeof ConfigSettingValueModelSchema>

export const EnvironmentModelSchema = Schema.StructWithRest(
  Schema.Struct({
    color: Schema.optionalKey(Schema.NullOr(Schema.String)),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    environmentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    product: Schema.optionalKey(ProductModelSchema),
    reasonRequired: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'color',
        'description',
        'environmentId',
        'name',
        'order',
        'product',
        'reasonRequired',
      ].includes(key),
    ),
  ),
)

export type EnvironmentModel = Schema.Schema.Type<typeof EnvironmentModelSchema>

export const ConfigSettingValuesModelSchema = Schema.StructWithRest(
  Schema.Struct({
    config: Schema.optionalKey(ConfigModelSchema),
    environment: Schema.optionalKey(EnvironmentModelSchema),
    readOnly: Schema.optionalKey(Schema.Boolean),
    settingValues: Schema.optionalKey(Schema.NullOr(Schema.Array(ConfigSettingValueModelSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['config', 'environment', 'readOnly', 'settingValues'].includes(key),
    ),
  ),
)

export type ConfigSettingValuesModel = Schema.Schema.Type<typeof ConfigSettingValuesModelSchema>

export const ConnectRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    clientKey: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
    jiraJwtToken: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 15000, {
        expected: 'a string of at most 15000 characters',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['clientKey', 'jiraJwtToken'].includes(key)),
  ),
)

export type ConnectRequest = Schema.Schema.Type<typeof ConnectRequestSchema>

export const CreateConfigRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
      ),
    ),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['description', 'name'].includes(key)),
  ),
)

export type CreateConfigRequest = Schema.Schema.Type<typeof CreateConfigRequestSchema>

export const CreateEnvironmentModelSchema = Schema.StructWithRest(
  Schema.Struct({
    color: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
      ),
    ),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['color', 'description', 'name'].includes(key)),
  ),
)

export type CreateEnvironmentModel = Schema.Schema.Type<typeof CreateEnvironmentModelSchema>

export const EnvironmentAccessTypeSchema = Schema.Literals(['full', 'readOnly', 'none'])

export type EnvironmentAccessType = Schema.Schema.Type<typeof EnvironmentAccessTypeSchema>

export const CreateOrUpdateEnvironmentAccessModelSchema = Schema.StructWithRest(
  Schema.Struct({
    color: Schema.optionalKey(Schema.NullOr(Schema.String)),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    environmentAccessType: Schema.optionalKey(EnvironmentAccessTypeSchema),
    environmentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    reasonRequired: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'color',
        'description',
        'environmentAccessType',
        'environmentId',
        'name',
        'order',
        'reasonRequired',
      ].includes(key),
    ),
  ),
)

export type CreateOrUpdateEnvironmentAccessModel = Schema.Schema.Type<
  typeof CreateOrUpdateEnvironmentAccessModelSchema
>

export const CreatePermissionGroupRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accessType: Schema.optionalKey(AccessTypeSchema),
    canCreateOrUpdateConfig: Schema.optionalKey(Schema.Boolean),
    canCreateOrUpdateEnvironment: Schema.optionalKey(Schema.Boolean),
    canCreateOrUpdateSegments: Schema.optionalKey(Schema.Boolean),
    canCreateOrUpdateSetting: Schema.optionalKey(Schema.Boolean),
    canCreateOrUpdateTag: Schema.optionalKey(Schema.Boolean),
    canDeleteConfig: Schema.optionalKey(Schema.Boolean),
    canDeleteEnvironment: Schema.optionalKey(Schema.Boolean),
    canDeleteSegments: Schema.optionalKey(Schema.Boolean),
    canDeleteSetting: Schema.optionalKey(Schema.Boolean),
    canDeleteTag: Schema.optionalKey(Schema.Boolean),
    canManageIntegrations: Schema.optionalKey(Schema.Boolean),
    canManageMembers: Schema.optionalKey(Schema.Boolean),
    canManageProductPreferences: Schema.optionalKey(Schema.Boolean),
    canManageWebhook: Schema.optionalKey(Schema.Boolean),
    canRotateSdkKey: Schema.optionalKey(Schema.Boolean),
    canTagSetting: Schema.optionalKey(Schema.Boolean),
    canUseExportImport: Schema.optionalKey(Schema.Boolean),
    canViewProductAuditLog: Schema.optionalKey(Schema.Boolean),
    canViewProductStatistics: Schema.optionalKey(Schema.Boolean),
    canViewSdkKey: Schema.optionalKey(Schema.Boolean),
    environmentAccesses: Schema.optionalKey(
      Schema.NullOr(Schema.Array(CreateOrUpdateEnvironmentAccessModelSchema)),
    ),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
    newEnvironmentAccessType: Schema.optionalKey(EnvironmentAccessTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accessType',
        'canCreateOrUpdateConfig',
        'canCreateOrUpdateEnvironment',
        'canCreateOrUpdateSegments',
        'canCreateOrUpdateSetting',
        'canCreateOrUpdateTag',
        'canDeleteConfig',
        'canDeleteEnvironment',
        'canDeleteSegments',
        'canDeleteSetting',
        'canDeleteTag',
        'canManageIntegrations',
        'canManageMembers',
        'canManageProductPreferences',
        'canManageWebhook',
        'canRotateSdkKey',
        'canTagSetting',
        'canUseExportImport',
        'canViewProductAuditLog',
        'canViewProductStatistics',
        'canViewSdkKey',
        'environmentAccesses',
        'name',
        'newEnvironmentAccessType',
      ].includes(key),
    ),
  ),
)

export type CreatePermissionGroupRequest = Schema.Schema.Type<
  typeof CreatePermissionGroupRequestSchema
>

export const CreateProductRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
      ),
    ),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['description', 'name'].includes(key)),
  ),
)

export type CreateProductRequest = Schema.Schema.Type<typeof CreateProductRequestSchema>

export const CreateSegmentModelSchema = Schema.StructWithRest(
  Schema.Struct({
    comparator: RolloutRuleComparatorSchema,
    comparisonAttribute: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ),
    comparisonValue: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 65535, {
        expected: 'a string of at most 65535 characters',
      }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
      ),
    ),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['comparator', 'comparisonAttribute', 'comparisonValue', 'description', 'name'].includes(key),
    ),
  ),
)

export type CreateSegmentModel = Schema.Schema.Type<typeof CreateSegmentModelSchema>

export const InitialValueSchema = Schema.StructWithRest(
  Schema.Struct({
    environmentId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'The ID of the Environment where the initial value should be set.',
      }),
    ),
    value: Schema.optionalKey(
      Schema.NullOr(Schema.Unknown).annotate({
        description:
          'The initial value in the given Environment. It must respect the setting type.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['environmentId', 'value'].includes(key)),
  ),
)

export type InitialValue = Schema.Schema.Type<typeof InitialValueSchema>

export const CreateSettingInitialValuesSchema = Schema.StructWithRest(
  Schema.Struct({
    hint: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
      ).annotate({
        description: 'A short description for the setting, shown on the Dashboard UI.',
      }),
    ),
    initialValues: Schema.optionalKey(
      Schema.NullOr(Schema.Array(InitialValueSchema)).annotate({
        description:
          'Optional, initial values of the feature flag or setting in the given Environments.',
      }),
    ),
    key: Schema.String.check(
      Schema.isPattern(/^[a-zA-Z]+[a-zA-Z0-9_]*/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The key of the setting.' }),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The name of the setting, shown on the Dashboard UI.' }),
    settingType: SettingTypeSchema,
    tags: Schema.optionalKey(
      Schema.NullOr(
        Schema.Array(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        ),
      ).annotate({ description: 'The IDs of the tags which are attached to the setting.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['hint', 'initialValues', 'key', 'name', 'settingType', 'tags'].includes(key),
    ),
  ),
)

export type CreateSettingInitialValues = Schema.Schema.Type<typeof CreateSettingInitialValuesSchema>

export const CreateTagModelSchema = Schema.StructWithRest(
  Schema.Struct({
    color: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
    ),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['color', 'name'].includes(key))),
)

export type CreateTagModel = Schema.Schema.Type<typeof CreateTagModelSchema>

export const DeleteIntegrationLinkModelSchema = Schema.StructWithRest(
  Schema.Struct({ hasRemainingIntegrationLink: Schema.optionalKey(Schema.Boolean) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['hasRemainingIntegrationLink'].includes(key)),
  ),
)

export type DeleteIntegrationLinkModel = Schema.Schema.Type<typeof DeleteIntegrationLinkModelSchema>

export const DeleteRepositoryReportsRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    branch: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ).annotate({
        description:
          "If it's set, only this branch's reports belonging to the given repository will be deleted.",
      }),
    ),
    configId: Schema.String.check(Schema.isUUID()).annotate({
      description: "The Config's identifier from where the reports should be deleted.",
    }),
    repository: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: "The source control repository which's reports should be deleted." }),
    settingId: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description:
          "If it's set, only this setting's reports belonging to the given repository will be deleted.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['branch', 'configId', 'repository', 'settingId'].includes(key),
    ),
  ),
)

export type DeleteRepositoryReportsRequest = Schema.Schema.Type<
  typeof DeleteRepositoryReportsRequestSchema
>

export const EnvironmentAccessModelSchema = Schema.StructWithRest(
  Schema.Struct({
    color: Schema.optionalKey(Schema.NullOr(Schema.String)),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    environmentAccessType: Schema.optionalKey(EnvironmentAccessTypeSchema),
    environmentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    reasonRequired: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'color',
        'description',
        'environmentAccessType',
        'environmentId',
        'name',
        'order',
        'reasonRequired',
      ].includes(key),
    ),
  ),
)

export type EnvironmentAccessModel = Schema.Schema.Type<typeof EnvironmentAccessModelSchema>

export const EnvironmentModelHaljsonSchema = Schema.Struct({
  _embedded: Schema.optionalKey(
    Schema.Struct({
      product: Schema.optionalKey(
        Schema.Struct({
          _embedded: Schema.optionalKey(
            Schema.Struct({
              organization: Schema.optionalKey(
                Schema.Struct({
                  _links: Schema.optionalKey(
                    Schema.Struct({
                      members: Schema.optionalKey(Schema.String),
                      products: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  organizationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
                }),
              ),
            }),
          ),
          _links: Schema.optionalKey(
            Schema.Struct({
              configs: Schema.optionalKey(Schema.String),
              environments: Schema.optionalKey(Schema.String),
              members: Schema.optionalKey(Schema.String),
              'permission-groups': Schema.optionalKey(Schema.String),
              segments: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
              tags: Schema.optionalKey(Schema.String),
            }),
          ),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          productId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          reasonRequired: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    }),
  ),
  _links: Schema.optionalKey(Schema.Struct({ self: Schema.optionalKey(Schema.String) })),
  color: Schema.optionalKey(Schema.NullOr(Schema.String)),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  environmentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  reasonRequired: Schema.optionalKey(Schema.Boolean),
})

export type EnvironmentModelHaljson = Schema.Schema.Type<typeof EnvironmentModelHaljsonSchema>

export const IntegrationLinkDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    config: Schema.optionalKey(ConfigModelSchema),
    environment: Schema.optionalKey(EnvironmentModelSchema),
    product: Schema.optionalKey(ProductModelSchema),
    readOnly: Schema.optionalKey(Schema.Boolean),
    setting: Schema.optionalKey(SettingDataModelSchema),
    status: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['config', 'environment', 'product', 'readOnly', 'setting', 'status'].includes(key),
    ),
  ),
)

export type IntegrationLinkDetail = Schema.Schema.Type<typeof IntegrationLinkDetailSchema>

export const IntegrationLinkDetailsModelSchema = Schema.StructWithRest(
  Schema.Struct({
    allIntegrationLinkCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    details: Schema.optionalKey(
      Schema.NullOr(Schema.Array(IntegrationLinkDetailSchema)).annotate({ readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['allIntegrationLinkCount', 'details'].includes(key)),
  ),
)

export type IntegrationLinkDetailsModel = Schema.Schema.Type<
  typeof IntegrationLinkDetailsModelSchema
>

export const InviteMembersRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    emails: Schema.Array(Schema.String),
    permissionGroupId: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['emails', 'permissionGroupId'].includes(key)),
  ),
)

export type InviteMembersRequest = Schema.Schema.Type<typeof InviteMembersRequestSchema>

export const JsonNodeOptionsSchema = Schema.StructWithRest(
  Schema.Struct({ propertyNameCaseInsensitive: Schema.optionalKey(Schema.Boolean) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['propertyNameCaseInsensitive'].includes(key)),
  ),
)

export type JsonNodeOptions = Schema.Schema.Type<typeof JsonNodeOptionsSchema>

type JsonNodeType = {
  options?: Schema.Schema.Type<typeof JsonNodeOptionsSchema>
  parent?: JsonNodeType
  root?: JsonNodeType
}

export const JsonNodeSchema: Schema.Codec<JsonNodeType, unknown> = Schema.StructWithRest(
  Schema.Struct({
    options: Schema.optionalKey(JsonNodeOptionsSchema),
    parent: Schema.optionalKey(Schema.suspend(() => JsonNodeSchema)),
    root: Schema.optionalKey(Schema.suspend(() => JsonNodeSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['options', 'parent', 'root'].includes(key)),
  ),
)

export type JsonNode = Schema.Schema.Type<typeof JsonNodeSchema>

export const JsonPointerKindSchema = Schema.Literals(['unspecified', 'plain', 'uriEncoded'])

export type JsonPointerKind = Schema.Schema.Type<typeof JsonPointerKindSchema>

export const PointerSegmentSchema = Schema.StructWithRest(
  Schema.Struct({
    source: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
    value: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['source', 'value'].includes(key)),
  ),
)

export type PointerSegment = Schema.Schema.Type<typeof PointerSegmentSchema>

export const JsonPointerSchema = Schema.StructWithRest(
  Schema.Struct({
    isUriEncoded: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    kind: Schema.optionalKey(JsonPointerKindSchema),
    segments: Schema.optionalKey(
      Schema.NullOr(Schema.Array(PointerSegmentSchema)).annotate({ readOnly: true }),
    ),
    source: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['isUriEncoded', 'kind', 'segments', 'source'].includes(key)),
  ),
)

export type JsonPointer = Schema.Schema.Type<typeof JsonPointerSchema>

export const OperationTypeSchema = Schema.Literals([
  'unknown',
  'add',
  'remove',
  'replace',
  'move',
  'copy',
  'test',
])

export type OperationType = Schema.Schema.Type<typeof OperationTypeSchema>

export const PatchOperationSchema = Schema.StructWithRest(
  Schema.Struct({
    from: Schema.optionalKey(JsonPointerSchema),
    op: Schema.optionalKey(OperationTypeSchema),
    path: Schema.optionalKey(JsonPointerSchema),
    value: Schema.optionalKey(JsonNodeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['from', 'op', 'path', 'value'].includes(key)),
  ),
)

export type PatchOperation = Schema.Schema.Type<typeof PatchOperationSchema>

export const JsonPatchSchema = Schema.StructWithRest(
  Schema.Struct({
    operations: Schema.optionalKey(Schema.NullOr(Schema.Array(PatchOperationSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['operations'].includes(key))),
)

export type JsonPatch = Schema.Schema.Type<typeof JsonPatchSchema>

export const MeModelSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
    fullName: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['email', 'fullName'].includes(key)),
  ),
)

export type MeModel = Schema.Schema.Type<typeof MeModelSchema>

export const MemberModelSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    fullName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    permissionGroupId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    productId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    userId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['email', 'fullName', 'permissionGroupId', 'productId', 'userId'].includes(key),
    ),
  ),
)

export type MemberModel = Schema.Schema.Type<typeof MemberModelSchema>

export const OrganizationModelHaljsonSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Struct({
      members: Schema.optionalKey(Schema.String),
      products: Schema.optionalKey(Schema.String),
    }),
  ),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  organizationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type OrganizationModelHaljson = Schema.Schema.Type<typeof OrganizationModelHaljsonSchema>

export const PermissionGroupModelSchema = Schema.StructWithRest(
  Schema.Struct({
    accessType: Schema.optionalKey(AccessTypeSchema),
    canCreateOrUpdateConfig: Schema.optionalKey(Schema.Boolean),
    canCreateOrUpdateEnvironment: Schema.optionalKey(Schema.Boolean),
    canCreateOrUpdateSegments: Schema.optionalKey(Schema.Boolean),
    canCreateOrUpdateSetting: Schema.optionalKey(Schema.Boolean),
    canCreateOrUpdateTag: Schema.optionalKey(Schema.Boolean),
    canDeleteConfig: Schema.optionalKey(Schema.Boolean),
    canDeleteEnvironment: Schema.optionalKey(Schema.Boolean),
    canDeleteSegments: Schema.optionalKey(Schema.Boolean),
    canDeleteSetting: Schema.optionalKey(Schema.Boolean),
    canDeleteTag: Schema.optionalKey(Schema.Boolean),
    canManageIntegrations: Schema.optionalKey(Schema.Boolean),
    canManageMembers: Schema.optionalKey(Schema.Boolean),
    canManageProductPreferences: Schema.optionalKey(Schema.Boolean),
    canManageWebhook: Schema.optionalKey(Schema.Boolean),
    canRotateSdkKey: Schema.optionalKey(Schema.Boolean),
    canTagSetting: Schema.optionalKey(Schema.Boolean),
    canUseExportImport: Schema.optionalKey(Schema.Boolean),
    canViewProductAuditLog: Schema.optionalKey(Schema.Boolean),
    canViewProductStatistics: Schema.optionalKey(Schema.Boolean),
    canViewSdkKey: Schema.optionalKey(Schema.Boolean),
    environmentAccesses: Schema.optionalKey(
      Schema.NullOr(Schema.Array(EnvironmentAccessModelSchema)),
    ),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    newEnvironmentAccessType: Schema.optionalKey(EnvironmentAccessTypeSchema),
    permissionGroupId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    product: Schema.optionalKey(ProductModelSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accessType',
        'canCreateOrUpdateConfig',
        'canCreateOrUpdateEnvironment',
        'canCreateOrUpdateSegments',
        'canCreateOrUpdateSetting',
        'canCreateOrUpdateTag',
        'canDeleteConfig',
        'canDeleteEnvironment',
        'canDeleteSegments',
        'canDeleteSetting',
        'canDeleteTag',
        'canManageIntegrations',
        'canManageMembers',
        'canManageProductPreferences',
        'canManageWebhook',
        'canRotateSdkKey',
        'canTagSetting',
        'canUseExportImport',
        'canViewProductAuditLog',
        'canViewProductStatistics',
        'canViewSdkKey',
        'environmentAccesses',
        'name',
        'newEnvironmentAccessType',
        'permissionGroupId',
        'product',
      ].includes(key),
    ),
  ),
)

export type PermissionGroupModel = Schema.Schema.Type<typeof PermissionGroupModelSchema>

export const PermissionGroupModelHaljsonSchema = Schema.Struct({
  _embedded: Schema.optionalKey(
    Schema.Struct({
      product: Schema.optionalKey(
        Schema.Struct({
          _embedded: Schema.optionalKey(
            Schema.Struct({
              organization: Schema.optionalKey(
                Schema.Struct({
                  _links: Schema.optionalKey(
                    Schema.Struct({
                      members: Schema.optionalKey(Schema.String),
                      products: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  organizationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
                }),
              ),
            }),
          ),
          _links: Schema.optionalKey(
            Schema.Struct({
              configs: Schema.optionalKey(Schema.String),
              environments: Schema.optionalKey(Schema.String),
              members: Schema.optionalKey(Schema.String),
              'permission-groups': Schema.optionalKey(Schema.String),
              segments: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
              tags: Schema.optionalKey(Schema.String),
            }),
          ),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          productId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          reasonRequired: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    }),
  ),
  _links: Schema.optionalKey(Schema.Struct({ self: Schema.optionalKey(Schema.String) })),
  accessType: Schema.optionalKey(AccessTypeSchema),
  canCreateOrUpdateConfig: Schema.optionalKey(Schema.Boolean),
  canCreateOrUpdateEnvironment: Schema.optionalKey(Schema.Boolean),
  canCreateOrUpdateSegments: Schema.optionalKey(Schema.Boolean),
  canCreateOrUpdateSetting: Schema.optionalKey(Schema.Boolean),
  canCreateOrUpdateTag: Schema.optionalKey(Schema.Boolean),
  canDeleteConfig: Schema.optionalKey(Schema.Boolean),
  canDeleteEnvironment: Schema.optionalKey(Schema.Boolean),
  canDeleteSegments: Schema.optionalKey(Schema.Boolean),
  canDeleteSetting: Schema.optionalKey(Schema.Boolean),
  canDeleteTag: Schema.optionalKey(Schema.Boolean),
  canManageIntegrations: Schema.optionalKey(Schema.Boolean),
  canManageMembers: Schema.optionalKey(Schema.Boolean),
  canManageProductPreferences: Schema.optionalKey(Schema.Boolean),
  canManageWebhook: Schema.optionalKey(Schema.Boolean),
  canRotateSdkKey: Schema.optionalKey(Schema.Boolean),
  canTagSetting: Schema.optionalKey(Schema.Boolean),
  canUseExportImport: Schema.optionalKey(Schema.Boolean),
  canViewProductAuditLog: Schema.optionalKey(Schema.Boolean),
  canViewProductStatistics: Schema.optionalKey(Schema.Boolean),
  canViewSdkKey: Schema.optionalKey(Schema.Boolean),
  environmentAccesses: Schema.optionalKey(
    Schema.NullOr(Schema.Array(EnvironmentAccessModelSchema)),
  ),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  newEnvironmentAccessType: Schema.optionalKey(EnvironmentAccessTypeSchema),
  permissionGroupId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type PermissionGroupModelHaljson = Schema.Schema.Type<
  typeof PermissionGroupModelHaljsonSchema
>

export const ProductModelHaljsonSchema = Schema.Struct({
  _embedded: Schema.optionalKey(
    Schema.Struct({
      organization: Schema.optionalKey(
        Schema.Struct({
          _links: Schema.optionalKey(
            Schema.Struct({
              members: Schema.optionalKey(Schema.String),
              products: Schema.optionalKey(Schema.String),
            }),
          ),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          organizationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    }),
  ),
  _links: Schema.optionalKey(
    Schema.Struct({
      configs: Schema.optionalKey(Schema.String),
      environments: Schema.optionalKey(Schema.String),
      members: Schema.optionalKey(Schema.String),
      'permission-groups': Schema.optionalKey(Schema.String),
      segments: Schema.optionalKey(Schema.String),
      self: Schema.optionalKey(Schema.String),
      tags: Schema.optionalKey(Schema.String),
    }),
  ),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  productId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  reasonRequired: Schema.optionalKey(Schema.Boolean),
})

export type ProductModelHaljson = Schema.Schema.Type<typeof ProductModelHaljsonSchema>

export const SdkKeysModelSchema = Schema.StructWithRest(
  Schema.Struct({
    primary: Schema.optionalKey(Schema.NullOr(Schema.String)),
    secondary: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['primary', 'secondary'].includes(key)),
  ),
)

export type SdkKeysModel = Schema.Schema.Type<typeof SdkKeysModelSchema>

export const SegmentListModelSchema = Schema.StructWithRest(
  Schema.Struct({
    createdAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    creatorEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
    creatorFullName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastUpdaterEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastUpdaterFullName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    product: Schema.optionalKey(ProductModelSchema),
    segmentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    updatedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    usage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'createdAt',
        'creatorEmail',
        'creatorFullName',
        'description',
        'lastUpdaterEmail',
        'lastUpdaterFullName',
        'name',
        'product',
        'segmentId',
        'updatedAt',
        'usage',
      ].includes(key),
    ),
  ),
)

export type SegmentListModel = Schema.Schema.Type<typeof SegmentListModelSchema>

export const SegmentListModelHaljsonSchema = Schema.Struct({
  _embedded: Schema.optionalKey(
    Schema.Struct({
      product: Schema.optionalKey(
        Schema.Struct({
          _embedded: Schema.optionalKey(
            Schema.Struct({
              organization: Schema.optionalKey(
                Schema.Struct({
                  _links: Schema.optionalKey(
                    Schema.Struct({
                      members: Schema.optionalKey(Schema.String),
                      products: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  organizationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
                }),
              ),
            }),
          ),
          _links: Schema.optionalKey(
            Schema.Struct({
              configs: Schema.optionalKey(Schema.String),
              environments: Schema.optionalKey(Schema.String),
              members: Schema.optionalKey(Schema.String),
              'permission-groups': Schema.optionalKey(Schema.String),
              segments: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
              tags: Schema.optionalKey(Schema.String),
            }),
          ),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          productId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          reasonRequired: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    }),
  ),
  _links: Schema.optionalKey(Schema.Struct({ self: Schema.optionalKey(Schema.String) })),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  creatorEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
  creatorFullName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  lastUpdaterEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
  lastUpdaterFullName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  segmentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  usage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type SegmentListModelHaljson = Schema.Schema.Type<typeof SegmentListModelHaljsonSchema>

export const SegmentModelSchema = Schema.StructWithRest(
  Schema.Struct({
    comparator: Schema.optionalKey(RolloutRuleComparatorSchema),
    comparisonAttribute: Schema.optionalKey(Schema.NullOr(Schema.String)),
    comparisonValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
    createdAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    creatorEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
    creatorFullName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastUpdaterEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastUpdaterFullName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    product: Schema.optionalKey(ProductModelSchema),
    segmentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    updatedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'comparator',
        'comparisonAttribute',
        'comparisonValue',
        'createdAt',
        'creatorEmail',
        'creatorFullName',
        'description',
        'lastUpdaterEmail',
        'lastUpdaterFullName',
        'name',
        'product',
        'segmentId',
        'updatedAt',
      ].includes(key),
    ),
  ),
)

export type SegmentModel = Schema.Schema.Type<typeof SegmentModelSchema>

export const SegmentModelHaljsonSchema = Schema.Struct({
  _embedded: Schema.optionalKey(
    Schema.Struct({
      product: Schema.optionalKey(
        Schema.Struct({
          _embedded: Schema.optionalKey(
            Schema.Struct({
              organization: Schema.optionalKey(
                Schema.Struct({
                  _links: Schema.optionalKey(
                    Schema.Struct({
                      members: Schema.optionalKey(Schema.String),
                      products: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  organizationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
                }),
              ),
            }),
          ),
          _links: Schema.optionalKey(
            Schema.Struct({
              configs: Schema.optionalKey(Schema.String),
              environments: Schema.optionalKey(Schema.String),
              members: Schema.optionalKey(Schema.String),
              'permission-groups': Schema.optionalKey(Schema.String),
              segments: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
              tags: Schema.optionalKey(Schema.String),
            }),
          ),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          productId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          reasonRequired: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    }),
  ),
  _links: Schema.optionalKey(Schema.Struct({ self: Schema.optionalKey(Schema.String) })),
  comparator: Schema.optionalKey(RolloutRuleComparatorSchema),
  comparisonAttribute: Schema.optionalKey(Schema.NullOr(Schema.String)),
  comparisonValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  creatorEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
  creatorFullName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  lastUpdaterEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
  lastUpdaterFullName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  segmentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type SegmentModelHaljson = Schema.Schema.Type<typeof SegmentModelHaljsonSchema>

export const TagModelSchema = Schema.StructWithRest(
  Schema.Struct({
    color: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    product: Schema.optionalKey(ProductModelSchema),
    tagId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['color', 'name', 'product', 'tagId'].includes(key)),
  ),
)

export type TagModel = Schema.Schema.Type<typeof TagModelSchema>

export const SettingModelSchema = Schema.StructWithRest(
  Schema.Struct({
    configId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    configName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    hint: Schema.optionalKey(Schema.NullOr(Schema.String)),
    key: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    settingId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    settingType: Schema.optionalKey(SettingTypeSchema),
    tags: Schema.optionalKey(Schema.NullOr(Schema.Array(TagModelSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'configId',
        'configName',
        'hint',
        'key',
        'name',
        'order',
        'settingId',
        'settingType',
        'tags',
      ].includes(key),
    ),
  ),
)

export type SettingModel = Schema.Schema.Type<typeof SettingModelSchema>

export const SettingModelHaljsonSchema = Schema.Struct({
  _embedded: Schema.optionalKey(
    Schema.Struct({
      tags: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _embedded: Schema.optionalKey(
              Schema.Struct({
                product: Schema.optionalKey(
                  Schema.Struct({
                    _embedded: Schema.optionalKey(
                      Schema.Struct({
                        organization: Schema.optionalKey(
                          Schema.Struct({
                            _links: Schema.optionalKey(
                              Schema.Struct({
                                members: Schema.optionalKey(Schema.String),
                                products: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            organizationId: Schema.optionalKey(
                              Schema.String.check(Schema.isUUID()),
                            ),
                          }),
                        ),
                      }),
                    ),
                    _links: Schema.optionalKey(
                      Schema.Struct({
                        configs: Schema.optionalKey(Schema.String),
                        environments: Schema.optionalKey(Schema.String),
                        members: Schema.optionalKey(Schema.String),
                        'permission-groups': Schema.optionalKey(Schema.String),
                        segments: Schema.optionalKey(Schema.String),
                        self: Schema.optionalKey(Schema.String),
                        tags: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    productId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
                    reasonRequired: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              }),
            ),
            _links: Schema.optionalKey(Schema.Struct({ self: Schema.optionalKey(Schema.String) })),
            color: Schema.optionalKey(Schema.NullOr(Schema.String)),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            tagId: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          }),
        ),
      ),
    }),
  ),
  _links: Schema.optionalKey(Schema.Struct({ self: Schema.optionalKey(Schema.String) })),
  configId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  configName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  hint: Schema.optionalKey(Schema.NullOr(Schema.String)),
  key: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  settingId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  settingType: Schema.optionalKey(SettingTypeSchema),
})

export type SettingModelHaljson = Schema.Schema.Type<typeof SettingModelHaljsonSchema>

export const SettingValueModelSchema = Schema.StructWithRest(
  Schema.Struct({
    config: Schema.optionalKey(ConfigModelSchema),
    environment: Schema.optionalKey(EnvironmentModelSchema),
    integrationLinks: Schema.optionalKey(Schema.NullOr(Schema.Array(IntegrationLinkModelSchema))),
    lastUpdaterUserEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastUpdaterUserFullName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    readOnly: Schema.optionalKey(Schema.Boolean),
    rolloutPercentageItems: Schema.optionalKey(
      Schema.NullOr(Schema.Array(RolloutPercentageItemModelSchema)).annotate({
        description: 'The percentage rule collection.',
      }),
    ),
    rolloutRules: Schema.optionalKey(
      Schema.NullOr(Schema.Array(RolloutRuleModelSchema)).annotate({
        description: 'The targeting rule collection.',
      }),
    ),
    setting: Schema.optionalKey(SettingDataModelSchema),
    settingTags: Schema.optionalKey(Schema.NullOr(Schema.Array(SettingTagModelSchema))),
    updatedAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    value: Schema.optionalKey(
      Schema.NullOr(Schema.Unknown).annotate({
        description: 'The value to serve. It must respect the setting type.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'config',
        'environment',
        'integrationLinks',
        'lastUpdaterUserEmail',
        'lastUpdaterUserFullName',
        'readOnly',
        'rolloutPercentageItems',
        'rolloutRules',
        'setting',
        'settingTags',
        'updatedAt',
        'value',
      ].includes(key),
    ),
  ),
)

export type SettingValueModel = Schema.Schema.Type<typeof SettingValueModelSchema>

export const SettingValueModelHaljsonSchema = Schema.Struct({
  _embedded: Schema.optionalKey(
    Schema.Struct({
      config: Schema.optionalKey(
        Schema.Struct({
          _embedded: Schema.optionalKey(
            Schema.Struct({
              product: Schema.optionalKey(
                Schema.Struct({
                  _embedded: Schema.optionalKey(
                    Schema.Struct({
                      organization: Schema.optionalKey(
                        Schema.Struct({
                          _links: Schema.optionalKey(
                            Schema.Struct({
                              members: Schema.optionalKey(Schema.String),
                              products: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                          organizationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
                        }),
                      ),
                    }),
                  ),
                  _links: Schema.optionalKey(
                    Schema.Struct({
                      configs: Schema.optionalKey(Schema.String),
                      environments: Schema.optionalKey(Schema.String),
                      members: Schema.optionalKey(Schema.String),
                      'permission-groups': Schema.optionalKey(Schema.String),
                      segments: Schema.optionalKey(Schema.String),
                      self: Schema.optionalKey(Schema.String),
                      tags: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  productId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
                  reasonRequired: Schema.optionalKey(Schema.Boolean),
                }),
              ),
            }),
          ),
          _links: Schema.optionalKey(
            Schema.Struct({
              self: Schema.optionalKey(Schema.String),
              settings: Schema.optionalKey(Schema.String),
            }),
          ),
          configId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
      environment: Schema.optionalKey(
        Schema.Struct({
          _embedded: Schema.optionalKey(
            Schema.Struct({
              product: Schema.optionalKey(
                Schema.Struct({
                  _embedded: Schema.optionalKey(
                    Schema.Struct({
                      organization: Schema.optionalKey(
                        Schema.Struct({
                          _links: Schema.optionalKey(
                            Schema.Struct({
                              members: Schema.optionalKey(Schema.String),
                              products: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                          organizationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
                        }),
                      ),
                    }),
                  ),
                  _links: Schema.optionalKey(
                    Schema.Struct({
                      configs: Schema.optionalKey(Schema.String),
                      environments: Schema.optionalKey(Schema.String),
                      members: Schema.optionalKey(Schema.String),
                      'permission-groups': Schema.optionalKey(Schema.String),
                      segments: Schema.optionalKey(Schema.String),
                      self: Schema.optionalKey(Schema.String),
                      tags: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  productId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
                  reasonRequired: Schema.optionalKey(Schema.Boolean),
                }),
              ),
            }),
          ),
          _links: Schema.optionalKey(Schema.Struct({ self: Schema.optionalKey(Schema.String) })),
          color: Schema.optionalKey(Schema.NullOr(Schema.String)),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          environmentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          reasonRequired: Schema.optionalKey(Schema.Boolean),
        }),
      ),
      integrationLinks: Schema.optionalKey(
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              description: Schema.optionalKey(Schema.NullOr(Schema.String)),
              integrationLinkType: Schema.optionalKey(IntegrationLinkTypeSchema),
              key: Schema.optionalKey(Schema.NullOr(Schema.String)),
              url: Schema.optionalKey(Schema.NullOr(Schema.String)),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['description', 'integrationLinkType', 'key', 'url'].includes(key),
              ),
            ),
          ),
        ),
      ),
      setting: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            createdAt: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
            ),
            creatorEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
            creatorFullName: Schema.optionalKey(Schema.NullOr(Schema.String)),
            hint: Schema.optionalKey(Schema.NullOr(Schema.String)),
            isWatching: Schema.optionalKey(Schema.Boolean),
            key: Schema.optionalKey(Schema.NullOr(Schema.String)),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
            settingId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
            settingType: Schema.optionalKey(SettingTypeSchema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'createdAt',
                'creatorEmail',
                'creatorFullName',
                'hint',
                'isWatching',
                'key',
                'name',
                'order',
                'settingId',
                'settingType',
              ].includes(key),
            ),
          ),
        ),
      ),
      settingTags: Schema.optionalKey(
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              color: Schema.optionalKey(Schema.NullOr(Schema.String)),
              name: Schema.optionalKey(Schema.NullOr(Schema.String)),
              settingTagId: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
              ),
              tagId: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['color', 'name', 'settingTagId', 'tagId'].includes(key),
              ),
            ),
          ),
        ),
      ),
    }),
  ),
  _links: Schema.optionalKey(Schema.Struct({ self: Schema.optionalKey(Schema.String) })),
  lastUpdaterUserEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
  lastUpdaterUserFullName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  readOnly: Schema.optionalKey(Schema.Boolean),
  rolloutPercentageItems: Schema.optionalKey(
    Schema.NullOr(Schema.Array(RolloutPercentageItemModelSchema)).annotate({
      description: 'The percentage rule collection.',
    }),
  ),
  rolloutRules: Schema.optionalKey(
    Schema.NullOr(Schema.Array(RolloutRuleModelSchema)).annotate({
      description: 'The targeting rule collection.',
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  value: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'The value to serve. It must respect the setting type.',
    }),
  ),
})

export type SettingValueModelHaljson = Schema.Schema.Type<typeof SettingValueModelHaljsonSchema>

export const TagModelHaljsonSchema = Schema.Struct({
  _embedded: Schema.optionalKey(
    Schema.Struct({
      product: Schema.optionalKey(
        Schema.Struct({
          _embedded: Schema.optionalKey(
            Schema.Struct({
              organization: Schema.optionalKey(
                Schema.Struct({
                  _links: Schema.optionalKey(
                    Schema.Struct({
                      members: Schema.optionalKey(Schema.String),
                      products: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  organizationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
                }),
              ),
            }),
          ),
          _links: Schema.optionalKey(
            Schema.Struct({
              configs: Schema.optionalKey(Schema.String),
              environments: Schema.optionalKey(Schema.String),
              members: Schema.optionalKey(Schema.String),
              'permission-groups': Schema.optionalKey(Schema.String),
              segments: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
              tags: Schema.optionalKey(Schema.String),
            }),
          ),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          productId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          reasonRequired: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    }),
  ),
  _links: Schema.optionalKey(Schema.Struct({ self: Schema.optionalKey(Schema.String) })),
  color: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  tagId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type TagModelHaljson = Schema.Schema.Type<typeof TagModelHaljsonSchema>

export const UpdateConfigRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
      ),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['description', 'name'].includes(key)),
  ),
)

export type UpdateConfigRequest = Schema.Schema.Type<typeof UpdateConfigRequestSchema>

export const UpdateEnvironmentModelSchema = Schema.StructWithRest(
  Schema.Struct({
    color: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
      ),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['color', 'description', 'name'].includes(key)),
  ),
)

export type UpdateEnvironmentModel = Schema.Schema.Type<typeof UpdateEnvironmentModelSchema>

export const UpdatePermissionGroupRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accessType: Schema.optionalKey(AccessTypeSchema),
    canCreateOrUpdateConfig: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    canCreateOrUpdateEnvironment: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    canCreateOrUpdateSegments: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    canCreateOrUpdateSetting: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    canCreateOrUpdateTag: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    canDeleteConfig: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    canDeleteEnvironment: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    canDeleteSegments: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    canDeleteSetting: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    canDeleteTag: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    canManageIntegrations: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    canManageMembers: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    canManageProductPreferences: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    canManageWebhook: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    canRotateSdkKey: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    canTagSetting: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    canUseExportImport: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    canViewProductAuditLog: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    canViewProductStatistics: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    canViewSdkKey: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    environmentAccesses: Schema.optionalKey(
      Schema.NullOr(Schema.Array(CreateOrUpdateEnvironmentAccessModelSchema)),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
    ),
    newEnvironmentAccessType: Schema.optionalKey(EnvironmentAccessTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accessType',
        'canCreateOrUpdateConfig',
        'canCreateOrUpdateEnvironment',
        'canCreateOrUpdateSegments',
        'canCreateOrUpdateSetting',
        'canCreateOrUpdateTag',
        'canDeleteConfig',
        'canDeleteEnvironment',
        'canDeleteSegments',
        'canDeleteSetting',
        'canDeleteTag',
        'canManageIntegrations',
        'canManageMembers',
        'canManageProductPreferences',
        'canManageWebhook',
        'canRotateSdkKey',
        'canTagSetting',
        'canUseExportImport',
        'canViewProductAuditLog',
        'canViewProductStatistics',
        'canViewSdkKey',
        'environmentAccesses',
        'name',
        'newEnvironmentAccessType',
      ].includes(key),
    ),
  ),
)

export type UpdatePermissionGroupRequest = Schema.Schema.Type<
  typeof UpdatePermissionGroupRequestSchema
>

export const UpdateProductRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
      ),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['description', 'name'].includes(key)),
  ),
)

export type UpdateProductRequest = Schema.Schema.Type<typeof UpdateProductRequestSchema>

export const UpdateSegmentModelSchema = Schema.StructWithRest(
  Schema.Struct({
    comparator: Schema.optionalKey(RolloutRuleComparatorSchema),
    comparisonAttribute: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
      ),
    ),
    comparisonValue: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 65535, {
            expected: 'a string of at most 65535 characters',
          }),
        ),
      ),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
      ),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['comparator', 'comparisonAttribute', 'comparisonValue', 'description', 'name'].includes(key),
    ),
  ),
)

export type UpdateSegmentModel = Schema.Schema.Type<typeof UpdateSegmentModelSchema>

export const UpdateSettingValueModelSchema = Schema.StructWithRest(
  Schema.Struct({
    rolloutPercentageItems: Schema.optionalKey(
      Schema.NullOr(Schema.Array(RolloutPercentageItemModelSchema)).annotate({
        description: 'The percentage rule collection.',
      }),
    ),
    rolloutRules: Schema.optionalKey(
      Schema.NullOr(Schema.Array(RolloutRuleModelSchema)).annotate({
        description: 'The targeting rule collection.',
      }),
    ),
    value: Schema.optionalKey(
      Schema.NullOr(Schema.Unknown).annotate({
        description: 'The value to serve. It must respect the setting type.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['rolloutPercentageItems', 'rolloutRules', 'value'].includes(key),
    ),
  ),
)

export type UpdateSettingValueModel = Schema.Schema.Type<typeof UpdateSettingValueModelSchema>

export const UpdateTagModelSchema = Schema.StructWithRest(
  Schema.Struct({
    color: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['color', 'name'].includes(key))),
)

export type UpdateTagModel = Schema.Schema.Type<typeof UpdateTagModelSchema>

export const UserModelSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    fullName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    userId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['email', 'fullName', 'userId'].includes(key)),
  ),
)

export type UserModel = Schema.Schema.Type<typeof UserModelSchema>

export const BasicSecurityScheme = {
  description:
    'To authenticate with the API you have to fill the `Authorization` HTTP request header with your Public API credentials.\n\nYou can create your credentials on the <a target="_blank" href="https://app.configcat.com/my-account/public-api-credentials">Public API credentials management page</a>.',
  scheme: 'basic',
  type: 'http',
}

export const postV1CodeReferencesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CodeReferenceRequestSchema),
})

export const postV1CodeReferencesDeleteReportsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeleteRepositoryReportsRequestSchema),
})

export const getV1ConfigsConfigIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ configId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([ConfigModelHaljsonSchema, ConfigModelSchema])),
})

export const putV1ConfigsConfigIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ configId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateConfigRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Union([ConfigModelHaljsonSchema, ConfigModelSchema])),
})

export const deleteV1ConfigsConfigIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ configId: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const getV1ConfigsConfigIdDeletedSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ configId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([Schema.Array(SettingModelHaljsonSchema), Schema.Array(SettingModelSchema)]),
  ),
})

export const getV1ConfigsConfigIdEnvironmentsEnvironmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      configId: Schema.String.check(Schema.isUUID()),
      environmentId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(SdkKeysModelSchema),
})

export const getV1ConfigsConfigIdEnvironmentsEnvironmentIdValuesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      configId: Schema.String.check(Schema.isUUID()),
      environmentId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigSettingValuesModelSchema),
})

export const getV1ConfigsConfigIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ configId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([Schema.Array(SettingModelHaljsonSchema), Schema.Array(SettingModelSchema)]),
  ),
})

export const postV1ConfigsConfigIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ configId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(CreateSettingInitialValuesSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([SettingModelHaljsonSchema, SettingModelSchema]),
  ),
})

export const getV1EnvironmentsEnvironmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([EnvironmentModelHaljsonSchema, EnvironmentModelSchema]),
  ),
})

export const putV1EnvironmentsEnvironmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateEnvironmentModelSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([EnvironmentModelHaljsonSchema, EnvironmentModelSchema]),
  ),
})

export const deleteV1EnvironmentsEnvironmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const postV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        environmentId: Schema.String.check(Schema.isUUID()),
        settingId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        integrationLinkType: IntegrationLinkTypeSchema,
        key: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(AddOrUpdateIntegrationLinkModelSchema),
    response: Schema.toStandardSchemaV1(IntegrationLinkModelSchema),
  })

export const deleteV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        environmentId: Schema.String.check(Schema.isUUID()),
        settingId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        integrationLinkType: IntegrationLinkTypeSchema,
        key: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(DeleteIntegrationLinkModelSchema),
  })

export const getV1EnvironmentsEnvironmentIdSettingsSettingIdValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      environmentId: Schema.String.check(Schema.isUUID()),
      settingId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([SettingValueModelHaljsonSchema, SettingValueModelSchema]),
  ),
})

export const putV1EnvironmentsEnvironmentIdSettingsSettingIdValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      environmentId: Schema.String.check(Schema.isUUID()),
      settingId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ reason: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(UpdateSettingValueModelSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([SettingValueModelHaljsonSchema, SettingValueModelSchema]),
  ),
})

export const patchV1EnvironmentsEnvironmentIdSettingsSettingIdValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      environmentId: Schema.String.check(Schema.isUUID()),
      settingId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ reason: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(JsonPatchSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([SettingValueModelHaljsonSchema, SettingValueModelSchema]),
  ),
})

export const getV1IntegrationLinkIntegrationLinkTypeKeyDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ integrationLinkType: IntegrationLinkTypeSchema, key: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(IntegrationLinkDetailsModelSchema),
})

export const postV1JiraConnectHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConnectRequestSchema),
})

export const postV1JiraEnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        environmentId: Schema.String.check(Schema.isUUID()),
        settingId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        key: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(AddOrUpdateJiraIntegrationLinkModelSchema),
    response: Schema.toStandardSchemaV1(IntegrationLinkModelSchema),
  })

export const getV1MeHandler = defineHandler({ response: Schema.toStandardSchemaV1(MeModelSchema) })

export const getV1OrganizationsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Array(OrganizationModelHaljsonSchema),
      Schema.Array(OrganizationModelSchema),
    ]),
  ),
})

export const getV1OrganizationsOrganizationIdAuditlogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      productId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      configId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      environmentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      auditLogType: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.NullOr(AuditLogTypeSchema)),
        ),
      ),
      fromUtcDateTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      toUtcDateTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AuditLogItemModelSchema)),
})

export const getV1OrganizationsOrganizationIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserModelSchema)),
})

export const postV1OrganizationsOrganizationIdMembersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()), userId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(AddUserToGroupRequestSchema),
})

export const deleteV1OrganizationsOrganizationIdMembersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()), userId: Schema.String }),
  ),
})

export const postV1OrganizationsOrganizationIdProductsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(CreateProductRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([ProductModelHaljsonSchema, ProductModelSchema]),
  ),
})

export const getV1PermissionsPermissionGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      permissionGroupId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([PermissionGroupModelHaljsonSchema, PermissionGroupModelSchema]),
  ),
})

export const putV1PermissionsPermissionGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      permissionGroupId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdatePermissionGroupRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([PermissionGroupModelHaljsonSchema, PermissionGroupModelSchema]),
  ),
})

export const deleteV1PermissionsPermissionGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      permissionGroupId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getV1ProductsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Union([Schema.Array(ProductModelHaljsonSchema), Schema.Array(ProductModelSchema)]),
  ),
})

export const getV1ProductsProductIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([ProductModelHaljsonSchema, ProductModelSchema]),
  ),
})

export const putV1ProductsProductIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateProductRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([ProductModelHaljsonSchema, ProductModelSchema]),
  ),
})

export const deleteV1ProductsProductIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const getV1ProductsProductIdAuditlogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      configId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      environmentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      auditLogType: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.NullOr(AuditLogTypeSchema)),
        ),
      ),
      fromUtcDateTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      toUtcDateTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AuditLogItemModelSchema)),
})

export const getV1ProductsProductIdConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([Schema.Array(ConfigModelHaljsonSchema), Schema.Array(ConfigModelSchema)]),
  ),
})

export const postV1ProductsProductIdConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(CreateConfigRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Union([ConfigModelHaljsonSchema, ConfigModelSchema])),
})

export const getV1ProductsProductIdEnvironmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Array(EnvironmentModelHaljsonSchema),
      Schema.Array(EnvironmentModelSchema),
    ]),
  ),
})

export const postV1ProductsProductIdEnvironmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(CreateEnvironmentModelSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([EnvironmentModelHaljsonSchema, EnvironmentModelSchema]),
  ),
})

export const getV1ProductsProductIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MemberModelSchema)),
})

export const postV1ProductsProductIdMembersInviteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(InviteMembersRequestSchema),
})

export const deleteV1ProductsProductIdMembersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ productId: Schema.String.check(Schema.isUUID()), userId: Schema.String }),
  ),
})

export const getV1ProductsProductIdPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Array(PermissionGroupModelHaljsonSchema),
      Schema.Array(PermissionGroupModelSchema),
    ]),
  ),
})

export const postV1ProductsProductIdPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(CreatePermissionGroupRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([PermissionGroupModelHaljsonSchema, PermissionGroupModelSchema]),
  ),
})

export const getV1ProductsProductIdSegmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Array(SegmentListModelHaljsonSchema),
      Schema.Array(SegmentListModelSchema),
    ]),
  ),
})

export const postV1ProductsProductIdSegmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(CreateSegmentModelSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([SegmentModelHaljsonSchema, SegmentModelSchema]),
  ),
})

export const getV1ProductsProductIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([Schema.Array(TagModelHaljsonSchema), Schema.Array(TagModelSchema)]),
  ),
})

export const postV1ProductsProductIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ productId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(CreateTagModelSchema),
  response: Schema.toStandardSchemaV1(Schema.Union([TagModelHaljsonSchema, TagModelSchema])),
})

export const getV1SegmentsSegmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ segmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([SegmentModelHaljsonSchema, SegmentModelSchema]),
  ),
})

export const putV1SegmentsSegmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ segmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateSegmentModelSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([SegmentModelHaljsonSchema, SegmentModelSchema]),
  ),
})

export const deleteV1SegmentsSegmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ segmentId: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const getV1SettingsSettingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      settingId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([SettingModelHaljsonSchema, SettingModelSchema]),
  ),
})

export const deleteV1SettingsSettingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      settingId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const patchV1SettingsSettingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      settingId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(JsonPatchSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([SettingModelHaljsonSchema, SettingModelSchema]),
  ),
})

export const getV1SettingsSettingKeyOrIdValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ settingKeyOrId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-configcat-sdkkey': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([SettingValueModelHaljsonSchema, SettingValueModelSchema]),
  ),
})

export const putV1SettingsSettingKeyOrIdValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ settingKeyOrId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ reason: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-configcat-sdkkey': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateSettingValueModelSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([SettingValueModelHaljsonSchema, SettingValueModelSchema]),
  ),
})

export const patchV1SettingsSettingKeyOrIdValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ settingKeyOrId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ reason: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-configcat-sdkkey': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(JsonPatchSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([SettingValueModelHaljsonSchema, SettingValueModelSchema]),
  ),
})

export const getV1TagsTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([TagModelHaljsonSchema, TagModelSchema])),
})

export const putV1TagsTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateTagModelSchema),
  response: Schema.toStandardSchemaV1(Schema.Union([TagModelHaljsonSchema, TagModelSchema])),
})

export const deleteV1TagsTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getV1TagsTagIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([Schema.Array(SettingModelHaljsonSchema), Schema.Array(SettingModelSchema)]),
  ),
})
