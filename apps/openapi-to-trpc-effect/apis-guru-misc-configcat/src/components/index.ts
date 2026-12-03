import { Schema, SchemaTransformation } from 'effect'

export const AccessTypeSchema = Schema.Literals(['readOnly', 'full', 'custom'])

export type AccessTypeSchema = Schema.Schema.Type<typeof AccessTypeSchema>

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

export type AddOrUpdateIntegrationLinkModelSchema = Schema.Schema.Type<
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

export type AddOrUpdateJiraIntegrationLinkModelSchema = Schema.Schema.Type<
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

export type AddUserToGroupRequestSchema = Schema.Schema.Type<typeof AddUserToGroupRequestSchema>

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

export type AuditLogTypeSchema = Schema.Schema.Type<typeof AuditLogTypeSchema>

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

export type AuditLogItemModelSchema = Schema.Schema.Type<typeof AuditLogItemModelSchema>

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

export type ReferenceLineSchema = Schema.Schema.Type<typeof ReferenceLineSchema>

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

export type ReferenceLinesSchema = Schema.Schema.Type<typeof ReferenceLinesSchema>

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

export type FlagReferenceSchema = Schema.Schema.Type<typeof FlagReferenceSchema>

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

export type CodeReferenceRequestSchema = Schema.Schema.Type<typeof CodeReferenceRequestSchema>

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

export type OrganizationModelSchema = Schema.Schema.Type<typeof OrganizationModelSchema>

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

export type ProductModelSchema = Schema.Schema.Type<typeof ProductModelSchema>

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

export type ConfigModelSchema = Schema.Schema.Type<typeof ConfigModelSchema>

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

export type ConfigModelHaljsonSchema = Schema.Schema.Type<typeof ConfigModelHaljsonSchema>

export const IntegrationLinkTypeSchema = Schema.Literals(['trello', 'jira', 'monday'])

export type IntegrationLinkTypeSchema = Schema.Schema.Type<typeof IntegrationLinkTypeSchema>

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

export type IntegrationLinkModelSchema = Schema.Schema.Type<typeof IntegrationLinkModelSchema>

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

export type RolloutPercentageItemModelSchema = Schema.Schema.Type<
  typeof RolloutPercentageItemModelSchema
>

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

export type RolloutRuleComparatorSchema = Schema.Schema.Type<typeof RolloutRuleComparatorSchema>

export const SegmentComparatorSchema = Schema.Literals(['isIn', 'isNotIn'])

export type SegmentComparatorSchema = Schema.Schema.Type<typeof SegmentComparatorSchema>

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

export type RolloutRuleModelSchema = Schema.Schema.Type<typeof RolloutRuleModelSchema>

export const SettingTypeSchema = Schema.Literals(['boolean', 'string', 'int', 'double'])

export type SettingTypeSchema = Schema.Schema.Type<typeof SettingTypeSchema>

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

export type SettingDataModelSchema = Schema.Schema.Type<typeof SettingDataModelSchema>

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

export type SettingTagModelSchema = Schema.Schema.Type<typeof SettingTagModelSchema>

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

export type ConfigSettingValueModelSchema = Schema.Schema.Type<typeof ConfigSettingValueModelSchema>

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

export type EnvironmentModelSchema = Schema.Schema.Type<typeof EnvironmentModelSchema>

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

export type ConfigSettingValuesModelSchema = Schema.Schema.Type<
  typeof ConfigSettingValuesModelSchema
>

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

export type ConnectRequestSchema = Schema.Schema.Type<typeof ConnectRequestSchema>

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

export type CreateConfigRequestSchema = Schema.Schema.Type<typeof CreateConfigRequestSchema>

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

export type CreateEnvironmentModelSchema = Schema.Schema.Type<typeof CreateEnvironmentModelSchema>

export const EnvironmentAccessTypeSchema = Schema.Literals(['full', 'readOnly', 'none'])

export type EnvironmentAccessTypeSchema = Schema.Schema.Type<typeof EnvironmentAccessTypeSchema>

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

export type CreateOrUpdateEnvironmentAccessModelSchema = Schema.Schema.Type<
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

export type CreatePermissionGroupRequestSchema = Schema.Schema.Type<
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

export type CreateProductRequestSchema = Schema.Schema.Type<typeof CreateProductRequestSchema>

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

export type CreateSegmentModelSchema = Schema.Schema.Type<typeof CreateSegmentModelSchema>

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

export type InitialValueSchema = Schema.Schema.Type<typeof InitialValueSchema>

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

export type CreateSettingInitialValuesSchema = Schema.Schema.Type<
  typeof CreateSettingInitialValuesSchema
>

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

export type CreateTagModelSchema = Schema.Schema.Type<typeof CreateTagModelSchema>

export const DeleteIntegrationLinkModelSchema = Schema.StructWithRest(
  Schema.Struct({ hasRemainingIntegrationLink: Schema.optionalKey(Schema.Boolean) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['hasRemainingIntegrationLink'].includes(key)),
  ),
)

export type DeleteIntegrationLinkModelSchema = Schema.Schema.Type<
  typeof DeleteIntegrationLinkModelSchema
>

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

export type DeleteRepositoryReportsRequestSchema = Schema.Schema.Type<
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

export type EnvironmentAccessModelSchema = Schema.Schema.Type<typeof EnvironmentAccessModelSchema>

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

export type EnvironmentModelHaljsonSchema = Schema.Schema.Type<typeof EnvironmentModelHaljsonSchema>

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

export type IntegrationLinkDetailSchema = Schema.Schema.Type<typeof IntegrationLinkDetailSchema>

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

export type IntegrationLinkDetailsModelSchema = Schema.Schema.Type<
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

export type InviteMembersRequestSchema = Schema.Schema.Type<typeof InviteMembersRequestSchema>

export const JsonNodeOptionsSchema = Schema.StructWithRest(
  Schema.Struct({ propertyNameCaseInsensitive: Schema.optionalKey(Schema.Boolean) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['propertyNameCaseInsensitive'].includes(key)),
  ),
)

export type JsonNodeOptionsSchema = Schema.Schema.Type<typeof JsonNodeOptionsSchema>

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

export type JsonNodeSchema = Schema.Schema.Type<typeof JsonNodeSchema>

export const JsonPointerKindSchema = Schema.Literals(['unspecified', 'plain', 'uriEncoded'])

export type JsonPointerKindSchema = Schema.Schema.Type<typeof JsonPointerKindSchema>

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

export type PointerSegmentSchema = Schema.Schema.Type<typeof PointerSegmentSchema>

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

export type JsonPointerSchema = Schema.Schema.Type<typeof JsonPointerSchema>

export const OperationTypeSchema = Schema.Literals([
  'unknown',
  'add',
  'remove',
  'replace',
  'move',
  'copy',
  'test',
])

export type OperationTypeSchema = Schema.Schema.Type<typeof OperationTypeSchema>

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

export type PatchOperationSchema = Schema.Schema.Type<typeof PatchOperationSchema>

export const JsonPatchSchema = Schema.StructWithRest(
  Schema.Struct({
    operations: Schema.optionalKey(Schema.NullOr(Schema.Array(PatchOperationSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['operations'].includes(key))),
)

export type JsonPatchSchema = Schema.Schema.Type<typeof JsonPatchSchema>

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

export type MeModelSchema = Schema.Schema.Type<typeof MeModelSchema>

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

export type MemberModelSchema = Schema.Schema.Type<typeof MemberModelSchema>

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

export type OrganizationModelHaljsonSchema = Schema.Schema.Type<
  typeof OrganizationModelHaljsonSchema
>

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

export type PermissionGroupModelSchema = Schema.Schema.Type<typeof PermissionGroupModelSchema>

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

export type PermissionGroupModelHaljsonSchema = Schema.Schema.Type<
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

export type ProductModelHaljsonSchema = Schema.Schema.Type<typeof ProductModelHaljsonSchema>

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

export type SdkKeysModelSchema = Schema.Schema.Type<typeof SdkKeysModelSchema>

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

export type SegmentListModelSchema = Schema.Schema.Type<typeof SegmentListModelSchema>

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

export type SegmentListModelHaljsonSchema = Schema.Schema.Type<typeof SegmentListModelHaljsonSchema>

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

export type SegmentModelSchema = Schema.Schema.Type<typeof SegmentModelSchema>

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

export type SegmentModelHaljsonSchema = Schema.Schema.Type<typeof SegmentModelHaljsonSchema>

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

export type TagModelSchema = Schema.Schema.Type<typeof TagModelSchema>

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

export type SettingModelSchema = Schema.Schema.Type<typeof SettingModelSchema>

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

export type SettingModelHaljsonSchema = Schema.Schema.Type<typeof SettingModelHaljsonSchema>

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

export type SettingValueModelSchema = Schema.Schema.Type<typeof SettingValueModelSchema>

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

export type SettingValueModelHaljsonSchema = Schema.Schema.Type<
  typeof SettingValueModelHaljsonSchema
>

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

export type TagModelHaljsonSchema = Schema.Schema.Type<typeof TagModelHaljsonSchema>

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

export type UpdateConfigRequestSchema = Schema.Schema.Type<typeof UpdateConfigRequestSchema>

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

export type UpdateEnvironmentModelSchema = Schema.Schema.Type<typeof UpdateEnvironmentModelSchema>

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

export type UpdatePermissionGroupRequestSchema = Schema.Schema.Type<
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

export type UpdateProductRequestSchema = Schema.Schema.Type<typeof UpdateProductRequestSchema>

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

export type UpdateSegmentModelSchema = Schema.Schema.Type<typeof UpdateSegmentModelSchema>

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

export type UpdateSettingValueModelSchema = Schema.Schema.Type<typeof UpdateSettingValueModelSchema>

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

export type UpdateTagModelSchema = Schema.Schema.Type<typeof UpdateTagModelSchema>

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

export type UserModelSchema = Schema.Schema.Type<typeof UserModelSchema>
