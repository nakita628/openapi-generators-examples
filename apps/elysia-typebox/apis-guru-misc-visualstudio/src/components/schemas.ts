import { t } from 'elysia'

export const PrivacyEnumSchema = t.UnionEnum(['0 (Private)', '1 (Public)', '2 (Org)'], {
  default: undefined,
})

export const TunnelTypeSchema = t.UnionEnum(['0 (Basis)', '1 (Liveshare)'], { default: undefined })

export const AddForwardedPortSettingsSchema = t.Object(
  { privacy: t.Optional(PrivacyEnumSchema), tunnelType: t.Optional(TunnelTypeSchema) },
  { additionalProperties: false },
)

export const AgentResponseSchema = t.Object(
  {
    assetUri: t.Optional(t.Union([t.String(), t.Null()])),
    family: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const AvailableSettingsResultSchema = t.Object(
  { sku: t.Optional(t.Union([t.Array(t.String()), t.Null()])) },
  { additionalProperties: false },
)

export const AzureLocationSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const VsoPlanInfoSchema = t.Object(
  {
    location: t.Optional(AzureLocationSchema),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    providerNamespace: t.Optional(t.Union([t.String(), t.Null()])),
    resourceGroup: t.Optional(t.Union([t.String(), t.Null()])),
    resourceId: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
    subscription: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CloudEnvironmentStateSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const ComputeUsageDetailSchema = t.Object(
  {
    sku: t.Optional(t.Union([t.String(), t.Null()])),
    usage: t.Optional(t.Number({ format: 'double' })),
  },
  { additionalProperties: false },
)

export const StorageUsageDetailSchema = t.Object(
  {
    size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sizeInKB: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    sku: t.Optional(t.Union([t.String(), t.Null()])),
    usage: t.Optional(t.Number({ format: 'double' })),
  },
  { additionalProperties: false },
)

export const ResourceUsageDetailSchema = t.Object(
  {
    compute: t.Optional(t.Union([t.Array(ComputeUsageDetailSchema), t.Null()])),
    storage: t.Optional(t.Union([t.Array(StorageUsageDetailSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const SkuSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String(), t.Null()])),
    tier: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const EnvironmentUsageSchema = t.Object(
  {
    endState: t.Optional(CloudEnvironmentStateSchema),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    resourceUsage: t.Optional(ResourceUsageDetailSchema),
    sku: t.Optional(SkuSchema),
  },
  { additionalProperties: false },
)

export const BillSummarySchema = t.Object(
  {
    billGenerationTime: t.Optional(t.Date()),
    environmentId: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    location: t.Optional(AzureLocationSchema),
    partitionKey: t.Optional(t.Union([t.String(), t.Null()])),
    periodEnd: t.Optional(t.Date()),
    periodStart: t.Optional(t.Date()),
    plan: t.Optional(VsoPlanInfoSchema),
    usage: t.Optional(
      t.Union([
        t.Record(t.String(), t.Number({ format: 'double' }), { deprecated: true }),
        t.Null(),
      ]),
    ),
    usageDetail: t.Optional(t.Union([t.Array(EnvironmentUsageSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const BillableOwnerTypeSchema = t.UnionEnum(['0 (User)', '1 (Organization)'], {
  default: undefined,
})

export const BillableOwnerBodySchema = t.Object(
  {
    id: t.Optional(t.Union([t.String(), t.Null()])),
    login: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(BillableOwnerTypeSchema),
  },
  { additionalProperties: false },
)

export const BillingPropertiesSchema = t.Object(
  {
    billingType: t.Optional(t.Union([t.String(), t.Null()])),
    channelType: t.Optional(t.Union([t.String(), t.Null()])),
    paymentType: t.Optional(t.Union([t.String(), t.Null()])),
    tier: t.Optional(t.Union([t.String(), t.Null()])),
    workloadType: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ChangeResourceDeletionRequestBodySchema = t.Object(
  {
    comment: t.Optional(t.Union([t.String(), t.Null()])),
    enabled: t.Optional(t.Boolean()),
    poolCode: t.Optional(t.Union([t.String(), t.Null()])),
    poolType: t.Optional(t.Union([t.String(), t.Null()])),
    region: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const UserIdentitySchema = t.Object(
  { userPrincipalName: t.String() },
  { additionalProperties: false },
)

export const ClaimVMBodySchema = t.Object(
  { user: UserIdentitySchema },
  { additionalProperties: false },
)

export const ClientUsageDataSchema = t.Object(
  {
    activeMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    lastActivity: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const ClientUsageSessionSchema = t.Object(
  {
    sessionId: t.Optional(t.Union([t.String(), t.Null()])),
    usageData: t.Optional(t.Union([t.Record(t.String(), ClientUsageDataSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const CloudEnvironmentFolderBodySchema = t.Object(
  { recentFolderPaths: t.Optional(t.Union([t.Array(t.String()), t.Null()])) },
  { additionalProperties: false },
)

export const TunnelPropertiesSchema = t.Object(
  {
    clusterId: t.Optional(t.Union([t.String(), t.Null()])),
    connectAccessToken: t.Optional(t.Union([t.String(), t.Null()])),
    domain: t.Optional(t.Union([t.String(), t.Null()])),
    managePortsAccessToken: t.Optional(t.Union([t.String(), t.Null()])),
    serviceUri: t.Optional(t.Union([t.String(), t.Null()])),
    tunnelId: t.Optional(t.Union([t.String(), t.Null()])),
    tunnelName: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ConnectionInfoBodySchema = t.Object(
  {
    connectionServiceUri: t.Optional(t.Union([t.String(), t.Null()])),
    connectionSessionId: t.Optional(t.Union([t.String(), t.Null()])),
    connectionSessionPath: t.Optional(t.Union([t.String(), t.Null()])),
    hostPublicKeys: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    relayEndpoint: t.Optional(t.Union([t.String(), t.Null()])),
    relaySasToken: t.Optional(t.Union([t.String(), t.Null()])),
    sessionToken: t.Optional(t.Union([t.String(), t.Null()])),
    tunnelProperties: t.Optional(TunnelPropertiesSchema),
  },
  { additionalProperties: false },
)

export const ContainerInfoBodySchema = t.Object(
  {
    id: t.Optional(t.Union([t.String(), t.Null()])),
    schemaVersion: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const FailoverDetailsSchema = t.Object(
  { failoverEnabled: t.Optional(t.Boolean()), failoverRegion: t.Optional(AzureLocationSchema) },
  { additionalProperties: false },
)

export const GitStatusSchema = t.Object(
  {
    ahead: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    behind: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    branch: t.Optional(t.Union([t.String(), t.Null()])),
    commit: t.Optional(t.Union([t.String(), t.Null()])),
    hasUncommittedChanges: t.Optional(t.Boolean()),
    hasUnpushedChanges: t.Optional(t.Boolean()),
    noGitRepo: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const ConsumerTypeSchema = t.UnionEnum(
  ['0 (None)', '1 (System)', '2 (Trusted)', '4 (Neutral)', '8 (Untrusted)', '9 (Test)'],
  { default: undefined },
)

export const RuntimeConstraintsBodySchema = t.Object(
  {
    allowedPortPrivacySettings: t.Optional(t.Union([t.Array(PrivacyEnumSchema), t.Null()])),
    imageAllowList: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  { additionalProperties: false },
)

export const GitConfigOptionsBodySchema = t.Object(
  {
    userEmail: t.Optional(t.Union([t.String(), t.Null()])),
    userName: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const RepositoryInfoBodySchema = t.Object(
  {
    branchName: t.Optional(t.Union([t.String(), t.Null()])),
    commitId: t.Optional(t.Union([t.String(), t.Null()])),
    createType: t.Optional(t.Union([t.String(), t.Null()])),
    diskUsage: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    owner: t.Optional(t.Union([t.String(), t.Null()])),
    prebuildHash: t.Optional(t.Union([t.String(), t.Null()])),
    repoId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const SeedInfoBodySchema = t.Object(
  {
    cloneUrl: t.Optional(t.Union([t.String(), t.Null()])),
    gitConfig: t.Optional(GitConfigOptionsBodySchema),
    recurseClone: t.Optional(t.Boolean()),
    repository: t.Optional(RepositoryInfoBodySchema),
    seedMoniker: t.Optional(t.Union([t.String(), t.Null()])),
    seedType: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const SubscriptionDataSchema = t.Object(
  {
    computeQuota: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    computeUsage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    subscriptionId: t.Optional(t.Union([t.String(), t.Null()])),
    subscriptionState: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CloudEnvironmentResultSchema = t.Object(
  {
    accessToken: t.Optional(t.Union([t.String(), t.Null()])),
    active: t.Optional(t.Date()),
    autoShutdownDelayMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    billableOwnerType: t.Optional(BillableOwnerTypeSchema),
    clientUsage: t.Optional(ClientUsageSessionSchema),
    connection: t.Optional(ConnectionInfoBodySchema),
    container: t.Optional(ContainerInfoBodySchema),
    containerImage: t.Optional(t.Union([t.String(), t.Null()])),
    createFromPrebuild: t.Optional(t.Boolean()),
    created: t.Optional(t.Date()),
    displayStorageUtilizationInKb: t.Optional(t.Boolean()),
    exportedBlobUrl: t.Optional(t.Union([t.String(), t.Null()])),
    failoverDetails: t.Optional(FailoverDetailsSchema),
    features: t.Optional(
      t.Union([t.Record(t.String(), t.Union([t.String(), t.Null()])), t.Null()]),
    ),
    friendlyName: t.Optional(t.Union([t.String(), t.Null()])),
    gitStatus: t.Optional(GitStatusSchema),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    lastStateUpdateReason: t.Optional(t.Union([t.String(), t.Null()])),
    lastUsed: t.Optional(t.Union([t.Date(), t.Null()])),
    location: t.Optional(t.Union([t.String(), t.Null()])),
    organizationId: t.Optional(t.Union([t.String(), t.Null()])),
    ownerId: t.Optional(t.Union([t.String(), t.Null()])),
    planId: t.Optional(t.Union([t.String(), t.Null()])),
    platform: t.Optional(t.Union([t.String(), t.Null()])),
    portForwardingConnection: t.Optional(ConnectionInfoBodySchema),
    prebuildType: t.Optional(t.Union([t.String(), t.Null()])),
    recentFolders: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    resourceTier: t.Optional(ConsumerTypeSchema),
    runtimeConstraints: t.Optional(RuntimeConstraintsBodySchema),
    seed: t.Optional(SeedInfoBodySchema),
    skuDisplayName: t.Optional(t.Union([t.String(), t.Null()])),
    skuName: t.Optional(t.Union([t.String(), t.Null()])),
    state: t.Optional(t.Union([t.String(), t.Null()])),
    storageUtilizationInKb: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    subscriptionData: t.Optional(SubscriptionDataSchema),
    templateStatus: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(t.Union([t.String(), t.Null()])),
    updated: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const CollectedDataSchema = t.Object(
  {
    environmentId: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    parentActivityId: t.Optional(t.Union([t.String(), t.Null()])),
    timestamp: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const ContainerInfoSchema = t.Object(
  {
    id: t.Optional(t.Union([t.String(), t.Null()])),
    imageName: t.Optional(t.Union([t.String(), t.Null()])),
    schemaVersion: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ExperimentalFeaturesBodySchema = t.Object(
  {
    enableDynamicHttpsDetection: t.Optional(t.Boolean()),
    queueResourceAllocation: t.Optional(t.Boolean()),
    usePrebuildFastPathIfAvailable: t.Optional(t.Boolean()),
    usePrebuiltImages: t.Optional(t.Boolean()),
    useStorageV2: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const IdentityBodySchema = t.Object(
  {
    displayName: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    userName: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const NetmonCorrelationDataBodySchema = t.Object(
  {
    billableOwnerCreatedAt: t.Optional(t.Union([t.String(), t.Null()])),
    billableOwnerDatabaseId: t.Optional(t.Union([t.String(), t.Null()])),
    billableOwnerGlobalRelayId: t.Optional(t.Union([t.String(), t.Null()])),
    billableOwnerPlan: t.Optional(t.Union([t.String(), t.Null()])),
    ownerCreatedAt: t.Optional(t.Union([t.String(), t.Null()])),
    ownerDatabaseId: t.Optional(t.Union([t.String(), t.Null()])),
    ownerGlobalRelayId: t.Optional(t.Union([t.String(), t.Null()])),
    ownerPlan: t.Optional(t.Union([t.String(), t.Null()])),
    repositoryCreatedAt: t.Optional(t.Union([t.String(), t.Null()])),
    repositoryDatabaseId: t.Optional(t.Union([t.String(), t.Null()])),
    repositoryGlobalRelayId: t.Optional(t.Union([t.String(), t.Null()])),
    repositoryPrivate: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const PersonalizationInfoBodySchema = t.Object(
  {
    dotfilesInstallCommand: t.Optional(t.Union([t.String(), t.Null()])),
    dotfilesRepository: t.Optional(t.Union([t.String(), t.Null()])),
    dotfilesTargetPath: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const SecretTypeSchema = t.UnionEnum(['1 (EnvironmentVariable)', '2 (ContainerRegistry)'], {
  default: undefined,
})

export const SecretDataBodySchema = t.Object(
  {
    name: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(SecretTypeSchema),
    value: t.Optional(t.Union([t.String({ minLength: 1, maxLength: 65536 }), t.Null()])),
  },
  { additionalProperties: false },
)

export const CreateCloudEnvironmentBodySchema = t.Object(
  {
    analyticsTrackingId: t.Optional(t.Union([t.String(), t.Null()])),
    autoShutdownDelayMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    billableOwner: t.Optional(BillableOwnerBodySchema),
    connection: t.Optional(ConnectionInfoBodySchema),
    containerImage: t.Optional(t.Union([t.String(), t.Null()])),
    createAsPrebuild: t.Optional(t.Boolean()),
    devContainerJson: t.Optional(t.Union([t.String(), t.Null()])),
    devContainerPath: t.Optional(t.Union([t.String(), t.Null()])),
    experimentalFeatures: t.Optional(ExperimentalFeaturesBodySchema),
    features: t.Optional(
      t.Union([t.Record(t.String(), t.Union([t.String(), t.Null()])), t.Null()]),
    ),
    friendlyName: t.String(),
    gitHubApiUrl: t.Optional(t.Union([t.String(), t.Null()])),
    gitHubAppUrl: t.Optional(t.Union([t.String(), t.Null()])),
    gitHubPfsAuthEndpoint: t.Optional(t.Union([t.String(), t.Null()])),
    githubEnvironmentEndpoint: t.Optional(t.Union([t.String(), t.Null()])),
    hasDevcontainerJson: t.Optional(t.Boolean()),
    identity: t.Optional(IdentityBodySchema),
    label: t.Optional(t.Union([t.String(), t.Null()])),
    location: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
    netmonCorrelationData: t.Optional(NetmonCorrelationDataBodySchema),
    personalization: t.Optional(PersonalizationInfoBodySchema),
    planId: t.Optional(t.Union([t.String(), t.Null()])),
    platform: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
    runtimeConstraints: t.Optional(RuntimeConstraintsBodySchema),
    secrets: t.Optional(t.Union([t.Array(SecretDataBodySchema), t.Null()])),
    seed: t.Optional(SeedInfoBodySchema),
    skuName: t.Optional(t.Union([t.String(), t.Null()])),
    testAccount: t.Optional(t.Boolean()),
    type: t.String(),
    userTier: t.Optional(t.Union([t.String(), t.Null()])),
    workingDirectory: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const PrebuildEnvironmentOptionsSchema = t.Object(
  { correlationId: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const CreateEnvironmentPoolResourceBodySchema = t.Object(
  {
    environmentOptions: t.Optional(PrebuildEnvironmentOptionsSchema),
    secrets: t.Optional(t.Union([t.Array(SecretDataBodySchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const CreateEnvironmentStateChangeBodySchema = t.Object(
  {
    newValue: t.Optional(CloudEnvironmentStateSchema),
    oldValue: t.Optional(CloudEnvironmentStateSchema),
    time: t.Optional(t.Union([t.Date(), t.Null()])),
  },
  { additionalProperties: false },
)

export const DomainUserCredentialsSchema = t.Object(
  {
    domain: t.String(),
    organizationalUnit: t.Optional(t.Union([t.String(), t.Null()])),
    passwordSecretIdentifier: t.String(),
    userName: t.String(),
  },
  { additionalProperties: false },
)

export const HotPoolSettingsSchema = t.Object(
  { size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })) },
  { additionalProperties: false },
)

export const VMDiskTypeSchema = t.UnionEnum(
  ['0 (StandardHDD)', '1 (StandardSSD)', '2 (PremiumSSD)'],
  { default: undefined },
)

export const VMSpecsSchema = t.Object(
  {
    diskType: VMDiskTypeSchema,
    imageResourceId: t.String(),
    size: t.String(),
    subnetResourceId: t.String(),
  },
  { additionalProperties: false },
)

export const CreateOrUpdatePoolBodySchema = t.Object(
  {
    domainUserCredentials: t.Optional(DomainUserCredentialsSchema),
    hotPoolSettings: t.Optional(HotPoolSettingsSchema),
    poolGroupName: t.String(),
    tags: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
    userGroupName: t.Optional(t.Union([t.String(), t.Null()])),
    vmSpecs: VMSpecsSchema,
  },
  { additionalProperties: false },
)

export const CreatePoolGroupBodySchema = t.Object(
  {
    displayName: t.String(),
    region: AzureLocationSchema,
    tags: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
  },
  { additionalProperties: false },
)

export const StorageTypeSchema = t.UnionEnum(['0 (V1)', '1 (V2)'], { default: undefined })

export const PrebuildTemplateInfoSchema = t.Object(
  {
    container: t.Optional(ContainerInfoSchema),
    prebuildConfigurationId: t.Optional(t.Union([t.String(), t.Null()])),
    templateSizeInGB: t.Optional(t.Number({ format: 'double' })),
    totalTimeSavingsInSeconds: t.Optional(t.Union([t.String(), t.Null()])),
    workFlowRunId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CreatePrebuildTemplateBodySchema = t.Object(
  {
    devContainerPath: t.Optional(t.Union([t.String(), t.Null()])),
    experimentalFeatures: t.Optional(ExperimentalFeaturesBodySchema),
    features: t.Optional(
      t.Union([t.Record(t.String(), t.Union([t.String(), t.Null()])), t.Null()]),
    ),
    friendlyName: t.String(),
    planId: t.Optional(t.Union([t.String(), t.Null()])),
    seed: t.Optional(SeedInfoBodySchema),
    storageType: t.Optional(StorageTypeSchema),
    templateInfo: t.Optional(PrebuildTemplateInfoSchema),
  },
  { additionalProperties: false },
)

export const CreateTemplateResultSchema = t.Object(
  {
    properties: t.Optional(
      t.Union([t.Record(t.String(), t.Union([t.String(), t.Null()])), t.Null()]),
    ),
    sasUrl: t.Optional(t.Union([t.String(), t.Null()])),
    templateId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const DelegateIdentitySchema = t.Object(
  {
    displayName: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    username: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const DeletePrebuildTemplatesBodySchema = t.Object(
  {
    branchName: t.String(),
    devContainerPath: t.Optional(t.Union([t.String(), t.Null()])),
    prebuildConfigurationId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    repoId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  },
  { additionalProperties: false },
)

export const EnvironmentBillingInfoSchema = t.Object(
  {
    id: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    sku: t.Optional(SkuSchema),
    userId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const EnvironmentRegistrationCallbackPayloadBodySchema = t.Object(
  {
    sessionId: t.Optional(t.Union([t.String(), t.Null()])),
    sessionPath: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const EnvironmentRegistrationCallbackBodySchema = t.Object(
  { payload: t.Optional(EnvironmentRegistrationCallbackPayloadBodySchema), type: t.String() },
  { additionalProperties: false },
)

export const EnvironmentStateChangeSchema = t.Object(
  {
    environment: t.Optional(EnvironmentBillingInfoSchema),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    newValue: t.Optional(CloudEnvironmentStateSchema),
    oldValue: t.Optional(CloudEnvironmentStateSchema),
    partitionKey: t.Optional(t.Union([t.String(), t.Null()])),
    time: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const HeartBeatBodySchema = t.Object(
  {
    agentVersion: t.Optional(t.Union([t.String(), t.Null()])),
    collectedDataList: t.Optional(t.Union([t.Array(CollectedDataSchema), t.Null()])),
    environmentId: t.Optional(t.Union([t.String(), t.Null()])),
    resourceId: t.Optional(t.String({ format: 'uuid' })),
    timeStamp: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const IssueDelegatePlanAccessTokenBodySchema = t.Object(
  {
    environmentIds: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    expiration: t.Optional(t.Union([t.Date(), t.Null()])),
    identity: t.Optional(DelegateIdentitySchema),
    portNumbers: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    scope: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const SkuInfoResultSchema = t.Object(
  {
    availableSettings: t.Optional(AvailableSettingsResultSchema),
    displayName: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    os: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const LocationInfoResultSchema = t.Object(
  { skus: t.Optional(t.Union([t.Array(SkuInfoResultSchema), t.Null()])) },
  { additionalProperties: false },
)

export const LocationsResultSchema = t.Object(
  {
    available: t.Optional(t.Union([t.Array(AzureLocationSchema), t.Null()])),
    current: t.Optional(AzureLocationSchema),
    hostnames: t.Optional(
      t.Union([t.Record(t.String(), t.Union([t.String(), t.Null()])), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const MessageCodesSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const NetworkSettingsResourcePropertiesSchema = t.Object(
  { subnetId: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const NetworkSettingsResourceSchema = t.Object(
  {
    id: t.Optional(t.Union([t.String(), t.Null()])),
    location: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    properties: t.Optional(NetworkSettingsResourcePropertiesSchema),
    provisioningState: t.Optional(t.Union([t.String(), t.Null()])),
    tags: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
    type: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const NetworkSettingsResourceListSchema = t.Object(
  { value: t.Optional(t.Union([t.Array(NetworkSettingsResourceSchema), t.Null()])) },
  { additionalProperties: false },
)

export const NotificationDataBodySchema = t.Object(
  {
    details: t.Optional(t.Union([t.String(), t.Null()])),
    displayMode: t.Optional(t.Union([t.String(), t.Null()])),
    message: t.Optional(t.Union([t.String(), t.Null()])),
    modal: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const PlanResourceIdentitySchema = t.Object(
  {
    principalId: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    tenantId: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    type: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const PlanResourceKeyVaultPropertiesSchema = t.Object(
  {
    keyName: t.Optional(t.Union([t.String(), t.Null()])),
    keyVaultUri: t.Optional(t.Union([t.String(), t.Null()])),
    keyVersion: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const PlanResourceEncryptionPropertiesSchema = t.Object(
  {
    keySource: t.Optional(t.Union([t.String(), t.Null()])),
    keyVaultProperties: t.Optional(PlanResourceKeyVaultPropertiesSchema),
  },
  { additionalProperties: false },
)

export const VnetPropertiesSchema = t.Object(
  { subnetId: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const PlanResourcePropertiesSchema = t.Object(
  {
    defaultCodespaceSku: t.Optional(t.Union([t.String(), t.Null()])),
    defaultEnvironmentSku: t.Optional(t.Union([t.String(), t.Null()])),
    encryption: t.Optional(PlanResourceEncryptionPropertiesSchema),
    userId: t.Optional(t.Union([t.String(), t.Null()])),
    vnetProperties: t.Optional(VnetPropertiesSchema),
  },
  { additionalProperties: false },
)

export const PlanResourceSchema = t.Object(
  {
    id: t.Optional(t.Union([t.String(), t.Null()])),
    identity: t.Optional(PlanResourceIdentitySchema),
    location: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    properties: t.Optional(PlanResourcePropertiesSchema),
    provisioningState: t.Optional(t.Union([t.String(), t.Null()])),
    tags: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
    type: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const PlanResourceHeadersSchema = t.Object(
  {
    clientTenantId: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    homeTenantId: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    identityPrincipalId: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    identityUrl: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const PlanResourceListSchema = t.Object(
  { value: t.Optional(t.Union([t.Array(PlanResourceSchema), t.Null()])) },
  { additionalProperties: false },
)

export const PlanResourceUpdateBodySchema = t.Object(
  {
    identity: t.Optional(PlanResourceIdentitySchema),
    properties: t.Optional(PlanResourcePropertiesSchema),
  },
  { additionalProperties: false },
)

export const PrebuildModeSchema = t.UnionEnum(
  ['0 (None)', '1 (Blob)', '2 (CodespacePool)', '3 (StoragePool)', '4 (CodespaceAndStoragePool)'],
  { default: undefined },
)

export const PoolSchema = t.Object(
  {
    poolType: t.Optional(PrebuildModeSchema),
    skuName: t.Optional(t.Union([t.String(), t.Null()])),
    targetCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const PoolConfigRequestBodySchema = t.Object(
  {
    comment: t.Optional(t.Union([t.String(), t.Null()])),
    maxTargetCount: t.Optional(t.Union([t.String(), t.Null()])),
    minTargetCount: t.Optional(t.Union([t.String(), t.Null()])),
    poolCode: t.Optional(t.Union([t.String(), t.Null()])),
    poolType: t.Optional(t.Union([t.String(), t.Null()])),
    region: t.Optional(t.Union([t.String(), t.Null()])),
    targetCount: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ResourceSubtypeSchema = t.UnionEnum(
  [
    '0 (Default)',
    '2 (ShrunkBlob)',
    '3 (FullBlob)',
    '4 (UserParametersBlob)',
    '5 (PrebuildHash)',
    '6 (VnetInjected)',
  ],
  { default: undefined },
)

export const ResourceTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const PoolDefinitionInputSchema = t.Object(
  {
    dimensions: t.Record(t.String(), t.Union([t.String(), t.Null()])),
    isEnabled: t.Boolean(),
    location: AzureLocationSchema,
    logicalSkus: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    subtype: ResourceSubtypeSchema,
    targetCount: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    type: ResourceTypeSchema,
  },
  { additionalProperties: false },
)

export const PoolGroupResultSchema = t.Object(
  {
    displayName: t.Optional(t.Union([t.String(), t.Null()])),
    region: t.Optional(AzureLocationSchema),
    tags: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
  },
  { additionalProperties: false },
)

export const ProvisioningStatusResultSchema = t.Object(
  {
    completedSteps: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    currentStepDescription: t.Optional(t.Union([t.String(), t.Null()])),
    isReady: t.Optional(t.Boolean()),
    operationStartedTimeUtc: t.Optional(t.Union([t.String(), t.Null()])),
    totalSteps: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const PoolResultSchema = t.Object(
  {
    domainUserCredentials: t.Optional(DomainUserCredentialsSchema),
    hotPoolSettings: t.Optional(HotPoolSettingsSchema),
    poolGroupName: t.String(),
    provisioningStatus: t.Optional(ProvisioningStatusResultSchema),
    tags: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
    userGroupName: t.Optional(t.Union([t.String(), t.Null()])),
    vmSpecs: VMSpecsSchema,
  },
  { additionalProperties: false },
)

export const PoolSettingsBodySchema = t.Object(
  {
    branchName: t.Optional(t.Union([t.String(), t.Null()])),
    devContainerPath: t.Optional(t.Union([t.String(), t.Null()])),
    pools: t.Optional(t.Union([t.Array(PoolSchema), t.Null()])),
    repoId: t.Optional(t.Union([t.String(), t.Null()])),
    storageType: t.Optional(StorageTypeSchema),
  },
  { additionalProperties: false },
)

export const PoolStatusResponseBodySchema = t.Object(
  {
    allWithLatestVersion: t.Optional(t.Boolean()),
    isEnvironmentPool: t.Optional(t.Boolean()),
    location: t.Optional(t.Union([t.String(), t.Null()])),
    poolCode: t.Optional(t.Union([t.String(), t.Null()])),
    readyUnassignedCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    readyUnassignedLatestVersionCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    readyUnassignedNotLatestVersionAndIdleCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    readyUnassignedNotLatestVersionCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    resourceType: t.Optional(t.Union([t.String(), t.Null()])),
    sku: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const PrebuildReadinessResultSchema = t.Object(
  {
    branchName: t.Optional(t.Union([t.String(), t.Null()])),
    devContainerPath: t.Optional(t.Union([t.String(), t.Null()])),
    location: t.Optional(AzureLocationSchema),
    poolSkus: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    prebuildHash: t.Optional(t.Union([t.String(), t.Null()])),
    repoId: t.Optional(t.Union([t.String(), t.Null()])),
    supportedSkus: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    templateSkus: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  { additionalProperties: false },
)

export const PrebuildTemplateInfoResultSchema = t.Object(
  {
    branchName: t.Optional(t.Union([t.String(), t.Null()])),
    commitId: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    isPrebuild: t.Optional(t.Union([t.Boolean(), t.Null()])),
    lastUsedTime: t.Optional(t.Union([t.Date(), t.Null()])),
    logicalSkus: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    prebuildHash: t.Optional(t.Union([t.String(), t.Null()])),
    repoId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    templateStatus: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ProblemDetailsSchema = t.Object(
  {
    detail: t.Optional(t.Union([t.String(), t.Null()])),
    instance: t.Optional(t.Union([t.String(), t.Null()])),
    status: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: t.Unknown() },
)

export const ProfileSpecifierSchema = t.Object(
  {
    oid: t.Optional(t.Union([t.String(), t.Null()])),
    provider: t.Optional(t.Union([t.String(), t.Null()])),
    tid: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const SubscriptionAccountOwnerSchema = t.Object(
  {
    email: t.Optional(t.Union([t.String(), t.Null()])),
    puid: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const SubscriptionAdditionalPropertiesSchema = t.Object(
  {
    billingProperties: t.Optional(BillingPropertiesSchema),
    resourceProviderProperties: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const StringStringKeyValuePairSchema = t.Object(
  {
    key: t.Optional(t.Union([t.String(), t.Null()])),
    value: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const RPSubscriptionPropertiesSchema = t.Object(
  {
    accountOwner: t.Optional(SubscriptionAccountOwnerSchema),
    additionalProperties: t.Optional(SubscriptionAdditionalPropertiesSchema),
    locationPlacementId: t.Optional(t.Union([t.String(), t.Null()])),
    managedByTenants: t.Optional(t.Union([t.Array(StringStringKeyValuePairSchema), t.Null()])),
    quotaId: t.Optional(t.Union([t.String(), t.Null()])),
    registeredFeatures: t.Optional(t.Union([t.Array(StringStringKeyValuePairSchema), t.Null()])),
    tenantId: t.Optional(t.String({ format: 'uuid' })),
  },
  { additionalProperties: false },
)

export const RPSubscriptionNotificationSchema = t.Object(
  {
    properties: t.Optional(RPSubscriptionPropertiesSchema),
    registrationDate: t.Optional(t.Date()),
    state: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const RefreshProfileTelemetryPropertiesRequestSchema = t.Object(
  {
    partner: t.Optional(t.Union([t.String(), t.Null()])),
    tenantId: t.Optional(t.Union([t.String(), t.Null()])),
    userIds: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const RefreshProfileTelemetryPropertiesResponseSchema = t.Object(
  {
    failed: t.Optional(t.Union([t.Array(ProfileSpecifierSchema), t.Null()])),
    succeeded: t.Optional(t.Union([t.Array(ProfileSpecifierSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const ReplayBillRequestBodySchema = t.Object(
  { endTime: t.Optional(t.Date()), startTime: t.Optional(t.Date()) },
  { additionalProperties: false },
)

export const SecretFilterTypeSchema = t.UnionEnum(['1 (GitRepo)', '2 (CodespaceName)'], {
  default: undefined,
})

export const SecretFilterBodySchema = t.Object(
  {
    type: t.Optional(SecretFilterTypeSchema),
    value: t.Optional(t.Union([t.String({ minLength: 1, maxLength: 200 }), t.Null()])),
  },
  { additionalProperties: false },
)

export const SecretScopeSchema = t.UnionEnum(['1 (Plan)', '2 (User)'], { default: undefined })

export const ScopedCreateSecretBodySchema = t.Object(
  {
    filters: t.Optional(t.Union([t.Array(SecretFilterBodySchema), t.Null()])),
    notes: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 200 }), t.Null()])),
    scope: t.Optional(SecretScopeSchema),
    secretName: t.Optional(
      t.Union([t.String({ pattern: '^(?!CLOUDENV.*$)[a-zA-Z_][a-zA-Z0-9_]{0,199}$' }), t.Null()]),
    ),
    type: t.Optional(SecretTypeSchema),
    value: t.Optional(t.Union([t.String({ minLength: 1, maxLength: 65536 }), t.Null()])),
  },
  { additionalProperties: false },
)

export const ScopedSecretResultBodySchema = t.Object(
  {
    filters: t.Optional(t.Union([t.Array(SecretFilterBodySchema), t.Null()])),
    id: t.Optional(t.String({ format: 'uuid' })),
    lastModified: t.Optional(t.Date()),
    notes: t.Optional(t.Union([t.String(), t.Null()])),
    scope: t.Optional(SecretScopeSchema),
    secretName: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(SecretTypeSchema),
  },
  { additionalProperties: false },
)

export const ScopedUpdateSecretBodySchema = t.Object(
  {
    filters: t.Optional(t.Union([t.Array(SecretFilterBodySchema), t.Null()])),
    notes: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 200 }), t.Null()])),
    scope: t.Optional(SecretScopeSchema),
    secretName: t.Optional(
      t.Union([t.String({ pattern: '^(?!CLOUDENV.*$)[a-zA-Z_][a-zA-Z0-9_]{0,199}$' }), t.Null()]),
    ),
    value: t.Optional(t.Union([t.String({ minLength: 1, maxLength: 65536 }), t.Null()])),
  },
  { additionalProperties: false },
)

export const SystemConfigurationResponseSchema = t.Object(
  {
    comment: t.Optional(t.Union([t.String(), t.Null()])),
    key: t.Optional(t.Union([t.String(), t.Null()])),
    value: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const TelemetryDataSchema = t.Object(
  {
    level: t.Optional(t.Union([t.String(), t.Null()])),
    message: t.Optional(t.Union([t.String(), t.Null()])),
    optionalValues: t.Optional(
      t.Union([t.Record(t.String(), t.Union([t.String(), t.Null()])), t.Null()]),
    ),
    time: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const TenantInfoResultSchema = t.Object(
  { id: t.Optional(t.String({ format: 'uuid' })) },
  { additionalProperties: false },
)

export const TunnelPortInfoResultSchema = t.Object(
  {
    portVisibility: t.Optional(t.Union([t.String(), t.Null()])),
    tunnelToken: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const UnderInvestigationResponseBodySchema = t.Object(
  {
    investigationStarted: t.Optional(t.Union([t.Date(), t.Null()])),
    resourceId: t.Optional(t.Union([t.String(), t.Null()])),
    underInvestigation: t.Optional(t.Boolean()),
    updated: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const UnfilteredCloudEnvironmentResultSchema = t.Object(
  {
    accessToken: t.Optional(t.Union([t.String(), t.Null()])),
    active: t.Optional(t.Date()),
    autoShutdownDelayMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    billableOwnerType: t.Optional(BillableOwnerTypeSchema),
    clientUsage: t.Optional(ClientUsageSessionSchema),
    connection: t.Optional(ConnectionInfoBodySchema),
    container: t.Optional(ContainerInfoBodySchema),
    containerImage: t.Optional(t.Union([t.String(), t.Null()])),
    createFromPrebuild: t.Optional(t.Boolean()),
    created: t.Optional(t.Date()),
    displayStorageUtilizationInKb: t.Optional(t.Boolean()),
    exportedBlobUrl: t.Optional(t.Union([t.String(), t.Null()])),
    failoverDetails: t.Optional(FailoverDetailsSchema),
    features: t.Optional(
      t.Union([t.Record(t.String(), t.Union([t.String(), t.Null()])), t.Null()]),
    ),
    friendlyName: t.Optional(t.Union([t.String(), t.Null()])),
    gitStatus: t.Optional(GitStatusSchema),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    lastStateUpdateReason: t.Optional(t.Union([t.String(), t.Null()])),
    lastUsed: t.Optional(t.Union([t.Date(), t.Null()])),
    location: t.Optional(t.Union([t.String(), t.Null()])),
    organizationId: t.Optional(t.Union([t.String(), t.Null()])),
    ownerId: t.Optional(t.Union([t.String(), t.Null()])),
    planId: t.Optional(t.Union([t.String(), t.Null()])),
    platform: t.Optional(t.Union([t.String(), t.Null()])),
    portForwardingConnection: t.Optional(ConnectionInfoBodySchema),
    prebuildType: t.Optional(t.Union([t.String(), t.Null()])),
    recentFolders: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    resourceTier: t.Optional(ConsumerTypeSchema),
    runtimeConstraints: t.Optional(RuntimeConstraintsBodySchema),
    seed: t.Optional(SeedInfoBodySchema),
    skuDisplayName: t.Optional(t.Union([t.String(), t.Null()])),
    skuName: t.Optional(t.Union([t.String(), t.Null()])),
    state: t.Optional(t.Union([t.String(), t.Null()])),
    storageUtilizationInKb: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    subscriptionData: t.Optional(SubscriptionDataSchema),
    templateStatus: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(t.Union([t.String(), t.Null()])),
    updated: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const UpdateCloudEnvironmentBodySchema = t.Object(
  {
    autoShutdownDelayMinutes: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    failoverDetails: t.Optional(FailoverDetailsSchema),
    friendlyName: t.Optional(t.Union([t.String(), t.Null()])),
    planAccessToken: t.Optional(t.Union([t.String(), t.Null()])),
    planId: t.Optional(t.Union([t.String(), t.Null()])),
    skuName: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const UpdatePoolGroupBodySchema = t.Object(
  {
    displayName: t.String(),
    tags: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
  },
  { additionalProperties: false },
)

export const UpdatePrebuildTemplateBodySchema = t.Object(
  { isSuccess: t.Boolean() },
  { additionalProperties: false },
)

export const UpdatePrebuildTemplateVersionsBodySchema = t.Object(
  {
    branchName: t.String(),
    devContainerPath: t.Optional(t.Union([t.String(), t.Null()])),
    maxPrebuildTemplateVersions: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    repoId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  },
  { additionalProperties: false },
)

export const UpdateSystemConfigurationBodySchema = t.Object(
  {
    comment: t.Optional(t.Union([t.String(), t.Null()])),
    key: t.Optional(t.Union([t.String(), t.Null()])),
    value: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const UpdateUserSecretsRequestBodySchema = t.Object(
  { secrets: t.Optional(t.Union([t.Array(SecretDataBodySchema), t.Null()])) },
  { additionalProperties: false },
)

export const VMConnectionTypeSchema = t.UnionEnum(['0 (LiveShare)', '1 (WVD)'], {
  default: undefined,
})

export const VMConnectionInfoSchema = t.Object(
  {
    connectionType: t.Optional(VMConnectionTypeSchema),
    liveShareWorkspaceId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const VMStatusSchema = t.UnionEnum(
  ['0 (Provisioning)', '1 (Ready)', '2 (Stopped)', '3 (Deleted)'],
  { default: undefined },
)

export const VMResultSchema = t.Object(
  {
    connection: t.Optional(VMConnectionInfoSchema),
    provisioningStatus: t.Optional(ProvisioningStatusResultSchema),
    status: t.Optional(VMStatusSchema),
  },
  { additionalProperties: false },
)

export const VmLogsUploadInfoSchema = t.Object(
  {
    containerName: t.Optional(t.Union([t.String(), t.Null()])),
    message: t.Optional(t.Union([t.String(), t.Null()])),
    pathInContainer: t.Optional(t.Union([t.String(), t.Null()])),
    storageUri: t.Optional(t.Union([t.String(), t.Null()])),
    vmResourceId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)
