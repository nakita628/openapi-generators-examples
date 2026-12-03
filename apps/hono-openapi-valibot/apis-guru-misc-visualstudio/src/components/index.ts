import * as v from 'valibot'

export const PrivacyEnumSchema = v.pipe(
  v.union([v.literal('0 (Private)'), v.literal('1 (Public)'), v.literal('2 (Org)')]),
  v.metadata({ ref: 'PrivacyEnum' }),
)

export type PrivacyEnum = v.InferOutput<typeof PrivacyEnumSchema>

export const TunnelTypeSchema = v.pipe(
  v.union([v.literal('0 (Basis)'), v.literal('1 (Liveshare)')]),
  v.metadata({ ref: 'TunnelType' }),
)

export type TunnelType = v.InferOutput<typeof TunnelTypeSchema>

export const AddForwardedPortSettingsSchema = v.pipe(
  v.partial(v.strictObject({ privacy: PrivacyEnumSchema, tunnelType: TunnelTypeSchema })),
  v.metadata({ ref: 'AddForwardedPortSettings' }),
)

export type AddForwardedPortSettings = v.InferOutput<typeof AddForwardedPortSettingsSchema>

export const AgentResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      assetUri: v.nullable(v.string()),
      family: v.nullable(v.string()),
      name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'AgentResponse' }),
)

export type AgentResponse = v.InferOutput<typeof AgentResponseSchema>

export const AvailableSettingsResultSchema = v.pipe(
  v.partial(v.strictObject({ sku: v.nullable(v.array(v.string())) })),
  v.metadata({ ref: 'AvailableSettingsResult' }),
)

export type AvailableSettingsResult = v.InferOutput<typeof AvailableSettingsResultSchema>

export const AzureLocationSchema = v.pipe(
  v.union([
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
  ]),
  v.metadata({ ref: 'AzureLocation' }),
)

export type AzureLocation = v.InferOutput<typeof AzureLocationSchema>

export const VsoPlanInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      location: AzureLocationSchema,
      name: v.nullable(v.string()),
      providerNamespace: v.nullable(v.string()),
      resourceGroup: v.nullable(v.string()),
      resourceId: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
      subscription: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'VsoPlanInfo' }),
)

export type VsoPlanInfo = v.InferOutput<typeof VsoPlanInfoSchema>

export const CloudEnvironmentStateSchema = v.pipe(
  v.union([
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
  ]),
  v.metadata({ ref: 'CloudEnvironmentState' }),
)

export type CloudEnvironmentState = v.InferOutput<typeof CloudEnvironmentStateSchema>

export const ComputeUsageDetailSchema = v.pipe(
  v.partial(v.strictObject({ sku: v.nullable(v.string()), usage: v.number() })),
  v.metadata({ ref: 'ComputeUsageDetail' }),
)

export type ComputeUsageDetail = v.InferOutput<typeof ComputeUsageDetailSchema>

export const StorageUsageDetailSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'StorageUsageDetail' }),
)

export type StorageUsageDetail = v.InferOutput<typeof StorageUsageDetailSchema>

export const ResourceUsageDetailSchema = v.pipe(
  v.partial(
    v.strictObject({
      compute: v.nullable(v.array(ComputeUsageDetailSchema)),
      storage: v.nullable(v.array(StorageUsageDetailSchema)),
    }),
  ),
  v.metadata({ ref: 'ResourceUsageDetail' }),
)

export type ResourceUsageDetail = v.InferOutput<typeof ResourceUsageDetailSchema>

export const SkuSchema = v.pipe(
  v.partial(v.strictObject({ name: v.nullable(v.string()), tier: v.nullable(v.string()) })),
  v.metadata({ ref: 'Sku' }),
)

export type Sku = v.InferOutput<typeof SkuSchema>

export const EnvironmentUsageSchema = v.pipe(
  v.partial(
    v.strictObject({
      endState: CloudEnvironmentStateSchema,
      id: v.nullable(v.string()),
      resourceUsage: ResourceUsageDetailSchema,
      sku: SkuSchema,
    }),
  ),
  v.metadata({ ref: 'EnvironmentUsage' }),
)

export type EnvironmentUsage = v.InferOutput<typeof EnvironmentUsageSchema>

export const BillSummarySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'BillSummary' }),
)

export type BillSummary = v.InferOutput<typeof BillSummarySchema>

export const BillableOwnerTypeSchema = v.pipe(
  v.union([v.literal('0 (User)'), v.literal('1 (Organization)')]),
  v.metadata({ ref: 'BillableOwnerType' }),
)

export type BillableOwnerType = v.InferOutput<typeof BillableOwnerTypeSchema>

export const BillableOwnerBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.nullable(v.string()),
      login: v.nullable(v.string()),
      type: BillableOwnerTypeSchema,
    }),
  ),
  v.metadata({ ref: 'BillableOwnerBody' }),
)

export type BillableOwnerBody = v.InferOutput<typeof BillableOwnerBodySchema>

export const BillingPropertiesSchema = v.pipe(
  v.partial(
    v.strictObject({
      billingType: v.nullable(v.string()),
      channelType: v.nullable(v.string()),
      paymentType: v.nullable(v.string()),
      tier: v.nullable(v.string()),
      workloadType: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'BillingProperties' }),
)

export type BillingProperties = v.InferOutput<typeof BillingPropertiesSchema>

export const ChangeResourceDeletionRequestBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      comment: v.nullable(v.string()),
      enabled: v.boolean(),
      poolCode: v.nullable(v.string()),
      poolType: v.nullable(v.string()),
      region: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ChangeResourceDeletionRequestBody' }),
)

export type ChangeResourceDeletionRequestBody = v.InferOutput<
  typeof ChangeResourceDeletionRequestBodySchema
>

export const UserIdentitySchema = v.pipe(
  v.strictObject({ userPrincipalName: v.string() }),
  v.metadata({ ref: 'UserIdentity' }),
)

export type UserIdentity = v.InferOutput<typeof UserIdentitySchema>

export const ClaimVMBodySchema = v.pipe(
  v.strictObject({ user: UserIdentitySchema }),
  v.metadata({ ref: 'ClaimVMBody' }),
)

export type ClaimVMBody = v.InferOutput<typeof ClaimVMBodySchema>

export const ClientUsageDataSchema = v.pipe(
  v.partial(
    v.strictObject({
      activeMinutes: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      lastActivity: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ClientUsageData' }),
)

export type ClientUsageData = v.InferOutput<typeof ClientUsageDataSchema>

export const ClientUsageSessionSchema = v.pipe(
  v.partial(
    v.strictObject({
      sessionId: v.nullable(v.string()),
      usageData: v.nullable(v.record(v.string(), ClientUsageDataSchema)),
    }),
  ),
  v.metadata({ ref: 'ClientUsageSession' }),
)

export type ClientUsageSession = v.InferOutput<typeof ClientUsageSessionSchema>

export const CloudEnvironmentFolderBodySchema = v.pipe(
  v.partial(v.strictObject({ recentFolderPaths: v.nullable(v.array(v.string())) })),
  v.metadata({ ref: 'CloudEnvironmentFolderBody' }),
)

export type CloudEnvironmentFolderBody = v.InferOutput<typeof CloudEnvironmentFolderBodySchema>

export const TunnelPropertiesSchema = v.pipe(
  v.partial(
    v.strictObject({
      clusterId: v.nullable(v.string()),
      connectAccessToken: v.nullable(v.string()),
      domain: v.nullable(v.string()),
      managePortsAccessToken: v.nullable(v.string()),
      serviceUri: v.nullable(v.string()),
      tunnelId: v.nullable(v.string()),
      tunnelName: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'TunnelProperties' }),
)

export type TunnelProperties = v.InferOutput<typeof TunnelPropertiesSchema>

export const ConnectionInfoBodySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ConnectionInfoBody' }),
)

export type ConnectionInfoBody = v.InferOutput<typeof ConnectionInfoBodySchema>

export const ContainerInfoBodySchema = v.pipe(
  v.partial(v.strictObject({ id: v.nullable(v.string()), schemaVersion: v.nullable(v.string()) })),
  v.metadata({ ref: 'ContainerInfoBody' }),
)

export type ContainerInfoBody = v.InferOutput<typeof ContainerInfoBodySchema>

export const FailoverDetailsSchema = v.pipe(
  v.partial(v.strictObject({ failoverEnabled: v.boolean(), failoverRegion: AzureLocationSchema })),
  v.metadata({ ref: 'FailoverDetails' }),
)

export type FailoverDetails = v.InferOutput<typeof FailoverDetailsSchema>

export const GitStatusSchema = v.pipe(
  v.partial(
    v.strictObject({
      ahead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      behind: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      branch: v.nullable(v.string()),
      commit: v.nullable(v.string()),
      hasUncommittedChanges: v.boolean(),
      hasUnpushedChanges: v.boolean(),
      noGitRepo: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'GitStatus' }),
)

export type GitStatus = v.InferOutput<typeof GitStatusSchema>

export const ConsumerTypeSchema = v.pipe(
  v.union([
    v.literal('0 (None)'),
    v.literal('1 (System)'),
    v.literal('2 (Trusted)'),
    v.literal('4 (Neutral)'),
    v.literal('8 (Untrusted)'),
    v.literal('9 (Test)'),
  ]),
  v.metadata({ ref: 'ConsumerType' }),
)

export type ConsumerType = v.InferOutput<typeof ConsumerTypeSchema>

export const RuntimeConstraintsBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      allowedPortPrivacySettings: v.nullable(v.array(PrivacyEnumSchema)),
      imageAllowList: v.nullable(v.array(v.string())),
    }),
  ),
  v.metadata({ ref: 'RuntimeConstraintsBody' }),
)

export type RuntimeConstraintsBody = v.InferOutput<typeof RuntimeConstraintsBodySchema>

export const GitConfigOptionsBodySchema = v.pipe(
  v.partial(
    v.strictObject({ userEmail: v.nullable(v.string()), userName: v.nullable(v.string()) }),
  ),
  v.metadata({ ref: 'GitConfigOptionsBody' }),
)

export type GitConfigOptionsBody = v.InferOutput<typeof GitConfigOptionsBodySchema>

export const RepositoryInfoBodySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'RepositoryInfoBody' }),
)

export type RepositoryInfoBody = v.InferOutput<typeof RepositoryInfoBodySchema>

export const SeedInfoBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      cloneUrl: v.nullable(v.string()),
      gitConfig: GitConfigOptionsBodySchema,
      recurseClone: v.boolean(),
      repository: RepositoryInfoBodySchema,
      seedMoniker: v.nullable(v.string()),
      seedType: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'SeedInfoBody' }),
)

export type SeedInfoBody = v.InferOutput<typeof SeedInfoBodySchema>

export const SubscriptionDataSchema = v.pipe(
  v.partial(
    v.strictObject({
      computeQuota: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      computeUsage: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      subscriptionId: v.nullable(v.string()),
      subscriptionState: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'SubscriptionData' }),
)

export type SubscriptionData = v.InferOutput<typeof SubscriptionDataSchema>

export const CloudEnvironmentResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CloudEnvironmentResult' }),
)

export type CloudEnvironmentResult = v.InferOutput<typeof CloudEnvironmentResultSchema>

export const CollectedDataSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CollectedData' }),
)

export type CollectedData = v.InferOutput<typeof CollectedDataSchema>

export const ContainerInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.nullable(v.string()),
      imageName: v.nullable(v.string()),
      schemaVersion: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ContainerInfo' }),
)

export type ContainerInfo = v.InferOutput<typeof ContainerInfoSchema>

export const ExperimentalFeaturesBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      enableDynamicHttpsDetection: v.boolean(),
      queueResourceAllocation: v.boolean(),
      usePrebuildFastPathIfAvailable: v.boolean(),
      usePrebuiltImages: v.boolean(),
      useStorageV2: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'ExperimentalFeaturesBody' }),
)

export type ExperimentalFeaturesBody = v.InferOutput<typeof ExperimentalFeaturesBodySchema>

export const IdentityBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      displayName: v.nullable(v.string()),
      id: v.nullable(v.string()),
      userName: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'IdentityBody' }),
)

export type IdentityBody = v.InferOutput<typeof IdentityBodySchema>

export const NetmonCorrelationDataBodySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'NetmonCorrelationDataBody' }),
)

export type NetmonCorrelationDataBody = v.InferOutput<typeof NetmonCorrelationDataBodySchema>

export const PersonalizationInfoBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      dotfilesInstallCommand: v.nullable(v.string()),
      dotfilesRepository: v.nullable(v.string()),
      dotfilesTargetPath: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'PersonalizationInfoBody' }),
)

export type PersonalizationInfoBody = v.InferOutput<typeof PersonalizationInfoBodySchema>

export const SecretTypeSchema = v.pipe(
  v.union([v.literal('1 (EnvironmentVariable)'), v.literal('2 (ContainerRegistry)')]),
  v.metadata({ ref: 'SecretType' }),
)

export type SecretType = v.InferOutput<typeof SecretTypeSchema>

export const SecretDataBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.nullable(v.string()),
      type: SecretTypeSchema,
      value: v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536))),
    }),
  ),
  v.metadata({ ref: 'SecretDataBody' }),
)

export type SecretDataBody = v.InferOutput<typeof SecretDataBodySchema>

export const CreateCloudEnvironmentBodySchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'CreateCloudEnvironmentBody' }),
)

export type CreateCloudEnvironmentBody = v.InferOutput<typeof CreateCloudEnvironmentBodySchema>

export const PrebuildEnvironmentOptionsSchema = v.pipe(
  v.partial(v.strictObject({ correlationId: v.nullable(v.string()) })),
  v.metadata({ ref: 'PrebuildEnvironmentOptions' }),
)

export type PrebuildEnvironmentOptions = v.InferOutput<typeof PrebuildEnvironmentOptionsSchema>

export const CreateEnvironmentPoolResourceBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      environmentOptions: PrebuildEnvironmentOptionsSchema,
      secrets: v.nullable(v.array(SecretDataBodySchema)),
    }),
  ),
  v.metadata({ ref: 'CreateEnvironmentPoolResourceBody' }),
)

export type CreateEnvironmentPoolResourceBody = v.InferOutput<
  typeof CreateEnvironmentPoolResourceBodySchema
>

export const CreateEnvironmentStateChangeBodySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CreateEnvironmentStateChangeBody' }),
)

export type CreateEnvironmentStateChangeBody = v.InferOutput<
  typeof CreateEnvironmentStateChangeBodySchema
>

export const DomainUserCredentialsSchema = v.pipe(
  v.strictObject({
    domain: v.string(),
    organizationalUnit: v.optional(v.nullable(v.string())),
    passwordSecretIdentifier: v.string(),
    userName: v.string(),
  }),
  v.metadata({ ref: 'DomainUserCredentials' }),
)

export type DomainUserCredentials = v.InferOutput<typeof DomainUserCredentialsSchema>

export const HotPoolSettingsSchema = v.pipe(
  v.partial(
    v.strictObject({
      size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'HotPoolSettings' }),
)

export type HotPoolSettings = v.InferOutput<typeof HotPoolSettingsSchema>

export const VMDiskTypeSchema = v.pipe(
  v.union([
    v.literal('0 (StandardHDD)'),
    v.literal('1 (StandardSSD)'),
    v.literal('2 (PremiumSSD)'),
  ]),
  v.metadata({ ref: 'VMDiskType' }),
)

export type VMDiskType = v.InferOutput<typeof VMDiskTypeSchema>

export const VMSpecsSchema = v.pipe(
  v.strictObject({
    diskType: VMDiskTypeSchema,
    imageResourceId: v.string(),
    size: v.string(),
    subnetResourceId: v.string(),
  }),
  v.metadata({ ref: 'VMSpecs' }),
)

export type VMSpecs = v.InferOutput<typeof VMSpecsSchema>

export const CreateOrUpdatePoolBodySchema = v.pipe(
  v.strictObject({
    domainUserCredentials: v.optional(DomainUserCredentialsSchema),
    hotPoolSettings: v.optional(HotPoolSettingsSchema),
    poolGroupName: v.string(),
    tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
    userGroupName: v.optional(v.nullable(v.string())),
    vmSpecs: VMSpecsSchema,
  }),
  v.metadata({ ref: 'CreateOrUpdatePoolBody' }),
)

export type CreateOrUpdatePoolBody = v.InferOutput<typeof CreateOrUpdatePoolBodySchema>

export const CreatePoolGroupBodySchema = v.pipe(
  v.strictObject({
    displayName: v.string(),
    region: AzureLocationSchema,
    tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
  }),
  v.metadata({ ref: 'CreatePoolGroupBody' }),
)

export type CreatePoolGroupBody = v.InferOutput<typeof CreatePoolGroupBodySchema>

export const StorageTypeSchema = v.pipe(
  v.union([v.literal('0 (V1)'), v.literal('1 (V2)')]),
  v.metadata({ ref: 'StorageType' }),
)

export type StorageType = v.InferOutput<typeof StorageTypeSchema>

export const PrebuildTemplateInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      container: ContainerInfoSchema,
      prebuildConfigurationId: v.nullable(v.string()),
      templateSizeInGB: v.number(),
      totalTimeSavingsInSeconds: v.nullable(v.string()),
      workFlowRunId: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'PrebuildTemplateInfo' }),
)

export type PrebuildTemplateInfo = v.InferOutput<typeof PrebuildTemplateInfoSchema>

export const CreatePrebuildTemplateBodySchema = v.pipe(
  v.strictObject({
    devContainerPath: v.optional(v.nullable(v.string())),
    experimentalFeatures: v.optional(ExperimentalFeaturesBodySchema),
    features: v.optional(v.nullable(v.record(v.string(), v.nullable(v.string())))),
    friendlyName: v.string(),
    planId: v.optional(v.nullable(v.string())),
    seed: v.optional(SeedInfoBodySchema),
    storageType: v.optional(StorageTypeSchema),
    templateInfo: v.optional(PrebuildTemplateInfoSchema),
  }),
  v.metadata({ ref: 'CreatePrebuildTemplateBody' }),
)

export type CreatePrebuildTemplateBody = v.InferOutput<typeof CreatePrebuildTemplateBodySchema>

export const CreateTemplateResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      properties: v.nullable(v.record(v.string(), v.nullable(v.string()))),
      sasUrl: v.nullable(v.string()),
      templateId: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'CreateTemplateResult' }),
)

export type CreateTemplateResult = v.InferOutput<typeof CreateTemplateResultSchema>

export const DelegateIdentitySchema = v.pipe(
  v.partial(
    v.strictObject({
      displayName: v.nullable(v.string()),
      id: v.nullable(v.string()),
      username: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'DelegateIdentity' }),
)

export type DelegateIdentity = v.InferOutput<typeof DelegateIdentitySchema>

export const DeletePrebuildTemplatesBodySchema = v.pipe(
  v.strictObject({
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
  v.metadata({ ref: 'DeletePrebuildTemplatesBody' }),
)

export type DeletePrebuildTemplatesBody = v.InferOutput<typeof DeletePrebuildTemplatesBodySchema>

export const EnvironmentBillingInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.nullable(v.string()),
      name: v.nullable(v.string()),
      sku: SkuSchema,
      userId: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'EnvironmentBillingInfo' }),
)

export type EnvironmentBillingInfo = v.InferOutput<typeof EnvironmentBillingInfoSchema>

export const EnvironmentRegistrationCallbackPayloadBodySchema = v.pipe(
  v.partial(
    v.strictObject({ sessionId: v.nullable(v.string()), sessionPath: v.nullable(v.string()) }),
  ),
  v.metadata({ ref: 'EnvironmentRegistrationCallbackPayloadBody' }),
)

export type EnvironmentRegistrationCallbackPayloadBody = v.InferOutput<
  typeof EnvironmentRegistrationCallbackPayloadBodySchema
>

export const EnvironmentRegistrationCallbackBodySchema = v.pipe(
  v.strictObject({
    payload: v.optional(EnvironmentRegistrationCallbackPayloadBodySchema),
    type: v.string(),
  }),
  v.metadata({ ref: 'EnvironmentRegistrationCallbackBody' }),
)

export type EnvironmentRegistrationCallbackBody = v.InferOutput<
  typeof EnvironmentRegistrationCallbackBodySchema
>

export const EnvironmentStateChangeSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'EnvironmentStateChange' }),
)

export type EnvironmentStateChange = v.InferOutput<typeof EnvironmentStateChangeSchema>

export const HeartBeatBodySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'HeartBeatBody' }),
)

export type HeartBeatBody = v.InferOutput<typeof HeartBeatBodySchema>

export const IssueDelegatePlanAccessTokenBodySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'IssueDelegatePlanAccessTokenBody' }),
)

export type IssueDelegatePlanAccessTokenBody = v.InferOutput<
  typeof IssueDelegatePlanAccessTokenBodySchema
>

export const SkuInfoResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      availableSettings: AvailableSettingsResultSchema,
      displayName: v.nullable(v.string()),
      name: v.nullable(v.string()),
      os: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'SkuInfoResult' }),
)

export type SkuInfoResult = v.InferOutput<typeof SkuInfoResultSchema>

export const LocationInfoResultSchema = v.pipe(
  v.partial(v.strictObject({ skus: v.nullable(v.array(SkuInfoResultSchema)) })),
  v.metadata({ ref: 'LocationInfoResult' }),
)

export type LocationInfoResult = v.InferOutput<typeof LocationInfoResultSchema>

export const LocationsResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      available: v.nullable(v.array(AzureLocationSchema)),
      current: AzureLocationSchema,
      hostnames: v.nullable(v.record(v.string(), v.nullable(v.string()))),
    }),
  ),
  v.metadata({ ref: 'LocationsResult' }),
)

export type LocationsResult = v.InferOutput<typeof LocationsResultSchema>

export const MessageCodesSchema = v.pipe(
  v.union([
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
  ]),
  v.metadata({ ref: 'MessageCodes' }),
)

export type MessageCodes = v.InferOutput<typeof MessageCodesSchema>

export const NetworkSettingsResourcePropertiesSchema = v.pipe(
  v.partial(v.strictObject({ subnetId: v.nullable(v.string()) })),
  v.metadata({ ref: 'NetworkSettingsResourceProperties' }),
)

export type NetworkSettingsResourceProperties = v.InferOutput<
  typeof NetworkSettingsResourcePropertiesSchema
>

export const NetworkSettingsResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.nullable(v.string()),
      location: v.nullable(v.string()),
      name: v.nullable(v.string()),
      properties: NetworkSettingsResourcePropertiesSchema,
      provisioningState: v.nullable(v.string()),
      tags: v.nullable(v.record(v.string(), v.string())),
      type: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'NetworkSettingsResource' }),
)

export type NetworkSettingsResource = v.InferOutput<typeof NetworkSettingsResourceSchema>

export const NetworkSettingsResourceListSchema = v.pipe(
  v.partial(v.strictObject({ value: v.nullable(v.array(NetworkSettingsResourceSchema)) })),
  v.metadata({ ref: 'NetworkSettingsResourceList' }),
)

export type NetworkSettingsResourceList = v.InferOutput<typeof NetworkSettingsResourceListSchema>

export const NotificationDataBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      details: v.nullable(v.string()),
      displayMode: v.nullable(v.string()),
      message: v.nullable(v.string()),
      modal: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'NotificationDataBody' }),
)

export type NotificationDataBody = v.InferOutput<typeof NotificationDataBodySchema>

export const PlanResourceIdentitySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PlanResourceIdentity' }),
)

export type PlanResourceIdentity = v.InferOutput<typeof PlanResourceIdentitySchema>

export const PlanResourceKeyVaultPropertiesSchema = v.pipe(
  v.partial(
    v.strictObject({
      keyName: v.nullable(v.string()),
      keyVaultUri: v.nullable(v.string()),
      keyVersion: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'PlanResourceKeyVaultProperties' }),
)

export type PlanResourceKeyVaultProperties = v.InferOutput<
  typeof PlanResourceKeyVaultPropertiesSchema
>

export const PlanResourceEncryptionPropertiesSchema = v.pipe(
  v.partial(
    v.strictObject({
      keySource: v.nullable(v.string()),
      keyVaultProperties: PlanResourceKeyVaultPropertiesSchema,
    }),
  ),
  v.metadata({ ref: 'PlanResourceEncryptionProperties' }),
)

export type PlanResourceEncryptionProperties = v.InferOutput<
  typeof PlanResourceEncryptionPropertiesSchema
>

export const VnetPropertiesSchema = v.pipe(
  v.partial(v.strictObject({ subnetId: v.nullable(v.string()) })),
  v.metadata({ ref: 'VnetProperties' }),
)

export type VnetProperties = v.InferOutput<typeof VnetPropertiesSchema>

export const PlanResourcePropertiesSchema = v.pipe(
  v.partial(
    v.strictObject({
      defaultCodespaceSku: v.nullable(v.string()),
      defaultEnvironmentSku: v.nullable(v.string()),
      encryption: PlanResourceEncryptionPropertiesSchema,
      userId: v.nullable(v.string()),
      vnetProperties: VnetPropertiesSchema,
    }),
  ),
  v.metadata({ ref: 'PlanResourceProperties' }),
)

export type PlanResourceProperties = v.InferOutput<typeof PlanResourcePropertiesSchema>

export const PlanResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PlanResource' }),
)

export type PlanResource = v.InferOutput<typeof PlanResourceSchema>

export const PlanResourceHeadersSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PlanResourceHeaders' }),
)

export type PlanResourceHeaders = v.InferOutput<typeof PlanResourceHeadersSchema>

export const PlanResourceListSchema = v.pipe(
  v.partial(v.strictObject({ value: v.nullable(v.array(PlanResourceSchema)) })),
  v.metadata({ ref: 'PlanResourceList' }),
)

export type PlanResourceList = v.InferOutput<typeof PlanResourceListSchema>

export const PlanResourceUpdateBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      identity: PlanResourceIdentitySchema,
      properties: PlanResourcePropertiesSchema,
    }),
  ),
  v.metadata({ ref: 'PlanResourceUpdateBody' }),
)

export type PlanResourceUpdateBody = v.InferOutput<typeof PlanResourceUpdateBodySchema>

export const PrebuildModeSchema = v.pipe(
  v.union([
    v.literal('0 (None)'),
    v.literal('1 (Blob)'),
    v.literal('2 (CodespacePool)'),
    v.literal('3 (StoragePool)'),
    v.literal('4 (CodespaceAndStoragePool)'),
  ]),
  v.metadata({ ref: 'PrebuildMode' }),
)

export type PrebuildMode = v.InferOutput<typeof PrebuildModeSchema>

export const PoolSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Pool' }),
)

export type Pool = v.InferOutput<typeof PoolSchema>

export const PoolConfigRequestBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      comment: v.nullable(v.string()),
      maxTargetCount: v.nullable(v.string()),
      minTargetCount: v.nullable(v.string()),
      poolCode: v.nullable(v.string()),
      poolType: v.nullable(v.string()),
      region: v.nullable(v.string()),
      targetCount: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'PoolConfigRequestBody' }),
)

export type PoolConfigRequestBody = v.InferOutput<typeof PoolConfigRequestBodySchema>

export const ResourceSubtypeSchema = v.pipe(
  v.union([
    v.literal('0 (Default)'),
    v.literal('2 (ShrunkBlob)'),
    v.literal('3 (FullBlob)'),
    v.literal('4 (UserParametersBlob)'),
    v.literal('5 (PrebuildHash)'),
    v.literal('6 (VnetInjected)'),
  ]),
  v.metadata({ ref: 'ResourceSubtype' }),
)

export type ResourceSubtype = v.InferOutput<typeof ResourceSubtypeSchema>

export const ResourceTypeSchema = v.pipe(
  v.union([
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
  ]),
  v.metadata({ ref: 'ResourceType' }),
)

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const PoolDefinitionInputSchema = v.pipe(
  v.strictObject({
    dimensions: v.record(v.string(), v.nullable(v.string())),
    isEnabled: v.boolean(),
    location: AzureLocationSchema,
    logicalSkus: v.optional(v.nullable(v.array(v.string()))),
    subtype: ResourceSubtypeSchema,
    targetCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    type: ResourceTypeSchema,
  }),
  v.metadata({ ref: 'PoolDefinitionInput' }),
)

export type PoolDefinitionInput = v.InferOutput<typeof PoolDefinitionInputSchema>

export const PoolGroupResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      displayName: v.nullable(v.string()),
      region: AzureLocationSchema,
      tags: v.nullable(v.record(v.string(), v.string())),
    }),
  ),
  v.metadata({ ref: 'PoolGroupResult' }),
)

export type PoolGroupResult = v.InferOutput<typeof PoolGroupResultSchema>

export const ProvisioningStatusResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ProvisioningStatusResult' }),
)

export type ProvisioningStatusResult = v.InferOutput<typeof ProvisioningStatusResultSchema>

export const PoolResultSchema = v.pipe(
  v.strictObject({
    domainUserCredentials: v.optional(DomainUserCredentialsSchema),
    hotPoolSettings: v.optional(HotPoolSettingsSchema),
    poolGroupName: v.string(),
    provisioningStatus: v.optional(ProvisioningStatusResultSchema),
    tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
    userGroupName: v.optional(v.nullable(v.string())),
    vmSpecs: VMSpecsSchema,
  }),
  v.metadata({ ref: 'PoolResult' }),
)

export type PoolResult = v.InferOutput<typeof PoolResultSchema>

export const PoolSettingsBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      branchName: v.nullable(v.string()),
      devContainerPath: v.nullable(v.string()),
      pools: v.nullable(v.array(PoolSchema)),
      repoId: v.nullable(v.string()),
      storageType: StorageTypeSchema,
    }),
  ),
  v.metadata({ ref: 'PoolSettingsBody' }),
)

export type PoolSettingsBody = v.InferOutput<typeof PoolSettingsBodySchema>

export const PoolStatusResponseBodySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PoolStatusResponseBody' }),
)

export type PoolStatusResponseBody = v.InferOutput<typeof PoolStatusResponseBodySchema>

export const PrebuildReadinessResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PrebuildReadinessResult' }),
)

export type PrebuildReadinessResult = v.InferOutput<typeof PrebuildReadinessResultSchema>

export const PrebuildTemplateInfoResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PrebuildTemplateInfoResult' }),
)

export type PrebuildTemplateInfoResult = v.InferOutput<typeof PrebuildTemplateInfoResultSchema>

export const ProblemDetailsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ProblemDetails' }),
)

export type ProblemDetails = v.InferOutput<typeof ProblemDetailsSchema>

export const ProfileSpecifierSchema = v.pipe(
  v.partial(
    v.strictObject({
      oid: v.nullable(v.string()),
      provider: v.nullable(v.string()),
      tid: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ProfileSpecifier' }),
)

export type ProfileSpecifier = v.InferOutput<typeof ProfileSpecifierSchema>

export const SubscriptionAccountOwnerSchema = v.pipe(
  v.partial(v.strictObject({ email: v.nullable(v.string()), puid: v.nullable(v.string()) })),
  v.metadata({ ref: 'SubscriptionAccountOwner' }),
)

export type SubscriptionAccountOwner = v.InferOutput<typeof SubscriptionAccountOwnerSchema>

export const SubscriptionAdditionalPropertiesSchema = v.pipe(
  v.partial(
    v.strictObject({
      billingProperties: BillingPropertiesSchema,
      resourceProviderProperties: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'SubscriptionAdditionalProperties' }),
)

export type SubscriptionAdditionalProperties = v.InferOutput<
  typeof SubscriptionAdditionalPropertiesSchema
>

export const StringStringKeyValuePairSchema = v.pipe(
  v.partial(v.strictObject({ key: v.nullable(v.string()), value: v.nullable(v.string()) })),
  v.metadata({ ref: 'StringStringKeyValuePair' }),
)

export type StringStringKeyValuePair = v.InferOutput<typeof StringStringKeyValuePairSchema>

export const RPSubscriptionPropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'RPSubscriptionProperties' }),
)

export type RPSubscriptionProperties = v.InferOutput<typeof RPSubscriptionPropertiesSchema>

export const RPSubscriptionNotificationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'RPSubscriptionNotification' }),
)

export type RPSubscriptionNotification = v.InferOutput<typeof RPSubscriptionNotificationSchema>

export const RefreshProfileTelemetryPropertiesRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      partner: v.nullable(v.string()),
      tenantId: v.nullable(v.string()),
      userIds: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'RefreshProfileTelemetryPropertiesRequest' }),
)

export type RefreshProfileTelemetryPropertiesRequest = v.InferOutput<
  typeof RefreshProfileTelemetryPropertiesRequestSchema
>

export const RefreshProfileTelemetryPropertiesResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      failed: v.nullable(v.array(ProfileSpecifierSchema)),
      succeeded: v.nullable(v.array(ProfileSpecifierSchema)),
    }),
  ),
  v.metadata({ ref: 'RefreshProfileTelemetryPropertiesResponse' }),
)

export type RefreshProfileTelemetryPropertiesResponse = v.InferOutput<
  typeof RefreshProfileTelemetryPropertiesResponseSchema
>

export const ReplayBillRequestBodySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ReplayBillRequestBody' }),
)

export type ReplayBillRequestBody = v.InferOutput<typeof ReplayBillRequestBodySchema>

export const SecretFilterTypeSchema = v.pipe(
  v.union([v.literal('1 (GitRepo)'), v.literal('2 (CodespaceName)')]),
  v.metadata({ ref: 'SecretFilterType' }),
)

export type SecretFilterType = v.InferOutput<typeof SecretFilterTypeSchema>

export const SecretFilterBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      type: SecretFilterTypeSchema,
      value: v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200))),
    }),
  ),
  v.metadata({ ref: 'SecretFilterBody' }),
)

export type SecretFilterBody = v.InferOutput<typeof SecretFilterBodySchema>

export const SecretScopeSchema = v.pipe(
  v.union([v.literal('1 (Plan)'), v.literal('2 (User)')]),
  v.metadata({ ref: 'SecretScope' }),
)

export type SecretScope = v.InferOutput<typeof SecretScopeSchema>

export const ScopedCreateSecretBodySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ScopedCreateSecretBody' }),
)

export type ScopedCreateSecretBody = v.InferOutput<typeof ScopedCreateSecretBodySchema>

export const ScopedSecretResultBodySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ScopedSecretResultBody' }),
)

export type ScopedSecretResultBody = v.InferOutput<typeof ScopedSecretResultBodySchema>

export const ScopedUpdateSecretBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      filters: v.nullable(v.array(SecretFilterBodySchema)),
      notes: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200))),
      scope: SecretScopeSchema,
      secretName: v.nullable(
        v.pipe(v.string(), v.regex(/^(?!CLOUDENV.*$)[a-zA-Z_][a-zA-Z0-9_]{0,199}$/)),
      ),
      value: v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536))),
    }),
  ),
  v.metadata({ ref: 'ScopedUpdateSecretBody' }),
)

export type ScopedUpdateSecretBody = v.InferOutput<typeof ScopedUpdateSecretBodySchema>

export const SystemConfigurationResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      comment: v.nullable(v.string()),
      key: v.nullable(v.string()),
      value: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'SystemConfigurationResponse' }),
)

export type SystemConfigurationResponse = v.InferOutput<typeof SystemConfigurationResponseSchema>

export const TelemetryDataSchema = v.pipe(
  v.partial(
    v.strictObject({
      level: v.nullable(v.string()),
      message: v.nullable(v.string()),
      optionalValues: v.nullable(v.record(v.string(), v.nullable(v.string()))),
      time: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'TelemetryData' }),
)

export type TelemetryData = v.InferOutput<typeof TelemetryDataSchema>

export const TenantInfoResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'TenantInfoResult' }),
)

export type TenantInfoResult = v.InferOutput<typeof TenantInfoResultSchema>

export const TunnelPortInfoResultSchema = v.pipe(
  v.partial(
    v.strictObject({ portVisibility: v.nullable(v.string()), tunnelToken: v.nullable(v.string()) }),
  ),
  v.metadata({ ref: 'TunnelPortInfoResult' }),
)

export type TunnelPortInfoResult = v.InferOutput<typeof TunnelPortInfoResultSchema>

export const UnderInvestigationResponseBodySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UnderInvestigationResponseBody' }),
)

export type UnderInvestigationResponseBody = v.InferOutput<
  typeof UnderInvestigationResponseBodySchema
>

export const UnfilteredCloudEnvironmentResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UnfilteredCloudEnvironmentResult' }),
)

export type UnfilteredCloudEnvironmentResult = v.InferOutput<
  typeof UnfilteredCloudEnvironmentResultSchema
>

export const UpdateCloudEnvironmentBodySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UpdateCloudEnvironmentBody' }),
)

export type UpdateCloudEnvironmentBody = v.InferOutput<typeof UpdateCloudEnvironmentBodySchema>

export const UpdatePoolGroupBodySchema = v.pipe(
  v.strictObject({
    displayName: v.string(),
    tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
  }),
  v.metadata({ ref: 'UpdatePoolGroupBody' }),
)

export type UpdatePoolGroupBody = v.InferOutput<typeof UpdatePoolGroupBodySchema>

export const UpdatePrebuildTemplateBodySchema = v.pipe(
  v.strictObject({ isSuccess: v.boolean() }),
  v.metadata({ ref: 'UpdatePrebuildTemplateBody' }),
)

export type UpdatePrebuildTemplateBody = v.InferOutput<typeof UpdatePrebuildTemplateBodySchema>

export const UpdatePrebuildTemplateVersionsBodySchema = v.pipe(
  v.strictObject({
    branchName: v.string(),
    devContainerPath: v.optional(v.nullable(v.string())),
    maxPrebuildTemplateVersions: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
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
  }),
  v.metadata({ ref: 'UpdatePrebuildTemplateVersionsBody' }),
)

export type UpdatePrebuildTemplateVersionsBody = v.InferOutput<
  typeof UpdatePrebuildTemplateVersionsBodySchema
>

export const UpdateSystemConfigurationBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      comment: v.nullable(v.string()),
      key: v.nullable(v.string()),
      value: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'UpdateSystemConfigurationBody' }),
)

export type UpdateSystemConfigurationBody = v.InferOutput<
  typeof UpdateSystemConfigurationBodySchema
>

export const UpdateUserSecretsRequestBodySchema = v.pipe(
  v.partial(v.strictObject({ secrets: v.nullable(v.array(SecretDataBodySchema)) })),
  v.metadata({ ref: 'UpdateUserSecretsRequestBody' }),
)

export type UpdateUserSecretsRequestBody = v.InferOutput<typeof UpdateUserSecretsRequestBodySchema>

export const VMConnectionTypeSchema = v.pipe(
  v.union([v.literal('0 (LiveShare)'), v.literal('1 (WVD)')]),
  v.metadata({ ref: 'VMConnectionType' }),
)

export type VMConnectionType = v.InferOutput<typeof VMConnectionTypeSchema>

export const VMConnectionInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      connectionType: VMConnectionTypeSchema,
      liveShareWorkspaceId: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'VMConnectionInfo' }),
)

export type VMConnectionInfo = v.InferOutput<typeof VMConnectionInfoSchema>

export const VMStatusSchema = v.pipe(
  v.union([
    v.literal('0 (Provisioning)'),
    v.literal('1 (Ready)'),
    v.literal('2 (Stopped)'),
    v.literal('3 (Deleted)'),
  ]),
  v.metadata({ ref: 'VMStatus' }),
)

export type VMStatus = v.InferOutput<typeof VMStatusSchema>

export const VMResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      connection: VMConnectionInfoSchema,
      provisioningStatus: ProvisioningStatusResultSchema,
      status: VMStatusSchema,
    }),
  ),
  v.metadata({ ref: 'VMResult' }),
)

export type VMResult = v.InferOutput<typeof VMResultSchema>

export const VmLogsUploadInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      containerName: v.nullable(v.string()),
      message: v.nullable(v.string()),
      pathInContainer: v.nullable(v.string()),
      storageUri: v.nullable(v.string()),
      vmResourceId: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'VmLogsUploadInfo' }),
)

export type VmLogsUploadInfo = v.InferOutput<typeof VmLogsUploadInfoSchema>

export const BearerSecurityScheme = {
  bearerFormat: 'JWT',
  description: 'JWT auth token for the user. Example: eyJ2...',
  scheme: 'bearer',
  type: 'http',
}
