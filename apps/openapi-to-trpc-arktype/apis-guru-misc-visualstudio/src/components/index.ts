import { type } from 'arktype'

export const PrivacyEnumSchema = type("'0 (Private)' | '1 (Public)' | '2 (Org)'")

export type PrivacyEnumSchema = typeof PrivacyEnumSchema.infer

export const TunnelTypeSchema = type("'0 (Basis)' | '1 (Liveshare)'")

export type TunnelTypeSchema = typeof TunnelTypeSchema.infer

export const AddForwardedPortSettingsSchema = type({
  'privacy?': PrivacyEnumSchema,
  'tunnelType?': TunnelTypeSchema,
  '+': 'reject',
})

export type AddForwardedPortSettingsSchema = typeof AddForwardedPortSettingsSchema.infer

export const AgentResponseSchema = type({
  'assetUri?': 'string | null',
  'family?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type AgentResponseSchema = typeof AgentResponseSchema.infer

export const AvailableSettingsResultSchema = type({ 'sku?': 'string[] | null', '+': 'reject' })

export type AvailableSettingsResultSchema = typeof AvailableSettingsResultSchema.infer

export const AzureLocationSchema = type.enumerated(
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

export type AzureLocationSchema = typeof AzureLocationSchema.infer

export const VsoPlanInfoSchema = type({
  'location?': AzureLocationSchema,
  'name?': 'string | null',
  'providerNamespace?': 'string | null',
  'resourceGroup?': 'string | null',
  'resourceId?': 'string | null',
  'subscription?': 'string | null',
  '+': 'reject',
})

export type VsoPlanInfoSchema = typeof VsoPlanInfoSchema.infer

export const CloudEnvironmentStateSchema = type.enumerated(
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

export type CloudEnvironmentStateSchema = typeof CloudEnvironmentStateSchema.infer

export const ComputeUsageDetailSchema = type({
  'sku?': 'string | null',
  'usage?': 'number',
  '+': 'reject',
})

export type ComputeUsageDetailSchema = typeof ComputeUsageDetailSchema.infer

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
})

export type StorageUsageDetailSchema = typeof StorageUsageDetailSchema.infer

export const ResourceUsageDetailSchema = type({
  'compute?': type(type(ComputeUsageDetailSchema).array()).or('null'),
  'storage?': type(type(StorageUsageDetailSchema).array()).or('null'),
  '+': 'reject',
})

export type ResourceUsageDetailSchema = typeof ResourceUsageDetailSchema.infer

export const SkuSchema = type({ 'name?': 'string | null', 'tier?': 'string | null', '+': 'reject' })

export type SkuSchema = typeof SkuSchema.infer

export const EnvironmentUsageSchema = type({
  'endState?': CloudEnvironmentStateSchema,
  'id?': 'string | null',
  'resourceUsage?': ResourceUsageDetailSchema,
  'sku?': SkuSchema,
  '+': 'reject',
})

export type EnvironmentUsageSchema = typeof EnvironmentUsageSchema.infer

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
})

export type BillSummarySchema = typeof BillSummarySchema.infer

export const BillableOwnerTypeSchema = type("'0 (User)' | '1 (Organization)'")

export type BillableOwnerTypeSchema = typeof BillableOwnerTypeSchema.infer

export const BillableOwnerBodySchema = type({
  'id?': 'string | null',
  'login?': 'string | null',
  'type?': BillableOwnerTypeSchema,
  '+': 'reject',
})

export type BillableOwnerBodySchema = typeof BillableOwnerBodySchema.infer

export const BillingPropertiesSchema = type({
  'billingType?': 'string | null',
  'channelType?': 'string | null',
  'paymentType?': 'string | null',
  'tier?': 'string | null',
  'workloadType?': 'string | null',
  '+': 'reject',
})

export type BillingPropertiesSchema = typeof BillingPropertiesSchema.infer

export const ChangeResourceDeletionRequestBodySchema = type({
  'comment?': 'string | null',
  'enabled?': 'boolean',
  'poolCode?': 'string | null',
  'poolType?': 'string | null',
  'region?': 'string | null',
  '+': 'reject',
})

export type ChangeResourceDeletionRequestBodySchema =
  typeof ChangeResourceDeletionRequestBodySchema.infer

export const UserIdentitySchema = type({ userPrincipalName: 'string', '+': 'reject' })

export type UserIdentitySchema = typeof UserIdentitySchema.infer

export const ClaimVMBodySchema = type({ user: UserIdentitySchema, '+': 'reject' })

export type ClaimVMBodySchema = typeof ClaimVMBodySchema.infer

export const ClientUsageDataSchema = type({
  'activeMinutes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lastActivity?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type ClientUsageDataSchema = typeof ClientUsageDataSchema.infer

export const ClientUsageSessionSchema = type({
  'sessionId?': 'string | null',
  'usageData?': type(type({ '[string]': ClientUsageDataSchema })).or('null'),
  '+': 'reject',
})

export type ClientUsageSessionSchema = typeof ClientUsageSessionSchema.infer

export const CloudEnvironmentFolderBodySchema = type({
  'recentFolderPaths?': 'string[] | null',
  '+': 'reject',
})

export type CloudEnvironmentFolderBodySchema = typeof CloudEnvironmentFolderBodySchema.infer

export const TunnelPropertiesSchema = type({
  'clusterId?': 'string | null',
  'connectAccessToken?': 'string | null',
  'domain?': 'string | null',
  'managePortsAccessToken?': 'string | null',
  'serviceUri?': 'string | null',
  'tunnelId?': 'string | null',
  'tunnelName?': 'string | null',
  '+': 'reject',
})

export type TunnelPropertiesSchema = typeof TunnelPropertiesSchema.infer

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
})

export type ConnectionInfoBodySchema = typeof ConnectionInfoBodySchema.infer

export const ContainerInfoBodySchema = type({
  'id?': 'string | null',
  'schemaVersion?': 'string | null',
  '+': 'reject',
})

export type ContainerInfoBodySchema = typeof ContainerInfoBodySchema.infer

export const FailoverDetailsSchema = type({
  'failoverEnabled?': 'boolean',
  'failoverRegion?': AzureLocationSchema,
  '+': 'reject',
})

export type FailoverDetailsSchema = typeof FailoverDetailsSchema.infer

export const GitStatusSchema = type({
  'ahead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'behind?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'branch?': 'string | null',
  'commit?': 'string | null',
  'hasUncommittedChanges?': 'boolean',
  'hasUnpushedChanges?': 'boolean',
  'noGitRepo?': 'boolean',
  '+': 'reject',
})

export type GitStatusSchema = typeof GitStatusSchema.infer

export const ConsumerTypeSchema = type(
  "'0 (None)' | '1 (System)' | '2 (Trusted)' | '4 (Neutral)' | '8 (Untrusted)' | '9 (Test)'",
)

export type ConsumerTypeSchema = typeof ConsumerTypeSchema.infer

export const RuntimeConstraintsBodySchema = type({
  'allowedPortPrivacySettings?': type(type(PrivacyEnumSchema).array()).or('null'),
  'imageAllowList?': 'string[] | null',
  '+': 'reject',
})

export type RuntimeConstraintsBodySchema = typeof RuntimeConstraintsBodySchema.infer

export const GitConfigOptionsBodySchema = type({
  'userEmail?': 'string | null',
  'userName?': 'string | null',
  '+': 'reject',
})

export type GitConfigOptionsBodySchema = typeof GitConfigOptionsBodySchema.infer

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
})

export type RepositoryInfoBodySchema = typeof RepositoryInfoBodySchema.infer

export const SeedInfoBodySchema = type({
  'cloneUrl?': 'string | null',
  'gitConfig?': GitConfigOptionsBodySchema,
  'recurseClone?': 'boolean',
  'repository?': RepositoryInfoBodySchema,
  'seedMoniker?': 'string | null',
  'seedType?': 'string | null',
  '+': 'reject',
})

export type SeedInfoBodySchema = typeof SeedInfoBodySchema.infer

export const SubscriptionDataSchema = type({
  'computeQuota?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'computeUsage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'subscriptionId?': 'string | null',
  'subscriptionState?': 'string | null',
  '+': 'reject',
})

export type SubscriptionDataSchema = typeof SubscriptionDataSchema.infer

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
})

export type CloudEnvironmentResultSchema = typeof CloudEnvironmentResultSchema.infer

export const CollectedDataSchema = type({
  'environmentId?': 'string | null',
  'name?': 'string | null',
  'parentActivityId?': 'string | null',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type CollectedDataSchema = typeof CollectedDataSchema.infer

export const ContainerInfoSchema = type({
  'id?': 'string | null',
  'imageName?': 'string | null',
  'schemaVersion?': 'string | null',
  '+': 'reject',
})

export type ContainerInfoSchema = typeof ContainerInfoSchema.infer

export const ExperimentalFeaturesBodySchema = type({
  'enableDynamicHttpsDetection?': 'boolean',
  'queueResourceAllocation?': 'boolean',
  'usePrebuildFastPathIfAvailable?': 'boolean',
  'usePrebuiltImages?': 'boolean',
  'useStorageV2?': 'boolean',
  '+': 'reject',
})

export type ExperimentalFeaturesBodySchema = typeof ExperimentalFeaturesBodySchema.infer

export const IdentityBodySchema = type({
  'displayName?': 'string | null',
  'id?': 'string | null',
  'userName?': 'string | null',
  '+': 'reject',
})

export type IdentityBodySchema = typeof IdentityBodySchema.infer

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
})

export type NetmonCorrelationDataBodySchema = typeof NetmonCorrelationDataBodySchema.infer

export const PersonalizationInfoBodySchema = type({
  'dotfilesInstallCommand?': 'string | null',
  'dotfilesRepository?': 'string | null',
  'dotfilesTargetPath?': 'string | null',
  '+': 'reject',
})

export type PersonalizationInfoBodySchema = typeof PersonalizationInfoBodySchema.infer

export const SecretTypeSchema = type("'1 (EnvironmentVariable)' | '2 (ContainerRegistry)'")

export type SecretTypeSchema = typeof SecretTypeSchema.infer

export const SecretDataBodySchema = type({
  'name?': 'string | null',
  'type?': SecretTypeSchema,
  'value?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters')),
  ).or('null'),
  '+': 'reject',
})

export type SecretDataBodySchema = typeof SecretDataBodySchema.infer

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
})

export type CreateCloudEnvironmentBodySchema = typeof CreateCloudEnvironmentBodySchema.infer

export const PrebuildEnvironmentOptionsSchema = type({
  'correlationId?': 'string | null',
  '+': 'reject',
})

export type PrebuildEnvironmentOptionsSchema = typeof PrebuildEnvironmentOptionsSchema.infer

export const CreateEnvironmentPoolResourceBodySchema = type({
  'environmentOptions?': PrebuildEnvironmentOptionsSchema,
  'secrets?': type(type(SecretDataBodySchema).array()).or('null'),
  '+': 'reject',
})

export type CreateEnvironmentPoolResourceBodySchema =
  typeof CreateEnvironmentPoolResourceBodySchema.infer

export const CreateEnvironmentStateChangeBodySchema = type({
  'newValue?': CloudEnvironmentStateSchema,
  'oldValue?': CloudEnvironmentStateSchema,
  'time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  '+': 'reject',
})

export type CreateEnvironmentStateChangeBodySchema =
  typeof CreateEnvironmentStateChangeBodySchema.infer

export const DomainUserCredentialsSchema = type({
  domain: 'string',
  'organizationalUnit?': 'string | null',
  passwordSecretIdentifier: 'string',
  userName: 'string',
  '+': 'reject',
})

export type DomainUserCredentialsSchema = typeof DomainUserCredentialsSchema.infer

export const HotPoolSettingsSchema = type({
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type HotPoolSettingsSchema = typeof HotPoolSettingsSchema.infer

export const VMDiskTypeSchema = type("'0 (StandardHDD)' | '1 (StandardSSD)' | '2 (PremiumSSD)'")

export type VMDiskTypeSchema = typeof VMDiskTypeSchema.infer

export const VMSpecsSchema = type({
  diskType: VMDiskTypeSchema,
  imageResourceId: 'string',
  size: 'string',
  subnetResourceId: 'string',
  '+': 'reject',
})

export type VMSpecsSchema = typeof VMSpecsSchema.infer

export const CreateOrUpdatePoolBodySchema = type({
  'domainUserCredentials?': DomainUserCredentialsSchema,
  'hotPoolSettings?': HotPoolSettingsSchema,
  poolGroupName: 'string',
  'tags?': type(type({ '[string]': 'string' })).or('null'),
  'userGroupName?': 'string | null',
  vmSpecs: VMSpecsSchema,
  '+': 'reject',
})

export type CreateOrUpdatePoolBodySchema = typeof CreateOrUpdatePoolBodySchema.infer

export const CreatePoolGroupBodySchema = type({
  displayName: 'string',
  region: AzureLocationSchema,
  'tags?': type(type({ '[string]': 'string' })).or('null'),
  '+': 'reject',
})

export type CreatePoolGroupBodySchema = typeof CreatePoolGroupBodySchema.infer

export const StorageTypeSchema = type("'0 (V1)' | '1 (V2)'")

export type StorageTypeSchema = typeof StorageTypeSchema.infer

export const PrebuildTemplateInfoSchema = type({
  'container?': ContainerInfoSchema,
  'prebuildConfigurationId?': 'string | null',
  'templateSizeInGB?': 'number',
  'totalTimeSavingsInSeconds?': 'string | null',
  'workFlowRunId?': 'string | null',
  '+': 'reject',
})

export type PrebuildTemplateInfoSchema = typeof PrebuildTemplateInfoSchema.infer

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
})

export type CreatePrebuildTemplateBodySchema = typeof CreatePrebuildTemplateBodySchema.infer

export const CreateTemplateResultSchema = type({
  'properties?': type(type({ '[string]': 'string | null' })).or('null'),
  'sasUrl?': 'string | null',
  'templateId?': 'string | null',
  '+': 'reject',
})

export type CreateTemplateResultSchema = typeof CreateTemplateResultSchema.infer

export const DelegateIdentitySchema = type({
  'displayName?': 'string | null',
  'id?': 'string | null',
  'username?': 'string | null',
  '+': 'reject',
})

export type DelegateIdentitySchema = typeof DelegateIdentitySchema.infer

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
})

export type DeletePrebuildTemplatesBodySchema = typeof DeletePrebuildTemplatesBodySchema.infer

export const EnvironmentBillingInfoSchema = type({
  'id?': 'string | null',
  'name?': 'string | null',
  'sku?': SkuSchema,
  'userId?': 'string | null',
  '+': 'reject',
})

export type EnvironmentBillingInfoSchema = typeof EnvironmentBillingInfoSchema.infer

export const EnvironmentRegistrationCallbackPayloadBodySchema = type({
  'sessionId?': 'string | null',
  'sessionPath?': 'string | null',
  '+': 'reject',
})

export type EnvironmentRegistrationCallbackPayloadBodySchema =
  typeof EnvironmentRegistrationCallbackPayloadBodySchema.infer

export const EnvironmentRegistrationCallbackBodySchema = type({
  'payload?': EnvironmentRegistrationCallbackPayloadBodySchema,
  type: 'string',
  '+': 'reject',
})

export type EnvironmentRegistrationCallbackBodySchema =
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
})

export type EnvironmentStateChangeSchema = typeof EnvironmentStateChangeSchema.infer

export const HeartBeatBodySchema = type({
  'agentVersion?': 'string | null',
  'collectedDataList?': type(type(CollectedDataSchema).array()).or('null'),
  'environmentId?': 'string | null',
  'resourceId?': 'string.uuid',
  'timeStamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type HeartBeatBodySchema = typeof HeartBeatBodySchema.infer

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
})

export type IssueDelegatePlanAccessTokenBodySchema =
  typeof IssueDelegatePlanAccessTokenBodySchema.infer

export const SkuInfoResultSchema = type({
  'availableSettings?': AvailableSettingsResultSchema,
  'displayName?': 'string | null',
  'name?': 'string | null',
  'os?': 'string | null',
  '+': 'reject',
})

export type SkuInfoResultSchema = typeof SkuInfoResultSchema.infer

export const LocationInfoResultSchema = type({
  'skus?': type(type(SkuInfoResultSchema).array()).or('null'),
  '+': 'reject',
})

export type LocationInfoResultSchema = typeof LocationInfoResultSchema.infer

export const LocationsResultSchema = type({
  'available?': type(type(AzureLocationSchema).array()).or('null'),
  'current?': AzureLocationSchema,
  'hostnames?': type(type({ '[string]': 'string | null' })).or('null'),
  '+': 'reject',
})

export type LocationsResultSchema = typeof LocationsResultSchema.infer

export const MessageCodesSchema = type.enumerated(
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

export type MessageCodesSchema = typeof MessageCodesSchema.infer

export const NetworkSettingsResourcePropertiesSchema = type({
  'subnetId?': 'string | null',
  '+': 'reject',
})

export type NetworkSettingsResourcePropertiesSchema =
  typeof NetworkSettingsResourcePropertiesSchema.infer

export const NetworkSettingsResourceSchema = type({
  'id?': 'string | null',
  'location?': 'string | null',
  'name?': 'string | null',
  'properties?': NetworkSettingsResourcePropertiesSchema,
  'provisioningState?': 'string | null',
  'tags?': type(type({ '[string]': 'string' })).or('null'),
  'type?': 'string | null',
  '+': 'reject',
})

export type NetworkSettingsResourceSchema = typeof NetworkSettingsResourceSchema.infer

export const NetworkSettingsResourceListSchema = type({
  'value?': type(type(NetworkSettingsResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type NetworkSettingsResourceListSchema = typeof NetworkSettingsResourceListSchema.infer

export const NotificationDataBodySchema = type({
  'details?': 'string | null',
  'displayMode?': 'string | null',
  'message?': 'string | null',
  'modal?': 'boolean',
  '+': 'reject',
})

export type NotificationDataBodySchema = typeof NotificationDataBodySchema.infer

export const PlanResourceIdentitySchema = type({
  'principalId?': 'string.uuid | null',
  'tenantId?': 'string.uuid | null',
  'type?': 'string | null',
  '+': 'reject',
})

export type PlanResourceIdentitySchema = typeof PlanResourceIdentitySchema.infer

export const PlanResourceKeyVaultPropertiesSchema = type({
  'keyName?': 'string | null',
  'keyVaultUri?': 'string | null',
  'keyVersion?': 'string | null',
  '+': 'reject',
})

export type PlanResourceKeyVaultPropertiesSchema = typeof PlanResourceKeyVaultPropertiesSchema.infer

export const PlanResourceEncryptionPropertiesSchema = type({
  'keySource?': 'string | null',
  'keyVaultProperties?': PlanResourceKeyVaultPropertiesSchema,
  '+': 'reject',
})

export type PlanResourceEncryptionPropertiesSchema =
  typeof PlanResourceEncryptionPropertiesSchema.infer

export const VnetPropertiesSchema = type({ 'subnetId?': 'string | null', '+': 'reject' })

export type VnetPropertiesSchema = typeof VnetPropertiesSchema.infer

export const PlanResourcePropertiesSchema = type({
  'defaultCodespaceSku?': 'string | null',
  'defaultEnvironmentSku?': 'string | null',
  'encryption?': PlanResourceEncryptionPropertiesSchema,
  'userId?': 'string | null',
  'vnetProperties?': VnetPropertiesSchema,
  '+': 'reject',
})

export type PlanResourcePropertiesSchema = typeof PlanResourcePropertiesSchema.infer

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
})

export type PlanResourceSchema = typeof PlanResourceSchema.infer

export const PlanResourceHeadersSchema = type({
  'clientTenantId?': 'string.uuid | null',
  'homeTenantId?': 'string.uuid | null',
  'identityPrincipalId?': 'string.uuid | null',
  'identityUrl?': 'string | null',
  '+': 'reject',
})

export type PlanResourceHeadersSchema = typeof PlanResourceHeadersSchema.infer

export const PlanResourceListSchema = type({
  'value?': type(type(PlanResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type PlanResourceListSchema = typeof PlanResourceListSchema.infer

export const PlanResourceUpdateBodySchema = type({
  'identity?': PlanResourceIdentitySchema,
  'properties?': PlanResourcePropertiesSchema,
  '+': 'reject',
})

export type PlanResourceUpdateBodySchema = typeof PlanResourceUpdateBodySchema.infer

export const PrebuildModeSchema = type(
  "'0 (None)' | '1 (Blob)' | '2 (CodespacePool)' | '3 (StoragePool)' | '4 (CodespaceAndStoragePool)'",
)

export type PrebuildModeSchema = typeof PrebuildModeSchema.infer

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
})

export type PoolSchema = typeof PoolSchema.infer

export const PoolConfigRequestBodySchema = type({
  'comment?': 'string | null',
  'maxTargetCount?': 'string | null',
  'minTargetCount?': 'string | null',
  'poolCode?': 'string | null',
  'poolType?': 'string | null',
  'region?': 'string | null',
  'targetCount?': 'string | null',
  '+': 'reject',
})

export type PoolConfigRequestBodySchema = typeof PoolConfigRequestBodySchema.infer

export const ResourceSubtypeSchema = type(
  "'0 (Default)' | '2 (ShrunkBlob)' | '3 (FullBlob)' | '4 (UserParametersBlob)' | '5 (PrebuildHash)' | '6 (VnetInjected)'",
)

export type ResourceSubtypeSchema = typeof ResourceSubtypeSchema.infer

export const ResourceTypeSchema = type(
  "'1 (ComputeVM)' | '2 (StorageFileShare)' | '3 (StorageArchive)' | '4 (KeyVault)' | '5 (OSDisk)' | '6 (NetworkInterface)' | '7 (InputQueue)' | '8 (Snapshot)' | '9 (PoolQueue)' | '10 (VirtualNetwork)' | '11 (NetworkSecurityGroup)' | '12 (LiveShareWorkspace)' | '13 (BasisTunnel)' | '14 (StorageBlockBlob)' | '15 (DataDisk)' | '16 (PortForwardingWorkspace)'",
)

export type ResourceTypeSchema = typeof ResourceTypeSchema.infer

export const PoolDefinitionInputSchema = type({
  dimensions: type({ '[string]': 'string | null' }),
  isEnabled: 'boolean',
  location: AzureLocationSchema,
  'logicalSkus?': 'string[] | null',
  subtype: ResourceSubtypeSchema,
  targetCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  type: ResourceTypeSchema,
  '+': 'reject',
})

export type PoolDefinitionInputSchema = typeof PoolDefinitionInputSchema.infer

export const PoolGroupResultSchema = type({
  'displayName?': 'string | null',
  'region?': AzureLocationSchema,
  'tags?': type(type({ '[string]': 'string' })).or('null'),
  '+': 'reject',
})

export type PoolGroupResultSchema = typeof PoolGroupResultSchema.infer

export const ProvisioningStatusResultSchema = type({
  'completedSteps?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'currentStepDescription?': 'string | null',
  'isReady?': 'boolean',
  'operationStartedTimeUtc?': 'string | null',
  'totalSteps?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type ProvisioningStatusResultSchema = typeof ProvisioningStatusResultSchema.infer

export const PoolResultSchema = type({
  'domainUserCredentials?': DomainUserCredentialsSchema,
  'hotPoolSettings?': HotPoolSettingsSchema,
  poolGroupName: 'string',
  'provisioningStatus?': ProvisioningStatusResultSchema,
  'tags?': type(type({ '[string]': 'string' })).or('null'),
  'userGroupName?': 'string | null',
  vmSpecs: VMSpecsSchema,
  '+': 'reject',
})

export type PoolResultSchema = typeof PoolResultSchema.infer

export const PoolSettingsBodySchema = type({
  'branchName?': 'string | null',
  'devContainerPath?': 'string | null',
  'pools?': type(type(PoolSchema).array()).or('null'),
  'repoId?': 'string | null',
  'storageType?': StorageTypeSchema,
  '+': 'reject',
})

export type PoolSettingsBodySchema = typeof PoolSettingsBodySchema.infer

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
})

export type PoolStatusResponseBodySchema = typeof PoolStatusResponseBodySchema.infer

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
})

export type PrebuildReadinessResultSchema = typeof PrebuildReadinessResultSchema.infer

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
})

export type PrebuildTemplateInfoResultSchema = typeof PrebuildTemplateInfoResultSchema.infer

export const ProblemDetailsSchema = type({
  'detail?': 'string | null',
  'instance?': 'string | null',
  'status?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'title?': 'string | null',
  'type?': 'string | null',
}).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) =>
      ['detail', 'instance', 'status', 'title', 'type'].includes(key) ||
      type('unknown').allows(value),
  ),
)

export type ProblemDetailsSchema = typeof ProblemDetailsSchema.infer

export const ProfileSpecifierSchema = type({
  'oid?': 'string | null',
  'provider?': 'string | null',
  'tid?': 'string | null',
  '+': 'reject',
})

export type ProfileSpecifierSchema = typeof ProfileSpecifierSchema.infer

export const SubscriptionAccountOwnerSchema = type({
  'email?': 'string | null',
  'puid?': 'string | null',
  '+': 'reject',
})

export type SubscriptionAccountOwnerSchema = typeof SubscriptionAccountOwnerSchema.infer

export const SubscriptionAdditionalPropertiesSchema = type({
  'billingProperties?': BillingPropertiesSchema,
  'resourceProviderProperties?': 'string | null',
  '+': 'reject',
})

export type SubscriptionAdditionalPropertiesSchema =
  typeof SubscriptionAdditionalPropertiesSchema.infer

export const StringStringKeyValuePairSchema = type({
  'key?': 'string | null',
  'value?': 'string | null',
  '+': 'reject',
})

export type StringStringKeyValuePairSchema = typeof StringStringKeyValuePairSchema.infer

export const RPSubscriptionPropertiesSchema = type({
  'accountOwner?': SubscriptionAccountOwnerSchema,
  'additionalProperties?': SubscriptionAdditionalPropertiesSchema,
  'locationPlacementId?': 'string | null',
  'managedByTenants?': type(type(StringStringKeyValuePairSchema).array()).or('null'),
  'quotaId?': 'string | null',
  'registeredFeatures?': type(type(StringStringKeyValuePairSchema).array()).or('null'),
  'tenantId?': 'string.uuid',
  '+': 'reject',
})

export type RPSubscriptionPropertiesSchema = typeof RPSubscriptionPropertiesSchema.infer

export const RPSubscriptionNotificationSchema = type({
  'properties?': RPSubscriptionPropertiesSchema,
  'registrationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'state?': 'string | null',
  '+': 'reject',
})

export type RPSubscriptionNotificationSchema = typeof RPSubscriptionNotificationSchema.infer

export const RefreshProfileTelemetryPropertiesRequestSchema = type({
  'partner?': 'string | null',
  'tenantId?': 'string | null',
  'userIds?': 'string | null',
  '+': 'reject',
})

export type RefreshProfileTelemetryPropertiesRequestSchema =
  typeof RefreshProfileTelemetryPropertiesRequestSchema.infer

export const RefreshProfileTelemetryPropertiesResponseSchema = type({
  'failed?': type(type(ProfileSpecifierSchema).array()).or('null'),
  'succeeded?': type(type(ProfileSpecifierSchema).array()).or('null'),
  '+': 'reject',
})

export type RefreshProfileTelemetryPropertiesResponseSchema =
  typeof RefreshProfileTelemetryPropertiesResponseSchema.infer

export const ReplayBillRequestBodySchema = type({
  'endTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'startTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type ReplayBillRequestBodySchema = typeof ReplayBillRequestBodySchema.infer

export const SecretFilterTypeSchema = type("'1 (GitRepo)' | '2 (CodespaceName)'")

export type SecretFilterTypeSchema = typeof SecretFilterTypeSchema.infer

export const SecretFilterBodySchema = type({
  'type?': SecretFilterTypeSchema,
  'value?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
  ).or('null'),
  '+': 'reject',
})

export type SecretFilterBodySchema = typeof SecretFilterBodySchema.infer

export const SecretScopeSchema = type("'1 (Plan)' | '2 (User)'")

export type SecretScopeSchema = typeof SecretScopeSchema.infer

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
})

export type ScopedCreateSecretBodySchema = typeof ScopedCreateSecretBodySchema.infer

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
})

export type ScopedSecretResultBodySchema = typeof ScopedSecretResultBodySchema.infer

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
})

export type ScopedUpdateSecretBodySchema = typeof ScopedUpdateSecretBodySchema.infer

export const SystemConfigurationResponseSchema = type({
  'comment?': 'string | null',
  'key?': 'string | null',
  'value?': 'string | null',
  '+': 'reject',
})

export type SystemConfigurationResponseSchema = typeof SystemConfigurationResponseSchema.infer

export const TelemetryDataSchema = type({
  'level?': 'string | null',
  'message?': 'string | null',
  'optionalValues?': type(type({ '[string]': 'string | null' })).or('null'),
  'time?': 'string | null',
  '+': 'reject',
})

export type TelemetryDataSchema = typeof TelemetryDataSchema.infer

export const TenantInfoResultSchema = type({ 'id?': 'string.uuid', '+': 'reject' })

export type TenantInfoResultSchema = typeof TenantInfoResultSchema.infer

export const TunnelPortInfoResultSchema = type({
  'portVisibility?': 'string | null',
  'tunnelToken?': 'string | null',
  '+': 'reject',
})

export type TunnelPortInfoResultSchema = typeof TunnelPortInfoResultSchema.infer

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
})

export type UnderInvestigationResponseBodySchema = typeof UnderInvestigationResponseBodySchema.infer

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
})

export type UnfilteredCloudEnvironmentResultSchema =
  typeof UnfilteredCloudEnvironmentResultSchema.infer

export const UpdateCloudEnvironmentBodySchema = type({
  'autoShutdownDelayMinutes?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'failoverDetails?': FailoverDetailsSchema,
  'friendlyName?': 'string | null',
  'planAccessToken?': 'string | null',
  'planId?': 'string | null',
  'skuName?': 'string | null',
  '+': 'reject',
})

export type UpdateCloudEnvironmentBodySchema = typeof UpdateCloudEnvironmentBodySchema.infer

export const UpdatePoolGroupBodySchema = type({
  displayName: 'string',
  'tags?': type(type({ '[string]': 'string' })).or('null'),
  '+': 'reject',
})

export type UpdatePoolGroupBodySchema = typeof UpdatePoolGroupBodySchema.infer

export const UpdatePrebuildTemplateBodySchema = type({ isSuccess: 'boolean', '+': 'reject' })

export type UpdatePrebuildTemplateBodySchema = typeof UpdatePrebuildTemplateBodySchema.infer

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
})

export type UpdatePrebuildTemplateVersionsBodySchema =
  typeof UpdatePrebuildTemplateVersionsBodySchema.infer

export const UpdateSystemConfigurationBodySchema = type({
  'comment?': 'string | null',
  'key?': 'string | null',
  'value?': 'string | null',
  '+': 'reject',
})

export type UpdateSystemConfigurationBodySchema = typeof UpdateSystemConfigurationBodySchema.infer

export const UpdateUserSecretsRequestBodySchema = type({
  'secrets?': type(type(SecretDataBodySchema).array()).or('null'),
  '+': 'reject',
})

export type UpdateUserSecretsRequestBodySchema = typeof UpdateUserSecretsRequestBodySchema.infer

export const VMConnectionTypeSchema = type("'0 (LiveShare)' | '1 (WVD)'")

export type VMConnectionTypeSchema = typeof VMConnectionTypeSchema.infer

export const VMConnectionInfoSchema = type({
  'connectionType?': VMConnectionTypeSchema,
  'liveShareWorkspaceId?': 'string | null',
  '+': 'reject',
})

export type VMConnectionInfoSchema = typeof VMConnectionInfoSchema.infer

export const VMStatusSchema = type(
  "'0 (Provisioning)' | '1 (Ready)' | '2 (Stopped)' | '3 (Deleted)'",
)

export type VMStatusSchema = typeof VMStatusSchema.infer

export const VMResultSchema = type({
  'connection?': VMConnectionInfoSchema,
  'provisioningStatus?': ProvisioningStatusResultSchema,
  'status?': VMStatusSchema,
  '+': 'reject',
})

export type VMResultSchema = typeof VMResultSchema.infer

export const VmLogsUploadInfoSchema = type({
  'containerName?': 'string | null',
  'message?': 'string | null',
  'pathInContainer?': 'string | null',
  'storageUri?': 'string | null',
  'vmResourceId?': 'string | null',
  '+': 'reject',
})

export type VmLogsUploadInfoSchema = typeof VmLogsUploadInfoSchema.infer
