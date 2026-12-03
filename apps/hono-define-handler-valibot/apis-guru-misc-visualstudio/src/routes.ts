import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const PrivacyEnumSchema = v.union([
  v.literal('0 (Private)'),
  v.literal('1 (Public)'),
  v.literal('2 (Org)'),
])

export type PrivacyEnum = v.InferOutput<typeof PrivacyEnumSchema>

export const TunnelTypeSchema = v.union([v.literal('0 (Basis)'), v.literal('1 (Liveshare)')])

export type TunnelType = v.InferOutput<typeof TunnelTypeSchema>

export const AddForwardedPortSettingsSchema = v.partial(
  v.strictObject({ privacy: PrivacyEnumSchema, tunnelType: TunnelTypeSchema }),
)

export type AddForwardedPortSettings = v.InferOutput<typeof AddForwardedPortSettingsSchema>

export const AgentResponseSchema = v.partial(
  v.strictObject({
    assetUri: v.nullable(v.string()),
    family: v.nullable(v.string()),
    name: v.nullable(v.string()),
  }),
)

export type AgentResponse = v.InferOutput<typeof AgentResponseSchema>

export const AvailableSettingsResultSchema = v.partial(
  v.strictObject({ sku: v.nullable(v.array(v.string())) }),
)

export type AvailableSettingsResult = v.InferOutput<typeof AvailableSettingsResultSchema>

export const AzureLocationSchema = v.union([
  v.literal('101 (EastAsia)'),
  v.literal('102 (SouthEastAsia)'),
  v.literal('201 (AustraliaCentral)'),
  v.literal('202 (AustraliaCentral2)'),
  v.literal('203 (AustraliaEast)'),
  v.literal('205 (AustraliaSouthEast)'),
  v.literal('301 (BrazilSouth)'),
  v.literal('401 (CanadaCentral)'),
  v.literal('402 (CanadaEast)'),
  v.literal('501 (NorthEurope)'),
  v.literal('502 (WestEurope)'),
  v.literal('601 (FranceCentral)'),
  v.literal('602 (FranceSouth)'),
  v.literal('701 (CentralIndia)'),
  v.literal('702 (SouthIndia)'),
  v.literal('703 (WestIndia)'),
  v.literal('801 (JapanEast)'),
  v.literal('802 (JapanWest)'),
  v.literal('901 (KoreaCentral)'),
  v.literal('902 (KoreaSouth)'),
  v.literal('1001 (SouthAfricaNorth)'),
  v.literal('1002 (SouthAfricaWest)'),
  v.literal('1201 (UaeCentral)'),
  v.literal('1202 (UaeNorth)'),
  v.literal('1401 (UkSouth)'),
  v.literal('1402 (UkWest)'),
  v.literal('1501 (CentralUs)'),
  v.literal('1502 (EastUs)'),
  v.literal('1503 (EastUs2)'),
  v.literal('1504 (NorthCentralUs)'),
  v.literal('1505 (SouthCentralUs)'),
  v.literal('1506 (WestCentralUs)'),
  v.literal('1507 (WestUs)'),
  v.literal('1508 (WestUs2)'),
  v.literal('1509 (WestUs3)'),
  v.literal('1601 (CentralUsEuap)'),
  v.literal('1602 (EastUs2Euap)'),
  v.literal('1701 (SwitzerlandNorth)'),
  v.literal('1702 (SwitzerlandWest)'),
  v.literal('1801 (GermanyNorth)'),
  v.literal('1802 (GermanyWestCentral)'),
  v.literal('1901 (NorwayWest)'),
  v.literal('1902 (NorwayEast)'),
])

export type AzureLocation = v.InferOutput<typeof AzureLocationSchema>

export const VsoPlanInfoSchema = v.partial(
  v.strictObject({
    location: AzureLocationSchema,
    name: v.nullable(v.string()),
    providerNamespace: v.nullable(v.string()),
    resourceGroup: v.nullable(v.string()),
    resourceId: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    subscription: v.nullable(v.string()),
  }),
)

export type VsoPlanInfo = v.InferOutput<typeof VsoPlanInfoSchema>

export const CloudEnvironmentStateSchema = v.union([
  v.literal('0 (None)'),
  v.literal('1 (Created)'),
  v.literal('2 (Queued)'),
  v.literal('3 (Provisioning)'),
  v.literal('4 (Available)'),
  v.literal('5 (Awaiting)'),
  v.literal('6 (Unavailable)'),
  v.literal('7 (Deleted)'),
  v.literal('8 (Moved)'),
  v.literal('9 (Shutdown)'),
  v.literal('10 (Archived)'),
  v.literal('11 (Starting)'),
  v.literal('12 (ShuttingDown)'),
  v.literal('13 (Failed)'),
  v.literal('14 (Exporting)'),
  v.literal('15 (Updating)'),
  v.literal('16 (Rebuilding)'),
])

export type CloudEnvironmentState = v.InferOutput<typeof CloudEnvironmentStateSchema>

export const ComputeUsageDetailSchema = v.partial(
  v.strictObject({ sku: v.nullable(v.string()), usage: v.number() }),
)

export type ComputeUsageDetail = v.InferOutput<typeof ComputeUsageDetailSchema>

export const StorageUsageDetailSchema = v.partial(
  v.strictObject({
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sizeInKB: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    sku: v.nullable(v.string()),
    usage: v.number(),
  }),
)

export type StorageUsageDetail = v.InferOutput<typeof StorageUsageDetailSchema>

export const ResourceUsageDetailSchema = v.partial(
  v.strictObject({
    compute: v.nullable(v.array(ComputeUsageDetailSchema)),
    storage: v.nullable(v.array(StorageUsageDetailSchema)),
  }),
)

export type ResourceUsageDetail = v.InferOutput<typeof ResourceUsageDetailSchema>

export const SkuSchema = v.partial(
  v.strictObject({ name: v.nullable(v.string()), tier: v.nullable(v.string()) }),
)

export type Sku = v.InferOutput<typeof SkuSchema>

export const EnvironmentUsageSchema = v.partial(
  v.strictObject({
    endState: CloudEnvironmentStateSchema,
    id: v.nullable(v.string()),
    resourceUsage: ResourceUsageDetailSchema,
    sku: SkuSchema,
  }),
)

export type EnvironmentUsage = v.InferOutput<typeof EnvironmentUsageSchema>

export const BillSummarySchema = v.partial(
  v.strictObject({
    billGenerationTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    environmentId: v.nullable(v.string()),
    id: v.nullable(v.string()),
    location: AzureLocationSchema,
    partitionKey: v.nullable(v.string()),
    periodEnd: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    periodStart: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    plan: VsoPlanInfoSchema,
    usage: v.pipe(v.nullable(v.record(v.string(), v.number())), v.metadata({ deprecated: true })),
    usageDetail: v.nullable(v.array(EnvironmentUsageSchema)),
  }),
)

export type BillSummary = v.InferOutput<typeof BillSummarySchema>

export const BillableOwnerTypeSchema = v.union([
  v.literal('0 (User)'),
  v.literal('1 (Organization)'),
])

export type BillableOwnerType = v.InferOutput<typeof BillableOwnerTypeSchema>

export const BillableOwnerBodySchema = v.partial(
  v.strictObject({
    id: v.nullable(v.string()),
    login: v.nullable(v.string()),
    type: BillableOwnerTypeSchema,
  }),
)

export type BillableOwnerBody = v.InferOutput<typeof BillableOwnerBodySchema>

export const BillingPropertiesSchema = v.partial(
  v.strictObject({
    billingType: v.nullable(v.string()),
    channelType: v.nullable(v.string()),
    paymentType: v.nullable(v.string()),
    tier: v.nullable(v.string()),
    workloadType: v.nullable(v.string()),
  }),
)

export type BillingProperties = v.InferOutput<typeof BillingPropertiesSchema>

export const ChangeResourceDeletionRequestBodySchema = v.partial(
  v.strictObject({
    comment: v.nullable(v.string()),
    enabled: v.boolean(),
    poolCode: v.nullable(v.string()),
    poolType: v.nullable(v.string()),
    region: v.nullable(v.string()),
  }),
)

export type ChangeResourceDeletionRequestBody = v.InferOutput<
  typeof ChangeResourceDeletionRequestBodySchema
>

export const UserIdentitySchema = v.strictObject({ userPrincipalName: v.string() })

export type UserIdentity = v.InferOutput<typeof UserIdentitySchema>

export const ClaimVMBodySchema = v.strictObject({ user: UserIdentitySchema })

export type ClaimVMBody = v.InferOutput<typeof ClaimVMBodySchema>

export const ClientUsageDataSchema = v.partial(
  v.strictObject({
    activeMinutes: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lastActivity: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type ClientUsageData = v.InferOutput<typeof ClientUsageDataSchema>

export const ClientUsageSessionSchema = v.partial(
  v.strictObject({
    sessionId: v.nullable(v.string()),
    usageData: v.nullable(v.record(v.string(), ClientUsageDataSchema)),
  }),
)

export type ClientUsageSession = v.InferOutput<typeof ClientUsageSessionSchema>

export const CloudEnvironmentFolderBodySchema = v.partial(
  v.strictObject({ recentFolderPaths: v.nullable(v.array(v.string())) }),
)

export type CloudEnvironmentFolderBody = v.InferOutput<typeof CloudEnvironmentFolderBodySchema>

export const TunnelPropertiesSchema = v.partial(
  v.strictObject({
    clusterId: v.nullable(v.string()),
    connectAccessToken: v.nullable(v.string()),
    domain: v.nullable(v.string()),
    managePortsAccessToken: v.nullable(v.string()),
    serviceUri: v.nullable(v.string()),
    tunnelId: v.nullable(v.string()),
    tunnelName: v.nullable(v.string()),
  }),
)

export type TunnelProperties = v.InferOutput<typeof TunnelPropertiesSchema>

export const ConnectionInfoBodySchema = v.partial(
  v.strictObject({
    connectionServiceUri: v.nullable(v.string()),
    connectionSessionId: v.nullable(v.string()),
    connectionSessionPath: v.nullable(v.string()),
    hostPublicKeys: v.nullable(v.array(v.string())),
    relayEndpoint: v.nullable(v.string()),
    relaySasToken: v.nullable(v.string()),
    sessionToken: v.nullable(v.string()),
    tunnelProperties: TunnelPropertiesSchema,
  }),
)

export type ConnectionInfoBody = v.InferOutput<typeof ConnectionInfoBodySchema>

export const ContainerInfoBodySchema = v.partial(
  v.strictObject({ id: v.nullable(v.string()), schemaVersion: v.nullable(v.string()) }),
)

export type ContainerInfoBody = v.InferOutput<typeof ContainerInfoBodySchema>

export const FailoverDetailsSchema = v.partial(
  v.strictObject({ failoverEnabled: v.boolean(), failoverRegion: AzureLocationSchema }),
)

export type FailoverDetails = v.InferOutput<typeof FailoverDetailsSchema>

export const GitStatusSchema = v.partial(
  v.strictObject({
    ahead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    behind: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    branch: v.nullable(v.string()),
    commit: v.nullable(v.string()),
    hasUncommittedChanges: v.boolean(),
    hasUnpushedChanges: v.boolean(),
    noGitRepo: v.boolean(),
  }),
)

export type GitStatus = v.InferOutput<typeof GitStatusSchema>

export const ConsumerTypeSchema = v.union([
  v.literal('0 (None)'),
  v.literal('1 (System)'),
  v.literal('2 (Trusted)'),
  v.literal('4 (Neutral)'),
  v.literal('8 (Untrusted)'),
  v.literal('9 (Test)'),
])

export type ConsumerType = v.InferOutput<typeof ConsumerTypeSchema>

export const RuntimeConstraintsBodySchema = v.partial(
  v.strictObject({
    allowedPortPrivacySettings: v.nullable(v.array(PrivacyEnumSchema)),
    imageAllowList: v.nullable(v.array(v.string())),
  }),
)

export type RuntimeConstraintsBody = v.InferOutput<typeof RuntimeConstraintsBodySchema>

export const GitConfigOptionsBodySchema = v.partial(
  v.strictObject({ userEmail: v.nullable(v.string()), userName: v.nullable(v.string()) }),
)

export type GitConfigOptionsBody = v.InferOutput<typeof GitConfigOptionsBodySchema>

export const RepositoryInfoBodySchema = v.partial(
  v.strictObject({
    branchName: v.nullable(v.string()),
    commitId: v.nullable(v.string()),
    createType: v.nullable(v.string()),
    diskUsage: v.nullable(v.string()),
    name: v.nullable(v.string()),
    owner: v.nullable(v.string()),
    prebuildHash: v.nullable(v.string()),
    repoId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    url: v.nullable(v.string()),
  }),
)

export type RepositoryInfoBody = v.InferOutput<typeof RepositoryInfoBodySchema>

export const SeedInfoBodySchema = v.partial(
  v.strictObject({
    cloneUrl: v.nullable(v.string()),
    gitConfig: GitConfigOptionsBodySchema,
    recurseClone: v.boolean(),
    repository: RepositoryInfoBodySchema,
    seedMoniker: v.nullable(v.string()),
    seedType: v.nullable(v.string()),
  }),
)

export type SeedInfoBody = v.InferOutput<typeof SeedInfoBodySchema>

export const SubscriptionDataSchema = v.partial(
  v.strictObject({
    computeQuota: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    computeUsage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    subscriptionId: v.nullable(v.string()),
    subscriptionState: v.nullable(v.string()),
  }),
)

export type SubscriptionData = v.InferOutput<typeof SubscriptionDataSchema>

export const CloudEnvironmentResultSchema = v.partial(
  v.strictObject({
    accessToken: v.nullable(v.string()),
    active: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    autoShutdownDelayMinutes: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    billableOwnerType: BillableOwnerTypeSchema,
    clientUsage: ClientUsageSessionSchema,
    connection: ConnectionInfoBodySchema,
    container: ContainerInfoBodySchema,
    containerImage: v.nullable(v.string()),
    createFromPrebuild: v.boolean(),
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    displayStorageUtilizationInKb: v.boolean(),
    exportedBlobUrl: v.nullable(v.string()),
    failoverDetails: FailoverDetailsSchema,
    features: v.nullable(v.record(v.string(), v.nullable(v.string()))),
    friendlyName: v.nullable(v.string()),
    gitStatus: GitStatusSchema,
    id: v.nullable(v.string()),
    lastStateUpdateReason: v.nullable(v.string()),
    lastUsed: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    location: v.nullable(v.string()),
    organizationId: v.nullable(v.string()),
    ownerId: v.nullable(v.string()),
    planId: v.nullable(v.string()),
    platform: v.nullable(v.string()),
    portForwardingConnection: ConnectionInfoBodySchema,
    prebuildType: v.nullable(v.string()),
    recentFolders: v.nullable(v.array(v.string())),
    resourceTier: ConsumerTypeSchema,
    runtimeConstraints: RuntimeConstraintsBodySchema,
    seed: SeedInfoBodySchema,
    skuDisplayName: v.nullable(v.string()),
    skuName: v.nullable(v.string()),
    state: v.nullable(v.string()),
    storageUtilizationInKb: v.nullable(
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
    subscriptionData: SubscriptionDataSchema,
    templateStatus: v.nullable(v.string()),
    type: v.nullable(v.string()),
    updated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type CloudEnvironmentResult = v.InferOutput<typeof CloudEnvironmentResultSchema>

export const CollectedDataSchema = v.partial(
  v.strictObject({
    environmentId: v.nullable(v.string()),
    name: v.nullable(v.string()),
    parentActivityId: v.nullable(v.string()),
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type CollectedData = v.InferOutput<typeof CollectedDataSchema>

export const ContainerInfoSchema = v.partial(
  v.strictObject({
    id: v.nullable(v.string()),
    imageName: v.nullable(v.string()),
    schemaVersion: v.nullable(v.string()),
  }),
)

export type ContainerInfo = v.InferOutput<typeof ContainerInfoSchema>

export const ExperimentalFeaturesBodySchema = v.partial(
  v.strictObject({
    enableDynamicHttpsDetection: v.boolean(),
    queueResourceAllocation: v.boolean(),
    usePrebuildFastPathIfAvailable: v.boolean(),
    usePrebuiltImages: v.boolean(),
    useStorageV2: v.boolean(),
  }),
)

export type ExperimentalFeaturesBody = v.InferOutput<typeof ExperimentalFeaturesBodySchema>

export const IdentityBodySchema = v.partial(
  v.strictObject({
    displayName: v.nullable(v.string()),
    id: v.nullable(v.string()),
    userName: v.nullable(v.string()),
  }),
)

export type IdentityBody = v.InferOutput<typeof IdentityBodySchema>

export const NetmonCorrelationDataBodySchema = v.partial(
  v.strictObject({
    billableOwnerCreatedAt: v.nullable(v.string()),
    billableOwnerDatabaseId: v.nullable(v.string()),
    billableOwnerGlobalRelayId: v.nullable(v.string()),
    billableOwnerPlan: v.nullable(v.string()),
    ownerCreatedAt: v.nullable(v.string()),
    ownerDatabaseId: v.nullable(v.string()),
    ownerGlobalRelayId: v.nullable(v.string()),
    ownerPlan: v.nullable(v.string()),
    repositoryCreatedAt: v.nullable(v.string()),
    repositoryDatabaseId: v.nullable(v.string()),
    repositoryGlobalRelayId: v.nullable(v.string()),
    repositoryPrivate: v.boolean(),
  }),
)

export type NetmonCorrelationDataBody = v.InferOutput<typeof NetmonCorrelationDataBodySchema>

export const PersonalizationInfoBodySchema = v.partial(
  v.strictObject({
    dotfilesInstallCommand: v.nullable(v.string()),
    dotfilesRepository: v.nullable(v.string()),
    dotfilesTargetPath: v.nullable(v.string()),
  }),
)

export type PersonalizationInfoBody = v.InferOutput<typeof PersonalizationInfoBodySchema>

export const SecretTypeSchema = v.union([
  v.literal('1 (EnvironmentVariable)'),
  v.literal('2 (ContainerRegistry)'),
])

export type SecretType = v.InferOutput<typeof SecretTypeSchema>

export const SecretDataBodySchema = v.partial(
  v.strictObject({
    name: v.nullable(v.string()),
    type: SecretTypeSchema,
    value: v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536))),
  }),
)

export type SecretDataBody = v.InferOutput<typeof SecretDataBodySchema>

export const CreateCloudEnvironmentBodySchema = v.strictObject({
  analyticsTrackingId: v.optional(v.nullable(v.string())),
  autoShutdownDelayMinutes: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  billableOwner: v.optional(BillableOwnerBodySchema),
  connection: v.optional(ConnectionInfoBodySchema),
  containerImage: v.optional(v.nullable(v.string())),
  createAsPrebuild: v.optional(v.boolean()),
  devContainerJson: v.optional(v.nullable(v.string())),
  devContainerPath: v.optional(v.nullable(v.string())),
  experimentalFeatures: v.optional(ExperimentalFeaturesBodySchema),
  features: v.optional(v.nullable(v.record(v.string(), v.nullable(v.string())))),
  friendlyName: v.string(),
  gitHubApiUrl: v.optional(v.nullable(v.string())),
  gitHubAppUrl: v.optional(v.nullable(v.string())),
  gitHubPfsAuthEndpoint: v.optional(v.nullable(v.string())),
  githubEnvironmentEndpoint: v.optional(v.nullable(v.string())),
  hasDevcontainerJson: v.optional(v.boolean()),
  identity: v.optional(IdentityBodySchema),
  label: v.optional(v.nullable(v.string())),
  location: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true }))),
  netmonCorrelationData: v.optional(NetmonCorrelationDataBodySchema),
  personalization: v.optional(PersonalizationInfoBodySchema),
  planId: v.optional(v.nullable(v.string())),
  platform: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true }))),
  runtimeConstraints: v.optional(RuntimeConstraintsBodySchema),
  secrets: v.optional(v.nullable(v.array(SecretDataBodySchema))),
  seed: v.optional(SeedInfoBodySchema),
  skuName: v.optional(v.nullable(v.string())),
  testAccount: v.optional(v.boolean()),
  type: v.string(),
  userTier: v.optional(v.nullable(v.string())),
  workingDirectory: v.optional(v.nullable(v.string())),
})

export type CreateCloudEnvironmentBody = v.InferOutput<typeof CreateCloudEnvironmentBodySchema>

export const PrebuildEnvironmentOptionsSchema = v.partial(
  v.strictObject({ correlationId: v.nullable(v.string()) }),
)

export type PrebuildEnvironmentOptions = v.InferOutput<typeof PrebuildEnvironmentOptionsSchema>

export const CreateEnvironmentPoolResourceBodySchema = v.partial(
  v.strictObject({
    environmentOptions: PrebuildEnvironmentOptionsSchema,
    secrets: v.nullable(v.array(SecretDataBodySchema)),
  }),
)

export type CreateEnvironmentPoolResourceBody = v.InferOutput<
  typeof CreateEnvironmentPoolResourceBodySchema
>

export const CreateEnvironmentStateChangeBodySchema = v.partial(
  v.strictObject({
    newValue: CloudEnvironmentStateSchema,
    oldValue: CloudEnvironmentStateSchema,
    time: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
)

export type CreateEnvironmentStateChangeBody = v.InferOutput<
  typeof CreateEnvironmentStateChangeBodySchema
>

export const DomainUserCredentialsSchema = v.strictObject({
  domain: v.string(),
  organizationalUnit: v.optional(v.nullable(v.string())),
  passwordSecretIdentifier: v.string(),
  userName: v.string(),
})

export type DomainUserCredentials = v.InferOutput<typeof DomainUserCredentialsSchema>

export const HotPoolSettingsSchema = v.partial(
  v.strictObject({
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type HotPoolSettings = v.InferOutput<typeof HotPoolSettingsSchema>

export const VMDiskTypeSchema = v.union([
  v.literal('0 (StandardHDD)'),
  v.literal('1 (StandardSSD)'),
  v.literal('2 (PremiumSSD)'),
])

export type VMDiskType = v.InferOutput<typeof VMDiskTypeSchema>

export const VMSpecsSchema = v.strictObject({
  diskType: VMDiskTypeSchema,
  imageResourceId: v.string(),
  size: v.string(),
  subnetResourceId: v.string(),
})

export type VMSpecs = v.InferOutput<typeof VMSpecsSchema>

export const CreateOrUpdatePoolBodySchema = v.strictObject({
  domainUserCredentials: v.optional(DomainUserCredentialsSchema),
  hotPoolSettings: v.optional(HotPoolSettingsSchema),
  poolGroupName: v.string(),
  tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
  userGroupName: v.optional(v.nullable(v.string())),
  vmSpecs: VMSpecsSchema,
})

export type CreateOrUpdatePoolBody = v.InferOutput<typeof CreateOrUpdatePoolBodySchema>

export const CreatePoolGroupBodySchema = v.strictObject({
  displayName: v.string(),
  region: AzureLocationSchema,
  tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
})

export type CreatePoolGroupBody = v.InferOutput<typeof CreatePoolGroupBodySchema>

export const StorageTypeSchema = v.union([v.literal('0 (V1)'), v.literal('1 (V2)')])

export type StorageType = v.InferOutput<typeof StorageTypeSchema>

export const PrebuildTemplateInfoSchema = v.partial(
  v.strictObject({
    container: ContainerInfoSchema,
    prebuildConfigurationId: v.nullable(v.string()),
    templateSizeInGB: v.number(),
    totalTimeSavingsInSeconds: v.nullable(v.string()),
    workFlowRunId: v.nullable(v.string()),
  }),
)

export type PrebuildTemplateInfo = v.InferOutput<typeof PrebuildTemplateInfoSchema>

export const CreatePrebuildTemplateBodySchema = v.strictObject({
  devContainerPath: v.optional(v.nullable(v.string())),
  experimentalFeatures: v.optional(ExperimentalFeaturesBodySchema),
  features: v.optional(v.nullable(v.record(v.string(), v.nullable(v.string())))),
  friendlyName: v.string(),
  planId: v.optional(v.nullable(v.string())),
  seed: v.optional(SeedInfoBodySchema),
  storageType: v.optional(StorageTypeSchema),
  templateInfo: v.optional(PrebuildTemplateInfoSchema),
})

export type CreatePrebuildTemplateBody = v.InferOutput<typeof CreatePrebuildTemplateBodySchema>

export const CreateTemplateResultSchema = v.partial(
  v.strictObject({
    properties: v.nullable(v.record(v.string(), v.nullable(v.string()))),
    sasUrl: v.nullable(v.string()),
    templateId: v.nullable(v.string()),
  }),
)

export type CreateTemplateResult = v.InferOutput<typeof CreateTemplateResultSchema>

export const DelegateIdentitySchema = v.partial(
  v.strictObject({
    displayName: v.nullable(v.string()),
    id: v.nullable(v.string()),
    username: v.nullable(v.string()),
  }),
)

export type DelegateIdentity = v.InferOutput<typeof DelegateIdentitySchema>

export const DeletePrebuildTemplatesBodySchema = v.strictObject({
  branchName: v.string(),
  devContainerPath: v.optional(v.nullable(v.string())),
  prebuildConfigurationId: v.optional(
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
  repoId: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type DeletePrebuildTemplatesBody = v.InferOutput<typeof DeletePrebuildTemplatesBodySchema>

export const EnvironmentBillingInfoSchema = v.partial(
  v.strictObject({
    id: v.nullable(v.string()),
    name: v.nullable(v.string()),
    sku: SkuSchema,
    userId: v.nullable(v.string()),
  }),
)

export type EnvironmentBillingInfo = v.InferOutput<typeof EnvironmentBillingInfoSchema>

export const EnvironmentRegistrationCallbackPayloadBodySchema = v.partial(
  v.strictObject({ sessionId: v.nullable(v.string()), sessionPath: v.nullable(v.string()) }),
)

export type EnvironmentRegistrationCallbackPayloadBody = v.InferOutput<
  typeof EnvironmentRegistrationCallbackPayloadBodySchema
>

export const EnvironmentRegistrationCallbackBodySchema = v.strictObject({
  payload: v.optional(EnvironmentRegistrationCallbackPayloadBodySchema),
  type: v.string(),
})

export type EnvironmentRegistrationCallbackBody = v.InferOutput<
  typeof EnvironmentRegistrationCallbackBodySchema
>

export const EnvironmentStateChangeSchema = v.partial(
  v.strictObject({
    environment: EnvironmentBillingInfoSchema,
    id: v.nullable(v.string()),
    newValue: CloudEnvironmentStateSchema,
    oldValue: CloudEnvironmentStateSchema,
    partitionKey: v.nullable(v.string()),
    time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type EnvironmentStateChange = v.InferOutput<typeof EnvironmentStateChangeSchema>

export const HeartBeatBodySchema = v.partial(
  v.strictObject({
    agentVersion: v.nullable(v.string()),
    collectedDataList: v.nullable(v.array(CollectedDataSchema)),
    environmentId: v.nullable(v.string()),
    resourceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    timeStamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type HeartBeatBody = v.InferOutput<typeof HeartBeatBodySchema>

export const IssueDelegatePlanAccessTokenBodySchema = v.partial(
  v.strictObject({
    environmentIds: v.nullable(v.array(v.string())),
    expiration: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    identity: DelegateIdentitySchema,
    portNumbers: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    scope: v.nullable(v.string()),
  }),
)

export type IssueDelegatePlanAccessTokenBody = v.InferOutput<
  typeof IssueDelegatePlanAccessTokenBodySchema
>

export const SkuInfoResultSchema = v.partial(
  v.strictObject({
    availableSettings: AvailableSettingsResultSchema,
    displayName: v.nullable(v.string()),
    name: v.nullable(v.string()),
    os: v.nullable(v.string()),
  }),
)

export type SkuInfoResult = v.InferOutput<typeof SkuInfoResultSchema>

export const LocationInfoResultSchema = v.partial(
  v.strictObject({ skus: v.nullable(v.array(SkuInfoResultSchema)) }),
)

export type LocationInfoResult = v.InferOutput<typeof LocationInfoResultSchema>

export const LocationsResultSchema = v.partial(
  v.strictObject({
    available: v.nullable(v.array(AzureLocationSchema)),
    current: AzureLocationSchema,
    hostnames: v.nullable(v.record(v.string(), v.nullable(v.string()))),
  }),
)

export type LocationsResult = v.InferOutput<typeof LocationsResultSchema>

export const MessageCodesSchema = v.union([
  v.literal('0 (Unknown)'),
  v.literal('1 (ExceededQuota)'),
  v.literal('2 (EnvironmentNameAlreadyExists)'),
  v.literal('3 (EnvironmentDoesNotExist)'),
  v.literal('4 (ShutdownStaticEnvironment)'),
  v.literal('5 (StartStaticEnvironment)'),
  v.literal('6 (EnvironmentNotAvailable)'),
  v.literal('7 (EnvironmentNotShutdown)'),
  v.literal('8 (UnableToAllocateResources)'),
  v.literal('9 (UnableToAllocateResourcesWhileStarting)'),
  v.literal('10 (RequestedAutoShutdownDelayMinutesIsInvalid)'),
  v.literal('11 (UnableToUpdateSku)'),
  v.literal('12 (RequestedSkuIsInvalid)'),
  v.literal('13 (HeartbeatUnhealthy)'),
  v.literal('14 (StartEnvironmentGenericError)'),
  v.literal('15 (RestoringFromArchive)'),
  v.literal('16 (FilePathIsInvalid)'),
  v.literal('17 (TooManyRecentFolders)'),
  v.literal('18 (SubscriptionIsBanned)'),
  v.literal('19 (EnvironmentArchived)'),
  v.literal('20 (SubscriptionStateIsNotRegistered)'),
  v.literal('21 (FeatureDisabled)'),
  v.literal('22 (SubscriptionCannotPerformAction)'),
  v.literal('23 (InvalidLocationChange)'),
  v.literal('24 (PlanDoesNotExist)'),
  v.literal('25 (UnableToResolveEnvironmentNameConflict)'),
  v.literal('26 (ExceededSecretsQuota)'),
  v.literal('27 (InvalidPlanTenant)'),
  v.literal('28 (ExportStaticEnvironment)'),
  v.literal('29 (ExportEnvironmentGenericError)'),
  v.literal('30 (ExceededOrgDevContainerMaxLength)'),
  v.literal('31 (ActionNotAllowedInThisState)'),
  v.literal('32 (ExportRunningEnvironmentError)'),
  v.literal('34 (EnvironmentCreationIsNotAllowed)'),
  v.literal('35 (GitHubProxyError)'),
  v.literal('36 (PrebuildTemplateDeletionIsNotAllowed)'),
  v.literal('37 (TierCapacityIsUnavailable)'),
])

export type MessageCodes = v.InferOutput<typeof MessageCodesSchema>

export const NetworkSettingsResourcePropertiesSchema = v.partial(
  v.strictObject({ subnetId: v.nullable(v.string()) }),
)

export type NetworkSettingsResourceProperties = v.InferOutput<
  typeof NetworkSettingsResourcePropertiesSchema
>

export const NetworkSettingsResourceSchema = v.partial(
  v.strictObject({
    id: v.nullable(v.string()),
    location: v.nullable(v.string()),
    name: v.nullable(v.string()),
    properties: NetworkSettingsResourcePropertiesSchema,
    provisioningState: v.nullable(v.string()),
    tags: v.nullable(v.record(v.string(), v.string())),
    type: v.nullable(v.string()),
  }),
)

export type NetworkSettingsResource = v.InferOutput<typeof NetworkSettingsResourceSchema>

export const NetworkSettingsResourceListSchema = v.partial(
  v.strictObject({ value: v.nullable(v.array(NetworkSettingsResourceSchema)) }),
)

export type NetworkSettingsResourceList = v.InferOutput<typeof NetworkSettingsResourceListSchema>

export const NotificationDataBodySchema = v.partial(
  v.strictObject({
    details: v.nullable(v.string()),
    displayMode: v.nullable(v.string()),
    message: v.nullable(v.string()),
    modal: v.boolean(),
  }),
)

export type NotificationDataBody = v.InferOutput<typeof NotificationDataBodySchema>

export const PlanResourceIdentitySchema = v.partial(
  v.strictObject({
    principalId: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    tenantId: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    type: v.nullable(v.string()),
  }),
)

export type PlanResourceIdentity = v.InferOutput<typeof PlanResourceIdentitySchema>

export const PlanResourceKeyVaultPropertiesSchema = v.partial(
  v.strictObject({
    keyName: v.nullable(v.string()),
    keyVaultUri: v.nullable(v.string()),
    keyVersion: v.nullable(v.string()),
  }),
)

export type PlanResourceKeyVaultProperties = v.InferOutput<
  typeof PlanResourceKeyVaultPropertiesSchema
>

export const PlanResourceEncryptionPropertiesSchema = v.partial(
  v.strictObject({
    keySource: v.nullable(v.string()),
    keyVaultProperties: PlanResourceKeyVaultPropertiesSchema,
  }),
)

export type PlanResourceEncryptionProperties = v.InferOutput<
  typeof PlanResourceEncryptionPropertiesSchema
>

export const VnetPropertiesSchema = v.partial(v.strictObject({ subnetId: v.nullable(v.string()) }))

export type VnetProperties = v.InferOutput<typeof VnetPropertiesSchema>

export const PlanResourcePropertiesSchema = v.partial(
  v.strictObject({
    defaultCodespaceSku: v.nullable(v.string()),
    defaultEnvironmentSku: v.nullable(v.string()),
    encryption: PlanResourceEncryptionPropertiesSchema,
    userId: v.nullable(v.string()),
    vnetProperties: VnetPropertiesSchema,
  }),
)

export type PlanResourceProperties = v.InferOutput<typeof PlanResourcePropertiesSchema>

export const PlanResourceSchema = v.partial(
  v.strictObject({
    id: v.nullable(v.string()),
    identity: PlanResourceIdentitySchema,
    location: v.nullable(v.string()),
    name: v.nullable(v.string()),
    properties: PlanResourcePropertiesSchema,
    provisioningState: v.nullable(v.string()),
    tags: v.nullable(v.record(v.string(), v.string())),
    type: v.nullable(v.string()),
  }),
)

export type PlanResource = v.InferOutput<typeof PlanResourceSchema>

export const PlanResourceHeadersSchema = v.partial(
  v.strictObject({
    clientTenantId: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    homeTenantId: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    identityPrincipalId: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    identityUrl: v.nullable(v.string()),
  }),
)

export type PlanResourceHeaders = v.InferOutput<typeof PlanResourceHeadersSchema>

export const PlanResourceListSchema = v.partial(
  v.strictObject({ value: v.nullable(v.array(PlanResourceSchema)) }),
)

export type PlanResourceList = v.InferOutput<typeof PlanResourceListSchema>

export const PlanResourceUpdateBodySchema = v.partial(
  v.strictObject({
    identity: PlanResourceIdentitySchema,
    properties: PlanResourcePropertiesSchema,
  }),
)

export type PlanResourceUpdateBody = v.InferOutput<typeof PlanResourceUpdateBodySchema>

export const PrebuildModeSchema = v.union([
  v.literal('0 (None)'),
  v.literal('1 (Blob)'),
  v.literal('2 (CodespacePool)'),
  v.literal('3 (StoragePool)'),
  v.literal('4 (CodespaceAndStoragePool)'),
])

export type PrebuildMode = v.InferOutput<typeof PrebuildModeSchema>

export const PoolSchema = v.partial(
  v.strictObject({
    poolType: PrebuildModeSchema,
    skuName: v.nullable(v.string()),
    targetCount: v.pipe(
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

export type Pool = v.InferOutput<typeof PoolSchema>

export const PoolConfigRequestBodySchema = v.partial(
  v.strictObject({
    comment: v.nullable(v.string()),
    maxTargetCount: v.nullable(v.string()),
    minTargetCount: v.nullable(v.string()),
    poolCode: v.nullable(v.string()),
    poolType: v.nullable(v.string()),
    region: v.nullable(v.string()),
    targetCount: v.nullable(v.string()),
  }),
)

export type PoolConfigRequestBody = v.InferOutput<typeof PoolConfigRequestBodySchema>

export const ResourceSubtypeSchema = v.union([
  v.literal('0 (Default)'),
  v.literal('2 (ShrunkBlob)'),
  v.literal('3 (FullBlob)'),
  v.literal('4 (UserParametersBlob)'),
  v.literal('5 (PrebuildHash)'),
  v.literal('6 (VnetInjected)'),
])

export type ResourceSubtype = v.InferOutput<typeof ResourceSubtypeSchema>

export const ResourceTypeSchema = v.union([
  v.literal('1 (ComputeVM)'),
  v.literal('2 (StorageFileShare)'),
  v.literal('3 (StorageArchive)'),
  v.literal('4 (KeyVault)'),
  v.literal('5 (OSDisk)'),
  v.literal('6 (NetworkInterface)'),
  v.literal('7 (InputQueue)'),
  v.literal('8 (Snapshot)'),
  v.literal('9 (PoolQueue)'),
  v.literal('10 (VirtualNetwork)'),
  v.literal('11 (NetworkSecurityGroup)'),
  v.literal('12 (LiveShareWorkspace)'),
  v.literal('13 (BasisTunnel)'),
  v.literal('14 (StorageBlockBlob)'),
  v.literal('15 (DataDisk)'),
  v.literal('16 (PortForwardingWorkspace)'),
])

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const PoolDefinitionInputSchema = v.strictObject({
  dimensions: v.record(v.string(), v.nullable(v.string())),
  isEnabled: v.boolean(),
  location: AzureLocationSchema,
  logicalSkus: v.optional(v.nullable(v.array(v.string()))),
  subtype: ResourceSubtypeSchema,
  targetCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  type: ResourceTypeSchema,
})

export type PoolDefinitionInput = v.InferOutput<typeof PoolDefinitionInputSchema>

export const PoolGroupResultSchema = v.partial(
  v.strictObject({
    displayName: v.nullable(v.string()),
    region: AzureLocationSchema,
    tags: v.nullable(v.record(v.string(), v.string())),
  }),
)

export type PoolGroupResult = v.InferOutput<typeof PoolGroupResultSchema>

export const ProvisioningStatusResultSchema = v.partial(
  v.strictObject({
    completedSteps: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    currentStepDescription: v.nullable(v.string()),
    isReady: v.boolean(),
    operationStartedTimeUtc: v.nullable(v.string()),
    totalSteps: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type ProvisioningStatusResult = v.InferOutput<typeof ProvisioningStatusResultSchema>

export const PoolResultSchema = v.strictObject({
  domainUserCredentials: v.optional(DomainUserCredentialsSchema),
  hotPoolSettings: v.optional(HotPoolSettingsSchema),
  poolGroupName: v.string(),
  provisioningStatus: v.optional(ProvisioningStatusResultSchema),
  tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
  userGroupName: v.optional(v.nullable(v.string())),
  vmSpecs: VMSpecsSchema,
})

export type PoolResult = v.InferOutput<typeof PoolResultSchema>

export const PoolSettingsBodySchema = v.partial(
  v.strictObject({
    branchName: v.nullable(v.string()),
    devContainerPath: v.nullable(v.string()),
    pools: v.nullable(v.array(PoolSchema)),
    repoId: v.nullable(v.string()),
    storageType: StorageTypeSchema,
  }),
)

export type PoolSettingsBody = v.InferOutput<typeof PoolSettingsBodySchema>

export const PoolStatusResponseBodySchema = v.partial(
  v.strictObject({
    allWithLatestVersion: v.boolean(),
    isEnvironmentPool: v.boolean(),
    location: v.nullable(v.string()),
    poolCode: v.nullable(v.string()),
    readyUnassignedCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    readyUnassignedLatestVersionCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    readyUnassignedNotLatestVersionAndIdleCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    readyUnassignedNotLatestVersionCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    resourceType: v.nullable(v.string()),
    sku: v.nullable(v.string()),
  }),
)

export type PoolStatusResponseBody = v.InferOutput<typeof PoolStatusResponseBodySchema>

export const PrebuildReadinessResultSchema = v.partial(
  v.strictObject({
    branchName: v.nullable(v.string()),
    devContainerPath: v.nullable(v.string()),
    location: AzureLocationSchema,
    poolSkus: v.nullable(v.array(v.string())),
    prebuildHash: v.nullable(v.string()),
    repoId: v.nullable(v.string()),
    supportedSkus: v.nullable(v.array(v.string())),
    templateSkus: v.nullable(v.array(v.string())),
  }),
)

export type PrebuildReadinessResult = v.InferOutput<typeof PrebuildReadinessResultSchema>

export const PrebuildTemplateInfoResultSchema = v.partial(
  v.strictObject({
    branchName: v.nullable(v.string()),
    commitId: v.nullable(v.string()),
    id: v.nullable(v.string()),
    isPrebuild: v.nullable(v.boolean()),
    lastUsedTime: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    logicalSkus: v.nullable(v.array(v.string())),
    prebuildHash: v.nullable(v.string()),
    repoId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    templateStatus: v.nullable(v.string()),
  }),
)

export type PrebuildTemplateInfoResult = v.InferOutput<typeof PrebuildTemplateInfoResultSchema>

export const ProblemDetailsSchema = v.pipe(
  v.partial(
    v.looseObject({
      detail: v.nullable(v.string()),
      instance: v.nullable(v.string()),
      status: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      title: v.nullable(v.string()),
      type: v.nullable(v.string()),
    }),
  ),
  v.check((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['detail', 'instance', 'status', 'title', 'type'].includes(key) ||
        v.safeParse(v.any(), value).success,
    ),
  ),
)

export type ProblemDetails = v.InferOutput<typeof ProblemDetailsSchema>

export const ProfileSpecifierSchema = v.partial(
  v.strictObject({
    oid: v.nullable(v.string()),
    provider: v.nullable(v.string()),
    tid: v.nullable(v.string()),
  }),
)

export type ProfileSpecifier = v.InferOutput<typeof ProfileSpecifierSchema>

export const SubscriptionAccountOwnerSchema = v.partial(
  v.strictObject({ email: v.nullable(v.string()), puid: v.nullable(v.string()) }),
)

export type SubscriptionAccountOwner = v.InferOutput<typeof SubscriptionAccountOwnerSchema>

export const SubscriptionAdditionalPropertiesSchema = v.partial(
  v.strictObject({
    billingProperties: BillingPropertiesSchema,
    resourceProviderProperties: v.nullable(v.string()),
  }),
)

export type SubscriptionAdditionalProperties = v.InferOutput<
  typeof SubscriptionAdditionalPropertiesSchema
>

export const StringStringKeyValuePairSchema = v.partial(
  v.strictObject({ key: v.nullable(v.string()), value: v.nullable(v.string()) }),
)

export type StringStringKeyValuePair = v.InferOutput<typeof StringStringKeyValuePairSchema>

export const RPSubscriptionPropertiesSchema = v.partial(
  v.strictObject({
    accountOwner: SubscriptionAccountOwnerSchema,
    additionalProperties: SubscriptionAdditionalPropertiesSchema,
    locationPlacementId: v.nullable(v.string()),
    managedByTenants: v.nullable(v.array(StringStringKeyValuePairSchema)),
    quotaId: v.nullable(v.string()),
    registeredFeatures: v.nullable(v.array(StringStringKeyValuePairSchema)),
    tenantId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type RPSubscriptionProperties = v.InferOutput<typeof RPSubscriptionPropertiesSchema>

export const RPSubscriptionNotificationSchema = v.partial(
  v.strictObject({
    properties: RPSubscriptionPropertiesSchema,
    registrationDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    state: v.nullable(v.string()),
  }),
)

export type RPSubscriptionNotification = v.InferOutput<typeof RPSubscriptionNotificationSchema>

export const RefreshProfileTelemetryPropertiesRequestSchema = v.partial(
  v.strictObject({
    partner: v.nullable(v.string()),
    tenantId: v.nullable(v.string()),
    userIds: v.nullable(v.string()),
  }),
)

export type RefreshProfileTelemetryPropertiesRequest = v.InferOutput<
  typeof RefreshProfileTelemetryPropertiesRequestSchema
>

export const RefreshProfileTelemetryPropertiesResponseSchema = v.partial(
  v.strictObject({
    failed: v.nullable(v.array(ProfileSpecifierSchema)),
    succeeded: v.nullable(v.array(ProfileSpecifierSchema)),
  }),
)

export type RefreshProfileTelemetryPropertiesResponse = v.InferOutput<
  typeof RefreshProfileTelemetryPropertiesResponseSchema
>

export const ReplayBillRequestBodySchema = v.partial(
  v.strictObject({
    endTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    startTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type ReplayBillRequestBody = v.InferOutput<typeof ReplayBillRequestBodySchema>

export const SecretFilterTypeSchema = v.union([
  v.literal('1 (GitRepo)'),
  v.literal('2 (CodespaceName)'),
])

export type SecretFilterType = v.InferOutput<typeof SecretFilterTypeSchema>

export const SecretFilterBodySchema = v.partial(
  v.strictObject({
    type: SecretFilterTypeSchema,
    value: v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200))),
  }),
)

export type SecretFilterBody = v.InferOutput<typeof SecretFilterBodySchema>

export const SecretScopeSchema = v.union([v.literal('1 (Plan)'), v.literal('2 (User)')])

export type SecretScope = v.InferOutput<typeof SecretScopeSchema>

export const ScopedCreateSecretBodySchema = v.partial(
  v.strictObject({
    filters: v.nullable(v.array(SecretFilterBodySchema)),
    notes: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200))),
    scope: SecretScopeSchema,
    secretName: v.nullable(
      v.pipe(v.string(), v.regex(/^(?!CLOUDENV.*$)[a-zA-Z_][a-zA-Z0-9_]{0,199}$/)),
    ),
    type: SecretTypeSchema,
    value: v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536))),
  }),
)

export type ScopedCreateSecretBody = v.InferOutput<typeof ScopedCreateSecretBodySchema>

export const ScopedSecretResultBodySchema = v.partial(
  v.strictObject({
    filters: v.nullable(v.array(SecretFilterBodySchema)),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    lastModified: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    notes: v.nullable(v.string()),
    scope: SecretScopeSchema,
    secretName: v.nullable(v.string()),
    type: SecretTypeSchema,
  }),
)

export type ScopedSecretResultBody = v.InferOutput<typeof ScopedSecretResultBodySchema>

export const ScopedUpdateSecretBodySchema = v.partial(
  v.strictObject({
    filters: v.nullable(v.array(SecretFilterBodySchema)),
    notes: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200))),
    scope: SecretScopeSchema,
    secretName: v.nullable(
      v.pipe(v.string(), v.regex(/^(?!CLOUDENV.*$)[a-zA-Z_][a-zA-Z0-9_]{0,199}$/)),
    ),
    value: v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536))),
  }),
)

export type ScopedUpdateSecretBody = v.InferOutput<typeof ScopedUpdateSecretBodySchema>

export const SystemConfigurationResponseSchema = v.partial(
  v.strictObject({
    comment: v.nullable(v.string()),
    key: v.nullable(v.string()),
    value: v.nullable(v.string()),
  }),
)

export type SystemConfigurationResponse = v.InferOutput<typeof SystemConfigurationResponseSchema>

export const TelemetryDataSchema = v.partial(
  v.strictObject({
    level: v.nullable(v.string()),
    message: v.nullable(v.string()),
    optionalValues: v.nullable(v.record(v.string(), v.nullable(v.string()))),
    time: v.nullable(v.string()),
  }),
)

export type TelemetryData = v.InferOutput<typeof TelemetryDataSchema>

export const TenantInfoResultSchema = v.partial(
  v.strictObject({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type TenantInfoResult = v.InferOutput<typeof TenantInfoResultSchema>

export const TunnelPortInfoResultSchema = v.partial(
  v.strictObject({ portVisibility: v.nullable(v.string()), tunnelToken: v.nullable(v.string()) }),
)

export type TunnelPortInfoResult = v.InferOutput<typeof TunnelPortInfoResultSchema>

export const UnderInvestigationResponseBodySchema = v.partial(
  v.strictObject({
    investigationStarted: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    resourceId: v.nullable(v.string()),
    underInvestigation: v.boolean(),
    updated: v.boolean(),
  }),
)

export type UnderInvestigationResponseBody = v.InferOutput<
  typeof UnderInvestigationResponseBodySchema
>

export const UnfilteredCloudEnvironmentResultSchema = v.partial(
  v.strictObject({
    accessToken: v.nullable(v.string()),
    active: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    autoShutdownDelayMinutes: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    billableOwnerType: BillableOwnerTypeSchema,
    clientUsage: ClientUsageSessionSchema,
    connection: ConnectionInfoBodySchema,
    container: ContainerInfoBodySchema,
    containerImage: v.nullable(v.string()),
    createFromPrebuild: v.boolean(),
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    displayStorageUtilizationInKb: v.boolean(),
    exportedBlobUrl: v.nullable(v.string()),
    failoverDetails: FailoverDetailsSchema,
    features: v.nullable(v.record(v.string(), v.nullable(v.string()))),
    friendlyName: v.nullable(v.string()),
    gitStatus: GitStatusSchema,
    id: v.nullable(v.string()),
    lastStateUpdateReason: v.nullable(v.string()),
    lastUsed: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    location: v.nullable(v.string()),
    organizationId: v.nullable(v.string()),
    ownerId: v.nullable(v.string()),
    planId: v.nullable(v.string()),
    platform: v.nullable(v.string()),
    portForwardingConnection: ConnectionInfoBodySchema,
    prebuildType: v.nullable(v.string()),
    recentFolders: v.nullable(v.array(v.string())),
    resourceTier: ConsumerTypeSchema,
    runtimeConstraints: RuntimeConstraintsBodySchema,
    seed: SeedInfoBodySchema,
    skuDisplayName: v.nullable(v.string()),
    skuName: v.nullable(v.string()),
    state: v.nullable(v.string()),
    storageUtilizationInKb: v.nullable(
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
    subscriptionData: SubscriptionDataSchema,
    templateStatus: v.nullable(v.string()),
    type: v.nullable(v.string()),
    updated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type UnfilteredCloudEnvironmentResult = v.InferOutput<
  typeof UnfilteredCloudEnvironmentResultSchema
>

export const UpdateCloudEnvironmentBodySchema = v.partial(
  v.strictObject({
    autoShutdownDelayMinutes: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    failoverDetails: FailoverDetailsSchema,
    friendlyName: v.nullable(v.string()),
    planAccessToken: v.nullable(v.string()),
    planId: v.nullable(v.string()),
    skuName: v.nullable(v.string()),
  }),
)

export type UpdateCloudEnvironmentBody = v.InferOutput<typeof UpdateCloudEnvironmentBodySchema>

export const UpdatePoolGroupBodySchema = v.strictObject({
  displayName: v.string(),
  tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
})

export type UpdatePoolGroupBody = v.InferOutput<typeof UpdatePoolGroupBodySchema>

export const UpdatePrebuildTemplateBodySchema = v.strictObject({ isSuccess: v.boolean() })

export type UpdatePrebuildTemplateBody = v.InferOutput<typeof UpdatePrebuildTemplateBodySchema>

export const UpdatePrebuildTemplateVersionsBodySchema = v.strictObject({
  branchName: v.string(),
  devContainerPath: v.optional(v.nullable(v.string())),
  maxPrebuildTemplateVersions: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  repoId: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type UpdatePrebuildTemplateVersionsBody = v.InferOutput<
  typeof UpdatePrebuildTemplateVersionsBodySchema
>

export const UpdateSystemConfigurationBodySchema = v.partial(
  v.strictObject({
    comment: v.nullable(v.string()),
    key: v.nullable(v.string()),
    value: v.nullable(v.string()),
  }),
)

export type UpdateSystemConfigurationBody = v.InferOutput<
  typeof UpdateSystemConfigurationBodySchema
>

export const UpdateUserSecretsRequestBodySchema = v.partial(
  v.strictObject({ secrets: v.nullable(v.array(SecretDataBodySchema)) }),
)

export type UpdateUserSecretsRequestBody = v.InferOutput<typeof UpdateUserSecretsRequestBodySchema>

export const VMConnectionTypeSchema = v.union([v.literal('0 (LiveShare)'), v.literal('1 (WVD)')])

export type VMConnectionType = v.InferOutput<typeof VMConnectionTypeSchema>

export const VMConnectionInfoSchema = v.partial(
  v.strictObject({
    connectionType: VMConnectionTypeSchema,
    liveShareWorkspaceId: v.nullable(v.string()),
  }),
)

export type VMConnectionInfo = v.InferOutput<typeof VMConnectionInfoSchema>

export const VMStatusSchema = v.union([
  v.literal('0 (Provisioning)'),
  v.literal('1 (Ready)'),
  v.literal('2 (Stopped)'),
  v.literal('3 (Deleted)'),
])

export type VMStatus = v.InferOutput<typeof VMStatusSchema>

export const VMResultSchema = v.partial(
  v.strictObject({
    connection: VMConnectionInfoSchema,
    provisioningStatus: ProvisioningStatusResultSchema,
    status: VMStatusSchema,
  }),
)

export type VMResult = v.InferOutput<typeof VMResultSchema>

export const VmLogsUploadInfoSchema = v.partial(
  v.strictObject({
    containerName: v.nullable(v.string()),
    message: v.nullable(v.string()),
    pathInContainer: v.nullable(v.string()),
    storageUri: v.nullable(v.string()),
    vmResourceId: v.nullable(v.string()),
  }),
)

export type VmLogsUploadInfo = v.InferOutput<typeof VmLogsUploadInfoSchema>

export const BearerSecurityScheme = {
  bearerFormat: 'JWT',
  description: 'JWT auth token for the user. Example: eyJ2...',
  scheme: 'bearer',
  type: 'http',
}

export const postApiV1AgentTelemetryHandler = defineHandler({ json: v.array(TelemetryDataSchema) })

export const postApiV1AgentTelemetryStandaloneHandler = defineHandler({
  json: v.array(TelemetryDataSchema),
})

export const getApiV1AgentsFamilyHandler = defineHandler({
  param: v.object({ family: v.string() }),
  response: AgentResponseSchema,
})

export const getApiV1EnvironmentsHandler = defineHandler({
  query: v.object({
    name: v.optional(v.string()),
    planId: v.optional(v.string()),
    deleted: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(CloudEnvironmentResultSchema),
})

export const postApiV1EnvironmentsHandler = defineHandler({
  query: v.partial(
    v.object({
      access: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: CreateCloudEnvironmentBodySchema,
  response: CloudEnvironmentResultSchema,
})

export const getApiV1EnvironmentsEnvironmentIdHandler = defineHandler({
  param: v.object({
    environmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    connect: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    pfConnect: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    deleted: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: CloudEnvironmentResultSchema,
})

export const deleteApiV1EnvironmentsEnvironmentIdHandler = defineHandler({
  param: v.object({
    environmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const patchApiV1EnvironmentsEnvironmentIdHandler = defineHandler({
  param: v.object({ environmentId: v.string() }),
  json: UpdateCloudEnvironmentBodySchema,
  response: CloudEnvironmentResultSchema,
})

export const postApiV1EnvironmentsEnvironmentIdCallbackHandler = defineHandler({
  param: v.object({ environmentId: v.string() }),
  json: EnvironmentRegistrationCallbackBodySchema,
  response: CloudEnvironmentResultSchema,
})

export const getApiV1EnvironmentsEnvironmentIdArchiveHandler = defineHandler({
  param: v.object({
    environmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: UnfilteredCloudEnvironmentResultSchema,
})

export const postApiV1EnvironmentsEnvironmentIdArchiveHandler = defineHandler({
  param: v.object({
    environmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: CloudEnvironmentResultSchema,
})

export const postApiV1EnvironmentsEnvironmentIdExportHandler = defineHandler({
  param: v.object({
    environmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: CloudEnvironmentResultSchema,
})

export const patchApiV1EnvironmentsEnvironmentIdFolderHandler = defineHandler({
  param: v.object({ environmentId: v.string() }),
  json: CloudEnvironmentFolderBodySchema,
  response: CloudEnvironmentResultSchema,
})

export const getApiV1EnvironmentsEnvironmentIdHeartbeattokenHandler = defineHandler({
  param: v.object({ environmentId: v.string() }),
  response: CloudEnvironmentResultSchema,
})

export const postApiV1EnvironmentsEnvironmentIdNotifyHandler = defineHandler({
  param: v.object({
    environmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: NotificationDataBodySchema,
  response: v.string(),
})

export const putApiV1EnvironmentsEnvironmentIdPortsPortHandler = defineHandler({
  param: v.object({
    environmentId: v.string(),
    port: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 65535 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(65535),
    ),
  }),
  json: AddForwardedPortSettingsSchema,
})

export const deleteApiV1EnvironmentsEnvironmentIdPortsPortHandler = defineHandler({
  param: v.object({
    environmentId: v.string(),
    port: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 65535 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(65535),
    ),
  }),
})

export const patchApiV1EnvironmentsEnvironmentIdRestoreHandler = defineHandler({
  param: v.object({
    environmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const putApiV1EnvironmentsEnvironmentIdSecretsHandler = defineHandler({
  param: v.object({
    environmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: UpdateUserSecretsRequestBodySchema,
  response: CloudEnvironmentResultSchema,
})

export const postApiV1EnvironmentsEnvironmentIdShutdownHandler = defineHandler({
  param: v.object({
    environmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: CloudEnvironmentResultSchema,
})

export const postApiV1EnvironmentsEnvironmentIdStartHandler = defineHandler({
  param: v.object({
    environmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      access: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: CloudEnvironmentResultSchema,
})

export const getApiV1EnvironmentsEnvironmentIdStateHandler = defineHandler({
  param: v.object({
    environmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getApiV1EnvironmentsEnvironmentIdUpdatesHandler = defineHandler({
  param: v.object({ environmentId: v.string() }),
  response: CloudEnvironmentResultSchema,
})

export const postApiV1GenevaActionsBillingResendHandler = defineHandler({
  json: ReplayBillRequestBodySchema,
  response: BillSummarySchema,
})

export const getApiV1GenevaActionsBillingEnvironmentIdHandler = defineHandler({
  param: v.object({
    environmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(v.object({ startTime: v.string(), endTime: v.string() })),
  response: BillSummarySchema,
})

export const getApiV1GenevaActionsBillingEnvironmentIdStateChangesHandler = defineHandler({
  param: v.object({
    environmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: EnvironmentStateChangeSchema,
})

export const postApiV1GenevaActionsBillingEnvironmentIdStateChangesHandler = defineHandler({
  param: v.object({
    environmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: CreateEnvironmentStateChangeBodySchema,
  response: EnvironmentStateChangeSchema,
})

export const postApiV1GenevaActionsConfigurationTargetHandler = defineHandler({
  param: v.object({ target: v.string() }),
  json: UpdateSystemConfigurationBodySchema,
  response: SystemConfigurationResponseSchema,
})

export const getApiV1GenevaActionsConfigurationTargetKeyHandler = defineHandler({
  param: v.object({ target: v.string(), key: v.string() }),
  response: SystemConfigurationResponseSchema,
})

export const deleteApiV1GenevaActionsConfigurationTargetKeyHandler = defineHandler({
  param: v.object({ target: v.string(), key: v.string() }),
})

export const getApiV1GenevaActionsEnvironmentsEnvironmentIdHandler = defineHandler({
  param: v.object({ environmentId: v.string() }),
  response: CloudEnvironmentResultSchema,
})

export const deleteApiV1GenevaActionsEnvironmentsEnvironmentIdHandler = defineHandler({
  param: v.object({
    environmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(v.object({ deletionType: v.string() })),
})

export const putApiV1GenevaActionsEnvironmentsEnvironmentIdArchiveHandler = defineHandler({
  param: v.object({
    environmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: CloudEnvironmentResultSchema,
})

export const getApiV1GenevaActionsEnvironmentsEnvironmentIdArchivedStorageSasTargetBlobHandler =
  defineHandler({
    param: v.object({ environmentId: v.string(), targetBlob: v.string() }),
    response: v.string(),
  })

export const putApiV1GenevaActionsEnvironmentsEnvironmentIdShutdownHandler = defineHandler({
  param: v.object({
    environmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: CloudEnvironmentResultSchema,
})

export const postApiV1GenevaActionsEnvironmentsEnvironmentIdUploadRunningVmLogsHandler =
  defineHandler({
    param: v.object({ environmentId: v.string() }),
    response: VmLogsUploadInfoSchema,
  })

export const postApiV1GenevaActionsPoolsChangeResourceDeletionSettingHandler = defineHandler({
  json: ChangeResourceDeletionRequestBodySchema,
  response: SystemConfigurationResponseSchema,
})

export const postApiV1GenevaActionsPoolsPoolCodeRotatePoolHandler = defineHandler({
  param: v.object({ poolCode: v.string() }),
})

export const postApiV1GenevaActionsPoolsTargetHandler = defineHandler({
  param: v.object({ target: v.string() }),
  json: PoolConfigRequestBodySchema,
  response: SystemConfigurationResponseSchema,
})

export const postApiV1GenevaActionsPrebuildsPoolsCreateorupdatesettingsHandler = defineHandler({
  json: PoolSettingsBodySchema,
})

export const postApiV1GenevaActionsPrebuildsPoolsDeleteHandler = defineHandler({
  json: PoolSettingsBodySchema,
})

export const postApiV1GenevaActionsPrivacyRefreshProfileTelemetryPropertiesHandler = defineHandler({
  json: RefreshProfileTelemetryPropertiesRequestSchema,
  response: RefreshProfileTelemetryPropertiesResponseSchema,
})

export const postApiV1GenevaActionsResourcesResourceIdUnderInvestigationHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  response: UnderInvestigationResponseBodySchema,
})

export const postApiV1GenevaActionsVnetPoolDefinitionsHandler = defineHandler({
  json: PoolDefinitionInputSchema,
})

export const deleteApiV1GenevaActionsVnetPoolDefinitionsHandler = defineHandler({
  json: PoolDefinitionInputSchema,
})

export const postApiV1HeartBeatHandler = defineHandler({ json: HeartBeatBodySchema })

export const getApiV1LocationsHandler = defineHandler({ response: LocationsResultSchema })

export const getApiV1LocationsLocationHandler = defineHandler({
  param: v.object({ location: v.string() }),
  query: v.partial(v.object({ planId: v.string() })),
  response: LocationInfoResultSchema,
})

export const putApiV1PrebuildsPoolsPoolIdInstancesHandler = defineHandler({
  param: v.object({ poolId: v.string() }),
  json: CreateEnvironmentPoolResourceBodySchema,
})

export const postApiV1PrebuildsPoolsPoolIdInstancesHandler = defineHandler({
  param: v.object({ poolId: v.string() }),
  json: CreateEnvironmentPoolResourceBodySchema,
})

export const getApiV1PrebuildsTemplateEnvironmentIdHandler = defineHandler({
  param: v.object({
    environmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: PrebuildTemplateInfoResultSchema,
})

export const getApiV1PrebuildsTemplatesRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationSkusHandler =
  defineHandler({
    param: v.object({
      repoId: v.string(),
      branchName: v.string(),
      prebuildHash: v.string(),
      location: v.string(),
    }),
    query: v.partial(v.object({ storageType: StorageTypeSchema })),
    response: PrebuildReadinessResultSchema,
  })

export const getApiV1SasHandler = defineHandler({ response: v.array(ScopedSecretResultBodySchema) })

export const getApiV1SecretsHandler = defineHandler({
  query: v.partial(v.object({ planId: v.string() })),
  response: v.array(ScopedSecretResultBodySchema),
})

export const postApiV1SecretsHandler = defineHandler({
  query: v.partial(v.object({ planId: v.string() })),
  json: ScopedCreateSecretBodySchema,
  response: ScopedSecretResultBodySchema,
})

export const putApiV1SecretsSecretIdHandler = defineHandler({
  param: v.object({
    secretId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(v.object({ planId: v.string() })),
  json: ScopedUpdateSecretBodySchema,
  response: ScopedSecretResultBodySchema,
})

export const deleteApiV1SecretsSecretIdHandler = defineHandler({
  param: v.object({
    secretId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(v.object({ planId: v.string(), scope: SecretScopeSchema })),
})

export const getApiV1TenantTenantIdHandler = defineHandler({
  param: v.object({
    tenantId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: TenantInfoResultSchema,
})

export const putApiV1TenantTenantIdHandler = defineHandler({
  param: v.object({
    tenantId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const deleteApiV1TenantTenantIdHandler = defineHandler({
  param: v.object({
    tenantId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const postApiV1TokensPlansPlanNameDeleteAllCodespacesHandler = defineHandler({
  param: v.object({ planName: v.string() }),
  query: v.partial(
    v.object({
      expiration: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-subscription-id': v.string() })),
})

export const postApiV1TokensPlansPlanNameReadAllCodespacesHandler = defineHandler({
  param: v.object({ planName: v.string() }),
  query: v.partial(
    v.object({
      expiration: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-subscription-id': v.string() })),
})

export const postApiV1TokensPlansPlanNameWriteCodespacesHandler = defineHandler({
  param: v.object({ planName: v.string() }),
  query: v.partial(
    v.object({
      expiration: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-subscription-id': v.string() })),
})

export const postApiV1TokensPlansPlanNameWriteDelegatesHandler = defineHandler({
  param: v.object({ planName: v.string() }),
  header: v.partial(v.object({ 'x-subscription-id': v.string() })),
  json: IssueDelegatePlanAccessTokenBodySchema,
})

export const putApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      providerNamespace: v.string(),
      resourceName: v.string(),
    }),
    header: v.partial(v.object({ headers: PlanResourceHeadersSchema })),
    json: PlanResourceSchema,
  })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllCodespacesHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      providerNamespace: v.string(),
      resourceName: v.string(),
    }),
    query: v.partial(
      v.object({
        expiration: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllEnvironmentsHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      providerNamespace: v.string(),
      resourceName: v.string(),
    }),
    query: v.partial(
      v.object({
        expiration: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllCodespacesHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      providerNamespace: v.string(),
      resourceName: v.string(),
    }),
    query: v.partial(
      v.object({
        expiration: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllEnvironmentsHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      providerNamespace: v.string(),
      resourceName: v.string(),
    }),
    query: v.partial(
      v.object({
        expiration: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteCodespacesHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      providerNamespace: v.string(),
      resourceName: v.string(),
    }),
    query: v.partial(
      v.object({
        expiration: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteDelegatesHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      providerNamespace: v.string(),
      resourceName: v.string(),
    }),
    json: IssueDelegatePlanAccessTokenBodySchema,
  })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteEnvironmentsHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      providerNamespace: v.string(),
      resourceName: v.string(),
    }),
    query: v.partial(
      v.object({
        expiration: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  })

export const getApiV1TunnelEnvironmentIdPortInfoHandler = defineHandler({
  param: v.object({
    environmentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      portNumber: v.pipe(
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
  ),
  response: TunnelPortInfoResultSchema,
})

export const postApiV1UserSubscriptionsHandler = defineHandler({
  query: v.partial(v.object({ email: v.string() })),
})

export const deleteApiV1UserSubscriptionsHandler = defineHandler({
  query: v.partial(v.object({ email: v.string() })),
})

export const getApiV1PoolsDefaultHandler = defineHandler({
  query: v.partial(
    v.object({
      skuName: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.array(PoolStatusResponseBodySchema),
})

export const putApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeSubscriptionLifeCycleNotificationHandler =
  defineHandler({
    param: v.object({ subscriptionId: v.string(), resourceType: v.string() }),
    json: RPSubscriptionNotificationSchema,
  })

export const postApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeResourceReadBeginHandler =
  defineHandler({
    param: v.object({ subscriptionId: v.string(), resourceType: v.string() }),
    json: NetworkSettingsResourceListSchema,
  })

export const putApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansSubscriptionLifeCycleNotificationHandler =
  defineHandler({
    param: v.object({ subscriptionId: v.string() }),
    json: RPSubscriptionNotificationSchema,
  })

export const postApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansResourceReadBeginHandler =
  defineHandler({ param: v.object({ subscriptionId: v.string() }), json: PlanResourceListSchema })

export const putApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansSubscriptionLifeCycleNotificationHandler =
  defineHandler({
    param: v.object({ subscriptionId: v.string() }),
    json: RPSubscriptionNotificationSchema,
  })

export const postApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansResourceReadBeginHandler =
  defineHandler({ param: v.object({ subscriptionId: v.string() }), json: PlanResourceListSchema })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceReadBeginHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceType: v.string(),
    }),
    json: NetworkSettingsResourceListSchema,
  })

export const putApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceType: v.string(),
      resourceName: v.string(),
    }),
    json: NetworkSettingsResourceSchema,
  })

export const deleteApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceType: v.string(),
      resourceName: v.string(),
    }),
    json: NetworkSettingsResourceSchema,
  })

export const patchApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceType: v.string(),
      resourceName: v.string(),
    }),
    json: NetworkSettingsResourceSchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationCompletedHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceType: v.string(),
      resourceName: v.string(),
    }),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationValidateHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceType: v.string(),
      resourceName: v.string(),
    }),
    json: NetworkSettingsResourceSchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionCompletedHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceType: v.string(),
      resourceName: v.string(),
    }),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionValidateHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceType: v.string(),
      resourceName: v.string(),
    }),
    json: NetworkSettingsResourceSchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchCompletedHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceType: v.string(),
      resourceName: v.string(),
    }),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchValidateHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceType: v.string(),
      resourceName: v.string(),
    }),
    json: NetworkSettingsResourceSchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceReadBeginHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceType: v.string(),
      resourceName: v.string(),
    }),
    json: NetworkSettingsResourceSchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceReadBeginHandler =
  defineHandler({
    param: v.object({ subscriptionId: v.string(), resourceGroup: v.string() }),
    json: PlanResourceListSchema,
  })

export const putApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceName: v.string(),
    }),
    header: v.partial(v.object({ headers: PlanResourceHeadersSchema })),
    json: PlanResourceSchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllCodespacesHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceName: v.string(),
    }),
    query: v.partial(
      v.object({
        expiration: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllEnvironmentsHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceName: v.string(),
    }),
    query: v.partial(
      v.object({
        expiration: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllCodespacesHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceName: v.string(),
    }),
    query: v.partial(
      v.object({
        expiration: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllEnvironmentsHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceName: v.string(),
    }),
    query: v.partial(
      v.object({
        expiration: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadDelegatesHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceName: v.string(),
    }),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationCompletedHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceName: v.string(),
    }),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationValidateHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceName: v.string(),
    }),
    json: PlanResourceSchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceDeletionValidateHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceName: v.string(),
    }),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchCompletedHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceName: v.string(),
    }),
    header: v.partial(v.object({ headers: PlanResourceHeadersSchema })),
    json: PlanResourceUpdateBodySchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchValidateHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceName: v.string(),
    }),
    json: PlanResourceUpdateBodySchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceReadBeginHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceName: v.string(),
    }),
    json: PlanResourceSchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteCodespacesHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceName: v.string(),
    }),
    query: v.partial(
      v.object({
        expiration: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteDelegatesHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceName: v.string(),
    }),
    json: IssueDelegatePlanAccessTokenBodySchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteEnvironmentsHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceName: v.string(),
    }),
    query: v.partial(
      v.object({
        expiration: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceReadBeginHandler =
  defineHandler({
    param: v.object({ subscriptionId: v.string(), resourceGroup: v.string() }),
    json: PlanResourceListSchema,
  })

export const putApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceName: v.string(),
    }),
    header: v.partial(v.object({ headers: PlanResourceHeadersSchema })),
    json: PlanResourceSchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllCodespacesHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceName: v.string(),
    }),
    query: v.partial(
      v.object({
        expiration: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllEnvironmentsHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceName: v.string(),
    }),
    query: v.partial(
      v.object({
        expiration: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllCodespacesHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceName: v.string(),
    }),
    query: v.partial(
      v.object({
        expiration: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllEnvironmentsHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceName: v.string(),
    }),
    query: v.partial(
      v.object({
        expiration: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadDelegatesHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceName: v.string(),
    }),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationCompletedHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceName: v.string(),
    }),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationValidateHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceName: v.string(),
    }),
    json: PlanResourceSchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceDeletionValidateHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceName: v.string(),
    }),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchCompletedHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceName: v.string(),
    }),
    header: v.partial(v.object({ headers: PlanResourceHeadersSchema })),
    json: PlanResourceUpdateBodySchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchValidateHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceName: v.string(),
    }),
    json: PlanResourceUpdateBodySchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceReadBeginHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceName: v.string(),
    }),
    json: PlanResourceSchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteCodespacesHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceName: v.string(),
    }),
    query: v.partial(
      v.object({
        expiration: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteDelegatesHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceName: v.string(),
    }),
    json: IssueDelegatePlanAccessTokenBodySchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteEnvironmentsHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceName: v.string(),
    }),
    query: v.partial(
      v.object({
        expiration: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteDelegatesHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceName: v.string(),
    }),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteDelegatesHandler =
  defineHandler({
    param: v.object({
      subscriptionId: v.string(),
      resourceGroup: v.string(),
      resourceName: v.string(),
    }),
  })

export const getApiV1TenantTenantIdPoolPoolNameHandler = defineHandler({
  param: v.object({
    tenantId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    poolName: v.string(),
  }),
  response: PoolResultSchema,
})

export const putApiV1TenantTenantIdPoolPoolNameHandler = defineHandler({
  param: v.object({
    tenantId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    poolName: v.string(),
  }),
  json: CreateOrUpdatePoolBodySchema,
  response: PoolResultSchema,
})

export const deleteApiV1TenantTenantIdPoolPoolNameHandler = defineHandler({
  param: v.object({
    tenantId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    poolName: v.string(),
  }),
})

export const patchApiV1TenantTenantIdPoolPoolNameHandler = defineHandler({
  param: v.object({
    tenantId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    poolName: v.string(),
  }),
  json: CreateOrUpdatePoolBodySchema,
  response: PoolResultSchema,
})

export const getApiV1TenantTenantIdPoolGroupPoolGroupNameHandler = defineHandler({
  param: v.object({
    tenantId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    poolGroupName: v.string(),
  }),
  response: PoolGroupResultSchema,
})

export const putApiV1TenantTenantIdPoolGroupPoolGroupNameHandler = defineHandler({
  param: v.object({
    tenantId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    poolGroupName: v.string(),
  }),
  json: CreatePoolGroupBodySchema,
})

export const deleteApiV1TenantTenantIdPoolGroupPoolGroupNameHandler = defineHandler({
  param: v.object({
    tenantId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    poolGroupName: v.string(),
  }),
})

export const patchApiV1TenantTenantIdPoolGroupPoolGroupNameHandler = defineHandler({
  param: v.object({
    tenantId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    poolGroupName: v.string(),
  }),
  json: UpdatePoolGroupBodySchema,
})

export const getApiV1TenantTenantIdPoolPoolNameVmHandler = defineHandler({
  param: v.object({
    tenantId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    poolName: v.string(),
  }),
  response: v.array(VMResultSchema),
})

export const getApiV1TenantTenantIdPoolPoolNameVmVmNameHandler = defineHandler({
  param: v.object({
    tenantId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    poolName: v.string(),
    vmName: v.string(),
  }),
  response: VMResultSchema,
})

export const putApiV1TenantTenantIdPoolPoolNameVmVmNameHandler = defineHandler({
  param: v.object({
    tenantId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    poolName: v.string(),
    vmName: v.string(),
  }),
  json: ClaimVMBodySchema,
  response: VMResultSchema,
})

export const deleteApiV1TenantTenantIdPoolPoolNameVmVmNameHandler = defineHandler({
  param: v.object({
    tenantId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    poolName: v.string(),
    vmName: v.string(),
  }),
})

export const postApiV1TenantTenantIdPoolPoolNameVmVmNameStartHandler = defineHandler({
  param: v.object({
    tenantId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    poolName: v.string(),
    vmName: v.string(),
  }),
})

export const postApiV1TenantTenantIdPoolPoolNameVmVmNameStopHandler = defineHandler({
  param: v.object({
    tenantId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    poolName: v.string(),
    vmName: v.string(),
  }),
})

export const postApiV2PrebuildsDeleteHandler = defineHandler({
  json: DeletePrebuildTemplatesBodySchema,
})

export const deleteApiV2PrebuildsRepositoryRepoIdBranchBranchNameHandler = defineHandler({
  param: v.object({
    repoId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    branchName: v.string(),
  }),
})

export const postApiV2PrebuildsTemplatesHandler = defineHandler({
  json: CreatePrebuildTemplateBodySchema,
  response: CreateTemplateResultSchema,
})

export const getApiV2PrebuildsTemplatesSkusRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationDevcontainerpathDevContainerPathHandler =
  defineHandler({
    param: v.object({
      repoId: v.string(),
      branchName: v.string(),
      prebuildHash: v.string(),
      location: v.string(),
      devContainerPath: v.string(),
    }),
    query: v.partial(
      v.object({
        storageType: StorageTypeSchema,
        fastPathEnabled: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    response: PrebuildReadinessResultSchema,
  })

export const postApiV2PrebuildsTemplatesUpdatemaxversionsHandler = defineHandler({
  json: UpdatePrebuildTemplateVersionsBodySchema,
})

export const postApiV2PrebuildsTemplatesTemplateIdUpdatestatusHandler = defineHandler({
  param: v.object({
    templateId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: UpdatePrebuildTemplateBodySchema,
})

export const getHealthHandler = defineHandler({})

export const getInternalNetmonCorrelationHandler = defineHandler({
  query: v.partial(v.object({ macAddress: v.string() })),
  response: v.string(),
})

export const getTunnelauthHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      cluster: v.string(),
      name: v.string(),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pb: v.string(),
    }),
  ),
})

export const postTunnelauthHandler = defineHandler({
  query: v.partial(
    v.object({
      op: v.string(),
      id: v.string(),
      cluster: v.string(),
      name: v.string(),
      port: v.pipe(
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
  ),
})

export const getWarmupHandler = defineHandler({})
