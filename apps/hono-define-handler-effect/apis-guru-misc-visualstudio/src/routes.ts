import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const PrivacyEnumSchema = Schema.Literals(['0 (Private)', '1 (Public)', '2 (Org)'])

export type PrivacyEnum = Schema.Schema.Type<typeof PrivacyEnumSchema>

export const TunnelTypeSchema = Schema.Literals(['0 (Basis)', '1 (Liveshare)'])

export type TunnelType = Schema.Schema.Type<typeof TunnelTypeSchema>

export const AddForwardedPortSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    privacy: Schema.optionalKey(PrivacyEnumSchema),
    tunnelType: Schema.optionalKey(TunnelTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['privacy', 'tunnelType'].includes(key)),
  ),
)

export type AddForwardedPortSettings = Schema.Schema.Type<typeof AddForwardedPortSettingsSchema>

export const AgentResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    assetUri: Schema.optionalKey(Schema.NullOr(Schema.String)),
    family: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['assetUri', 'family', 'name'].includes(key)),
  ),
)

export type AgentResponse = Schema.Schema.Type<typeof AgentResponseSchema>

export const AvailableSettingsResultSchema = Schema.StructWithRest(
  Schema.Struct({ sku: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['sku'].includes(key))))

export type AvailableSettingsResult = Schema.Schema.Type<typeof AvailableSettingsResultSchema>

export const AzureLocationSchema = Schema.Literals([
  '101 (EastAsia)',
  '102 (SouthEastAsia)',
  '201 (AustraliaCentral)',
  '202 (AustraliaCentral2)',
  '203 (AustraliaEast)',
  '205 (AustraliaSouthEast)',
  '301 (BrazilSouth)',
  '401 (CanadaCentral)',
  '402 (CanadaEast)',
  '501 (NorthEurope)',
  '502 (WestEurope)',
  '601 (FranceCentral)',
  '602 (FranceSouth)',
  '701 (CentralIndia)',
  '702 (SouthIndia)',
  '703 (WestIndia)',
  '801 (JapanEast)',
  '802 (JapanWest)',
  '901 (KoreaCentral)',
  '902 (KoreaSouth)',
  '1001 (SouthAfricaNorth)',
  '1002 (SouthAfricaWest)',
  '1201 (UaeCentral)',
  '1202 (UaeNorth)',
  '1401 (UkSouth)',
  '1402 (UkWest)',
  '1501 (CentralUs)',
  '1502 (EastUs)',
  '1503 (EastUs2)',
  '1504 (NorthCentralUs)',
  '1505 (SouthCentralUs)',
  '1506 (WestCentralUs)',
  '1507 (WestUs)',
  '1508 (WestUs2)',
  '1509 (WestUs3)',
  '1601 (CentralUsEuap)',
  '1602 (EastUs2Euap)',
  '1701 (SwitzerlandNorth)',
  '1702 (SwitzerlandWest)',
  '1801 (GermanyNorth)',
  '1802 (GermanyWestCentral)',
  '1901 (NorwayWest)',
  '1902 (NorwayEast)',
])

export type AzureLocation = Schema.Schema.Type<typeof AzureLocationSchema>

export const VsoPlanInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    location: Schema.optionalKey(AzureLocationSchema),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    providerNamespace: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceGroup: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceId: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
    subscription: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'location',
        'name',
        'providerNamespace',
        'resourceGroup',
        'resourceId',
        'subscription',
      ].includes(key),
    ),
  ),
)

export type VsoPlanInfo = Schema.Schema.Type<typeof VsoPlanInfoSchema>

export const CloudEnvironmentStateSchema = Schema.Literals([
  '0 (None)',
  '1 (Created)',
  '2 (Queued)',
  '3 (Provisioning)',
  '4 (Available)',
  '5 (Awaiting)',
  '6 (Unavailable)',
  '7 (Deleted)',
  '8 (Moved)',
  '9 (Shutdown)',
  '10 (Archived)',
  '11 (Starting)',
  '12 (ShuttingDown)',
  '13 (Failed)',
  '14 (Exporting)',
  '15 (Updating)',
  '16 (Rebuilding)',
])

export type CloudEnvironmentState = Schema.Schema.Type<typeof CloudEnvironmentStateSchema>

export const ComputeUsageDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    sku: Schema.optionalKey(Schema.NullOr(Schema.String)),
    usage: Schema.optionalKey(Schema.Number),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['sku', 'usage'].includes(key))),
)

export type ComputeUsageDetail = Schema.Schema.Type<typeof ComputeUsageDetailSchema>

export const StorageUsageDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sizeInKB: Schema.optionalKey(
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
    sku: Schema.optionalKey(Schema.NullOr(Schema.String)),
    usage: Schema.optionalKey(Schema.Number),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['size', 'sizeInKB', 'sku', 'usage'].includes(key)),
  ),
)

export type StorageUsageDetail = Schema.Schema.Type<typeof StorageUsageDetailSchema>

export const ResourceUsageDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    compute: Schema.optionalKey(Schema.NullOr(Schema.Array(ComputeUsageDetailSchema))),
    storage: Schema.optionalKey(Schema.NullOr(Schema.Array(StorageUsageDetailSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['compute', 'storage'].includes(key)),
  ),
)

export type ResourceUsageDetail = Schema.Schema.Type<typeof ResourceUsageDetailSchema>

export const SkuSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    tier: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['name', 'tier'].includes(key))),
)

export type Sku = Schema.Schema.Type<typeof SkuSchema>

export const EnvironmentUsageSchema = Schema.StructWithRest(
  Schema.Struct({
    endState: Schema.optionalKey(CloudEnvironmentStateSchema),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceUsage: Schema.optionalKey(ResourceUsageDetailSchema),
    sku: Schema.optionalKey(SkuSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['endState', 'id', 'resourceUsage', 'sku'].includes(key)),
  ),
)

export type EnvironmentUsage = Schema.Schema.Type<typeof EnvironmentUsageSchema>

export const BillSummarySchema = Schema.StructWithRest(
  Schema.Struct({
    billGenerationTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    environmentId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    location: Schema.optionalKey(AzureLocationSchema),
    partitionKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
    periodEnd: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    periodStart: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    plan: Schema.optionalKey(VsoPlanInfoSchema),
    usage: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.Number)).annotate({
        jsonSchemaDeprecated: true,
      }),
    ),
    usageDetail: Schema.optionalKey(Schema.NullOr(Schema.Array(EnvironmentUsageSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'billGenerationTime',
        'environmentId',
        'id',
        'location',
        'partitionKey',
        'periodEnd',
        'periodStart',
        'plan',
        'usage',
        'usageDetail',
      ].includes(key),
    ),
  ),
)

export type BillSummary = Schema.Schema.Type<typeof BillSummarySchema>

export const BillableOwnerTypeSchema = Schema.Literals(['0 (User)', '1 (Organization)'])

export type BillableOwnerType = Schema.Schema.Type<typeof BillableOwnerTypeSchema>

export const BillableOwnerBodySchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    login: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(BillableOwnerTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'login', 'type'].includes(key)),
  ),
)

export type BillableOwnerBody = Schema.Schema.Type<typeof BillableOwnerBodySchema>

export const BillingPropertiesSchema = Schema.StructWithRest(
  Schema.Struct({
    billingType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    channelType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    paymentType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    tier: Schema.optionalKey(Schema.NullOr(Schema.String)),
    workloadType: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['billingType', 'channelType', 'paymentType', 'tier', 'workloadType'].includes(key),
    ),
  ),
)

export type BillingProperties = Schema.Schema.Type<typeof BillingPropertiesSchema>

export const ChangeResourceDeletionRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    comment: Schema.optionalKey(Schema.NullOr(Schema.String)),
    enabled: Schema.optionalKey(Schema.Boolean),
    poolCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
    poolType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    region: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['comment', 'enabled', 'poolCode', 'poolType', 'region'].includes(key),
    ),
  ),
)

export type ChangeResourceDeletionRequestBody = Schema.Schema.Type<
  typeof ChangeResourceDeletionRequestBodySchema
>

export const UserIdentitySchema = Schema.StructWithRest(
  Schema.Struct({ userPrincipalName: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['userPrincipalName'].includes(key)),
  ),
)

export type UserIdentity = Schema.Schema.Type<typeof UserIdentitySchema>

export const ClaimVMBodySchema = Schema.StructWithRest(
  Schema.Struct({ user: UserIdentitySchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['user'].includes(key))))

export type ClaimVMBody = Schema.Schema.Type<typeof ClaimVMBodySchema>

export const ClientUsageDataSchema = Schema.StructWithRest(
  Schema.Struct({
    activeMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    lastActivity: Schema.optionalKey(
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
    Object.keys(input).every((key) => ['activeMinutes', 'lastActivity'].includes(key)),
  ),
)

export type ClientUsageData = Schema.Schema.Type<typeof ClientUsageDataSchema>

export const ClientUsageSessionSchema = Schema.StructWithRest(
  Schema.Struct({
    sessionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    usageData: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, ClientUsageDataSchema)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['sessionId', 'usageData'].includes(key)),
  ),
)

export type ClientUsageSession = Schema.Schema.Type<typeof ClientUsageSessionSchema>

export const CloudEnvironmentFolderBodySchema = Schema.StructWithRest(
  Schema.Struct({
    recentFolderPaths: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['recentFolderPaths'].includes(key)),
  ),
)

export type CloudEnvironmentFolderBody = Schema.Schema.Type<typeof CloudEnvironmentFolderBodySchema>

export const TunnelPropertiesSchema = Schema.StructWithRest(
  Schema.Struct({
    clusterId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    connectAccessToken: Schema.optionalKey(Schema.NullOr(Schema.String)),
    domain: Schema.optionalKey(Schema.NullOr(Schema.String)),
    managePortsAccessToken: Schema.optionalKey(Schema.NullOr(Schema.String)),
    serviceUri: Schema.optionalKey(Schema.NullOr(Schema.String)),
    tunnelId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    tunnelName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'clusterId',
        'connectAccessToken',
        'domain',
        'managePortsAccessToken',
        'serviceUri',
        'tunnelId',
        'tunnelName',
      ].includes(key),
    ),
  ),
)

export type TunnelProperties = Schema.Schema.Type<typeof TunnelPropertiesSchema>

export const ConnectionInfoBodySchema = Schema.StructWithRest(
  Schema.Struct({
    connectionServiceUri: Schema.optionalKey(Schema.NullOr(Schema.String)),
    connectionSessionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    connectionSessionPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    hostPublicKeys: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    relayEndpoint: Schema.optionalKey(Schema.NullOr(Schema.String)),
    relaySasToken: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sessionToken: Schema.optionalKey(Schema.NullOr(Schema.String)),
    tunnelProperties: Schema.optionalKey(TunnelPropertiesSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'connectionServiceUri',
        'connectionSessionId',
        'connectionSessionPath',
        'hostPublicKeys',
        'relayEndpoint',
        'relaySasToken',
        'sessionToken',
        'tunnelProperties',
      ].includes(key),
    ),
  ),
)

export type ConnectionInfoBody = Schema.Schema.Type<typeof ConnectionInfoBodySchema>

export const ContainerInfoBodySchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    schemaVersion: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'schemaVersion'].includes(key)),
  ),
)

export type ContainerInfoBody = Schema.Schema.Type<typeof ContainerInfoBodySchema>

export const FailoverDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    failoverEnabled: Schema.optionalKey(Schema.Boolean),
    failoverRegion: Schema.optionalKey(AzureLocationSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['failoverEnabled', 'failoverRegion'].includes(key)),
  ),
)

export type FailoverDetails = Schema.Schema.Type<typeof FailoverDetailsSchema>

export const GitStatusSchema = Schema.StructWithRest(
  Schema.Struct({
    ahead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    behind: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    branch: Schema.optionalKey(Schema.NullOr(Schema.String)),
    commit: Schema.optionalKey(Schema.NullOr(Schema.String)),
    hasUncommittedChanges: Schema.optionalKey(Schema.Boolean),
    hasUnpushedChanges: Schema.optionalKey(Schema.Boolean),
    noGitRepo: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'ahead',
        'behind',
        'branch',
        'commit',
        'hasUncommittedChanges',
        'hasUnpushedChanges',
        'noGitRepo',
      ].includes(key),
    ),
  ),
)

export type GitStatus = Schema.Schema.Type<typeof GitStatusSchema>

export const ConsumerTypeSchema = Schema.Literals([
  '0 (None)',
  '1 (System)',
  '2 (Trusted)',
  '4 (Neutral)',
  '8 (Untrusted)',
  '9 (Test)',
])

export type ConsumerType = Schema.Schema.Type<typeof ConsumerTypeSchema>

export const RuntimeConstraintsBodySchema = Schema.StructWithRest(
  Schema.Struct({
    allowedPortPrivacySettings: Schema.optionalKey(Schema.NullOr(Schema.Array(PrivacyEnumSchema))),
    imageAllowList: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['allowedPortPrivacySettings', 'imageAllowList'].includes(key),
    ),
  ),
)

export type RuntimeConstraintsBody = Schema.Schema.Type<typeof RuntimeConstraintsBodySchema>

export const GitConfigOptionsBodySchema = Schema.StructWithRest(
  Schema.Struct({
    userEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
    userName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['userEmail', 'userName'].includes(key)),
  ),
)

export type GitConfigOptionsBody = Schema.Schema.Type<typeof GitConfigOptionsBodySchema>

export const RepositoryInfoBodySchema = Schema.StructWithRest(
  Schema.Struct({
    branchName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    commitId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    createType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    diskUsage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    owner: Schema.optionalKey(Schema.NullOr(Schema.String)),
    prebuildHash: Schema.optionalKey(Schema.NullOr(Schema.String)),
    repoId: Schema.optionalKey(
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
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'branchName',
        'commitId',
        'createType',
        'diskUsage',
        'name',
        'owner',
        'prebuildHash',
        'repoId',
        'url',
      ].includes(key),
    ),
  ),
)

export type RepositoryInfoBody = Schema.Schema.Type<typeof RepositoryInfoBodySchema>

export const SeedInfoBodySchema = Schema.StructWithRest(
  Schema.Struct({
    cloneUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    gitConfig: Schema.optionalKey(GitConfigOptionsBodySchema),
    recurseClone: Schema.optionalKey(Schema.Boolean),
    repository: Schema.optionalKey(RepositoryInfoBodySchema),
    seedMoniker: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seedType: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['cloneUrl', 'gitConfig', 'recurseClone', 'repository', 'seedMoniker', 'seedType'].includes(
        key,
      ),
    ),
  ),
)

export type SeedInfoBody = Schema.Schema.Type<typeof SeedInfoBodySchema>

export const SubscriptionDataSchema = Schema.StructWithRest(
  Schema.Struct({
    computeQuota: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    computeUsage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    subscriptionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    subscriptionState: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['computeQuota', 'computeUsage', 'subscriptionId', 'subscriptionState'].includes(key),
    ),
  ),
)

export type SubscriptionData = Schema.Schema.Type<typeof SubscriptionDataSchema>

export const CloudEnvironmentResultSchema = Schema.StructWithRest(
  Schema.Struct({
    accessToken: Schema.optionalKey(Schema.NullOr(Schema.String)),
    active: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    autoShutdownDelayMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    billableOwnerType: Schema.optionalKey(BillableOwnerTypeSchema),
    clientUsage: Schema.optionalKey(ClientUsageSessionSchema),
    connection: Schema.optionalKey(ConnectionInfoBodySchema),
    container: Schema.optionalKey(ContainerInfoBodySchema),
    containerImage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    createFromPrebuild: Schema.optionalKey(Schema.Boolean),
    created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    displayStorageUtilizationInKb: Schema.optionalKey(Schema.Boolean),
    exportedBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    failoverDetails: Schema.optionalKey(FailoverDetailsSchema),
    features: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
    ),
    friendlyName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    gitStatus: Schema.optionalKey(GitStatusSchema),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastStateUpdateReason: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastUsed: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    location: Schema.optionalKey(Schema.NullOr(Schema.String)),
    organizationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ownerId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    planId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    platform: Schema.optionalKey(Schema.NullOr(Schema.String)),
    portForwardingConnection: Schema.optionalKey(ConnectionInfoBodySchema),
    prebuildType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    recentFolders: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    resourceTier: Schema.optionalKey(ConsumerTypeSchema),
    runtimeConstraints: Schema.optionalKey(RuntimeConstraintsBodySchema),
    seed: Schema.optionalKey(SeedInfoBodySchema),
    skuDisplayName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    skuName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    state: Schema.optionalKey(Schema.NullOr(Schema.String)),
    storageUtilizationInKb: Schema.optionalKey(
      Schema.NullOr(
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
    ),
    subscriptionData: Schema.optionalKey(SubscriptionDataSchema),
    templateStatus: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    updated: Schema.optionalKey(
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
        'accessToken',
        'active',
        'autoShutdownDelayMinutes',
        'billableOwnerType',
        'clientUsage',
        'connection',
        'container',
        'containerImage',
        'createFromPrebuild',
        'created',
        'displayStorageUtilizationInKb',
        'exportedBlobUrl',
        'failoverDetails',
        'features',
        'friendlyName',
        'gitStatus',
        'id',
        'lastStateUpdateReason',
        'lastUsed',
        'location',
        'organizationId',
        'ownerId',
        'planId',
        'platform',
        'portForwardingConnection',
        'prebuildType',
        'recentFolders',
        'resourceTier',
        'runtimeConstraints',
        'seed',
        'skuDisplayName',
        'skuName',
        'state',
        'storageUtilizationInKb',
        'subscriptionData',
        'templateStatus',
        'type',
        'updated',
      ].includes(key),
    ),
  ),
)

export type CloudEnvironmentResult = Schema.Schema.Type<typeof CloudEnvironmentResultSchema>

export const CollectedDataSchema = Schema.StructWithRest(
  Schema.Struct({
    environmentId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    parentActivityId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timestamp: Schema.optionalKey(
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
      ['environmentId', 'name', 'parentActivityId', 'timestamp'].includes(key),
    ),
  ),
)

export type CollectedData = Schema.Schema.Type<typeof CollectedDataSchema>

export const ContainerInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    imageName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    schemaVersion: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'imageName', 'schemaVersion'].includes(key)),
  ),
)

export type ContainerInfo = Schema.Schema.Type<typeof ContainerInfoSchema>

export const ExperimentalFeaturesBodySchema = Schema.StructWithRest(
  Schema.Struct({
    enableDynamicHttpsDetection: Schema.optionalKey(Schema.Boolean),
    queueResourceAllocation: Schema.optionalKey(Schema.Boolean),
    usePrebuildFastPathIfAvailable: Schema.optionalKey(Schema.Boolean),
    usePrebuiltImages: Schema.optionalKey(Schema.Boolean),
    useStorageV2: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'enableDynamicHttpsDetection',
        'queueResourceAllocation',
        'usePrebuildFastPathIfAvailable',
        'usePrebuiltImages',
        'useStorageV2',
      ].includes(key),
    ),
  ),
)

export type ExperimentalFeaturesBody = Schema.Schema.Type<typeof ExperimentalFeaturesBodySchema>

export const IdentityBodySchema = Schema.StructWithRest(
  Schema.Struct({
    displayName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    userName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['displayName', 'id', 'userName'].includes(key)),
  ),
)

export type IdentityBody = Schema.Schema.Type<typeof IdentityBodySchema>

export const NetmonCorrelationDataBodySchema = Schema.StructWithRest(
  Schema.Struct({
    billableOwnerCreatedAt: Schema.optionalKey(Schema.NullOr(Schema.String)),
    billableOwnerDatabaseId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    billableOwnerGlobalRelayId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    billableOwnerPlan: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ownerCreatedAt: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ownerDatabaseId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ownerGlobalRelayId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ownerPlan: Schema.optionalKey(Schema.NullOr(Schema.String)),
    repositoryCreatedAt: Schema.optionalKey(Schema.NullOr(Schema.String)),
    repositoryDatabaseId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    repositoryGlobalRelayId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    repositoryPrivate: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'billableOwnerCreatedAt',
        'billableOwnerDatabaseId',
        'billableOwnerGlobalRelayId',
        'billableOwnerPlan',
        'ownerCreatedAt',
        'ownerDatabaseId',
        'ownerGlobalRelayId',
        'ownerPlan',
        'repositoryCreatedAt',
        'repositoryDatabaseId',
        'repositoryGlobalRelayId',
        'repositoryPrivate',
      ].includes(key),
    ),
  ),
)

export type NetmonCorrelationDataBody = Schema.Schema.Type<typeof NetmonCorrelationDataBodySchema>

export const PersonalizationInfoBodySchema = Schema.StructWithRest(
  Schema.Struct({
    dotfilesInstallCommand: Schema.optionalKey(Schema.NullOr(Schema.String)),
    dotfilesRepository: Schema.optionalKey(Schema.NullOr(Schema.String)),
    dotfilesTargetPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['dotfilesInstallCommand', 'dotfilesRepository', 'dotfilesTargetPath'].includes(key),
    ),
  ),
)

export type PersonalizationInfoBody = Schema.Schema.Type<typeof PersonalizationInfoBodySchema>

export const SecretTypeSchema = Schema.Literals([
  '1 (EnvironmentVariable)',
  '2 (ContainerRegistry)',
])

export type SecretType = Schema.Schema.Type<typeof SecretTypeSchema>

export const SecretDataBodySchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(SecretTypeSchema),
    value: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 65536, {
            expected: 'a string of at most 65536 characters',
          }),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['name', 'type', 'value'].includes(key)),
  ),
)

export type SecretDataBody = Schema.Schema.Type<typeof SecretDataBodySchema>

export const CreateCloudEnvironmentBodySchema = Schema.StructWithRest(
  Schema.Struct({
    analyticsTrackingId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    autoShutdownDelayMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    billableOwner: Schema.optionalKey(BillableOwnerBodySchema),
    connection: Schema.optionalKey(ConnectionInfoBodySchema),
    containerImage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    createAsPrebuild: Schema.optionalKey(Schema.Boolean),
    devContainerJson: Schema.optionalKey(Schema.NullOr(Schema.String)),
    devContainerPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    experimentalFeatures: Schema.optionalKey(ExperimentalFeaturesBodySchema),
    features: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
    ),
    friendlyName: Schema.String,
    gitHubApiUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    gitHubAppUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    gitHubPfsAuthEndpoint: Schema.optionalKey(Schema.NullOr(Schema.String)),
    githubEnvironmentEndpoint: Schema.optionalKey(Schema.NullOr(Schema.String)),
    hasDevcontainerJson: Schema.optionalKey(Schema.Boolean),
    identity: Schema.optionalKey(IdentityBodySchema),
    label: Schema.optionalKey(Schema.NullOr(Schema.String)),
    location: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true }),
    ),
    netmonCorrelationData: Schema.optionalKey(NetmonCorrelationDataBodySchema),
    personalization: Schema.optionalKey(PersonalizationInfoBodySchema),
    planId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    platform: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true }),
    ),
    runtimeConstraints: Schema.optionalKey(RuntimeConstraintsBodySchema),
    secrets: Schema.optionalKey(Schema.NullOr(Schema.Array(SecretDataBodySchema))),
    seed: Schema.optionalKey(SeedInfoBodySchema),
    skuName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    testAccount: Schema.optionalKey(Schema.Boolean),
    type: Schema.String,
    userTier: Schema.optionalKey(Schema.NullOr(Schema.String)),
    workingDirectory: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'analyticsTrackingId',
        'autoShutdownDelayMinutes',
        'billableOwner',
        'connection',
        'containerImage',
        'createAsPrebuild',
        'devContainerJson',
        'devContainerPath',
        'experimentalFeatures',
        'features',
        'friendlyName',
        'gitHubApiUrl',
        'gitHubAppUrl',
        'gitHubPfsAuthEndpoint',
        'githubEnvironmentEndpoint',
        'hasDevcontainerJson',
        'identity',
        'label',
        'location',
        'netmonCorrelationData',
        'personalization',
        'planId',
        'platform',
        'runtimeConstraints',
        'secrets',
        'seed',
        'skuName',
        'testAccount',
        'type',
        'userTier',
        'workingDirectory',
      ].includes(key),
    ),
  ),
)

export type CreateCloudEnvironmentBody = Schema.Schema.Type<typeof CreateCloudEnvironmentBodySchema>

export const PrebuildEnvironmentOptionsSchema = Schema.StructWithRest(
  Schema.Struct({ correlationId: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['correlationId'].includes(key))),
)

export type PrebuildEnvironmentOptions = Schema.Schema.Type<typeof PrebuildEnvironmentOptionsSchema>

export const CreateEnvironmentPoolResourceBodySchema = Schema.StructWithRest(
  Schema.Struct({
    environmentOptions: Schema.optionalKey(PrebuildEnvironmentOptionsSchema),
    secrets: Schema.optionalKey(Schema.NullOr(Schema.Array(SecretDataBodySchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['environmentOptions', 'secrets'].includes(key)),
  ),
)

export type CreateEnvironmentPoolResourceBody = Schema.Schema.Type<
  typeof CreateEnvironmentPoolResourceBodySchema
>

export const CreateEnvironmentStateChangeBodySchema = Schema.StructWithRest(
  Schema.Struct({
    newValue: Schema.optionalKey(CloudEnvironmentStateSchema),
    oldValue: Schema.optionalKey(CloudEnvironmentStateSchema),
    time: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['newValue', 'oldValue', 'time'].includes(key)),
  ),
)

export type CreateEnvironmentStateChangeBody = Schema.Schema.Type<
  typeof CreateEnvironmentStateChangeBodySchema
>

export const DomainUserCredentialsSchema = Schema.StructWithRest(
  Schema.Struct({
    domain: Schema.String,
    organizationalUnit: Schema.optionalKey(Schema.NullOr(Schema.String)),
    passwordSecretIdentifier: Schema.String,
    userName: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['domain', 'organizationalUnit', 'passwordSecretIdentifier', 'userName'].includes(key),
    ),
  ),
)

export type DomainUserCredentials = Schema.Schema.Type<typeof DomainUserCredentialsSchema>

export const HotPoolSettingsSchema = Schema.StructWithRest(
  Schema.Struct({ size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['size'].includes(key))))

export type HotPoolSettings = Schema.Schema.Type<typeof HotPoolSettingsSchema>

export const VMDiskTypeSchema = Schema.Literals([
  '0 (StandardHDD)',
  '1 (StandardSSD)',
  '2 (PremiumSSD)',
])

export type VMDiskType = Schema.Schema.Type<typeof VMDiskTypeSchema>

export const VMSpecsSchema = Schema.StructWithRest(
  Schema.Struct({
    diskType: VMDiskTypeSchema,
    imageResourceId: Schema.String,
    size: Schema.String,
    subnetResourceId: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['diskType', 'imageResourceId', 'size', 'subnetResourceId'].includes(key),
    ),
  ),
)

export type VMSpecs = Schema.Schema.Type<typeof VMSpecsSchema>

export const CreateOrUpdatePoolBodySchema = Schema.StructWithRest(
  Schema.Struct({
    domainUserCredentials: Schema.optionalKey(DomainUserCredentialsSchema),
    hotPoolSettings: Schema.optionalKey(HotPoolSettingsSchema),
    poolGroupName: Schema.String,
    tags: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
    userGroupName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    vmSpecs: VMSpecsSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'domainUserCredentials',
        'hotPoolSettings',
        'poolGroupName',
        'tags',
        'userGroupName',
        'vmSpecs',
      ].includes(key),
    ),
  ),
)

export type CreateOrUpdatePoolBody = Schema.Schema.Type<typeof CreateOrUpdatePoolBodySchema>

export const CreatePoolGroupBodySchema = Schema.StructWithRest(
  Schema.Struct({
    displayName: Schema.String,
    region: AzureLocationSchema,
    tags: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['displayName', 'region', 'tags'].includes(key)),
  ),
)

export type CreatePoolGroupBody = Schema.Schema.Type<typeof CreatePoolGroupBodySchema>

export const StorageTypeSchema = Schema.Literals(['0 (V1)', '1 (V2)'])

export type StorageType = Schema.Schema.Type<typeof StorageTypeSchema>

export const PrebuildTemplateInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    container: Schema.optionalKey(ContainerInfoSchema),
    prebuildConfigurationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    templateSizeInGB: Schema.optionalKey(Schema.Number),
    totalTimeSavingsInSeconds: Schema.optionalKey(Schema.NullOr(Schema.String)),
    workFlowRunId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'container',
        'prebuildConfigurationId',
        'templateSizeInGB',
        'totalTimeSavingsInSeconds',
        'workFlowRunId',
      ].includes(key),
    ),
  ),
)

export type PrebuildTemplateInfo = Schema.Schema.Type<typeof PrebuildTemplateInfoSchema>

export const CreatePrebuildTemplateBodySchema = Schema.StructWithRest(
  Schema.Struct({
    devContainerPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    experimentalFeatures: Schema.optionalKey(ExperimentalFeaturesBodySchema),
    features: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
    ),
    friendlyName: Schema.String,
    planId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seed: Schema.optionalKey(SeedInfoBodySchema),
    storageType: Schema.optionalKey(StorageTypeSchema),
    templateInfo: Schema.optionalKey(PrebuildTemplateInfoSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'devContainerPath',
        'experimentalFeatures',
        'features',
        'friendlyName',
        'planId',
        'seed',
        'storageType',
        'templateInfo',
      ].includes(key),
    ),
  ),
)

export type CreatePrebuildTemplateBody = Schema.Schema.Type<typeof CreatePrebuildTemplateBodySchema>

export const CreateTemplateResultSchema = Schema.StructWithRest(
  Schema.Struct({
    properties: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
    ),
    sasUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    templateId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['properties', 'sasUrl', 'templateId'].includes(key)),
  ),
)

export type CreateTemplateResult = Schema.Schema.Type<typeof CreateTemplateResultSchema>

export const DelegateIdentitySchema = Schema.StructWithRest(
  Schema.Struct({
    displayName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    username: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['displayName', 'id', 'username'].includes(key)),
  ),
)

export type DelegateIdentity = Schema.Schema.Type<typeof DelegateIdentitySchema>

export const DeletePrebuildTemplatesBodySchema = Schema.StructWithRest(
  Schema.Struct({
    branchName: Schema.String,
    devContainerPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    prebuildConfigurationId: Schema.optionalKey(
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
    repoId: Schema.Union([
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
    Object.keys(input).every((key) =>
      ['branchName', 'devContainerPath', 'prebuildConfigurationId', 'repoId'].includes(key),
    ),
  ),
)

export type DeletePrebuildTemplatesBody = Schema.Schema.Type<
  typeof DeletePrebuildTemplatesBodySchema
>

export const EnvironmentBillingInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sku: Schema.optionalKey(SkuSchema),
    userId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'name', 'sku', 'userId'].includes(key)),
  ),
)

export type EnvironmentBillingInfo = Schema.Schema.Type<typeof EnvironmentBillingInfoSchema>

export const EnvironmentRegistrationCallbackPayloadBodySchema = Schema.StructWithRest(
  Schema.Struct({
    sessionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sessionPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['sessionId', 'sessionPath'].includes(key)),
  ),
)

export type EnvironmentRegistrationCallbackPayloadBody = Schema.Schema.Type<
  typeof EnvironmentRegistrationCallbackPayloadBodySchema
>

export const EnvironmentRegistrationCallbackBodySchema = Schema.StructWithRest(
  Schema.Struct({
    payload: Schema.optionalKey(EnvironmentRegistrationCallbackPayloadBodySchema),
    type: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['payload', 'type'].includes(key)),
  ),
)

export type EnvironmentRegistrationCallbackBody = Schema.Schema.Type<
  typeof EnvironmentRegistrationCallbackBodySchema
>

export const EnvironmentStateChangeSchema = Schema.StructWithRest(
  Schema.Struct({
    environment: Schema.optionalKey(EnvironmentBillingInfoSchema),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    newValue: Schema.optionalKey(CloudEnvironmentStateSchema),
    oldValue: Schema.optionalKey(CloudEnvironmentStateSchema),
    partitionKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
    time: Schema.optionalKey(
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
      ['environment', 'id', 'newValue', 'oldValue', 'partitionKey', 'time'].includes(key),
    ),
  ),
)

export type EnvironmentStateChange = Schema.Schema.Type<typeof EnvironmentStateChangeSchema>

export const HeartBeatBodySchema = Schema.StructWithRest(
  Schema.Struct({
    agentVersion: Schema.optionalKey(Schema.NullOr(Schema.String)),
    collectedDataList: Schema.optionalKey(Schema.NullOr(Schema.Array(CollectedDataSchema))),
    environmentId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    resourceId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    timeStamp: Schema.optionalKey(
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
      ['agentVersion', 'collectedDataList', 'environmentId', 'resourceId', 'timeStamp'].includes(
        key,
      ),
    ),
  ),
)

export type HeartBeatBody = Schema.Schema.Type<typeof HeartBeatBodySchema>

export const IssueDelegatePlanAccessTokenBodySchema = Schema.StructWithRest(
  Schema.Struct({
    environmentIds: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    expiration: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    identity: Schema.optionalKey(DelegateIdentitySchema),
    portNumbers: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    scope: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['environmentIds', 'expiration', 'identity', 'portNumbers', 'scope'].includes(key),
    ),
  ),
)

export type IssueDelegatePlanAccessTokenBody = Schema.Schema.Type<
  typeof IssueDelegatePlanAccessTokenBodySchema
>

export const SkuInfoResultSchema = Schema.StructWithRest(
  Schema.Struct({
    availableSettings: Schema.optionalKey(AvailableSettingsResultSchema),
    displayName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    os: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['availableSettings', 'displayName', 'name', 'os'].includes(key),
    ),
  ),
)

export type SkuInfoResult = Schema.Schema.Type<typeof SkuInfoResultSchema>

export const LocationInfoResultSchema = Schema.StructWithRest(
  Schema.Struct({ skus: Schema.optionalKey(Schema.NullOr(Schema.Array(SkuInfoResultSchema))) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['skus'].includes(key))))

export type LocationInfoResult = Schema.Schema.Type<typeof LocationInfoResultSchema>

export const LocationsResultSchema = Schema.StructWithRest(
  Schema.Struct({
    available: Schema.optionalKey(Schema.NullOr(Schema.Array(AzureLocationSchema))),
    current: Schema.optionalKey(AzureLocationSchema),
    hostnames: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['available', 'current', 'hostnames'].includes(key)),
  ),
)

export type LocationsResult = Schema.Schema.Type<typeof LocationsResultSchema>

export const MessageCodesSchema = Schema.Literals([
  '0 (Unknown)',
  '1 (ExceededQuota)',
  '2 (EnvironmentNameAlreadyExists)',
  '3 (EnvironmentDoesNotExist)',
  '4 (ShutdownStaticEnvironment)',
  '5 (StartStaticEnvironment)',
  '6 (EnvironmentNotAvailable)',
  '7 (EnvironmentNotShutdown)',
  '8 (UnableToAllocateResources)',
  '9 (UnableToAllocateResourcesWhileStarting)',
  '10 (RequestedAutoShutdownDelayMinutesIsInvalid)',
  '11 (UnableToUpdateSku)',
  '12 (RequestedSkuIsInvalid)',
  '13 (HeartbeatUnhealthy)',
  '14 (StartEnvironmentGenericError)',
  '15 (RestoringFromArchive)',
  '16 (FilePathIsInvalid)',
  '17 (TooManyRecentFolders)',
  '18 (SubscriptionIsBanned)',
  '19 (EnvironmentArchived)',
  '20 (SubscriptionStateIsNotRegistered)',
  '21 (FeatureDisabled)',
  '22 (SubscriptionCannotPerformAction)',
  '23 (InvalidLocationChange)',
  '24 (PlanDoesNotExist)',
  '25 (UnableToResolveEnvironmentNameConflict)',
  '26 (ExceededSecretsQuota)',
  '27 (InvalidPlanTenant)',
  '28 (ExportStaticEnvironment)',
  '29 (ExportEnvironmentGenericError)',
  '30 (ExceededOrgDevContainerMaxLength)',
  '31 (ActionNotAllowedInThisState)',
  '32 (ExportRunningEnvironmentError)',
  '34 (EnvironmentCreationIsNotAllowed)',
  '35 (GitHubProxyError)',
  '36 (PrebuildTemplateDeletionIsNotAllowed)',
  '37 (TierCapacityIsUnavailable)',
])

export type MessageCodes = Schema.Schema.Type<typeof MessageCodesSchema>

export const NetworkSettingsResourcePropertiesSchema = Schema.StructWithRest(
  Schema.Struct({ subnetId: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['subnetId'].includes(key))))

export type NetworkSettingsResourceProperties = Schema.Schema.Type<
  typeof NetworkSettingsResourcePropertiesSchema
>

export const NetworkSettingsResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    location: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    properties: Schema.optionalKey(NetworkSettingsResourcePropertiesSchema),
    provisioningState: Schema.optionalKey(Schema.NullOr(Schema.String)),
    tags: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'location', 'name', 'properties', 'provisioningState', 'tags', 'type'].includes(key),
    ),
  ),
)

export type NetworkSettingsResource = Schema.Schema.Type<typeof NetworkSettingsResourceSchema>

export const NetworkSettingsResourceListSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.optionalKey(Schema.NullOr(Schema.Array(NetworkSettingsResourceSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['value'].includes(key))))

export type NetworkSettingsResourceList = Schema.Schema.Type<
  typeof NetworkSettingsResourceListSchema
>

export const NotificationDataBodySchema = Schema.StructWithRest(
  Schema.Struct({
    details: Schema.optionalKey(Schema.NullOr(Schema.String)),
    displayMode: Schema.optionalKey(Schema.NullOr(Schema.String)),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    modal: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['details', 'displayMode', 'message', 'modal'].includes(key)),
  ),
)

export type NotificationDataBody = Schema.Schema.Type<typeof NotificationDataBodySchema>

export const PlanResourceIdentitySchema = Schema.StructWithRest(
  Schema.Struct({
    principalId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    tenantId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['principalId', 'tenantId', 'type'].includes(key)),
  ),
)

export type PlanResourceIdentity = Schema.Schema.Type<typeof PlanResourceIdentitySchema>

export const PlanResourceKeyVaultPropertiesSchema = Schema.StructWithRest(
  Schema.Struct({
    keyName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    keyVaultUri: Schema.optionalKey(Schema.NullOr(Schema.String)),
    keyVersion: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['keyName', 'keyVaultUri', 'keyVersion'].includes(key)),
  ),
)

export type PlanResourceKeyVaultProperties = Schema.Schema.Type<
  typeof PlanResourceKeyVaultPropertiesSchema
>

export const PlanResourceEncryptionPropertiesSchema = Schema.StructWithRest(
  Schema.Struct({
    keySource: Schema.optionalKey(Schema.NullOr(Schema.String)),
    keyVaultProperties: Schema.optionalKey(PlanResourceKeyVaultPropertiesSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['keySource', 'keyVaultProperties'].includes(key)),
  ),
)

export type PlanResourceEncryptionProperties = Schema.Schema.Type<
  typeof PlanResourceEncryptionPropertiesSchema
>

export const VnetPropertiesSchema = Schema.StructWithRest(
  Schema.Struct({ subnetId: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['subnetId'].includes(key))))

export type VnetProperties = Schema.Schema.Type<typeof VnetPropertiesSchema>

export const PlanResourcePropertiesSchema = Schema.StructWithRest(
  Schema.Struct({
    defaultCodespaceSku: Schema.optionalKey(Schema.NullOr(Schema.String)),
    defaultEnvironmentSku: Schema.optionalKey(Schema.NullOr(Schema.String)),
    encryption: Schema.optionalKey(PlanResourceEncryptionPropertiesSchema),
    userId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    vnetProperties: Schema.optionalKey(VnetPropertiesSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'defaultCodespaceSku',
        'defaultEnvironmentSku',
        'encryption',
        'userId',
        'vnetProperties',
      ].includes(key),
    ),
  ),
)

export type PlanResourceProperties = Schema.Schema.Type<typeof PlanResourcePropertiesSchema>

export const PlanResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    identity: Schema.optionalKey(PlanResourceIdentitySchema),
    location: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    properties: Schema.optionalKey(PlanResourcePropertiesSchema),
    provisioningState: Schema.optionalKey(Schema.NullOr(Schema.String)),
    tags: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'identity',
        'location',
        'name',
        'properties',
        'provisioningState',
        'tags',
        'type',
      ].includes(key),
    ),
  ),
)

export type PlanResource = Schema.Schema.Type<typeof PlanResourceSchema>

export const PlanResourceHeadersSchema = Schema.StructWithRest(
  Schema.Struct({
    clientTenantId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    homeTenantId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    identityPrincipalId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
    identityUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['clientTenantId', 'homeTenantId', 'identityPrincipalId', 'identityUrl'].includes(key),
    ),
  ),
)

export type PlanResourceHeaders = Schema.Schema.Type<typeof PlanResourceHeadersSchema>

export const PlanResourceListSchema = Schema.StructWithRest(
  Schema.Struct({ value: Schema.optionalKey(Schema.NullOr(Schema.Array(PlanResourceSchema))) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['value'].includes(key))))

export type PlanResourceList = Schema.Schema.Type<typeof PlanResourceListSchema>

export const PlanResourceUpdateBodySchema = Schema.StructWithRest(
  Schema.Struct({
    identity: Schema.optionalKey(PlanResourceIdentitySchema),
    properties: Schema.optionalKey(PlanResourcePropertiesSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['identity', 'properties'].includes(key)),
  ),
)

export type PlanResourceUpdateBody = Schema.Schema.Type<typeof PlanResourceUpdateBodySchema>

export const PrebuildModeSchema = Schema.Literals([
  '0 (None)',
  '1 (Blob)',
  '2 (CodespacePool)',
  '3 (StoragePool)',
  '4 (CodespaceAndStoragePool)',
])

export type PrebuildMode = Schema.Schema.Type<typeof PrebuildModeSchema>

export const PoolSchema = Schema.StructWithRest(
  Schema.Struct({
    poolType: Schema.optionalKey(PrebuildModeSchema),
    skuName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    targetCount: Schema.optionalKey(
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
    Object.keys(input).every((key) => ['poolType', 'skuName', 'targetCount'].includes(key)),
  ),
)

export type Pool = Schema.Schema.Type<typeof PoolSchema>

export const PoolConfigRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    comment: Schema.optionalKey(Schema.NullOr(Schema.String)),
    maxTargetCount: Schema.optionalKey(Schema.NullOr(Schema.String)),
    minTargetCount: Schema.optionalKey(Schema.NullOr(Schema.String)),
    poolCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
    poolType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    region: Schema.optionalKey(Schema.NullOr(Schema.String)),
    targetCount: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'comment',
        'maxTargetCount',
        'minTargetCount',
        'poolCode',
        'poolType',
        'region',
        'targetCount',
      ].includes(key),
    ),
  ),
)

export type PoolConfigRequestBody = Schema.Schema.Type<typeof PoolConfigRequestBodySchema>

export const ResourceSubtypeSchema = Schema.Literals([
  '0 (Default)',
  '2 (ShrunkBlob)',
  '3 (FullBlob)',
  '4 (UserParametersBlob)',
  '5 (PrebuildHash)',
  '6 (VnetInjected)',
])

export type ResourceSubtype = Schema.Schema.Type<typeof ResourceSubtypeSchema>

export const ResourceTypeSchema = Schema.Literals([
  '1 (ComputeVM)',
  '2 (StorageFileShare)',
  '3 (StorageArchive)',
  '4 (KeyVault)',
  '5 (OSDisk)',
  '6 (NetworkInterface)',
  '7 (InputQueue)',
  '8 (Snapshot)',
  '9 (PoolQueue)',
  '10 (VirtualNetwork)',
  '11 (NetworkSecurityGroup)',
  '12 (LiveShareWorkspace)',
  '13 (BasisTunnel)',
  '14 (StorageBlockBlob)',
  '15 (DataDisk)',
  '16 (PortForwardingWorkspace)',
])

export type ResourceType = Schema.Schema.Type<typeof ResourceTypeSchema>

export const PoolDefinitionInputSchema = Schema.StructWithRest(
  Schema.Struct({
    dimensions: Schema.Record(Schema.String, Schema.NullOr(Schema.String)),
    isEnabled: Schema.Boolean,
    location: AzureLocationSchema,
    logicalSkus: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    subtype: ResourceSubtypeSchema,
    targetCount: Schema.Number.check(Schema.isInt32()),
    type: ResourceTypeSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'dimensions',
        'isEnabled',
        'location',
        'logicalSkus',
        'subtype',
        'targetCount',
        'type',
      ].includes(key),
    ),
  ),
)

export type PoolDefinitionInput = Schema.Schema.Type<typeof PoolDefinitionInputSchema>

export const PoolGroupResultSchema = Schema.StructWithRest(
  Schema.Struct({
    displayName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    region: Schema.optionalKey(AzureLocationSchema),
    tags: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['displayName', 'region', 'tags'].includes(key)),
  ),
)

export type PoolGroupResult = Schema.Schema.Type<typeof PoolGroupResultSchema>

export const ProvisioningStatusResultSchema = Schema.StructWithRest(
  Schema.Struct({
    completedSteps: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    currentStepDescription: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isReady: Schema.optionalKey(Schema.Boolean),
    operationStartedTimeUtc: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalSteps: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'completedSteps',
        'currentStepDescription',
        'isReady',
        'operationStartedTimeUtc',
        'totalSteps',
      ].includes(key),
    ),
  ),
)

export type ProvisioningStatusResult = Schema.Schema.Type<typeof ProvisioningStatusResultSchema>

export const PoolResultSchema = Schema.StructWithRest(
  Schema.Struct({
    domainUserCredentials: Schema.optionalKey(DomainUserCredentialsSchema),
    hotPoolSettings: Schema.optionalKey(HotPoolSettingsSchema),
    poolGroupName: Schema.String,
    provisioningStatus: Schema.optionalKey(ProvisioningStatusResultSchema),
    tags: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
    userGroupName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    vmSpecs: VMSpecsSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'domainUserCredentials',
        'hotPoolSettings',
        'poolGroupName',
        'provisioningStatus',
        'tags',
        'userGroupName',
        'vmSpecs',
      ].includes(key),
    ),
  ),
)

export type PoolResult = Schema.Schema.Type<typeof PoolResultSchema>

export const PoolSettingsBodySchema = Schema.StructWithRest(
  Schema.Struct({
    branchName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    devContainerPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    pools: Schema.optionalKey(Schema.NullOr(Schema.Array(PoolSchema))),
    repoId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    storageType: Schema.optionalKey(StorageTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['branchName', 'devContainerPath', 'pools', 'repoId', 'storageType'].includes(key),
    ),
  ),
)

export type PoolSettingsBody = Schema.Schema.Type<typeof PoolSettingsBodySchema>

export const PoolStatusResponseBodySchema = Schema.StructWithRest(
  Schema.Struct({
    allWithLatestVersion: Schema.optionalKey(Schema.Boolean),
    isEnvironmentPool: Schema.optionalKey(Schema.Boolean),
    location: Schema.optionalKey(Schema.NullOr(Schema.String)),
    poolCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
    readyUnassignedCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    readyUnassignedLatestVersionCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    readyUnassignedNotLatestVersionAndIdleCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()),
    ),
    readyUnassignedNotLatestVersionCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    resourceType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sku: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'allWithLatestVersion',
        'isEnvironmentPool',
        'location',
        'poolCode',
        'readyUnassignedCount',
        'readyUnassignedLatestVersionCount',
        'readyUnassignedNotLatestVersionAndIdleCount',
        'readyUnassignedNotLatestVersionCount',
        'resourceType',
        'sku',
      ].includes(key),
    ),
  ),
)

export type PoolStatusResponseBody = Schema.Schema.Type<typeof PoolStatusResponseBodySchema>

export const PrebuildReadinessResultSchema = Schema.StructWithRest(
  Schema.Struct({
    branchName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    devContainerPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    location: Schema.optionalKey(AzureLocationSchema),
    poolSkus: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    prebuildHash: Schema.optionalKey(Schema.NullOr(Schema.String)),
    repoId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    supportedSkus: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    templateSkus: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'branchName',
        'devContainerPath',
        'location',
        'poolSkus',
        'prebuildHash',
        'repoId',
        'supportedSkus',
        'templateSkus',
      ].includes(key),
    ),
  ),
)

export type PrebuildReadinessResult = Schema.Schema.Type<typeof PrebuildReadinessResultSchema>

export const PrebuildTemplateInfoResultSchema = Schema.StructWithRest(
  Schema.Struct({
    branchName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    commitId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isPrebuild: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    lastUsedTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    logicalSkus: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    prebuildHash: Schema.optionalKey(Schema.NullOr(Schema.String)),
    repoId: Schema.optionalKey(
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
    templateStatus: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'branchName',
        'commitId',
        'id',
        'isPrebuild',
        'lastUsedTime',
        'logicalSkus',
        'prebuildHash',
        'repoId',
        'templateStatus',
      ].includes(key),
    ),
  ),
)

export type PrebuildTemplateInfoResult = Schema.Schema.Type<typeof PrebuildTemplateInfoResultSchema>

export const ProblemDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    detail: Schema.optionalKey(Schema.NullOr(Schema.String)),
    instance: Schema.optionalKey(Schema.NullOr(Schema.String)),
    status: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['detail', 'instance', 'status', 'title', 'type'].includes(key) ||
        Schema.is(Schema.toEncoded(Schema.Unknown))(value),
    ),
  ),
)

export type ProblemDetails = Schema.Schema.Type<typeof ProblemDetailsSchema>

export const ProfileSpecifierSchema = Schema.StructWithRest(
  Schema.Struct({
    oid: Schema.optionalKey(Schema.NullOr(Schema.String)),
    provider: Schema.optionalKey(Schema.NullOr(Schema.String)),
    tid: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['oid', 'provider', 'tid'].includes(key)),
  ),
)

export type ProfileSpecifier = Schema.Schema.Type<typeof ProfileSpecifierSchema>

export const SubscriptionAccountOwnerSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    puid: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['email', 'puid'].includes(key))),
)

export type SubscriptionAccountOwner = Schema.Schema.Type<typeof SubscriptionAccountOwnerSchema>

export const SubscriptionAdditionalPropertiesSchema = Schema.StructWithRest(
  Schema.Struct({
    billingProperties: Schema.optionalKey(BillingPropertiesSchema),
    resourceProviderProperties: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['billingProperties', 'resourceProviderProperties'].includes(key),
    ),
  ),
)

export type SubscriptionAdditionalProperties = Schema.Schema.Type<
  typeof SubscriptionAdditionalPropertiesSchema
>

export const StringStringKeyValuePairSchema = Schema.StructWithRest(
  Schema.Struct({
    key: Schema.optionalKey(Schema.NullOr(Schema.String)),
    value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['key', 'value'].includes(key))),
)

export type StringStringKeyValuePair = Schema.Schema.Type<typeof StringStringKeyValuePairSchema>

export const RPSubscriptionPropertiesSchema = Schema.StructWithRest(
  Schema.Struct({
    accountOwner: Schema.optionalKey(SubscriptionAccountOwnerSchema),
    additionalProperties: Schema.optionalKey(SubscriptionAdditionalPropertiesSchema),
    locationPlacementId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    managedByTenants: Schema.optionalKey(
      Schema.NullOr(Schema.Array(StringStringKeyValuePairSchema)),
    ),
    quotaId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    registeredFeatures: Schema.optionalKey(
      Schema.NullOr(Schema.Array(StringStringKeyValuePairSchema)),
    ),
    tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accountOwner',
        'additionalProperties',
        'locationPlacementId',
        'managedByTenants',
        'quotaId',
        'registeredFeatures',
        'tenantId',
      ].includes(key),
    ),
  ),
)

export type RPSubscriptionProperties = Schema.Schema.Type<typeof RPSubscriptionPropertiesSchema>

export const RPSubscriptionNotificationSchema = Schema.StructWithRest(
  Schema.Struct({
    properties: Schema.optionalKey(RPSubscriptionPropertiesSchema),
    registrationDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    state: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['properties', 'registrationDate', 'state'].includes(key)),
  ),
)

export type RPSubscriptionNotification = Schema.Schema.Type<typeof RPSubscriptionNotificationSchema>

export const RefreshProfileTelemetryPropertiesRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    partner: Schema.optionalKey(Schema.NullOr(Schema.String)),
    tenantId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    userIds: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['partner', 'tenantId', 'userIds'].includes(key)),
  ),
)

export type RefreshProfileTelemetryPropertiesRequest = Schema.Schema.Type<
  typeof RefreshProfileTelemetryPropertiesRequestSchema
>

export const RefreshProfileTelemetryPropertiesResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    failed: Schema.optionalKey(Schema.NullOr(Schema.Array(ProfileSpecifierSchema))),
    succeeded: Schema.optionalKey(Schema.NullOr(Schema.Array(ProfileSpecifierSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['failed', 'succeeded'].includes(key)),
  ),
)

export type RefreshProfileTelemetryPropertiesResponse = Schema.Schema.Type<
  typeof RefreshProfileTelemetryPropertiesResponseSchema
>

export const ReplayBillRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    endTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    startTime: Schema.optionalKey(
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
    Object.keys(input).every((key) => ['endTime', 'startTime'].includes(key)),
  ),
)

export type ReplayBillRequestBody = Schema.Schema.Type<typeof ReplayBillRequestBodySchema>

export const SecretFilterTypeSchema = Schema.Literals(['1 (GitRepo)', '2 (CodespaceName)'])

export type SecretFilterType = Schema.Schema.Type<typeof SecretFilterTypeSchema>

export const SecretFilterBodySchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.optionalKey(SecretFilterTypeSchema),
    value: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['type', 'value'].includes(key))),
)

export type SecretFilterBody = Schema.Schema.Type<typeof SecretFilterBodySchema>

export const SecretScopeSchema = Schema.Literals(['1 (Plan)', '2 (User)'])

export type SecretScope = Schema.Schema.Type<typeof SecretScopeSchema>

export const ScopedCreateSecretBodySchema = Schema.StructWithRest(
  Schema.Struct({
    filters: Schema.optionalKey(Schema.NullOr(Schema.Array(SecretFilterBodySchema))),
    notes: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ),
      ),
    ),
    scope: Schema.optionalKey(SecretScopeSchema),
    secretName: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(Schema.isPattern(/^(?!CLOUDENV.*$)[a-zA-Z_][a-zA-Z0-9_]{0,199}$/)),
      ),
    ),
    type: Schema.optionalKey(SecretTypeSchema),
    value: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 65536, {
            expected: 'a string of at most 65536 characters',
          }),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['filters', 'notes', 'scope', 'secretName', 'type', 'value'].includes(key),
    ),
  ),
)

export type ScopedCreateSecretBody = Schema.Schema.Type<typeof ScopedCreateSecretBodySchema>

export const ScopedSecretResultBodySchema = Schema.StructWithRest(
  Schema.Struct({
    filters: Schema.optionalKey(Schema.NullOr(Schema.Array(SecretFilterBodySchema))),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    lastModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    notes: Schema.optionalKey(Schema.NullOr(Schema.String)),
    scope: Schema.optionalKey(SecretScopeSchema),
    secretName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(SecretTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['filters', 'id', 'lastModified', 'notes', 'scope', 'secretName', 'type'].includes(key),
    ),
  ),
)

export type ScopedSecretResultBody = Schema.Schema.Type<typeof ScopedSecretResultBodySchema>

export const ScopedUpdateSecretBodySchema = Schema.StructWithRest(
  Schema.Struct({
    filters: Schema.optionalKey(Schema.NullOr(Schema.Array(SecretFilterBodySchema))),
    notes: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ),
      ),
    ),
    scope: Schema.optionalKey(SecretScopeSchema),
    secretName: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(Schema.isPattern(/^(?!CLOUDENV.*$)[a-zA-Z_][a-zA-Z0-9_]{0,199}$/)),
      ),
    ),
    value: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 65536, {
            expected: 'a string of at most 65536 characters',
          }),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['filters', 'notes', 'scope', 'secretName', 'value'].includes(key),
    ),
  ),
)

export type ScopedUpdateSecretBody = Schema.Schema.Type<typeof ScopedUpdateSecretBodySchema>

export const SystemConfigurationResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    comment: Schema.optionalKey(Schema.NullOr(Schema.String)),
    key: Schema.optionalKey(Schema.NullOr(Schema.String)),
    value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['comment', 'key', 'value'].includes(key)),
  ),
)

export type SystemConfigurationResponse = Schema.Schema.Type<
  typeof SystemConfigurationResponseSchema
>

export const TelemetryDataSchema = Schema.StructWithRest(
  Schema.Struct({
    level: Schema.optionalKey(Schema.NullOr(Schema.String)),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    optionalValues: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
    ),
    time: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['level', 'message', 'optionalValues', 'time'].includes(key)),
  ),
)

export type TelemetryData = Schema.Schema.Type<typeof TelemetryDataSchema>

export const TenantInfoResultSchema = Schema.StructWithRest(
  Schema.Struct({ id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))

export type TenantInfoResult = Schema.Schema.Type<typeof TenantInfoResultSchema>

export const TunnelPortInfoResultSchema = Schema.StructWithRest(
  Schema.Struct({
    portVisibility: Schema.optionalKey(Schema.NullOr(Schema.String)),
    tunnelToken: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['portVisibility', 'tunnelToken'].includes(key)),
  ),
)

export type TunnelPortInfoResult = Schema.Schema.Type<typeof TunnelPortInfoResultSchema>

export const UnderInvestigationResponseBodySchema = Schema.StructWithRest(
  Schema.Struct({
    investigationStarted: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    resourceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    underInvestigation: Schema.optionalKey(Schema.Boolean),
    updated: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['investigationStarted', 'resourceId', 'underInvestigation', 'updated'].includes(key),
    ),
  ),
)

export type UnderInvestigationResponseBody = Schema.Schema.Type<
  typeof UnderInvestigationResponseBodySchema
>

export const UnfilteredCloudEnvironmentResultSchema = Schema.StructWithRest(
  Schema.Struct({
    accessToken: Schema.optionalKey(Schema.NullOr(Schema.String)),
    active: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    autoShutdownDelayMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    billableOwnerType: Schema.optionalKey(BillableOwnerTypeSchema),
    clientUsage: Schema.optionalKey(ClientUsageSessionSchema),
    connection: Schema.optionalKey(ConnectionInfoBodySchema),
    container: Schema.optionalKey(ContainerInfoBodySchema),
    containerImage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    createFromPrebuild: Schema.optionalKey(Schema.Boolean),
    created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    displayStorageUtilizationInKb: Schema.optionalKey(Schema.Boolean),
    exportedBlobUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    failoverDetails: Schema.optionalKey(FailoverDetailsSchema),
    features: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
    ),
    friendlyName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    gitStatus: Schema.optionalKey(GitStatusSchema),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastStateUpdateReason: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastUsed: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    location: Schema.optionalKey(Schema.NullOr(Schema.String)),
    organizationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ownerId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    planId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    platform: Schema.optionalKey(Schema.NullOr(Schema.String)),
    portForwardingConnection: Schema.optionalKey(ConnectionInfoBodySchema),
    prebuildType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    recentFolders: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    resourceTier: Schema.optionalKey(ConsumerTypeSchema),
    runtimeConstraints: Schema.optionalKey(RuntimeConstraintsBodySchema),
    seed: Schema.optionalKey(SeedInfoBodySchema),
    skuDisplayName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    skuName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    state: Schema.optionalKey(Schema.NullOr(Schema.String)),
    storageUtilizationInKb: Schema.optionalKey(
      Schema.NullOr(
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
    ),
    subscriptionData: Schema.optionalKey(SubscriptionDataSchema),
    templateStatus: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    updated: Schema.optionalKey(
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
        'accessToken',
        'active',
        'autoShutdownDelayMinutes',
        'billableOwnerType',
        'clientUsage',
        'connection',
        'container',
        'containerImage',
        'createFromPrebuild',
        'created',
        'displayStorageUtilizationInKb',
        'exportedBlobUrl',
        'failoverDetails',
        'features',
        'friendlyName',
        'gitStatus',
        'id',
        'lastStateUpdateReason',
        'lastUsed',
        'location',
        'organizationId',
        'ownerId',
        'planId',
        'platform',
        'portForwardingConnection',
        'prebuildType',
        'recentFolders',
        'resourceTier',
        'runtimeConstraints',
        'seed',
        'skuDisplayName',
        'skuName',
        'state',
        'storageUtilizationInKb',
        'subscriptionData',
        'templateStatus',
        'type',
        'updated',
      ].includes(key),
    ),
  ),
)

export type UnfilteredCloudEnvironmentResult = Schema.Schema.Type<
  typeof UnfilteredCloudEnvironmentResultSchema
>

export const UpdateCloudEnvironmentBodySchema = Schema.StructWithRest(
  Schema.Struct({
    autoShutdownDelayMinutes: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())),
    ),
    failoverDetails: Schema.optionalKey(FailoverDetailsSchema),
    friendlyName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    planAccessToken: Schema.optionalKey(Schema.NullOr(Schema.String)),
    planId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    skuName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'autoShutdownDelayMinutes',
        'failoverDetails',
        'friendlyName',
        'planAccessToken',
        'planId',
        'skuName',
      ].includes(key),
    ),
  ),
)

export type UpdateCloudEnvironmentBody = Schema.Schema.Type<typeof UpdateCloudEnvironmentBodySchema>

export const UpdatePoolGroupBodySchema = Schema.StructWithRest(
  Schema.Struct({
    displayName: Schema.String,
    tags: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['displayName', 'tags'].includes(key)),
  ),
)

export type UpdatePoolGroupBody = Schema.Schema.Type<typeof UpdatePoolGroupBodySchema>

export const UpdatePrebuildTemplateBodySchema = Schema.StructWithRest(
  Schema.Struct({ isSuccess: Schema.Boolean }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['isSuccess'].includes(key))),
)

export type UpdatePrebuildTemplateBody = Schema.Schema.Type<typeof UpdatePrebuildTemplateBodySchema>

export const UpdatePrebuildTemplateVersionsBodySchema = Schema.StructWithRest(
  Schema.Struct({
    branchName: Schema.String,
    devContainerPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    maxPrebuildTemplateVersions: Schema.Number.check(Schema.isInt32()),
    repoId: Schema.Union([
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
    Object.keys(input).every((key) =>
      ['branchName', 'devContainerPath', 'maxPrebuildTemplateVersions', 'repoId'].includes(key),
    ),
  ),
)

export type UpdatePrebuildTemplateVersionsBody = Schema.Schema.Type<
  typeof UpdatePrebuildTemplateVersionsBodySchema
>

export const UpdateSystemConfigurationBodySchema = Schema.StructWithRest(
  Schema.Struct({
    comment: Schema.optionalKey(Schema.NullOr(Schema.String)),
    key: Schema.optionalKey(Schema.NullOr(Schema.String)),
    value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['comment', 'key', 'value'].includes(key)),
  ),
)

export type UpdateSystemConfigurationBody = Schema.Schema.Type<
  typeof UpdateSystemConfigurationBodySchema
>

export const UpdateUserSecretsRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({ secrets: Schema.optionalKey(Schema.NullOr(Schema.Array(SecretDataBodySchema))) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['secrets'].includes(key))))

export type UpdateUserSecretsRequestBody = Schema.Schema.Type<
  typeof UpdateUserSecretsRequestBodySchema
>

export const VMConnectionTypeSchema = Schema.Literals(['0 (LiveShare)', '1 (WVD)'])

export type VMConnectionType = Schema.Schema.Type<typeof VMConnectionTypeSchema>

export const VMConnectionInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    connectionType: Schema.optionalKey(VMConnectionTypeSchema),
    liveShareWorkspaceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['connectionType', 'liveShareWorkspaceId'].includes(key)),
  ),
)

export type VMConnectionInfo = Schema.Schema.Type<typeof VMConnectionInfoSchema>

export const VMStatusSchema = Schema.Literals([
  '0 (Provisioning)',
  '1 (Ready)',
  '2 (Stopped)',
  '3 (Deleted)',
])

export type VMStatus = Schema.Schema.Type<typeof VMStatusSchema>

export const VMResultSchema = Schema.StructWithRest(
  Schema.Struct({
    connection: Schema.optionalKey(VMConnectionInfoSchema),
    provisioningStatus: Schema.optionalKey(ProvisioningStatusResultSchema),
    status: Schema.optionalKey(VMStatusSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['connection', 'provisioningStatus', 'status'].includes(key)),
  ),
)

export type VMResult = Schema.Schema.Type<typeof VMResultSchema>

export const VmLogsUploadInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    containerName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    pathInContainer: Schema.optionalKey(Schema.NullOr(Schema.String)),
    storageUri: Schema.optionalKey(Schema.NullOr(Schema.String)),
    vmResourceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['containerName', 'message', 'pathInContainer', 'storageUri', 'vmResourceId'].includes(key),
    ),
  ),
)

export type VmLogsUploadInfo = Schema.Schema.Type<typeof VmLogsUploadInfoSchema>

export const BearerSecurityScheme = {
  bearerFormat: 'JWT',
  description: 'JWT auth token for the user. Example: eyJ2...',
  scheme: 'bearer',
  type: 'http',
}

export const postApiV1AgentTelemetryHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(TelemetryDataSchema)),
})

export const postApiV1AgentTelemetryStandaloneHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(TelemetryDataSchema)),
})

export const getApiV1AgentsFamilyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ family: Schema.String })),
  response: Schema.toStandardSchemaV1(AgentResponseSchema),
})

export const getApiV1EnvironmentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      planId: Schema.optionalKey(Schema.String),
      deleted: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CloudEnvironmentResultSchema)),
})

export const postApiV1EnvironmentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      access: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateCloudEnvironmentBodySchema),
  response: Schema.toStandardSchemaV1(CloudEnvironmentResultSchema),
})

export const getApiV1EnvironmentsEnvironmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      connect: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      pfConnect: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      deleted: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(CloudEnvironmentResultSchema),
})

export const deleteApiV1EnvironmentsEnvironmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const patchApiV1EnvironmentsEnvironmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ environmentId: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateCloudEnvironmentBodySchema),
  response: Schema.toStandardSchemaV1(CloudEnvironmentResultSchema),
})

export const postApiV1EnvironmentsEnvironmentIdCallbackHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ environmentId: Schema.String })),
  json: Schema.toStandardSchemaV1(EnvironmentRegistrationCallbackBodySchema),
  response: Schema.toStandardSchemaV1(CloudEnvironmentResultSchema),
})

export const getApiV1EnvironmentsEnvironmentIdArchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(UnfilteredCloudEnvironmentResultSchema),
})

export const postApiV1EnvironmentsEnvironmentIdArchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(CloudEnvironmentResultSchema),
})

export const postApiV1EnvironmentsEnvironmentIdExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(CloudEnvironmentResultSchema),
})

export const patchApiV1EnvironmentsEnvironmentIdFolderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ environmentId: Schema.String })),
  json: Schema.toStandardSchemaV1(CloudEnvironmentFolderBodySchema),
  response: Schema.toStandardSchemaV1(CloudEnvironmentResultSchema),
})

export const getApiV1EnvironmentsEnvironmentIdHeartbeattokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ environmentId: Schema.String })),
  response: Schema.toStandardSchemaV1(CloudEnvironmentResultSchema),
})

export const postApiV1EnvironmentsEnvironmentIdNotifyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(NotificationDataBodySchema),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putApiV1EnvironmentsEnvironmentIdPortsPortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      environmentId: Schema.String,
      port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(65535),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AddForwardedPortSettingsSchema),
})

export const deleteApiV1EnvironmentsEnvironmentIdPortsPortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      environmentId: Schema.String,
      port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(65535),
        ),
    }),
  ),
})

export const patchApiV1EnvironmentsEnvironmentIdRestoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const putApiV1EnvironmentsEnvironmentIdSecretsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateUserSecretsRequestBodySchema),
  response: Schema.toStandardSchemaV1(CloudEnvironmentResultSchema),
})

export const postApiV1EnvironmentsEnvironmentIdShutdownHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(CloudEnvironmentResultSchema),
})

export const postApiV1EnvironmentsEnvironmentIdStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      access: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CloudEnvironmentResultSchema),
})

export const getApiV1EnvironmentsEnvironmentIdStateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const getApiV1EnvironmentsEnvironmentIdUpdatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ environmentId: Schema.String })),
  response: Schema.toStandardSchemaV1(CloudEnvironmentResultSchema),
})

export const postApiV1GenevaActionsBillingResendHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ReplayBillRequestBodySchema),
  response: Schema.toStandardSchemaV1(BillSummarySchema),
})

export const getApiV1GenevaActionsBillingEnvironmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startTime: Schema.optionalKey(Schema.String),
      endTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BillSummarySchema),
})

export const getApiV1GenevaActionsBillingEnvironmentIdStateChangesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(EnvironmentStateChangeSchema),
})

export const postApiV1GenevaActionsBillingEnvironmentIdStateChangesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(CreateEnvironmentStateChangeBodySchema),
  response: Schema.toStandardSchemaV1(EnvironmentStateChangeSchema),
})

export const postApiV1GenevaActionsConfigurationTargetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateSystemConfigurationBodySchema),
  response: Schema.toStandardSchemaV1(SystemConfigurationResponseSchema),
})

export const getApiV1GenevaActionsConfigurationTargetKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: Schema.String, key: Schema.String })),
  response: Schema.toStandardSchemaV1(SystemConfigurationResponseSchema),
})

export const deleteApiV1GenevaActionsConfigurationTargetKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: Schema.String, key: Schema.String })),
})

export const getApiV1GenevaActionsEnvironmentsEnvironmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ environmentId: Schema.String })),
  response: Schema.toStandardSchemaV1(CloudEnvironmentResultSchema),
})

export const deleteApiV1GenevaActionsEnvironmentsEnvironmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ deletionType: Schema.optionalKey(Schema.String) }),
  ),
})

export const putApiV1GenevaActionsEnvironmentsEnvironmentIdArchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(CloudEnvironmentResultSchema),
})

export const getApiV1GenevaActionsEnvironmentsEnvironmentIdArchivedStorageSasTargetBlobHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ environmentId: Schema.String, targetBlob: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(Schema.String),
  })

export const putApiV1GenevaActionsEnvironmentsEnvironmentIdShutdownHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(CloudEnvironmentResultSchema),
})

export const postApiV1GenevaActionsEnvironmentsEnvironmentIdUploadRunningVmLogsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ environmentId: Schema.String })),
    response: Schema.toStandardSchemaV1(VmLogsUploadInfoSchema),
  })

export const postApiV1GenevaActionsPoolsChangeResourceDeletionSettingHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ChangeResourceDeletionRequestBodySchema),
  response: Schema.toStandardSchemaV1(SystemConfigurationResponseSchema),
})

export const postApiV1GenevaActionsPoolsPoolCodeRotatePoolHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ poolCode: Schema.String })),
})

export const postApiV1GenevaActionsPoolsTargetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ target: Schema.String })),
  json: Schema.toStandardSchemaV1(PoolConfigRequestBodySchema),
  response: Schema.toStandardSchemaV1(SystemConfigurationResponseSchema),
})

export const postApiV1GenevaActionsPrebuildsPoolsCreateorupdatesettingsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PoolSettingsBodySchema),
})

export const postApiV1GenevaActionsPrebuildsPoolsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PoolSettingsBodySchema),
})

export const postApiV1GenevaActionsPrivacyRefreshProfileTelemetryPropertiesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RefreshProfileTelemetryPropertiesRequestSchema),
  response: Schema.toStandardSchemaV1(RefreshProfileTelemetryPropertiesResponseSchema),
})

export const postApiV1GenevaActionsResourcesResourceIdUnderInvestigationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
  response: Schema.toStandardSchemaV1(UnderInvestigationResponseBodySchema),
})

export const postApiV1GenevaActionsVnetPoolDefinitionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PoolDefinitionInputSchema),
})

export const deleteApiV1GenevaActionsVnetPoolDefinitionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PoolDefinitionInputSchema),
})

export const postApiV1HeartBeatHandler = defineHandler({
  json: Schema.toStandardSchemaV1(HeartBeatBodySchema),
})

export const getApiV1LocationsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(LocationsResultSchema),
})

export const getApiV1LocationsLocationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ location: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ planId: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(LocationInfoResultSchema),
})

export const putApiV1PrebuildsPoolsPoolIdInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ poolId: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateEnvironmentPoolResourceBodySchema),
})

export const postApiV1PrebuildsPoolsPoolIdInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ poolId: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateEnvironmentPoolResourceBodySchema),
})

export const getApiV1PrebuildsTemplateEnvironmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(PrebuildTemplateInfoResultSchema),
})

export const getApiV1PrebuildsTemplatesRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationSkusHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        repoId: Schema.String,
        branchName: Schema.String,
        prebuildHash: Schema.String,
        location: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({ storageType: Schema.optionalKey(StorageTypeSchema) }),
    ),
    response: Schema.toStandardSchemaV1(PrebuildReadinessResultSchema),
  })

export const getApiV1SasHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ScopedSecretResultBodySchema)),
})

export const getApiV1SecretsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ planId: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(ScopedSecretResultBodySchema)),
})

export const postApiV1SecretsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ planId: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(ScopedCreateSecretBodySchema),
  response: Schema.toStandardSchemaV1(ScopedSecretResultBodySchema),
})

export const putApiV1SecretsSecretIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ secretId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ planId: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(ScopedUpdateSecretBodySchema),
  response: Schema.toStandardSchemaV1(ScopedSecretResultBodySchema),
})

export const deleteApiV1SecretsSecretIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ secretId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      planId: Schema.optionalKey(Schema.String),
      scope: Schema.optionalKey(SecretScopeSchema),
    }),
  ),
})

export const getApiV1TenantTenantIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tenantId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(TenantInfoResultSchema),
})

export const putApiV1TenantTenantIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tenantId: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const deleteApiV1TenantTenantIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tenantId: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const postApiV1TokensPlansPlanNameDeleteAllCodespacesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ planName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expiration: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-subscription-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1TokensPlansPlanNameReadAllCodespacesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ planName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expiration: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-subscription-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1TokensPlansPlanNameWriteCodespacesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ planName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expiration: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-subscription-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1TokensPlansPlanNameWriteDelegatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ planName: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-subscription-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(IssueDelegatePlanAccessTokenBodySchema),
})

export const putApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        providerNamespace: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({ headers: Schema.optionalKey(PlanResourceHeadersSchema) }),
    ),
    json: Schema.toStandardSchemaV1(PlanResourceSchema),
  })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllCodespacesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        providerNamespace: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        expiration: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
  })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllEnvironmentsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        providerNamespace: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        expiration: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
  })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllCodespacesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        providerNamespace: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        expiration: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
  })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllEnvironmentsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        providerNamespace: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        expiration: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
  })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteCodespacesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        providerNamespace: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        expiration: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
  })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteDelegatesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        providerNamespace: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(IssueDelegatePlanAccessTokenBodySchema),
  })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteEnvironmentsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        providerNamespace: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        expiration: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
  })

export const getApiV1TunnelEnvironmentIdPortInfoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      portNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TunnelPortInfoResultSchema),
})

export const postApiV1UserSubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.optionalKey(Schema.String) })),
})

export const deleteApiV1UserSubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.optionalKey(Schema.String) })),
})

export const getApiV1PoolsDefaultHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      skuName: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PoolStatusResponseBodySchema)),
})

export const putApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeSubscriptionLifeCycleNotificationHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ subscriptionId: Schema.String, resourceType: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(RPSubscriptionNotificationSchema),
  })

export const postApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeResourceReadBeginHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ subscriptionId: Schema.String, resourceType: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(NetworkSettingsResourceListSchema),
  })

export const putApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansSubscriptionLifeCycleNotificationHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
    json: Schema.toStandardSchemaV1(RPSubscriptionNotificationSchema),
  })

export const postApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansResourceReadBeginHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
    json: Schema.toStandardSchemaV1(PlanResourceListSchema),
  })

export const putApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansSubscriptionLifeCycleNotificationHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
    json: Schema.toStandardSchemaV1(RPSubscriptionNotificationSchema),
  })

export const postApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansResourceReadBeginHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
    json: Schema.toStandardSchemaV1(PlanResourceListSchema),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceReadBeginHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceType: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(NetworkSettingsResourceListSchema),
  })

export const putApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceType: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(NetworkSettingsResourceSchema),
  })

export const deleteApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceType: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(NetworkSettingsResourceSchema),
  })

export const patchApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceType: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(NetworkSettingsResourceSchema),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationCompletedHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceType: Schema.String,
        resourceName: Schema.String,
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationValidateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceType: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(NetworkSettingsResourceSchema),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionCompletedHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceType: Schema.String,
        resourceName: Schema.String,
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionValidateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceType: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(NetworkSettingsResourceSchema),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchCompletedHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceType: Schema.String,
        resourceName: Schema.String,
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchValidateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceType: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(NetworkSettingsResourceSchema),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceReadBeginHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceType: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(NetworkSettingsResourceSchema),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceReadBeginHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ subscriptionId: Schema.String, resourceGroup: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(PlanResourceListSchema),
  })

export const putApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({ headers: Schema.optionalKey(PlanResourceHeadersSchema) }),
    ),
    json: Schema.toStandardSchemaV1(PlanResourceSchema),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllCodespacesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        expiration: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllEnvironmentsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        expiration: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllCodespacesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        expiration: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllEnvironmentsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        expiration: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadDelegatesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceName: Schema.String,
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationCompletedHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceName: Schema.String,
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationValidateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(PlanResourceSchema),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceDeletionValidateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceName: Schema.String,
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchCompletedHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({ headers: Schema.optionalKey(PlanResourceHeadersSchema) }),
    ),
    json: Schema.toStandardSchemaV1(PlanResourceUpdateBodySchema),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchValidateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(PlanResourceUpdateBodySchema),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceReadBeginHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(PlanResourceSchema),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteCodespacesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        expiration: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteDelegatesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(IssueDelegatePlanAccessTokenBodySchema),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteEnvironmentsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        expiration: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceReadBeginHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ subscriptionId: Schema.String, resourceGroup: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(PlanResourceListSchema),
  })

export const putApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({ headers: Schema.optionalKey(PlanResourceHeadersSchema) }),
    ),
    json: Schema.toStandardSchemaV1(PlanResourceSchema),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllCodespacesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        expiration: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllEnvironmentsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        expiration: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllCodespacesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        expiration: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllEnvironmentsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        expiration: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadDelegatesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceName: Schema.String,
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationCompletedHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceName: Schema.String,
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationValidateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(PlanResourceSchema),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceDeletionValidateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceName: Schema.String,
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchCompletedHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({ headers: Schema.optionalKey(PlanResourceHeadersSchema) }),
    ),
    json: Schema.toStandardSchemaV1(PlanResourceUpdateBodySchema),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchValidateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(PlanResourceUpdateBodySchema),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceReadBeginHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(PlanResourceSchema),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteCodespacesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        expiration: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteDelegatesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(IssueDelegatePlanAccessTokenBodySchema),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteEnvironmentsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceName: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        expiration: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteDelegatesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceName: Schema.String,
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteDelegatesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        subscriptionId: Schema.String,
        resourceGroup: Schema.String,
        resourceName: Schema.String,
      }),
    ),
  })

export const getApiV1TenantTenantIdPoolPoolNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tenantId: Schema.String.check(Schema.isUUID()), poolName: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(PoolResultSchema),
})

export const putApiV1TenantTenantIdPoolPoolNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tenantId: Schema.String.check(Schema.isUUID()), poolName: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(CreateOrUpdatePoolBodySchema),
  response: Schema.toStandardSchemaV1(PoolResultSchema),
})

export const deleteApiV1TenantTenantIdPoolPoolNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tenantId: Schema.String.check(Schema.isUUID()), poolName: Schema.String }),
  ),
})

export const patchApiV1TenantTenantIdPoolPoolNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tenantId: Schema.String.check(Schema.isUUID()), poolName: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(CreateOrUpdatePoolBodySchema),
  response: Schema.toStandardSchemaV1(PoolResultSchema),
})

export const getApiV1TenantTenantIdPoolGroupPoolGroupNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tenantId: Schema.String.check(Schema.isUUID()), poolGroupName: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(PoolGroupResultSchema),
})

export const putApiV1TenantTenantIdPoolGroupPoolGroupNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tenantId: Schema.String.check(Schema.isUUID()), poolGroupName: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(CreatePoolGroupBodySchema),
})

export const deleteApiV1TenantTenantIdPoolGroupPoolGroupNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tenantId: Schema.String.check(Schema.isUUID()), poolGroupName: Schema.String }),
  ),
})

export const patchApiV1TenantTenantIdPoolGroupPoolGroupNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tenantId: Schema.String.check(Schema.isUUID()), poolGroupName: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdatePoolGroupBodySchema),
})

export const getApiV1TenantTenantIdPoolPoolNameVmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tenantId: Schema.String.check(Schema.isUUID()), poolName: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VMResultSchema)),
})

export const getApiV1TenantTenantIdPoolPoolNameVmVmNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tenantId: Schema.String.check(Schema.isUUID()),
      poolName: Schema.String,
      vmName: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(VMResultSchema),
})

export const putApiV1TenantTenantIdPoolPoolNameVmVmNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tenantId: Schema.String.check(Schema.isUUID()),
      poolName: Schema.String,
      vmName: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(ClaimVMBodySchema),
  response: Schema.toStandardSchemaV1(VMResultSchema),
})

export const deleteApiV1TenantTenantIdPoolPoolNameVmVmNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tenantId: Schema.String.check(Schema.isUUID()),
      poolName: Schema.String,
      vmName: Schema.String,
    }),
  ),
})

export const postApiV1TenantTenantIdPoolPoolNameVmVmNameStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tenantId: Schema.String.check(Schema.isUUID()),
      poolName: Schema.String,
      vmName: Schema.String,
    }),
  ),
})

export const postApiV1TenantTenantIdPoolPoolNameVmVmNameStopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tenantId: Schema.String.check(Schema.isUUID()),
      poolName: Schema.String,
      vmName: Schema.String,
    }),
  ),
})

export const postApiV2PrebuildsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeletePrebuildTemplatesBodySchema),
})

export const deleteApiV2PrebuildsRepositoryRepoIdBranchBranchNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      repoId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      branchName: Schema.String,
    }),
  ),
})

export const postApiV2PrebuildsTemplatesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreatePrebuildTemplateBodySchema),
  response: Schema.toStandardSchemaV1(CreateTemplateResultSchema),
})

export const getApiV2PrebuildsTemplatesSkusRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationDevcontainerpathDevContainerPathHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        repoId: Schema.String,
        branchName: Schema.String,
        prebuildHash: Schema.String,
        location: Schema.String,
        devContainerPath: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        storageType: Schema.optionalKey(StorageTypeSchema),
        fastPathEnabled: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(PrebuildReadinessResultSchema),
  })

export const postApiV2PrebuildsTemplatesUpdatemaxversionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdatePrebuildTemplateVersionsBodySchema),
})

export const postApiV2PrebuildsTemplatesTemplateIdUpdatestatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ templateId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(UpdatePrebuildTemplateBodySchema),
})

export const getHealthHandler = defineHandler({})

export const getInternalNetmonCorrelationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ macAddress: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getTunnelauthHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      cluster: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      port: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      ),
      pb: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postTunnelauthHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      op: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(Schema.String),
      cluster: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      port: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      ),
    }),
  ),
})

export const getWarmupHandler = defineHandler({})
