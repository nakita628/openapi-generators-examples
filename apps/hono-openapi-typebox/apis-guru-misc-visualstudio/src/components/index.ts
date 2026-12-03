import { Type, type Static } from 'typebox'

export const PrivacyEnumSchema = Type.Union(
  [Type.Literal('0 (Private)'), Type.Literal('1 (Public)'), Type.Literal('2 (Org)')],
  { ref: 'PrivacyEnum' },
)

export type PrivacyEnum = Static<typeof PrivacyEnumSchema>

export const TunnelTypeSchema = Type.Union(
  [Type.Literal('0 (Basis)'), Type.Literal('1 (Liveshare)')],
  { ref: 'TunnelType' },
)

export type TunnelType = Static<typeof TunnelTypeSchema>

export const AddForwardedPortSettingsSchema = Type.Object(
  { privacy: Type.Optional(PrivacyEnumSchema), tunnelType: Type.Optional(TunnelTypeSchema) },
  { ref: 'AddForwardedPortSettings', additionalProperties: false },
)

export type AddForwardedPortSettings = Static<typeof AddForwardedPortSettingsSchema>

export const AgentResponseSchema = Type.Object(
  {
    assetUri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    family: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AgentResponse', additionalProperties: false },
)

export type AgentResponse = Static<typeof AgentResponseSchema>

export const AvailableSettingsResultSchema = Type.Object(
  { sku: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])) },
  { ref: 'AvailableSettingsResult', additionalProperties: false },
)

export type AvailableSettingsResult = Static<typeof AvailableSettingsResultSchema>

export const AzureLocationSchema = Type.Union(
  [
    Type.Literal('101 (EastAsia)'),
    Type.Literal('102 (SouthEastAsia)'),
    Type.Literal('201 (AustraliaCentral)'),
    Type.Literal('202 (AustraliaCentral2)'),
    Type.Literal('203 (AustraliaEast)'),
    Type.Literal('205 (AustraliaSouthEast)'),
    Type.Literal('301 (BrazilSouth)'),
    Type.Literal('401 (CanadaCentral)'),
    Type.Literal('402 (CanadaEast)'),
    Type.Literal('501 (NorthEurope)'),
    Type.Literal('502 (WestEurope)'),
    Type.Literal('601 (FranceCentral)'),
    Type.Literal('602 (FranceSouth)'),
    Type.Literal('701 (CentralIndia)'),
    Type.Literal('702 (SouthIndia)'),
    Type.Literal('703 (WestIndia)'),
    Type.Literal('801 (JapanEast)'),
    Type.Literal('802 (JapanWest)'),
    Type.Literal('901 (KoreaCentral)'),
    Type.Literal('902 (KoreaSouth)'),
    Type.Literal('1001 (SouthAfricaNorth)'),
    Type.Literal('1002 (SouthAfricaWest)'),
    Type.Literal('1201 (UaeCentral)'),
    Type.Literal('1202 (UaeNorth)'),
    Type.Literal('1401 (UkSouth)'),
    Type.Literal('1402 (UkWest)'),
    Type.Literal('1501 (CentralUs)'),
    Type.Literal('1502 (EastUs)'),
    Type.Literal('1503 (EastUs2)'),
    Type.Literal('1504 (NorthCentralUs)'),
    Type.Literal('1505 (SouthCentralUs)'),
    Type.Literal('1506 (WestCentralUs)'),
    Type.Literal('1507 (WestUs)'),
    Type.Literal('1508 (WestUs2)'),
    Type.Literal('1509 (WestUs3)'),
    Type.Literal('1601 (CentralUsEuap)'),
    Type.Literal('1602 (EastUs2Euap)'),
    Type.Literal('1701 (SwitzerlandNorth)'),
    Type.Literal('1702 (SwitzerlandWest)'),
    Type.Literal('1801 (GermanyNorth)'),
    Type.Literal('1802 (GermanyWestCentral)'),
    Type.Literal('1901 (NorwayWest)'),
    Type.Literal('1902 (NorwayEast)'),
  ],
  { ref: 'AzureLocation' },
)

export type AzureLocation = Static<typeof AzureLocationSchema>

export const VsoPlanInfoSchema = Type.Object(
  {
    location: Type.Optional(AzureLocationSchema),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    providerNamespace: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceId: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    subscription: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'VsoPlanInfo', additionalProperties: false },
)

export type VsoPlanInfo = Static<typeof VsoPlanInfoSchema>

export const CloudEnvironmentStateSchema = Type.Union(
  [
    Type.Literal('0 (None)'),
    Type.Literal('1 (Created)'),
    Type.Literal('2 (Queued)'),
    Type.Literal('3 (Provisioning)'),
    Type.Literal('4 (Available)'),
    Type.Literal('5 (Awaiting)'),
    Type.Literal('6 (Unavailable)'),
    Type.Literal('7 (Deleted)'),
    Type.Literal('8 (Moved)'),
    Type.Literal('9 (Shutdown)'),
    Type.Literal('10 (Archived)'),
    Type.Literal('11 (Starting)'),
    Type.Literal('12 (ShuttingDown)'),
    Type.Literal('13 (Failed)'),
    Type.Literal('14 (Exporting)'),
    Type.Literal('15 (Updating)'),
    Type.Literal('16 (Rebuilding)'),
  ],
  { ref: 'CloudEnvironmentState' },
)

export type CloudEnvironmentState = Static<typeof CloudEnvironmentStateSchema>

export const ComputeUsageDetailSchema = Type.Object(
  {
    sku: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    usage: Type.Optional(Type.Number()),
  },
  { ref: 'ComputeUsageDetail', additionalProperties: false },
)

export type ComputeUsageDetail = Static<typeof ComputeUsageDetailSchema>

export const StorageUsageDetailSchema = Type.Object(
  {
    size: Type.Optional(Type.Integer()),
    sizeInKB: Type.Optional(Type.Integer()),
    sku: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    usage: Type.Optional(Type.Number()),
  },
  { ref: 'StorageUsageDetail', additionalProperties: false },
)

export type StorageUsageDetail = Static<typeof StorageUsageDetailSchema>

export const ResourceUsageDetailSchema = Type.Object(
  {
    compute: Type.Optional(Type.Union([Type.Array(ComputeUsageDetailSchema), Type.Null()])),
    storage: Type.Optional(Type.Union([Type.Array(StorageUsageDetailSchema), Type.Null()])),
  },
  { ref: 'ResourceUsageDetail', additionalProperties: false },
)

export type ResourceUsageDetail = Static<typeof ResourceUsageDetailSchema>

export const SkuSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tier: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Sku', additionalProperties: false },
)

export type Sku = Static<typeof SkuSchema>

export const EnvironmentUsageSchema = Type.Object(
  {
    endState: Type.Optional(CloudEnvironmentStateSchema),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceUsage: Type.Optional(ResourceUsageDetailSchema),
    sku: Type.Optional(SkuSchema),
  },
  { ref: 'EnvironmentUsage', additionalProperties: false },
)

export type EnvironmentUsage = Static<typeof EnvironmentUsageSchema>

export const BillSummarySchema = Type.Object(
  {
    billGenerationTime: Type.Optional(Type.String({ format: 'date-time' })),
    environmentId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    location: Type.Optional(AzureLocationSchema),
    partitionKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    periodEnd: Type.Optional(Type.String({ format: 'date-time' })),
    periodStart: Type.Optional(Type.String({ format: 'date-time' })),
    plan: Type.Optional(VsoPlanInfoSchema),
    usage: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Number(), { deprecated: true }), Type.Null()]),
    ),
    usageDetail: Type.Optional(Type.Union([Type.Array(EnvironmentUsageSchema), Type.Null()])),
  },
  { ref: 'BillSummary', additionalProperties: false },
)

export type BillSummary = Static<typeof BillSummarySchema>

export const BillableOwnerTypeSchema = Type.Union(
  [Type.Literal('0 (User)'), Type.Literal('1 (Organization)')],
  { ref: 'BillableOwnerType' },
)

export type BillableOwnerType = Static<typeof BillableOwnerTypeSchema>

export const BillableOwnerBodySchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    login: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(BillableOwnerTypeSchema),
  },
  { ref: 'BillableOwnerBody', additionalProperties: false },
)

export type BillableOwnerBody = Static<typeof BillableOwnerBodySchema>

export const BillingPropertiesSchema = Type.Object(
  {
    billingType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    channelType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    paymentType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tier: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    workloadType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'BillingProperties', additionalProperties: false },
)

export type BillingProperties = Static<typeof BillingPropertiesSchema>

export const ChangeResourceDeletionRequestBodySchema = Type.Object(
  {
    comment: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    enabled: Type.Optional(Type.Boolean()),
    poolCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    poolType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    region: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ChangeResourceDeletionRequestBody', additionalProperties: false },
)

export type ChangeResourceDeletionRequestBody = Static<
  typeof ChangeResourceDeletionRequestBodySchema
>

export const UserIdentitySchema = Type.Object(
  { userPrincipalName: Type.String() },
  { ref: 'UserIdentity', additionalProperties: false },
)

export type UserIdentity = Static<typeof UserIdentitySchema>

export const ClaimVMBodySchema = Type.Object(
  { user: UserIdentitySchema },
  { ref: 'ClaimVMBody', additionalProperties: false },
)

export type ClaimVMBody = Static<typeof ClaimVMBodySchema>

export const ClientUsageDataSchema = Type.Object(
  {
    activeMinutes: Type.Optional(Type.Integer()),
    lastActivity: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'ClientUsageData', additionalProperties: false },
)

export type ClientUsageData = Static<typeof ClientUsageDataSchema>

export const ClientUsageSessionSchema = Type.Object(
  {
    sessionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    usageData: Type.Optional(
      Type.Union([Type.Record(Type.String(), ClientUsageDataSchema), Type.Null()]),
    ),
  },
  { ref: 'ClientUsageSession', additionalProperties: false },
)

export type ClientUsageSession = Static<typeof ClientUsageSessionSchema>

export const CloudEnvironmentFolderBodySchema = Type.Object(
  { recentFolderPaths: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])) },
  { ref: 'CloudEnvironmentFolderBody', additionalProperties: false },
)

export type CloudEnvironmentFolderBody = Static<typeof CloudEnvironmentFolderBodySchema>

export const TunnelPropertiesSchema = Type.Object(
  {
    clusterId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    connectAccessToken: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    domain: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    managePortsAccessToken: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    serviceUri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tunnelId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tunnelName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TunnelProperties', additionalProperties: false },
)

export type TunnelProperties = Static<typeof TunnelPropertiesSchema>

export const ConnectionInfoBodySchema = Type.Object(
  {
    connectionServiceUri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    connectionSessionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    connectionSessionPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hostPublicKeys: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    relayEndpoint: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    relaySasToken: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sessionToken: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tunnelProperties: Type.Optional(TunnelPropertiesSchema),
  },
  { ref: 'ConnectionInfoBody', additionalProperties: false },
)

export type ConnectionInfoBody = Static<typeof ConnectionInfoBodySchema>

export const ContainerInfoBodySchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    schemaVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ContainerInfoBody', additionalProperties: false },
)

export type ContainerInfoBody = Static<typeof ContainerInfoBodySchema>

export const FailoverDetailsSchema = Type.Object(
  {
    failoverEnabled: Type.Optional(Type.Boolean()),
    failoverRegion: Type.Optional(AzureLocationSchema),
  },
  { ref: 'FailoverDetails', additionalProperties: false },
)

export type FailoverDetails = Static<typeof FailoverDetailsSchema>

export const GitStatusSchema = Type.Object(
  {
    ahead: Type.Optional(Type.Integer()),
    behind: Type.Optional(Type.Integer()),
    branch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    commit: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hasUncommittedChanges: Type.Optional(Type.Boolean()),
    hasUnpushedChanges: Type.Optional(Type.Boolean()),
    noGitRepo: Type.Optional(Type.Boolean()),
  },
  { ref: 'GitStatus', additionalProperties: false },
)

export type GitStatus = Static<typeof GitStatusSchema>

export const ConsumerTypeSchema = Type.Union(
  [
    Type.Literal('0 (None)'),
    Type.Literal('1 (System)'),
    Type.Literal('2 (Trusted)'),
    Type.Literal('4 (Neutral)'),
    Type.Literal('8 (Untrusted)'),
    Type.Literal('9 (Test)'),
  ],
  { ref: 'ConsumerType' },
)

export type ConsumerType = Static<typeof ConsumerTypeSchema>

export const RuntimeConstraintsBodySchema = Type.Object(
  {
    allowedPortPrivacySettings: Type.Optional(
      Type.Union([Type.Array(PrivacyEnumSchema), Type.Null()]),
    ),
    imageAllowList: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'RuntimeConstraintsBody', additionalProperties: false },
)

export type RuntimeConstraintsBody = Static<typeof RuntimeConstraintsBodySchema>

export const GitConfigOptionsBodySchema = Type.Object(
  {
    userEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    userName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'GitConfigOptionsBody', additionalProperties: false },
)

export type GitConfigOptionsBody = Static<typeof GitConfigOptionsBodySchema>

export const RepositoryInfoBodySchema = Type.Object(
  {
    branchName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    commitId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    createType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    diskUsage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    owner: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    prebuildHash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    repoId: Type.Optional(Type.Integer()),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'RepositoryInfoBody', additionalProperties: false },
)

export type RepositoryInfoBody = Static<typeof RepositoryInfoBodySchema>

export const SeedInfoBodySchema = Type.Object(
  {
    cloneUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    gitConfig: Type.Optional(GitConfigOptionsBodySchema),
    recurseClone: Type.Optional(Type.Boolean()),
    repository: Type.Optional(RepositoryInfoBodySchema),
    seedMoniker: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seedType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SeedInfoBody', additionalProperties: false },
)

export type SeedInfoBody = Static<typeof SeedInfoBodySchema>

export const SubscriptionDataSchema = Type.Object(
  {
    computeQuota: Type.Optional(Type.Integer()),
    computeUsage: Type.Optional(Type.Integer()),
    subscriptionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    subscriptionState: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SubscriptionData', additionalProperties: false },
)

export type SubscriptionData = Static<typeof SubscriptionDataSchema>

export const CloudEnvironmentResultSchema = Type.Object(
  {
    accessToken: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    active: Type.Optional(Type.String({ format: 'date-time' })),
    autoShutdownDelayMinutes: Type.Optional(Type.Integer()),
    billableOwnerType: Type.Optional(BillableOwnerTypeSchema),
    clientUsage: Type.Optional(ClientUsageSessionSchema),
    connection: Type.Optional(ConnectionInfoBodySchema),
    container: Type.Optional(ContainerInfoBodySchema),
    containerImage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    createFromPrebuild: Type.Optional(Type.Boolean()),
    created: Type.Optional(Type.String({ format: 'date-time' })),
    displayStorageUtilizationInKb: Type.Optional(Type.Boolean()),
    exportedBlobUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    failoverDetails: Type.Optional(FailoverDetailsSchema),
    features: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
        Type.Null(),
      ]),
    ),
    friendlyName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    gitStatus: Type.Optional(GitStatusSchema),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastStateUpdateReason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastUsed: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    location: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    organizationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ownerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    planId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    platform: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    portForwardingConnection: Type.Optional(ConnectionInfoBodySchema),
    prebuildType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    recentFolders: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    resourceTier: Type.Optional(ConsumerTypeSchema),
    runtimeConstraints: Type.Optional(RuntimeConstraintsBodySchema),
    seed: Type.Optional(SeedInfoBodySchema),
    skuDisplayName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    skuName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    storageUtilizationInKb: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    subscriptionData: Type.Optional(SubscriptionDataSchema),
    templateStatus: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    updated: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'CloudEnvironmentResult', additionalProperties: false },
)

export type CloudEnvironmentResult = Static<typeof CloudEnvironmentResultSchema>

export const CollectedDataSchema = Type.Object(
  {
    environmentId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    parentActivityId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timestamp: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'CollectedData', additionalProperties: false },
)

export type CollectedData = Static<typeof CollectedDataSchema>

export const ContainerInfoSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    imageName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    schemaVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ContainerInfo', additionalProperties: false },
)

export type ContainerInfo = Static<typeof ContainerInfoSchema>

export const ExperimentalFeaturesBodySchema = Type.Object(
  {
    enableDynamicHttpsDetection: Type.Optional(Type.Boolean()),
    queueResourceAllocation: Type.Optional(Type.Boolean()),
    usePrebuildFastPathIfAvailable: Type.Optional(Type.Boolean()),
    usePrebuiltImages: Type.Optional(Type.Boolean()),
    useStorageV2: Type.Optional(Type.Boolean()),
  },
  { ref: 'ExperimentalFeaturesBody', additionalProperties: false },
)

export type ExperimentalFeaturesBody = Static<typeof ExperimentalFeaturesBodySchema>

export const IdentityBodySchema = Type.Object(
  {
    displayName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    userName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'IdentityBody', additionalProperties: false },
)

export type IdentityBody = Static<typeof IdentityBodySchema>

export const NetmonCorrelationDataBodySchema = Type.Object(
  {
    billableOwnerCreatedAt: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    billableOwnerDatabaseId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    billableOwnerGlobalRelayId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    billableOwnerPlan: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ownerCreatedAt: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ownerDatabaseId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ownerGlobalRelayId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ownerPlan: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    repositoryCreatedAt: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    repositoryDatabaseId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    repositoryGlobalRelayId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    repositoryPrivate: Type.Optional(Type.Boolean()),
  },
  { ref: 'NetmonCorrelationDataBody', additionalProperties: false },
)

export type NetmonCorrelationDataBody = Static<typeof NetmonCorrelationDataBodySchema>

export const PersonalizationInfoBodySchema = Type.Object(
  {
    dotfilesInstallCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    dotfilesRepository: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    dotfilesTargetPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PersonalizationInfoBody', additionalProperties: false },
)

export type PersonalizationInfoBody = Static<typeof PersonalizationInfoBodySchema>

export const SecretTypeSchema = Type.Union(
  [Type.Literal('1 (EnvironmentVariable)'), Type.Literal('2 (ContainerRegistry)')],
  { ref: 'SecretType' },
)

export type SecretType = Static<typeof SecretTypeSchema>

export const SecretDataBodySchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(SecretTypeSchema),
    value: Type.Optional(
      Type.Union([Type.String({ minLength: 1, maxLength: 65536 }), Type.Null()]),
    ),
  },
  { ref: 'SecretDataBody', additionalProperties: false },
)

export type SecretDataBody = Static<typeof SecretDataBodySchema>

export const CreateCloudEnvironmentBodySchema = Type.Object(
  {
    analyticsTrackingId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    autoShutdownDelayMinutes: Type.Optional(Type.Integer()),
    billableOwner: Type.Optional(BillableOwnerBodySchema),
    connection: Type.Optional(ConnectionInfoBodySchema),
    containerImage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    createAsPrebuild: Type.Optional(Type.Boolean()),
    devContainerJson: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    devContainerPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    experimentalFeatures: Type.Optional(ExperimentalFeaturesBodySchema),
    features: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
        Type.Null(),
      ]),
    ),
    friendlyName: Type.String(),
    gitHubApiUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    gitHubAppUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    gitHubPfsAuthEndpoint: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    githubEnvironmentEndpoint: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hasDevcontainerJson: Type.Optional(Type.Boolean()),
    identity: Type.Optional(IdentityBodySchema),
    label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    location: Type.Optional(Type.Union([Type.String({ deprecated: true }), Type.Null()])),
    netmonCorrelationData: Type.Optional(NetmonCorrelationDataBodySchema),
    personalization: Type.Optional(PersonalizationInfoBodySchema),
    planId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    platform: Type.Optional(Type.Union([Type.String({ deprecated: true }), Type.Null()])),
    runtimeConstraints: Type.Optional(RuntimeConstraintsBodySchema),
    secrets: Type.Optional(Type.Union([Type.Array(SecretDataBodySchema), Type.Null()])),
    seed: Type.Optional(SeedInfoBodySchema),
    skuName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    testAccount: Type.Optional(Type.Boolean()),
    type: Type.String(),
    userTier: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    workingDirectory: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'CreateCloudEnvironmentBody', additionalProperties: false },
)

export type CreateCloudEnvironmentBody = Static<typeof CreateCloudEnvironmentBodySchema>

export const PrebuildEnvironmentOptionsSchema = Type.Object(
  { correlationId: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'PrebuildEnvironmentOptions', additionalProperties: false },
)

export type PrebuildEnvironmentOptions = Static<typeof PrebuildEnvironmentOptionsSchema>

export const CreateEnvironmentPoolResourceBodySchema = Type.Object(
  {
    environmentOptions: Type.Optional(PrebuildEnvironmentOptionsSchema),
    secrets: Type.Optional(Type.Union([Type.Array(SecretDataBodySchema), Type.Null()])),
  },
  { ref: 'CreateEnvironmentPoolResourceBody', additionalProperties: false },
)

export type CreateEnvironmentPoolResourceBody = Static<
  typeof CreateEnvironmentPoolResourceBodySchema
>

export const CreateEnvironmentStateChangeBodySchema = Type.Object(
  {
    newValue: Type.Optional(CloudEnvironmentStateSchema),
    oldValue: Type.Optional(CloudEnvironmentStateSchema),
    time: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  { ref: 'CreateEnvironmentStateChangeBody', additionalProperties: false },
)

export type CreateEnvironmentStateChangeBody = Static<typeof CreateEnvironmentStateChangeBodySchema>

export const DomainUserCredentialsSchema = Type.Object(
  {
    domain: Type.String(),
    organizationalUnit: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    passwordSecretIdentifier: Type.String(),
    userName: Type.String(),
  },
  { ref: 'DomainUserCredentials', additionalProperties: false },
)

export type DomainUserCredentials = Static<typeof DomainUserCredentialsSchema>

export const HotPoolSettingsSchema = Type.Object(
  { size: Type.Optional(Type.Integer()) },
  { ref: 'HotPoolSettings', additionalProperties: false },
)

export type HotPoolSettings = Static<typeof HotPoolSettingsSchema>

export const VMDiskTypeSchema = Type.Union(
  [
    Type.Literal('0 (StandardHDD)'),
    Type.Literal('1 (StandardSSD)'),
    Type.Literal('2 (PremiumSSD)'),
  ],
  { ref: 'VMDiskType' },
)

export type VMDiskType = Static<typeof VMDiskTypeSchema>

export const VMSpecsSchema = Type.Object(
  {
    diskType: VMDiskTypeSchema,
    imageResourceId: Type.String(),
    size: Type.String(),
    subnetResourceId: Type.String(),
  },
  { ref: 'VMSpecs', additionalProperties: false },
)

export type VMSpecs = Static<typeof VMSpecsSchema>

export const CreateOrUpdatePoolBodySchema = Type.Object(
  {
    domainUserCredentials: Type.Optional(DomainUserCredentialsSchema),
    hotPoolSettings: Type.Optional(HotPoolSettingsSchema),
    poolGroupName: Type.String(),
    tags: Type.Optional(Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()])),
    userGroupName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    vmSpecs: VMSpecsSchema,
  },
  { ref: 'CreateOrUpdatePoolBody', additionalProperties: false },
)

export type CreateOrUpdatePoolBody = Static<typeof CreateOrUpdatePoolBodySchema>

export const CreatePoolGroupBodySchema = Type.Object(
  {
    displayName: Type.String(),
    region: AzureLocationSchema,
    tags: Type.Optional(Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()])),
  },
  { ref: 'CreatePoolGroupBody', additionalProperties: false },
)

export type CreatePoolGroupBody = Static<typeof CreatePoolGroupBodySchema>

export const StorageTypeSchema = Type.Union([Type.Literal('0 (V1)'), Type.Literal('1 (V2)')], {
  ref: 'StorageType',
})

export type StorageType = Static<typeof StorageTypeSchema>

export const PrebuildTemplateInfoSchema = Type.Object(
  {
    container: Type.Optional(ContainerInfoSchema),
    prebuildConfigurationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    templateSizeInGB: Type.Optional(Type.Number()),
    totalTimeSavingsInSeconds: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    workFlowRunId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PrebuildTemplateInfo', additionalProperties: false },
)

export type PrebuildTemplateInfo = Static<typeof PrebuildTemplateInfoSchema>

export const CreatePrebuildTemplateBodySchema = Type.Object(
  {
    devContainerPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    experimentalFeatures: Type.Optional(ExperimentalFeaturesBodySchema),
    features: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
        Type.Null(),
      ]),
    ),
    friendlyName: Type.String(),
    planId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seed: Type.Optional(SeedInfoBodySchema),
    storageType: Type.Optional(StorageTypeSchema),
    templateInfo: Type.Optional(PrebuildTemplateInfoSchema),
  },
  { ref: 'CreatePrebuildTemplateBody', additionalProperties: false },
)

export type CreatePrebuildTemplateBody = Static<typeof CreatePrebuildTemplateBodySchema>

export const CreateTemplateResultSchema = Type.Object(
  {
    properties: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
        Type.Null(),
      ]),
    ),
    sasUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    templateId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'CreateTemplateResult', additionalProperties: false },
)

export type CreateTemplateResult = Static<typeof CreateTemplateResultSchema>

export const DelegateIdentitySchema = Type.Object(
  {
    displayName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'DelegateIdentity', additionalProperties: false },
)

export type DelegateIdentity = Static<typeof DelegateIdentitySchema>

export const DeletePrebuildTemplatesBodySchema = Type.Object(
  {
    branchName: Type.String(),
    devContainerPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    prebuildConfigurationId: Type.Optional(Type.Integer()),
    repoId: Type.Integer(),
  },
  { ref: 'DeletePrebuildTemplatesBody', additionalProperties: false },
)

export type DeletePrebuildTemplatesBody = Static<typeof DeletePrebuildTemplatesBodySchema>

export const EnvironmentBillingInfoSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sku: Type.Optional(SkuSchema),
    userId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'EnvironmentBillingInfo', additionalProperties: false },
)

export type EnvironmentBillingInfo = Static<typeof EnvironmentBillingInfoSchema>

export const EnvironmentRegistrationCallbackPayloadBodySchema = Type.Object(
  {
    sessionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sessionPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'EnvironmentRegistrationCallbackPayloadBody', additionalProperties: false },
)

export type EnvironmentRegistrationCallbackPayloadBody = Static<
  typeof EnvironmentRegistrationCallbackPayloadBodySchema
>

export const EnvironmentRegistrationCallbackBodySchema = Type.Object(
  { payload: Type.Optional(EnvironmentRegistrationCallbackPayloadBodySchema), type: Type.String() },
  { ref: 'EnvironmentRegistrationCallbackBody', additionalProperties: false },
)

export type EnvironmentRegistrationCallbackBody = Static<
  typeof EnvironmentRegistrationCallbackBodySchema
>

export const EnvironmentStateChangeSchema = Type.Object(
  {
    environment: Type.Optional(EnvironmentBillingInfoSchema),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    newValue: Type.Optional(CloudEnvironmentStateSchema),
    oldValue: Type.Optional(CloudEnvironmentStateSchema),
    partitionKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    time: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'EnvironmentStateChange', additionalProperties: false },
)

export type EnvironmentStateChange = Static<typeof EnvironmentStateChangeSchema>

export const HeartBeatBodySchema = Type.Object(
  {
    agentVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    collectedDataList: Type.Optional(Type.Union([Type.Array(CollectedDataSchema), Type.Null()])),
    environmentId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    resourceId: Type.Optional(Type.String({ format: 'uuid' })),
    timeStamp: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'HeartBeatBody', additionalProperties: false },
)

export type HeartBeatBody = Static<typeof HeartBeatBodySchema>

export const IssueDelegatePlanAccessTokenBodySchema = Type.Object(
  {
    environmentIds: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    expiration: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    identity: Type.Optional(DelegateIdentitySchema),
    portNumbers: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    scope: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'IssueDelegatePlanAccessTokenBody', additionalProperties: false },
)

export type IssueDelegatePlanAccessTokenBody = Static<typeof IssueDelegatePlanAccessTokenBodySchema>

export const SkuInfoResultSchema = Type.Object(
  {
    availableSettings: Type.Optional(AvailableSettingsResultSchema),
    displayName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    os: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SkuInfoResult', additionalProperties: false },
)

export type SkuInfoResult = Static<typeof SkuInfoResultSchema>

export const LocationInfoResultSchema = Type.Object(
  { skus: Type.Optional(Type.Union([Type.Array(SkuInfoResultSchema), Type.Null()])) },
  { ref: 'LocationInfoResult', additionalProperties: false },
)

export type LocationInfoResult = Static<typeof LocationInfoResultSchema>

export const LocationsResultSchema = Type.Object(
  {
    available: Type.Optional(Type.Union([Type.Array(AzureLocationSchema), Type.Null()])),
    current: Type.Optional(AzureLocationSchema),
    hostnames: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'LocationsResult', additionalProperties: false },
)

export type LocationsResult = Static<typeof LocationsResultSchema>

export const MessageCodesSchema = Type.Union(
  [
    Type.Literal('0 (Unknown)'),
    Type.Literal('1 (ExceededQuota)'),
    Type.Literal('2 (EnvironmentNameAlreadyExists)'),
    Type.Literal('3 (EnvironmentDoesNotExist)'),
    Type.Literal('4 (ShutdownStaticEnvironment)'),
    Type.Literal('5 (StartStaticEnvironment)'),
    Type.Literal('6 (EnvironmentNotAvailable)'),
    Type.Literal('7 (EnvironmentNotShutdown)'),
    Type.Literal('8 (UnableToAllocateResources)'),
    Type.Literal('9 (UnableToAllocateResourcesWhileStarting)'),
    Type.Literal('10 (RequestedAutoShutdownDelayMinutesIsInvalid)'),
    Type.Literal('11 (UnableToUpdateSku)'),
    Type.Literal('12 (RequestedSkuIsInvalid)'),
    Type.Literal('13 (HeartbeatUnhealthy)'),
    Type.Literal('14 (StartEnvironmentGenericError)'),
    Type.Literal('15 (RestoringFromArchive)'),
    Type.Literal('16 (FilePathIsInvalid)'),
    Type.Literal('17 (TooManyRecentFolders)'),
    Type.Literal('18 (SubscriptionIsBanned)'),
    Type.Literal('19 (EnvironmentArchived)'),
    Type.Literal('20 (SubscriptionStateIsNotRegistered)'),
    Type.Literal('21 (FeatureDisabled)'),
    Type.Literal('22 (SubscriptionCannotPerformAction)'),
    Type.Literal('23 (InvalidLocationChange)'),
    Type.Literal('24 (PlanDoesNotExist)'),
    Type.Literal('25 (UnableToResolveEnvironmentNameConflict)'),
    Type.Literal('26 (ExceededSecretsQuota)'),
    Type.Literal('27 (InvalidPlanTenant)'),
    Type.Literal('28 (ExportStaticEnvironment)'),
    Type.Literal('29 (ExportEnvironmentGenericError)'),
    Type.Literal('30 (ExceededOrgDevContainerMaxLength)'),
    Type.Literal('31 (ActionNotAllowedInThisState)'),
    Type.Literal('32 (ExportRunningEnvironmentError)'),
    Type.Literal('34 (EnvironmentCreationIsNotAllowed)'),
    Type.Literal('35 (GitHubProxyError)'),
    Type.Literal('36 (PrebuildTemplateDeletionIsNotAllowed)'),
    Type.Literal('37 (TierCapacityIsUnavailable)'),
  ],
  { ref: 'MessageCodes' },
)

export type MessageCodes = Static<typeof MessageCodesSchema>

export const NetworkSettingsResourcePropertiesSchema = Type.Object(
  { subnetId: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'NetworkSettingsResourceProperties', additionalProperties: false },
)

export type NetworkSettingsResourceProperties = Static<
  typeof NetworkSettingsResourcePropertiesSchema
>

export const NetworkSettingsResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    location: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    properties: Type.Optional(NetworkSettingsResourcePropertiesSchema),
    provisioningState: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tags: Type.Optional(Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()])),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'NetworkSettingsResource', additionalProperties: false },
)

export type NetworkSettingsResource = Static<typeof NetworkSettingsResourceSchema>

export const NetworkSettingsResourceListSchema = Type.Object(
  { value: Type.Optional(Type.Union([Type.Array(NetworkSettingsResourceSchema), Type.Null()])) },
  { ref: 'NetworkSettingsResourceList', additionalProperties: false },
)

export type NetworkSettingsResourceList = Static<typeof NetworkSettingsResourceListSchema>

export const NotificationDataBodySchema = Type.Object(
  {
    details: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    displayMode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    modal: Type.Optional(Type.Boolean()),
  },
  { ref: 'NotificationDataBody', additionalProperties: false },
)

export type NotificationDataBody = Static<typeof NotificationDataBodySchema>

export const PlanResourceIdentitySchema = Type.Object(
  {
    principalId: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    tenantId: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PlanResourceIdentity', additionalProperties: false },
)

export type PlanResourceIdentity = Static<typeof PlanResourceIdentitySchema>

export const PlanResourceKeyVaultPropertiesSchema = Type.Object(
  {
    keyName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    keyVaultUri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    keyVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PlanResourceKeyVaultProperties', additionalProperties: false },
)

export type PlanResourceKeyVaultProperties = Static<typeof PlanResourceKeyVaultPropertiesSchema>

export const PlanResourceEncryptionPropertiesSchema = Type.Object(
  {
    keySource: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    keyVaultProperties: Type.Optional(PlanResourceKeyVaultPropertiesSchema),
  },
  { ref: 'PlanResourceEncryptionProperties', additionalProperties: false },
)

export type PlanResourceEncryptionProperties = Static<typeof PlanResourceEncryptionPropertiesSchema>

export const VnetPropertiesSchema = Type.Object(
  { subnetId: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'VnetProperties', additionalProperties: false },
)

export type VnetProperties = Static<typeof VnetPropertiesSchema>

export const PlanResourcePropertiesSchema = Type.Object(
  {
    defaultCodespaceSku: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    defaultEnvironmentSku: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    encryption: Type.Optional(PlanResourceEncryptionPropertiesSchema),
    userId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    vnetProperties: Type.Optional(VnetPropertiesSchema),
  },
  { ref: 'PlanResourceProperties', additionalProperties: false },
)

export type PlanResourceProperties = Static<typeof PlanResourcePropertiesSchema>

export const PlanResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    identity: Type.Optional(PlanResourceIdentitySchema),
    location: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    properties: Type.Optional(PlanResourcePropertiesSchema),
    provisioningState: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tags: Type.Optional(Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()])),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PlanResource', additionalProperties: false },
)

export type PlanResource = Static<typeof PlanResourceSchema>

export const PlanResourceHeadersSchema = Type.Object(
  {
    clientTenantId: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    homeTenantId: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    identityPrincipalId: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    identityUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PlanResourceHeaders', additionalProperties: false },
)

export type PlanResourceHeaders = Static<typeof PlanResourceHeadersSchema>

export const PlanResourceListSchema = Type.Object(
  { value: Type.Optional(Type.Union([Type.Array(PlanResourceSchema), Type.Null()])) },
  { ref: 'PlanResourceList', additionalProperties: false },
)

export type PlanResourceList = Static<typeof PlanResourceListSchema>

export const PlanResourceUpdateBodySchema = Type.Object(
  {
    identity: Type.Optional(PlanResourceIdentitySchema),
    properties: Type.Optional(PlanResourcePropertiesSchema),
  },
  { ref: 'PlanResourceUpdateBody', additionalProperties: false },
)

export type PlanResourceUpdateBody = Static<typeof PlanResourceUpdateBodySchema>

export const PrebuildModeSchema = Type.Union(
  [
    Type.Literal('0 (None)'),
    Type.Literal('1 (Blob)'),
    Type.Literal('2 (CodespacePool)'),
    Type.Literal('3 (StoragePool)'),
    Type.Literal('4 (CodespaceAndStoragePool)'),
  ],
  { ref: 'PrebuildMode' },
)

export type PrebuildMode = Static<typeof PrebuildModeSchema>

export const PoolSchema = Type.Object(
  {
    poolType: Type.Optional(PrebuildModeSchema),
    skuName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    targetCount: Type.Optional(Type.Integer()),
  },
  { ref: 'Pool', additionalProperties: false },
)

export type Pool = Static<typeof PoolSchema>

export const PoolConfigRequestBodySchema = Type.Object(
  {
    comment: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    maxTargetCount: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    minTargetCount: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    poolCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    poolType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    region: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    targetCount: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PoolConfigRequestBody', additionalProperties: false },
)

export type PoolConfigRequestBody = Static<typeof PoolConfigRequestBodySchema>

export const ResourceSubtypeSchema = Type.Union(
  [
    Type.Literal('0 (Default)'),
    Type.Literal('2 (ShrunkBlob)'),
    Type.Literal('3 (FullBlob)'),
    Type.Literal('4 (UserParametersBlob)'),
    Type.Literal('5 (PrebuildHash)'),
    Type.Literal('6 (VnetInjected)'),
  ],
  { ref: 'ResourceSubtype' },
)

export type ResourceSubtype = Static<typeof ResourceSubtypeSchema>

export const ResourceTypeSchema = Type.Union(
  [
    Type.Literal('1 (ComputeVM)'),
    Type.Literal('2 (StorageFileShare)'),
    Type.Literal('3 (StorageArchive)'),
    Type.Literal('4 (KeyVault)'),
    Type.Literal('5 (OSDisk)'),
    Type.Literal('6 (NetworkInterface)'),
    Type.Literal('7 (InputQueue)'),
    Type.Literal('8 (Snapshot)'),
    Type.Literal('9 (PoolQueue)'),
    Type.Literal('10 (VirtualNetwork)'),
    Type.Literal('11 (NetworkSecurityGroup)'),
    Type.Literal('12 (LiveShareWorkspace)'),
    Type.Literal('13 (BasisTunnel)'),
    Type.Literal('14 (StorageBlockBlob)'),
    Type.Literal('15 (DataDisk)'),
    Type.Literal('16 (PortForwardingWorkspace)'),
  ],
  { ref: 'ResourceType' },
)

export type ResourceType = Static<typeof ResourceTypeSchema>

export const PoolDefinitionInputSchema = Type.Object(
  {
    dimensions: Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
    isEnabled: Type.Boolean(),
    location: AzureLocationSchema,
    logicalSkus: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    subtype: ResourceSubtypeSchema,
    targetCount: Type.Integer(),
    type: ResourceTypeSchema,
  },
  { ref: 'PoolDefinitionInput', additionalProperties: false },
)

export type PoolDefinitionInput = Static<typeof PoolDefinitionInputSchema>

export const PoolGroupResultSchema = Type.Object(
  {
    displayName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    region: Type.Optional(AzureLocationSchema),
    tags: Type.Optional(Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()])),
  },
  { ref: 'PoolGroupResult', additionalProperties: false },
)

export type PoolGroupResult = Static<typeof PoolGroupResultSchema>

export const ProvisioningStatusResultSchema = Type.Object(
  {
    completedSteps: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    currentStepDescription: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isReady: Type.Optional(Type.Boolean()),
    operationStartedTimeUtc: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    totalSteps: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'ProvisioningStatusResult', additionalProperties: false },
)

export type ProvisioningStatusResult = Static<typeof ProvisioningStatusResultSchema>

export const PoolResultSchema = Type.Object(
  {
    domainUserCredentials: Type.Optional(DomainUserCredentialsSchema),
    hotPoolSettings: Type.Optional(HotPoolSettingsSchema),
    poolGroupName: Type.String(),
    provisioningStatus: Type.Optional(ProvisioningStatusResultSchema),
    tags: Type.Optional(Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()])),
    userGroupName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    vmSpecs: VMSpecsSchema,
  },
  { ref: 'PoolResult', additionalProperties: false },
)

export type PoolResult = Static<typeof PoolResultSchema>

export const PoolSettingsBodySchema = Type.Object(
  {
    branchName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    devContainerPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    pools: Type.Optional(Type.Union([Type.Array(PoolSchema), Type.Null()])),
    repoId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    storageType: Type.Optional(StorageTypeSchema),
  },
  { ref: 'PoolSettingsBody', additionalProperties: false },
)

export type PoolSettingsBody = Static<typeof PoolSettingsBodySchema>

export const PoolStatusResponseBodySchema = Type.Object(
  {
    allWithLatestVersion: Type.Optional(Type.Boolean()),
    isEnvironmentPool: Type.Optional(Type.Boolean()),
    location: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    poolCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    readyUnassignedCount: Type.Optional(Type.Integer()),
    readyUnassignedLatestVersionCount: Type.Optional(Type.Integer()),
    readyUnassignedNotLatestVersionAndIdleCount: Type.Optional(Type.Integer()),
    readyUnassignedNotLatestVersionCount: Type.Optional(Type.Integer()),
    resourceType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sku: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PoolStatusResponseBody', additionalProperties: false },
)

export type PoolStatusResponseBody = Static<typeof PoolStatusResponseBodySchema>

export const PrebuildReadinessResultSchema = Type.Object(
  {
    branchName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    devContainerPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    location: Type.Optional(AzureLocationSchema),
    poolSkus: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    prebuildHash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    repoId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    supportedSkus: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    templateSkus: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'PrebuildReadinessResult', additionalProperties: false },
)

export type PrebuildReadinessResult = Static<typeof PrebuildReadinessResultSchema>

export const PrebuildTemplateInfoResultSchema = Type.Object(
  {
    branchName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    commitId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isPrebuild: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    lastUsedTime: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    logicalSkus: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    prebuildHash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    repoId: Type.Optional(Type.Integer()),
    templateStatus: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PrebuildTemplateInfoResult', additionalProperties: false },
)

export type PrebuildTemplateInfoResult = Static<typeof PrebuildTemplateInfoResultSchema>

export const ProblemDetailsSchema = Type.Object(
  {
    detail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    instance: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    status: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ProblemDetails', additionalProperties: Type.Any() },
)

export type ProblemDetails = Static<typeof ProblemDetailsSchema>

export const ProfileSpecifierSchema = Type.Object(
  {
    oid: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    provider: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tid: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ProfileSpecifier', additionalProperties: false },
)

export type ProfileSpecifier = Static<typeof ProfileSpecifierSchema>

export const SubscriptionAccountOwnerSchema = Type.Object(
  {
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    puid: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SubscriptionAccountOwner', additionalProperties: false },
)

export type SubscriptionAccountOwner = Static<typeof SubscriptionAccountOwnerSchema>

export const SubscriptionAdditionalPropertiesSchema = Type.Object(
  {
    billingProperties: Type.Optional(BillingPropertiesSchema),
    resourceProviderProperties: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SubscriptionAdditionalProperties', additionalProperties: false },
)

export type SubscriptionAdditionalProperties = Static<typeof SubscriptionAdditionalPropertiesSchema>

export const StringStringKeyValuePairSchema = Type.Object(
  {
    key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'StringStringKeyValuePair', additionalProperties: false },
)

export type StringStringKeyValuePair = Static<typeof StringStringKeyValuePairSchema>

export const RPSubscriptionPropertiesSchema = Type.Object(
  {
    accountOwner: Type.Optional(SubscriptionAccountOwnerSchema),
    additionalProperties: Type.Optional(SubscriptionAdditionalPropertiesSchema),
    locationPlacementId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    managedByTenants: Type.Optional(
      Type.Union([Type.Array(StringStringKeyValuePairSchema), Type.Null()]),
    ),
    quotaId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    registeredFeatures: Type.Optional(
      Type.Union([Type.Array(StringStringKeyValuePairSchema), Type.Null()]),
    ),
    tenantId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'RPSubscriptionProperties', additionalProperties: false },
)

export type RPSubscriptionProperties = Static<typeof RPSubscriptionPropertiesSchema>

export const RPSubscriptionNotificationSchema = Type.Object(
  {
    properties: Type.Optional(RPSubscriptionPropertiesSchema),
    registrationDate: Type.Optional(Type.String({ format: 'date-time' })),
    state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'RPSubscriptionNotification', additionalProperties: false },
)

export type RPSubscriptionNotification = Static<typeof RPSubscriptionNotificationSchema>

export const RefreshProfileTelemetryPropertiesRequestSchema = Type.Object(
  {
    partner: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tenantId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    userIds: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'RefreshProfileTelemetryPropertiesRequest', additionalProperties: false },
)

export type RefreshProfileTelemetryPropertiesRequest = Static<
  typeof RefreshProfileTelemetryPropertiesRequestSchema
>

export const RefreshProfileTelemetryPropertiesResponseSchema = Type.Object(
  {
    failed: Type.Optional(Type.Union([Type.Array(ProfileSpecifierSchema), Type.Null()])),
    succeeded: Type.Optional(Type.Union([Type.Array(ProfileSpecifierSchema), Type.Null()])),
  },
  { ref: 'RefreshProfileTelemetryPropertiesResponse', additionalProperties: false },
)

export type RefreshProfileTelemetryPropertiesResponse = Static<
  typeof RefreshProfileTelemetryPropertiesResponseSchema
>

export const ReplayBillRequestBodySchema = Type.Object(
  {
    endTime: Type.Optional(Type.String({ format: 'date-time' })),
    startTime: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'ReplayBillRequestBody', additionalProperties: false },
)

export type ReplayBillRequestBody = Static<typeof ReplayBillRequestBodySchema>

export const SecretFilterTypeSchema = Type.Union(
  [Type.Literal('1 (GitRepo)'), Type.Literal('2 (CodespaceName)')],
  { ref: 'SecretFilterType' },
)

export type SecretFilterType = Static<typeof SecretFilterTypeSchema>

export const SecretFilterBodySchema = Type.Object(
  {
    type: Type.Optional(SecretFilterTypeSchema),
    value: Type.Optional(Type.Union([Type.String({ minLength: 1, maxLength: 200 }), Type.Null()])),
  },
  { ref: 'SecretFilterBody', additionalProperties: false },
)

export type SecretFilterBody = Static<typeof SecretFilterBodySchema>

export const SecretScopeSchema = Type.Union([Type.Literal('1 (Plan)'), Type.Literal('2 (User)')], {
  ref: 'SecretScope',
})

export type SecretScope = Static<typeof SecretScopeSchema>

export const ScopedCreateSecretBodySchema = Type.Object(
  {
    filters: Type.Optional(Type.Union([Type.Array(SecretFilterBodySchema), Type.Null()])),
    notes: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 200 }), Type.Null()])),
    scope: Type.Optional(SecretScopeSchema),
    secretName: Type.Optional(
      Type.Union([
        Type.String({ pattern: '^(?!CLOUDENV.*$)[a-zA-Z_][a-zA-Z0-9_]{0,199}$' }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(SecretTypeSchema),
    value: Type.Optional(
      Type.Union([Type.String({ minLength: 1, maxLength: 65536 }), Type.Null()]),
    ),
  },
  { ref: 'ScopedCreateSecretBody', additionalProperties: false },
)

export type ScopedCreateSecretBody = Static<typeof ScopedCreateSecretBodySchema>

export const ScopedSecretResultBodySchema = Type.Object(
  {
    filters: Type.Optional(Type.Union([Type.Array(SecretFilterBodySchema), Type.Null()])),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    lastModified: Type.Optional(Type.String({ format: 'date-time' })),
    notes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    scope: Type.Optional(SecretScopeSchema),
    secretName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(SecretTypeSchema),
  },
  { ref: 'ScopedSecretResultBody', additionalProperties: false },
)

export type ScopedSecretResultBody = Static<typeof ScopedSecretResultBodySchema>

export const ScopedUpdateSecretBodySchema = Type.Object(
  {
    filters: Type.Optional(Type.Union([Type.Array(SecretFilterBodySchema), Type.Null()])),
    notes: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 200 }), Type.Null()])),
    scope: Type.Optional(SecretScopeSchema),
    secretName: Type.Optional(
      Type.Union([
        Type.String({ pattern: '^(?!CLOUDENV.*$)[a-zA-Z_][a-zA-Z0-9_]{0,199}$' }),
        Type.Null(),
      ]),
    ),
    value: Type.Optional(
      Type.Union([Type.String({ minLength: 1, maxLength: 65536 }), Type.Null()]),
    ),
  },
  { ref: 'ScopedUpdateSecretBody', additionalProperties: false },
)

export type ScopedUpdateSecretBody = Static<typeof ScopedUpdateSecretBodySchema>

export const SystemConfigurationResponseSchema = Type.Object(
  {
    comment: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SystemConfigurationResponse', additionalProperties: false },
)

export type SystemConfigurationResponse = Static<typeof SystemConfigurationResponseSchema>

export const TelemetryDataSchema = Type.Object(
  {
    level: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    optionalValues: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
        Type.Null(),
      ]),
    ),
    time: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TelemetryData', additionalProperties: false },
)

export type TelemetryData = Static<typeof TelemetryDataSchema>

export const TenantInfoResultSchema = Type.Object(
  { id: Type.Optional(Type.String({ format: 'uuid' })) },
  { ref: 'TenantInfoResult', additionalProperties: false },
)

export type TenantInfoResult = Static<typeof TenantInfoResultSchema>

export const TunnelPortInfoResultSchema = Type.Object(
  {
    portVisibility: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tunnelToken: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TunnelPortInfoResult', additionalProperties: false },
)

export type TunnelPortInfoResult = Static<typeof TunnelPortInfoResultSchema>

export const UnderInvestigationResponseBodySchema = Type.Object(
  {
    investigationStarted: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    resourceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    underInvestigation: Type.Optional(Type.Boolean()),
    updated: Type.Optional(Type.Boolean()),
  },
  { ref: 'UnderInvestigationResponseBody', additionalProperties: false },
)

export type UnderInvestigationResponseBody = Static<typeof UnderInvestigationResponseBodySchema>

export const UnfilteredCloudEnvironmentResultSchema = Type.Object(
  {
    accessToken: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    active: Type.Optional(Type.String({ format: 'date-time' })),
    autoShutdownDelayMinutes: Type.Optional(Type.Integer()),
    billableOwnerType: Type.Optional(BillableOwnerTypeSchema),
    clientUsage: Type.Optional(ClientUsageSessionSchema),
    connection: Type.Optional(ConnectionInfoBodySchema),
    container: Type.Optional(ContainerInfoBodySchema),
    containerImage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    createFromPrebuild: Type.Optional(Type.Boolean()),
    created: Type.Optional(Type.String({ format: 'date-time' })),
    displayStorageUtilizationInKb: Type.Optional(Type.Boolean()),
    exportedBlobUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    failoverDetails: Type.Optional(FailoverDetailsSchema),
    features: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
        Type.Null(),
      ]),
    ),
    friendlyName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    gitStatus: Type.Optional(GitStatusSchema),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastStateUpdateReason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastUsed: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    location: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    organizationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ownerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    planId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    platform: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    portForwardingConnection: Type.Optional(ConnectionInfoBodySchema),
    prebuildType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    recentFolders: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    resourceTier: Type.Optional(ConsumerTypeSchema),
    runtimeConstraints: Type.Optional(RuntimeConstraintsBodySchema),
    seed: Type.Optional(SeedInfoBodySchema),
    skuDisplayName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    skuName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    storageUtilizationInKb: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    subscriptionData: Type.Optional(SubscriptionDataSchema),
    templateStatus: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    updated: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'UnfilteredCloudEnvironmentResult', additionalProperties: false },
)

export type UnfilteredCloudEnvironmentResult = Static<typeof UnfilteredCloudEnvironmentResultSchema>

export const UpdateCloudEnvironmentBodySchema = Type.Object(
  {
    autoShutdownDelayMinutes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    failoverDetails: Type.Optional(FailoverDetailsSchema),
    friendlyName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    planAccessToken: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    planId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    skuName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UpdateCloudEnvironmentBody', additionalProperties: false },
)

export type UpdateCloudEnvironmentBody = Static<typeof UpdateCloudEnvironmentBodySchema>

export const UpdatePoolGroupBodySchema = Type.Object(
  {
    displayName: Type.String(),
    tags: Type.Optional(Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()])),
  },
  { ref: 'UpdatePoolGroupBody', additionalProperties: false },
)

export type UpdatePoolGroupBody = Static<typeof UpdatePoolGroupBodySchema>

export const UpdatePrebuildTemplateBodySchema = Type.Object(
  { isSuccess: Type.Boolean() },
  { ref: 'UpdatePrebuildTemplateBody', additionalProperties: false },
)

export type UpdatePrebuildTemplateBody = Static<typeof UpdatePrebuildTemplateBodySchema>

export const UpdatePrebuildTemplateVersionsBodySchema = Type.Object(
  {
    branchName: Type.String(),
    devContainerPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    maxPrebuildTemplateVersions: Type.Integer(),
    repoId: Type.Integer(),
  },
  { ref: 'UpdatePrebuildTemplateVersionsBody', additionalProperties: false },
)

export type UpdatePrebuildTemplateVersionsBody = Static<
  typeof UpdatePrebuildTemplateVersionsBodySchema
>

export const UpdateSystemConfigurationBodySchema = Type.Object(
  {
    comment: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UpdateSystemConfigurationBody', additionalProperties: false },
)

export type UpdateSystemConfigurationBody = Static<typeof UpdateSystemConfigurationBodySchema>

export const UpdateUserSecretsRequestBodySchema = Type.Object(
  { secrets: Type.Optional(Type.Union([Type.Array(SecretDataBodySchema), Type.Null()])) },
  { ref: 'UpdateUserSecretsRequestBody', additionalProperties: false },
)

export type UpdateUserSecretsRequestBody = Static<typeof UpdateUserSecretsRequestBodySchema>

export const VMConnectionTypeSchema = Type.Union(
  [Type.Literal('0 (LiveShare)'), Type.Literal('1 (WVD)')],
  { ref: 'VMConnectionType' },
)

export type VMConnectionType = Static<typeof VMConnectionTypeSchema>

export const VMConnectionInfoSchema = Type.Object(
  {
    connectionType: Type.Optional(VMConnectionTypeSchema),
    liveShareWorkspaceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'VMConnectionInfo', additionalProperties: false },
)

export type VMConnectionInfo = Static<typeof VMConnectionInfoSchema>

export const VMStatusSchema = Type.Union(
  [
    Type.Literal('0 (Provisioning)'),
    Type.Literal('1 (Ready)'),
    Type.Literal('2 (Stopped)'),
    Type.Literal('3 (Deleted)'),
  ],
  { ref: 'VMStatus' },
)

export type VMStatus = Static<typeof VMStatusSchema>

export const VMResultSchema = Type.Object(
  {
    connection: Type.Optional(VMConnectionInfoSchema),
    provisioningStatus: Type.Optional(ProvisioningStatusResultSchema),
    status: Type.Optional(VMStatusSchema),
  },
  { ref: 'VMResult', additionalProperties: false },
)

export type VMResult = Static<typeof VMResultSchema>

export const VmLogsUploadInfoSchema = Type.Object(
  {
    containerName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    pathInContainer: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    storageUri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    vmResourceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'VmLogsUploadInfo', additionalProperties: false },
)

export type VmLogsUploadInfo = Static<typeof VmLogsUploadInfoSchema>

export const BearerSecurityScheme = {
  bearerFormat: 'JWT',
  description: 'JWT auth token for the user. Example: eyJ2...',
  scheme: 'bearer',
  type: 'http',
}
