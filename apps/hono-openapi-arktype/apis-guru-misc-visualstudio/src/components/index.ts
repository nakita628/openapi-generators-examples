import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const PrivacyEnumSchema = type("'0 (Private)' | '1 (Public)' | '2 (Org)'").configure({
  ref: 'PrivacyEnum',
})

export type PrivacyEnum = typeof PrivacyEnumSchema.infer

export const TunnelTypeSchema = type("'0 (Basis)' | '1 (Liveshare)'").configure({
  ref: 'TunnelType',
})

export type TunnelType = typeof TunnelTypeSchema.infer

export const AddForwardedPortSettingsSchema = type({
  'privacy?': PrivacyEnumSchema,
  'tunnelType?': TunnelTypeSchema,
  '+': 'reject',
}).configure({ ref: 'AddForwardedPortSettings' })

export type AddForwardedPortSettings = typeof AddForwardedPortSettingsSchema.infer

export const AgentResponseSchema = type({
  'assetUri?': 'string | null',
  'family?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'AgentResponse' })

export type AgentResponse = typeof AgentResponseSchema.infer

export const AvailableSettingsResultSchema = type({
  'sku?': 'string[] | null',
  '+': 'reject',
}).configure({ ref: 'AvailableSettingsResult' })

export type AvailableSettingsResult = typeof AvailableSettingsResultSchema.infer

export const AzureLocationSchema = type
  .enumerated(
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
  )
  .configure({ ref: 'AzureLocation' })

export type AzureLocation = typeof AzureLocationSchema.infer

export const VsoPlanInfoSchema = type({
  'location?': AzureLocationSchema,
  'name?': 'string | null',
  'providerNamespace?': 'string | null',
  'resourceGroup?': 'string | null',
  'resourceId?': 'string | null',
  'subscription?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'VsoPlanInfo' })

export type VsoPlanInfo = typeof VsoPlanInfoSchema.infer

export const CloudEnvironmentStateSchema = type
  .enumerated(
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
  )
  .configure({ ref: 'CloudEnvironmentState' })

export type CloudEnvironmentState = typeof CloudEnvironmentStateSchema.infer

export const ComputeUsageDetailSchema = type({
  'sku?': 'string | null',
  'usage?': 'number',
  '+': 'reject',
}).configure({ ref: 'ComputeUsageDetail' })

export type ComputeUsageDetail = typeof ComputeUsageDetailSchema.infer

export const StorageUsageDetailSchema = type({
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sizeInKB?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'sku?': 'string | null',
  'usage?': 'number',
  '+': 'reject',
}).configure({ ref: 'StorageUsageDetail' })

export type StorageUsageDetail = typeof StorageUsageDetailSchema.infer

export const ResourceUsageDetailSchema = type({
  'compute?': type(type(ComputeUsageDetailSchema).array()).or('null'),
  'storage?': type(type(StorageUsageDetailSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'ResourceUsageDetail' })

export type ResourceUsageDetail = typeof ResourceUsageDetailSchema.infer

export const SkuSchema = type({
  'name?': 'string | null',
  'tier?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'Sku' })

export type Sku = typeof SkuSchema.infer

export const EnvironmentUsageSchema = type({
  'endState?': CloudEnvironmentStateSchema,
  'id?': 'string | null',
  'resourceUsage?': ResourceUsageDetailSchema,
  'sku?': SkuSchema,
  '+': 'reject',
}).configure({ ref: 'EnvironmentUsage' })

export type EnvironmentUsage = typeof EnvironmentUsageSchema.infer

export const BillSummarySchema = type({
  'billGenerationTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'environmentId?': 'string | null',
  'id?': 'string | null',
  'location?': AzureLocationSchema,
  'partitionKey?': 'string | null',
  'periodEnd?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'periodStart?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'plan?': VsoPlanInfoSchema,
  'usage?': type(type({ '[string]': 'number' })).or('null'),
  'usageDetail?': type(type(EnvironmentUsageSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'BillSummary' })

export type BillSummary = typeof BillSummarySchema.infer

export const BillableOwnerTypeSchema = type("'0 (User)' | '1 (Organization)'").configure({
  ref: 'BillableOwnerType',
})

export type BillableOwnerType = typeof BillableOwnerTypeSchema.infer

export const BillableOwnerBodySchema = type({
  'id?': 'string | null',
  'login?': 'string | null',
  'type?': BillableOwnerTypeSchema,
  '+': 'reject',
}).configure({ ref: 'BillableOwnerBody' })

export type BillableOwnerBody = typeof BillableOwnerBodySchema.infer

export const BillingPropertiesSchema = type({
  'billingType?': 'string | null',
  'channelType?': 'string | null',
  'paymentType?': 'string | null',
  'tier?': 'string | null',
  'workloadType?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'BillingProperties' })

export type BillingProperties = typeof BillingPropertiesSchema.infer

export const ChangeResourceDeletionRequestBodySchema = type({
  'comment?': 'string | null',
  'enabled?': 'boolean',
  'poolCode?': 'string | null',
  'poolType?': 'string | null',
  'region?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ChangeResourceDeletionRequestBody' })

export type ChangeResourceDeletionRequestBody = typeof ChangeResourceDeletionRequestBodySchema.infer

export const UserIdentitySchema = type({ userPrincipalName: 'string', '+': 'reject' }).configure({
  ref: 'UserIdentity',
})

export type UserIdentity = typeof UserIdentitySchema.infer

export const ClaimVMBodySchema = type({ user: UserIdentitySchema, '+': 'reject' }).configure({
  ref: 'ClaimVMBody',
})

export type ClaimVMBody = typeof ClaimVMBodySchema.infer

export const ClientUsageDataSchema = type({
  'activeMinutes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lastActivity?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'ClientUsageData' })

export type ClientUsageData = typeof ClientUsageDataSchema.infer

export const ClientUsageSessionSchema = type({
  'sessionId?': 'string | null',
  'usageData?': type(type({ '[string]': ClientUsageDataSchema })).or('null'),
  '+': 'reject',
}).configure({ ref: 'ClientUsageSession' })

export type ClientUsageSession = typeof ClientUsageSessionSchema.infer

export const CloudEnvironmentFolderBodySchema = type({
  'recentFolderPaths?': 'string[] | null',
  '+': 'reject',
}).configure({ ref: 'CloudEnvironmentFolderBody' })

export type CloudEnvironmentFolderBody = typeof CloudEnvironmentFolderBodySchema.infer

export const TunnelPropertiesSchema = type({
  'clusterId?': 'string | null',
  'connectAccessToken?': 'string | null',
  'domain?': 'string | null',
  'managePortsAccessToken?': 'string | null',
  'serviceUri?': 'string | null',
  'tunnelId?': 'string | null',
  'tunnelName?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'TunnelProperties' })

export type TunnelProperties = typeof TunnelPropertiesSchema.infer

export const ConnectionInfoBodySchema = type({
  'connectionServiceUri?': 'string | null',
  'connectionSessionId?': 'string | null',
  'connectionSessionPath?': 'string | null',
  'hostPublicKeys?': 'string[] | null',
  'relayEndpoint?': 'string | null',
  'relaySasToken?': 'string | null',
  'sessionToken?': 'string | null',
  'tunnelProperties?': TunnelPropertiesSchema,
  '+': 'reject',
}).configure({ ref: 'ConnectionInfoBody' })

export type ConnectionInfoBody = typeof ConnectionInfoBodySchema.infer

export const ContainerInfoBodySchema = type({
  'id?': 'string | null',
  'schemaVersion?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ContainerInfoBody' })

export type ContainerInfoBody = typeof ContainerInfoBodySchema.infer

export const FailoverDetailsSchema = type({
  'failoverEnabled?': 'boolean',
  'failoverRegion?': AzureLocationSchema,
  '+': 'reject',
}).configure({ ref: 'FailoverDetails' })

export type FailoverDetails = typeof FailoverDetailsSchema.infer

export const GitStatusSchema = type({
  'ahead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'behind?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'branch?': 'string | null',
  'commit?': 'string | null',
  'hasUncommittedChanges?': 'boolean',
  'hasUnpushedChanges?': 'boolean',
  'noGitRepo?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'GitStatus' })

export type GitStatus = typeof GitStatusSchema.infer

export const ConsumerTypeSchema = type(
  "'0 (None)' | '1 (System)' | '2 (Trusted)' | '4 (Neutral)' | '8 (Untrusted)' | '9 (Test)'",
).configure({ ref: 'ConsumerType' })

export type ConsumerType = typeof ConsumerTypeSchema.infer

export const RuntimeConstraintsBodySchema = type({
  'allowedPortPrivacySettings?': type(type(PrivacyEnumSchema).array()).or('null'),
  'imageAllowList?': 'string[] | null',
  '+': 'reject',
}).configure({ ref: 'RuntimeConstraintsBody' })

export type RuntimeConstraintsBody = typeof RuntimeConstraintsBodySchema.infer

export const GitConfigOptionsBodySchema = type({
  'userEmail?': 'string | null',
  'userName?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'GitConfigOptionsBody' })

export type GitConfigOptionsBody = typeof GitConfigOptionsBodySchema.infer

export const RepositoryInfoBodySchema = type({
  'branchName?': 'string | null',
  'commitId?': 'string | null',
  'createType?': 'string | null',
  'diskUsage?': 'string | null',
  'name?': 'string | null',
  'owner?': 'string | null',
  'prebuildHash?': 'string | null',
  'repoId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'url?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'RepositoryInfoBody' })

export type RepositoryInfoBody = typeof RepositoryInfoBodySchema.infer

export const SeedInfoBodySchema = type({
  'cloneUrl?': 'string | null',
  'gitConfig?': GitConfigOptionsBodySchema,
  'recurseClone?': 'boolean',
  'repository?': RepositoryInfoBodySchema,
  'seedMoniker?': 'string | null',
  'seedType?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'SeedInfoBody' })

export type SeedInfoBody = typeof SeedInfoBodySchema.infer

export const SubscriptionDataSchema = type({
  'computeQuota?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'computeUsage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'subscriptionId?': 'string | null',
  'subscriptionState?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'SubscriptionData' })

export type SubscriptionData = typeof SubscriptionDataSchema.infer

export const CloudEnvironmentResultSchema = type({
  'accessToken?': 'string | null',
  'active?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'autoShutdownDelayMinutes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'billableOwnerType?': BillableOwnerTypeSchema,
  'clientUsage?': ClientUsageSessionSchema,
  'connection?': ConnectionInfoBodySchema,
  'container?': ContainerInfoBodySchema,
  'containerImage?': 'string | null',
  'createFromPrebuild?': 'boolean',
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'displayStorageUtilizationInKb?': 'boolean',
  'exportedBlobUrl?': 'string | null',
  'failoverDetails?': FailoverDetailsSchema,
  'features?': type(type({ '[string]': 'string | null' })).or('null'),
  'friendlyName?': 'string | null',
  'gitStatus?': GitStatusSchema,
  'id?': 'string | null',
  'lastStateUpdateReason?': 'string | null',
  'lastUsed?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'location?': 'string | null',
  'organizationId?': 'string | null',
  'ownerId?': 'string | null',
  'planId?': 'string | null',
  'platform?': 'string | null',
  'portForwardingConnection?': ConnectionInfoBodySchema,
  'prebuildType?': 'string | null',
  'recentFolders?': 'string[] | null',
  'resourceTier?': ConsumerTypeSchema,
  'runtimeConstraints?': RuntimeConstraintsBodySchema,
  'seed?': SeedInfoBodySchema,
  'skuDisplayName?': 'string | null',
  'skuName?': 'string | null',
  'state?': 'string | null',
  'storageUtilizationInKb?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'subscriptionData?': SubscriptionDataSchema,
  'templateStatus?': 'string | null',
  'type?': 'string | null',
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'CloudEnvironmentResult' })

export type CloudEnvironmentResult = typeof CloudEnvironmentResultSchema.infer

export const CollectedDataSchema = type({
  'environmentId?': 'string | null',
  'name?': 'string | null',
  'parentActivityId?': 'string | null',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'CollectedData' })

export type CollectedData = typeof CollectedDataSchema.infer

export const ContainerInfoSchema = type({
  'id?': 'string | null',
  'imageName?': 'string | null',
  'schemaVersion?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ContainerInfo' })

export type ContainerInfo = typeof ContainerInfoSchema.infer

export const ExperimentalFeaturesBodySchema = type({
  'enableDynamicHttpsDetection?': 'boolean',
  'queueResourceAllocation?': 'boolean',
  'usePrebuildFastPathIfAvailable?': 'boolean',
  'usePrebuiltImages?': 'boolean',
  'useStorageV2?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'ExperimentalFeaturesBody' })

export type ExperimentalFeaturesBody = typeof ExperimentalFeaturesBodySchema.infer

export const IdentityBodySchema = type({
  'displayName?': 'string | null',
  'id?': 'string | null',
  'userName?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'IdentityBody' })

export type IdentityBody = typeof IdentityBodySchema.infer

export const NetmonCorrelationDataBodySchema = type({
  'billableOwnerCreatedAt?': 'string | null',
  'billableOwnerDatabaseId?': 'string | null',
  'billableOwnerGlobalRelayId?': 'string | null',
  'billableOwnerPlan?': 'string | null',
  'ownerCreatedAt?': 'string | null',
  'ownerDatabaseId?': 'string | null',
  'ownerGlobalRelayId?': 'string | null',
  'ownerPlan?': 'string | null',
  'repositoryCreatedAt?': 'string | null',
  'repositoryDatabaseId?': 'string | null',
  'repositoryGlobalRelayId?': 'string | null',
  'repositoryPrivate?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'NetmonCorrelationDataBody' })

export type NetmonCorrelationDataBody = typeof NetmonCorrelationDataBodySchema.infer

export const PersonalizationInfoBodySchema = type({
  'dotfilesInstallCommand?': 'string | null',
  'dotfilesRepository?': 'string | null',
  'dotfilesTargetPath?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'PersonalizationInfoBody' })

export type PersonalizationInfoBody = typeof PersonalizationInfoBodySchema.infer

export const SecretTypeSchema = type(
  "'1 (EnvironmentVariable)' | '2 (ContainerRegistry)'",
).configure({ ref: 'SecretType' })

export type SecretType = typeof SecretTypeSchema.infer

export const SecretDataBodySchema = type({
  'name?': 'string | null',
  'type?': SecretTypeSchema,
  'value?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters')),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'SecretDataBody' })

export type SecretDataBody = typeof SecretDataBodySchema.infer

export const CreateCloudEnvironmentBodySchema = type({
  'analyticsTrackingId?': 'string | null',
  'autoShutdownDelayMinutes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'billableOwner?': BillableOwnerBodySchema,
  'connection?': ConnectionInfoBodySchema,
  'containerImage?': 'string | null',
  'createAsPrebuild?': 'boolean',
  'devContainerJson?': 'string | null',
  'devContainerPath?': 'string | null',
  'experimentalFeatures?': ExperimentalFeaturesBodySchema,
  'features?': type(type({ '[string]': 'string | null' })).or('null'),
  friendlyName: 'string',
  'gitHubApiUrl?': 'string | null',
  'gitHubAppUrl?': 'string | null',
  'gitHubPfsAuthEndpoint?': 'string | null',
  'githubEnvironmentEndpoint?': 'string | null',
  'hasDevcontainerJson?': 'boolean',
  'identity?': IdentityBodySchema,
  'label?': 'string | null',
  'location?': 'string | null',
  'netmonCorrelationData?': NetmonCorrelationDataBodySchema,
  'personalization?': PersonalizationInfoBodySchema,
  'planId?': 'string | null',
  'platform?': 'string | null',
  'runtimeConstraints?': RuntimeConstraintsBodySchema,
  'secrets?': type(type(SecretDataBodySchema).array()).or('null'),
  'seed?': SeedInfoBodySchema,
  'skuName?': 'string | null',
  'testAccount?': 'boolean',
  type: 'string',
  'userTier?': 'string | null',
  'workingDirectory?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'CreateCloudEnvironmentBody' })

export type CreateCloudEnvironmentBody = typeof CreateCloudEnvironmentBodySchema.infer

export const PrebuildEnvironmentOptionsSchema = type({
  'correlationId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'PrebuildEnvironmentOptions' })

export type PrebuildEnvironmentOptions = typeof PrebuildEnvironmentOptionsSchema.infer

export const CreateEnvironmentPoolResourceBodySchema = type({
  'environmentOptions?': PrebuildEnvironmentOptionsSchema,
  'secrets?': type(type(SecretDataBodySchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'CreateEnvironmentPoolResourceBody' })

export type CreateEnvironmentPoolResourceBody = typeof CreateEnvironmentPoolResourceBodySchema.infer

export const CreateEnvironmentStateChangeBodySchema = type({
  'newValue?': CloudEnvironmentStateSchema,
  'oldValue?': CloudEnvironmentStateSchema,
  'time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'CreateEnvironmentStateChangeBody' })

export type CreateEnvironmentStateChangeBody = typeof CreateEnvironmentStateChangeBodySchema.infer

export const DomainUserCredentialsSchema = type({
  domain: 'string',
  'organizationalUnit?': 'string | null',
  passwordSecretIdentifier: 'string',
  userName: 'string',
  '+': 'reject',
}).configure({ ref: 'DomainUserCredentials' })

export type DomainUserCredentials = typeof DomainUserCredentialsSchema.infer

export const HotPoolSettingsSchema = type({
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'HotPoolSettings' })

export type HotPoolSettings = typeof HotPoolSettingsSchema.infer

export const VMDiskTypeSchema = type(
  "'0 (StandardHDD)' | '1 (StandardSSD)' | '2 (PremiumSSD)'",
).configure({ ref: 'VMDiskType' })

export type VMDiskType = typeof VMDiskTypeSchema.infer

export const VMSpecsSchema = type({
  diskType: VMDiskTypeSchema,
  imageResourceId: 'string',
  size: 'string',
  subnetResourceId: 'string',
  '+': 'reject',
}).configure({ ref: 'VMSpecs' })

export type VMSpecs = typeof VMSpecsSchema.infer

export const CreateOrUpdatePoolBodySchema = type({
  'domainUserCredentials?': DomainUserCredentialsSchema,
  'hotPoolSettings?': HotPoolSettingsSchema,
  poolGroupName: 'string',
  'tags?': type(type({ '[string]': 'string' })).or('null'),
  'userGroupName?': 'string | null',
  vmSpecs: VMSpecsSchema,
  '+': 'reject',
}).configure({ ref: 'CreateOrUpdatePoolBody' })

export type CreateOrUpdatePoolBody = typeof CreateOrUpdatePoolBodySchema.infer

export const CreatePoolGroupBodySchema = type({
  displayName: 'string',
  region: AzureLocationSchema,
  'tags?': type(type({ '[string]': 'string' })).or('null'),
  '+': 'reject',
}).configure({ ref: 'CreatePoolGroupBody' })

export type CreatePoolGroupBody = typeof CreatePoolGroupBodySchema.infer

export const StorageTypeSchema = type("'0 (V1)' | '1 (V2)'").configure({ ref: 'StorageType' })

export type StorageType = typeof StorageTypeSchema.infer

export const PrebuildTemplateInfoSchema = type({
  'container?': ContainerInfoSchema,
  'prebuildConfigurationId?': 'string | null',
  'templateSizeInGB?': 'number',
  'totalTimeSavingsInSeconds?': 'string | null',
  'workFlowRunId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'PrebuildTemplateInfo' })

export type PrebuildTemplateInfo = typeof PrebuildTemplateInfoSchema.infer

export const CreatePrebuildTemplateBodySchema = type({
  'devContainerPath?': 'string | null',
  'experimentalFeatures?': ExperimentalFeaturesBodySchema,
  'features?': type(type({ '[string]': 'string | null' })).or('null'),
  friendlyName: 'string',
  'planId?': 'string | null',
  'seed?': SeedInfoBodySchema,
  'storageType?': StorageTypeSchema,
  'templateInfo?': PrebuildTemplateInfoSchema,
  '+': 'reject',
}).configure({ ref: 'CreatePrebuildTemplateBody' })

export type CreatePrebuildTemplateBody = typeof CreatePrebuildTemplateBodySchema.infer

export const CreateTemplateResultSchema = type({
  'properties?': type(type({ '[string]': 'string | null' })).or('null'),
  'sasUrl?': 'string | null',
  'templateId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'CreateTemplateResult' })

export type CreateTemplateResult = typeof CreateTemplateResultSchema.infer

export const DelegateIdentitySchema = type({
  'displayName?': 'string | null',
  'id?': 'string | null',
  'username?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'DelegateIdentity' })

export type DelegateIdentity = typeof DelegateIdentitySchema.infer

export const DeletePrebuildTemplatesBodySchema = type({
  branchName: 'string',
  'devContainerPath?': 'string | null',
  'prebuildConfigurationId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  repoId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
}).configure({ ref: 'DeletePrebuildTemplatesBody' })

export type DeletePrebuildTemplatesBody = typeof DeletePrebuildTemplatesBodySchema.infer

export const EnvironmentBillingInfoSchema = type({
  'id?': 'string | null',
  'name?': 'string | null',
  'sku?': SkuSchema,
  'userId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'EnvironmentBillingInfo' })

export type EnvironmentBillingInfo = typeof EnvironmentBillingInfoSchema.infer

export const EnvironmentRegistrationCallbackPayloadBodySchema = type({
  'sessionId?': 'string | null',
  'sessionPath?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'EnvironmentRegistrationCallbackPayloadBody' })

export type EnvironmentRegistrationCallbackPayloadBody =
  typeof EnvironmentRegistrationCallbackPayloadBodySchema.infer

export const EnvironmentRegistrationCallbackBodySchema = type({
  'payload?': EnvironmentRegistrationCallbackPayloadBodySchema,
  type: 'string',
  '+': 'reject',
}).configure({ ref: 'EnvironmentRegistrationCallbackBody' })

export type EnvironmentRegistrationCallbackBody =
  typeof EnvironmentRegistrationCallbackBodySchema.infer

export const EnvironmentStateChangeSchema = type({
  'environment?': EnvironmentBillingInfoSchema,
  'id?': 'string | null',
  'newValue?': CloudEnvironmentStateSchema,
  'oldValue?': CloudEnvironmentStateSchema,
  'partitionKey?': 'string | null',
  'time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'EnvironmentStateChange' })

export type EnvironmentStateChange = typeof EnvironmentStateChangeSchema.infer

export const HeartBeatBodySchema = type({
  'agentVersion?': 'string | null',
  'collectedDataList?': type(type(CollectedDataSchema).array()).or('null'),
  'environmentId?': 'string | null',
  'resourceId?': 'string.uuid',
  'timeStamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'HeartBeatBody' })

export type HeartBeatBody = typeof HeartBeatBodySchema.infer

export const IssueDelegatePlanAccessTokenBodySchema = type({
  'environmentIds?': 'string[] | null',
  'expiration?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'identity?': DelegateIdentitySchema,
  'portNumbers?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'scope?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'IssueDelegatePlanAccessTokenBody' })

export type IssueDelegatePlanAccessTokenBody = typeof IssueDelegatePlanAccessTokenBodySchema.infer

export const SkuInfoResultSchema = type({
  'availableSettings?': AvailableSettingsResultSchema,
  'displayName?': 'string | null',
  'name?': 'string | null',
  'os?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'SkuInfoResult' })

export type SkuInfoResult = typeof SkuInfoResultSchema.infer

export const LocationInfoResultSchema = type({
  'skus?': type(type(SkuInfoResultSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'LocationInfoResult' })

export type LocationInfoResult = typeof LocationInfoResultSchema.infer

export const LocationsResultSchema = type({
  'available?': type(type(AzureLocationSchema).array()).or('null'),
  'current?': AzureLocationSchema,
  'hostnames?': type(type({ '[string]': 'string | null' })).or('null'),
  '+': 'reject',
}).configure({ ref: 'LocationsResult' })

export type LocationsResult = typeof LocationsResultSchema.infer

export const MessageCodesSchema = type
  .enumerated(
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
  )
  .configure({ ref: 'MessageCodes' })

export type MessageCodes = typeof MessageCodesSchema.infer

export const NetworkSettingsResourcePropertiesSchema = type({
  'subnetId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'NetworkSettingsResourceProperties' })

export type NetworkSettingsResourceProperties = typeof NetworkSettingsResourcePropertiesSchema.infer

export const NetworkSettingsResourceSchema = type({
  'id?': 'string | null',
  'location?': 'string | null',
  'name?': 'string | null',
  'properties?': NetworkSettingsResourcePropertiesSchema,
  'provisioningState?': 'string | null',
  'tags?': type(type({ '[string]': 'string' })).or('null'),
  'type?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'NetworkSettingsResource' })

export type NetworkSettingsResource = typeof NetworkSettingsResourceSchema.infer

export const NetworkSettingsResourceListSchema = type({
  'value?': type(type(NetworkSettingsResourceSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'NetworkSettingsResourceList' })

export type NetworkSettingsResourceList = typeof NetworkSettingsResourceListSchema.infer

export const NotificationDataBodySchema = type({
  'details?': 'string | null',
  'displayMode?': 'string | null',
  'message?': 'string | null',
  'modal?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'NotificationDataBody' })

export type NotificationDataBody = typeof NotificationDataBodySchema.infer

export const PlanResourceIdentitySchema = type({
  'principalId?': 'string.uuid | null',
  'tenantId?': 'string.uuid | null',
  'type?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'PlanResourceIdentity' })

export type PlanResourceIdentity = typeof PlanResourceIdentitySchema.infer

export const PlanResourceKeyVaultPropertiesSchema = type({
  'keyName?': 'string | null',
  'keyVaultUri?': 'string | null',
  'keyVersion?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'PlanResourceKeyVaultProperties' })

export type PlanResourceKeyVaultProperties = typeof PlanResourceKeyVaultPropertiesSchema.infer

export const PlanResourceEncryptionPropertiesSchema = type({
  'keySource?': 'string | null',
  'keyVaultProperties?': PlanResourceKeyVaultPropertiesSchema,
  '+': 'reject',
}).configure({ ref: 'PlanResourceEncryptionProperties' })

export type PlanResourceEncryptionProperties = typeof PlanResourceEncryptionPropertiesSchema.infer

export const VnetPropertiesSchema = type({ 'subnetId?': 'string | null', '+': 'reject' }).configure(
  { ref: 'VnetProperties' },
)

export type VnetProperties = typeof VnetPropertiesSchema.infer

export const PlanResourcePropertiesSchema = type({
  'defaultCodespaceSku?': 'string | null',
  'defaultEnvironmentSku?': 'string | null',
  'encryption?': PlanResourceEncryptionPropertiesSchema,
  'userId?': 'string | null',
  'vnetProperties?': VnetPropertiesSchema,
  '+': 'reject',
}).configure({ ref: 'PlanResourceProperties' })

export type PlanResourceProperties = typeof PlanResourcePropertiesSchema.infer

export const PlanResourceSchema = type({
  'id?': 'string | null',
  'identity?': PlanResourceIdentitySchema,
  'location?': 'string | null',
  'name?': 'string | null',
  'properties?': PlanResourcePropertiesSchema,
  'provisioningState?': 'string | null',
  'tags?': type(type({ '[string]': 'string' })).or('null'),
  'type?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'PlanResource' })

export type PlanResource = typeof PlanResourceSchema.infer

export const PlanResourceHeadersSchema = type({
  'clientTenantId?': 'string.uuid | null',
  'homeTenantId?': 'string.uuid | null',
  'identityPrincipalId?': 'string.uuid | null',
  'identityUrl?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'PlanResourceHeaders' })

export type PlanResourceHeaders = typeof PlanResourceHeadersSchema.infer

export const PlanResourceListSchema = type({
  'value?': type(type(PlanResourceSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'PlanResourceList' })

export type PlanResourceList = typeof PlanResourceListSchema.infer

export const PlanResourceUpdateBodySchema = type({
  'identity?': PlanResourceIdentitySchema,
  'properties?': PlanResourcePropertiesSchema,
  '+': 'reject',
}).configure({ ref: 'PlanResourceUpdateBody' })

export type PlanResourceUpdateBody = typeof PlanResourceUpdateBodySchema.infer

export const PrebuildModeSchema = type(
  "'0 (None)' | '1 (Blob)' | '2 (CodespacePool)' | '3 (StoragePool)' | '4 (CodespaceAndStoragePool)'",
).configure({ ref: 'PrebuildMode' })

export type PrebuildMode = typeof PrebuildModeSchema.infer

export const PoolSchema = type({
  'poolType?': PrebuildModeSchema,
  'skuName?': 'string | null',
  'targetCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
}).configure({ ref: 'Pool' })

export type Pool = typeof PoolSchema.infer

export const PoolConfigRequestBodySchema = type({
  'comment?': 'string | null',
  'maxTargetCount?': 'string | null',
  'minTargetCount?': 'string | null',
  'poolCode?': 'string | null',
  'poolType?': 'string | null',
  'region?': 'string | null',
  'targetCount?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'PoolConfigRequestBody' })

export type PoolConfigRequestBody = typeof PoolConfigRequestBodySchema.infer

export const ResourceSubtypeSchema = type(
  "'0 (Default)' | '2 (ShrunkBlob)' | '3 (FullBlob)' | '4 (UserParametersBlob)' | '5 (PrebuildHash)' | '6 (VnetInjected)'",
).configure({ ref: 'ResourceSubtype' })

export type ResourceSubtype = typeof ResourceSubtypeSchema.infer

export const ResourceTypeSchema = type(
  "'1 (ComputeVM)' | '2 (StorageFileShare)' | '3 (StorageArchive)' | '4 (KeyVault)' | '5 (OSDisk)' | '6 (NetworkInterface)' | '7 (InputQueue)' | '8 (Snapshot)' | '9 (PoolQueue)' | '10 (VirtualNetwork)' | '11 (NetworkSecurityGroup)' | '12 (LiveShareWorkspace)' | '13 (BasisTunnel)' | '14 (StorageBlockBlob)' | '15 (DataDisk)' | '16 (PortForwardingWorkspace)'",
).configure({ ref: 'ResourceType' })

export type ResourceType = typeof ResourceTypeSchema.infer

export const PoolDefinitionInputSchema = type({
  dimensions: type({ '[string]': 'string | null' }),
  isEnabled: 'boolean',
  location: AzureLocationSchema,
  'logicalSkus?': 'string[] | null',
  subtype: ResourceSubtypeSchema,
  targetCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  type: ResourceTypeSchema,
  '+': 'reject',
}).configure({ ref: 'PoolDefinitionInput' })

export type PoolDefinitionInput = typeof PoolDefinitionInputSchema.infer

export const PoolGroupResultSchema = type({
  'displayName?': 'string | null',
  'region?': AzureLocationSchema,
  'tags?': type(type({ '[string]': 'string' })).or('null'),
  '+': 'reject',
}).configure({ ref: 'PoolGroupResult' })

export type PoolGroupResult = typeof PoolGroupResultSchema.infer

export const ProvisioningStatusResultSchema = type({
  'completedSteps?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'currentStepDescription?': 'string | null',
  'isReady?': 'boolean',
  'operationStartedTimeUtc?': 'string | null',
  'totalSteps?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
}).configure({ ref: 'ProvisioningStatusResult' })

export type ProvisioningStatusResult = typeof ProvisioningStatusResultSchema.infer

export const PoolResultSchema = type({
  'domainUserCredentials?': DomainUserCredentialsSchema,
  'hotPoolSettings?': HotPoolSettingsSchema,
  poolGroupName: 'string',
  'provisioningStatus?': ProvisioningStatusResultSchema,
  'tags?': type(type({ '[string]': 'string' })).or('null'),
  'userGroupName?': 'string | null',
  vmSpecs: VMSpecsSchema,
  '+': 'reject',
}).configure({ ref: 'PoolResult' })

export type PoolResult = typeof PoolResultSchema.infer

export const PoolSettingsBodySchema = type({
  'branchName?': 'string | null',
  'devContainerPath?': 'string | null',
  'pools?': type(type(PoolSchema).array()).or('null'),
  'repoId?': 'string | null',
  'storageType?': StorageTypeSchema,
  '+': 'reject',
}).configure({ ref: 'PoolSettingsBody' })

export type PoolSettingsBody = typeof PoolSettingsBodySchema.infer

export const PoolStatusResponseBodySchema = type({
  'allWithLatestVersion?': 'boolean',
  'isEnvironmentPool?': 'boolean',
  'location?': 'string | null',
  'poolCode?': 'string | null',
  'readyUnassignedCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'readyUnassignedLatestVersionCount?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'readyUnassignedNotLatestVersionAndIdleCount?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'readyUnassignedNotLatestVersionCount?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'resourceType?': 'string | null',
  'sku?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'PoolStatusResponseBody' })

export type PoolStatusResponseBody = typeof PoolStatusResponseBodySchema.infer

export const PrebuildReadinessResultSchema = type({
  'branchName?': 'string | null',
  'devContainerPath?': 'string | null',
  'location?': AzureLocationSchema,
  'poolSkus?': 'string[] | null',
  'prebuildHash?': 'string | null',
  'repoId?': 'string | null',
  'supportedSkus?': 'string[] | null',
  'templateSkus?': 'string[] | null',
  '+': 'reject',
}).configure({ ref: 'PrebuildReadinessResult' })

export type PrebuildReadinessResult = typeof PrebuildReadinessResultSchema.infer

export const PrebuildTemplateInfoResultSchema = type({
  'branchName?': 'string | null',
  'commitId?': 'string | null',
  'id?': 'string | null',
  'isPrebuild?': 'boolean | null',
  'lastUsedTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'logicalSkus?': 'string[] | null',
  'prebuildHash?': 'string | null',
  'repoId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'templateStatus?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'PrebuildTemplateInfoResult' })

export type PrebuildTemplateInfoResult = typeof PrebuildTemplateInfoResultSchema.infer

export const ProblemDetailsSchema = type({
  'detail?': 'string | null',
  'instance?': 'string | null',
  'status?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'title?': 'string | null',
  'type?': 'string | null',
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        ['detail', 'instance', 'status', 'title', 'type'].includes(key) ||
        type('unknown').allows(value),
    ),
  )
  .configure({ ref: 'ProblemDetails' })

export type ProblemDetails = typeof ProblemDetailsSchema.infer

export const ProfileSpecifierSchema = type({
  'oid?': 'string | null',
  'provider?': 'string | null',
  'tid?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ProfileSpecifier' })

export type ProfileSpecifier = typeof ProfileSpecifierSchema.infer

export const SubscriptionAccountOwnerSchema = type({
  'email?': 'string | null',
  'puid?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'SubscriptionAccountOwner' })

export type SubscriptionAccountOwner = typeof SubscriptionAccountOwnerSchema.infer

export const SubscriptionAdditionalPropertiesSchema = type({
  'billingProperties?': BillingPropertiesSchema,
  'resourceProviderProperties?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'SubscriptionAdditionalProperties' })

export type SubscriptionAdditionalProperties = typeof SubscriptionAdditionalPropertiesSchema.infer

export const StringStringKeyValuePairSchema = type({
  'key?': 'string | null',
  'value?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'StringStringKeyValuePair' })

export type StringStringKeyValuePair = typeof StringStringKeyValuePairSchema.infer

export const RPSubscriptionPropertiesSchema = type({
  'accountOwner?': SubscriptionAccountOwnerSchema,
  'additionalProperties?': SubscriptionAdditionalPropertiesSchema,
  'locationPlacementId?': 'string | null',
  'managedByTenants?': type(type(StringStringKeyValuePairSchema).array()).or('null'),
  'quotaId?': 'string | null',
  'registeredFeatures?': type(type(StringStringKeyValuePairSchema).array()).or('null'),
  'tenantId?': 'string.uuid',
  '+': 'reject',
}).configure({ ref: 'RPSubscriptionProperties' })

export type RPSubscriptionProperties = typeof RPSubscriptionPropertiesSchema.infer

export const RPSubscriptionNotificationSchema = type({
  'properties?': RPSubscriptionPropertiesSchema,
  'registrationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'state?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'RPSubscriptionNotification' })

export type RPSubscriptionNotification = typeof RPSubscriptionNotificationSchema.infer

export const RefreshProfileTelemetryPropertiesRequestSchema = type({
  'partner?': 'string | null',
  'tenantId?': 'string | null',
  'userIds?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'RefreshProfileTelemetryPropertiesRequest' })

export type RefreshProfileTelemetryPropertiesRequest =
  typeof RefreshProfileTelemetryPropertiesRequestSchema.infer

export const RefreshProfileTelemetryPropertiesResponseSchema = type({
  'failed?': type(type(ProfileSpecifierSchema).array()).or('null'),
  'succeeded?': type(type(ProfileSpecifierSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'RefreshProfileTelemetryPropertiesResponse' })

export type RefreshProfileTelemetryPropertiesResponse =
  typeof RefreshProfileTelemetryPropertiesResponseSchema.infer

export const ReplayBillRequestBodySchema = type({
  'endTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'startTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'ReplayBillRequestBody' })

export type ReplayBillRequestBody = typeof ReplayBillRequestBodySchema.infer

export const SecretFilterTypeSchema = type("'1 (GitRepo)' | '2 (CodespaceName)'").configure({
  ref: 'SecretFilterType',
})

export type SecretFilterType = typeof SecretFilterTypeSchema.infer

export const SecretFilterBodySchema = type({
  'type?': SecretFilterTypeSchema,
  'value?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'SecretFilterBody' })

export type SecretFilterBody = typeof SecretFilterBodySchema.infer

export const SecretScopeSchema = type("'1 (Plan)' | '2 (User)'").configure({ ref: 'SecretScope' })

export type SecretScope = typeof SecretScopeSchema.infer

export const ScopedCreateSecretBodySchema = type({
  'filters?': type(type(SecretFilterBodySchema).array()).or('null'),
  'notes?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
  ).or('null'),
  'scope?': SecretScopeSchema,
  'secretName?': type(type('string').and(/^(?!CLOUDENV.*$)[a-zA-Z_][a-zA-Z0-9_]{0,199}$/)).or(
    'null',
  ),
  'type?': SecretTypeSchema,
  'value?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters')),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'ScopedCreateSecretBody' })

export type ScopedCreateSecretBody = typeof ScopedCreateSecretBodySchema.infer

export const ScopedSecretResultBodySchema = type({
  'filters?': type(type(SecretFilterBodySchema).array()).or('null'),
  'id?': 'string.uuid',
  'lastModified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'notes?': 'string | null',
  'scope?': SecretScopeSchema,
  'secretName?': 'string | null',
  'type?': SecretTypeSchema,
  '+': 'reject',
}).configure({ ref: 'ScopedSecretResultBody' })

export type ScopedSecretResultBody = typeof ScopedSecretResultBodySchema.infer

export const ScopedUpdateSecretBodySchema = type({
  'filters?': type(type(SecretFilterBodySchema).array()).or('null'),
  'notes?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
  ).or('null'),
  'scope?': SecretScopeSchema,
  'secretName?': type(type('string').and(/^(?!CLOUDENV.*$)[a-zA-Z_][a-zA-Z0-9_]{0,199}$/)).or(
    'null',
  ),
  'value?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters')),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'ScopedUpdateSecretBody' })

export type ScopedUpdateSecretBody = typeof ScopedUpdateSecretBodySchema.infer

export const SystemConfigurationResponseSchema = type({
  'comment?': 'string | null',
  'key?': 'string | null',
  'value?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'SystemConfigurationResponse' })

export type SystemConfigurationResponse = typeof SystemConfigurationResponseSchema.infer

export const TelemetryDataSchema = type({
  'level?': 'string | null',
  'message?': 'string | null',
  'optionalValues?': type(type({ '[string]': 'string | null' })).or('null'),
  'time?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'TelemetryData' })

export type TelemetryData = typeof TelemetryDataSchema.infer

export const TenantInfoResultSchema = type({ 'id?': 'string.uuid', '+': 'reject' }).configure({
  ref: 'TenantInfoResult',
})

export type TenantInfoResult = typeof TenantInfoResultSchema.infer

export const TunnelPortInfoResultSchema = type({
  'portVisibility?': 'string | null',
  'tunnelToken?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'TunnelPortInfoResult' })

export type TunnelPortInfoResult = typeof TunnelPortInfoResultSchema.infer

export const UnderInvestigationResponseBodySchema = type({
  'investigationStarted?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'resourceId?': 'string | null',
  'underInvestigation?': 'boolean',
  'updated?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'UnderInvestigationResponseBody' })

export type UnderInvestigationResponseBody = typeof UnderInvestigationResponseBodySchema.infer

export const UnfilteredCloudEnvironmentResultSchema = type({
  'accessToken?': 'string | null',
  'active?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'autoShutdownDelayMinutes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'billableOwnerType?': BillableOwnerTypeSchema,
  'clientUsage?': ClientUsageSessionSchema,
  'connection?': ConnectionInfoBodySchema,
  'container?': ContainerInfoBodySchema,
  'containerImage?': 'string | null',
  'createFromPrebuild?': 'boolean',
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'displayStorageUtilizationInKb?': 'boolean',
  'exportedBlobUrl?': 'string | null',
  'failoverDetails?': FailoverDetailsSchema,
  'features?': type(type({ '[string]': 'string | null' })).or('null'),
  'friendlyName?': 'string | null',
  'gitStatus?': GitStatusSchema,
  'id?': 'string | null',
  'lastStateUpdateReason?': 'string | null',
  'lastUsed?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'location?': 'string | null',
  'organizationId?': 'string | null',
  'ownerId?': 'string | null',
  'planId?': 'string | null',
  'platform?': 'string | null',
  'portForwardingConnection?': ConnectionInfoBodySchema,
  'prebuildType?': 'string | null',
  'recentFolders?': 'string[] | null',
  'resourceTier?': ConsumerTypeSchema,
  'runtimeConstraints?': RuntimeConstraintsBodySchema,
  'seed?': SeedInfoBodySchema,
  'skuDisplayName?': 'string | null',
  'skuName?': 'string | null',
  'state?': 'string | null',
  'storageUtilizationInKb?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'subscriptionData?': SubscriptionDataSchema,
  'templateStatus?': 'string | null',
  'type?': 'string | null',
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'UnfilteredCloudEnvironmentResult' })

export type UnfilteredCloudEnvironmentResult = typeof UnfilteredCloudEnvironmentResultSchema.infer

export const UpdateCloudEnvironmentBodySchema = type({
  'autoShutdownDelayMinutes?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'failoverDetails?': FailoverDetailsSchema,
  'friendlyName?': 'string | null',
  'planAccessToken?': 'string | null',
  'planId?': 'string | null',
  'skuName?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'UpdateCloudEnvironmentBody' })

export type UpdateCloudEnvironmentBody = typeof UpdateCloudEnvironmentBodySchema.infer

export const UpdatePoolGroupBodySchema = type({
  displayName: 'string',
  'tags?': type(type({ '[string]': 'string' })).or('null'),
  '+': 'reject',
}).configure({ ref: 'UpdatePoolGroupBody' })

export type UpdatePoolGroupBody = typeof UpdatePoolGroupBodySchema.infer

export const UpdatePrebuildTemplateBodySchema = type({
  isSuccess: 'boolean',
  '+': 'reject',
}).configure({ ref: 'UpdatePrebuildTemplateBody' })

export type UpdatePrebuildTemplateBody = typeof UpdatePrebuildTemplateBodySchema.infer

export const UpdatePrebuildTemplateVersionsBodySchema = type({
  branchName: 'string',
  'devContainerPath?': 'string | null',
  maxPrebuildTemplateVersions: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  repoId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
}).configure({ ref: 'UpdatePrebuildTemplateVersionsBody' })

export type UpdatePrebuildTemplateVersionsBody =
  typeof UpdatePrebuildTemplateVersionsBodySchema.infer

export const UpdateSystemConfigurationBodySchema = type({
  'comment?': 'string | null',
  'key?': 'string | null',
  'value?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'UpdateSystemConfigurationBody' })

export type UpdateSystemConfigurationBody = typeof UpdateSystemConfigurationBodySchema.infer

export const UpdateUserSecretsRequestBodySchema = type({
  'secrets?': type(type(SecretDataBodySchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'UpdateUserSecretsRequestBody' })

export type UpdateUserSecretsRequestBody = typeof UpdateUserSecretsRequestBodySchema.infer

export const VMConnectionTypeSchema = type("'0 (LiveShare)' | '1 (WVD)'").configure({
  ref: 'VMConnectionType',
})

export type VMConnectionType = typeof VMConnectionTypeSchema.infer

export const VMConnectionInfoSchema = type({
  'connectionType?': VMConnectionTypeSchema,
  'liveShareWorkspaceId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'VMConnectionInfo' })

export type VMConnectionInfo = typeof VMConnectionInfoSchema.infer

export const VMStatusSchema = type(
  "'0 (Provisioning)' | '1 (Ready)' | '2 (Stopped)' | '3 (Deleted)'",
).configure({ ref: 'VMStatus' })

export type VMStatus = typeof VMStatusSchema.infer

export const VMResultSchema = type({
  'connection?': VMConnectionInfoSchema,
  'provisioningStatus?': ProvisioningStatusResultSchema,
  'status?': VMStatusSchema,
  '+': 'reject',
}).configure({ ref: 'VMResult' })

export type VMResult = typeof VMResultSchema.infer

export const VmLogsUploadInfoSchema = type({
  'containerName?': 'string | null',
  'message?': 'string | null',
  'pathInContainer?': 'string | null',
  'storageUri?': 'string | null',
  'vmResourceId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'VmLogsUploadInfo' })

export type VmLogsUploadInfo = typeof VmLogsUploadInfoSchema.infer

export const BearerSecurityScheme = {
  bearerFormat: 'JWT',
  description: 'JWT auth token for the user. Example: eyJ2...',
  scheme: 'bearer',
  type: 'http',
}
