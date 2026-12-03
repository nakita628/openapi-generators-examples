import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PrivacyEnumSchema = type("'0 (Private)' | '1 (Public)' | '2 (Org)'")

export type PrivacyEnum = typeof PrivacyEnumSchema.infer

export const TunnelTypeSchema = type("'0 (Basis)' | '1 (Liveshare)'")

export type TunnelType = typeof TunnelTypeSchema.infer

export const AddForwardedPortSettingsSchema = type({
  'privacy?': PrivacyEnumSchema,
  'tunnelType?': TunnelTypeSchema,
  '+': 'reject',
})

export type AddForwardedPortSettings = typeof AddForwardedPortSettingsSchema.infer

export const AgentResponseSchema = type({
  'assetUri?': 'string | null',
  'family?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type AgentResponse = typeof AgentResponseSchema.infer

export const AvailableSettingsResultSchema = type({ 'sku?': 'string[] | null', '+': 'reject' })

export type AvailableSettingsResult = typeof AvailableSettingsResultSchema.infer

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

export type AzureLocation = typeof AzureLocationSchema.infer

export const VsoPlanInfoSchema = type({
  'location?': AzureLocationSchema,
  'name?': 'string | null',
  'providerNamespace?': 'string | null',
  'resourceGroup?': 'string | null',
  'resourceId?': 'string | null',
  'subscription?': 'string | null',
  '+': 'reject',
})

export type VsoPlanInfo = typeof VsoPlanInfoSchema.infer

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

export type CloudEnvironmentState = typeof CloudEnvironmentStateSchema.infer

export const ComputeUsageDetailSchema = type({
  'sku?': 'string | null',
  'usage?': 'number',
  '+': 'reject',
})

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
})

export type StorageUsageDetail = typeof StorageUsageDetailSchema.infer

export const ResourceUsageDetailSchema = type({
  'compute?': type(type(ComputeUsageDetailSchema).array()).or('null'),
  'storage?': type(type(StorageUsageDetailSchema).array()).or('null'),
  '+': 'reject',
})

export type ResourceUsageDetail = typeof ResourceUsageDetailSchema.infer

export const SkuSchema = type({ 'name?': 'string | null', 'tier?': 'string | null', '+': 'reject' })

export type Sku = typeof SkuSchema.infer

export const EnvironmentUsageSchema = type({
  'endState?': CloudEnvironmentStateSchema,
  'id?': 'string | null',
  'resourceUsage?': ResourceUsageDetailSchema,
  'sku?': SkuSchema,
  '+': 'reject',
})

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
})

export type BillSummary = typeof BillSummarySchema.infer

export const BillableOwnerTypeSchema = type("'0 (User)' | '1 (Organization)'")

export type BillableOwnerType = typeof BillableOwnerTypeSchema.infer

export const BillableOwnerBodySchema = type({
  'id?': 'string | null',
  'login?': 'string | null',
  'type?': BillableOwnerTypeSchema,
  '+': 'reject',
})

export type BillableOwnerBody = typeof BillableOwnerBodySchema.infer

export const BillingPropertiesSchema = type({
  'billingType?': 'string | null',
  'channelType?': 'string | null',
  'paymentType?': 'string | null',
  'tier?': 'string | null',
  'workloadType?': 'string | null',
  '+': 'reject',
})

export type BillingProperties = typeof BillingPropertiesSchema.infer

export const ChangeResourceDeletionRequestBodySchema = type({
  'comment?': 'string | null',
  'enabled?': 'boolean',
  'poolCode?': 'string | null',
  'poolType?': 'string | null',
  'region?': 'string | null',
  '+': 'reject',
})

export type ChangeResourceDeletionRequestBody = typeof ChangeResourceDeletionRequestBodySchema.infer

export const UserIdentitySchema = type({ userPrincipalName: 'string', '+': 'reject' })

export type UserIdentity = typeof UserIdentitySchema.infer

export const ClaimVMBodySchema = type({ user: UserIdentitySchema, '+': 'reject' })

export type ClaimVMBody = typeof ClaimVMBodySchema.infer

export const ClientUsageDataSchema = type({
  'activeMinutes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lastActivity?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type ClientUsageData = typeof ClientUsageDataSchema.infer

export const ClientUsageSessionSchema = type({
  'sessionId?': 'string | null',
  'usageData?': type(type({ '[string]': ClientUsageDataSchema })).or('null'),
  '+': 'reject',
})

export type ClientUsageSession = typeof ClientUsageSessionSchema.infer

export const CloudEnvironmentFolderBodySchema = type({
  'recentFolderPaths?': 'string[] | null',
  '+': 'reject',
})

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
})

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
})

export type ConnectionInfoBody = typeof ConnectionInfoBodySchema.infer

export const ContainerInfoBodySchema = type({
  'id?': 'string | null',
  'schemaVersion?': 'string | null',
  '+': 'reject',
})

export type ContainerInfoBody = typeof ContainerInfoBodySchema.infer

export const FailoverDetailsSchema = type({
  'failoverEnabled?': 'boolean',
  'failoverRegion?': AzureLocationSchema,
  '+': 'reject',
})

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
})

export type GitStatus = typeof GitStatusSchema.infer

export const ConsumerTypeSchema = type(
  "'0 (None)' | '1 (System)' | '2 (Trusted)' | '4 (Neutral)' | '8 (Untrusted)' | '9 (Test)'",
)

export type ConsumerType = typeof ConsumerTypeSchema.infer

export const RuntimeConstraintsBodySchema = type({
  'allowedPortPrivacySettings?': type(type(PrivacyEnumSchema).array()).or('null'),
  'imageAllowList?': 'string[] | null',
  '+': 'reject',
})

export type RuntimeConstraintsBody = typeof RuntimeConstraintsBodySchema.infer

export const GitConfigOptionsBodySchema = type({
  'userEmail?': 'string | null',
  'userName?': 'string | null',
  '+': 'reject',
})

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
})

export type RepositoryInfoBody = typeof RepositoryInfoBodySchema.infer

export const SeedInfoBodySchema = type({
  'cloneUrl?': 'string | null',
  'gitConfig?': GitConfigOptionsBodySchema,
  'recurseClone?': 'boolean',
  'repository?': RepositoryInfoBodySchema,
  'seedMoniker?': 'string | null',
  'seedType?': 'string | null',
  '+': 'reject',
})

export type SeedInfoBody = typeof SeedInfoBodySchema.infer

export const SubscriptionDataSchema = type({
  'computeQuota?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'computeUsage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'subscriptionId?': 'string | null',
  'subscriptionState?': 'string | null',
  '+': 'reject',
})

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
})

export type CloudEnvironmentResult = typeof CloudEnvironmentResultSchema.infer

export const CollectedDataSchema = type({
  'environmentId?': 'string | null',
  'name?': 'string | null',
  'parentActivityId?': 'string | null',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type CollectedData = typeof CollectedDataSchema.infer

export const ContainerInfoSchema = type({
  'id?': 'string | null',
  'imageName?': 'string | null',
  'schemaVersion?': 'string | null',
  '+': 'reject',
})

export type ContainerInfo = typeof ContainerInfoSchema.infer

export const ExperimentalFeaturesBodySchema = type({
  'enableDynamicHttpsDetection?': 'boolean',
  'queueResourceAllocation?': 'boolean',
  'usePrebuildFastPathIfAvailable?': 'boolean',
  'usePrebuiltImages?': 'boolean',
  'useStorageV2?': 'boolean',
  '+': 'reject',
})

export type ExperimentalFeaturesBody = typeof ExperimentalFeaturesBodySchema.infer

export const IdentityBodySchema = type({
  'displayName?': 'string | null',
  'id?': 'string | null',
  'userName?': 'string | null',
  '+': 'reject',
})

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
})

export type NetmonCorrelationDataBody = typeof NetmonCorrelationDataBodySchema.infer

export const PersonalizationInfoBodySchema = type({
  'dotfilesInstallCommand?': 'string | null',
  'dotfilesRepository?': 'string | null',
  'dotfilesTargetPath?': 'string | null',
  '+': 'reject',
})

export type PersonalizationInfoBody = typeof PersonalizationInfoBodySchema.infer

export const SecretTypeSchema = type("'1 (EnvironmentVariable)' | '2 (ContainerRegistry)'")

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
})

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
})

export type CreateCloudEnvironmentBody = typeof CreateCloudEnvironmentBodySchema.infer

export const PrebuildEnvironmentOptionsSchema = type({
  'correlationId?': 'string | null',
  '+': 'reject',
})

export type PrebuildEnvironmentOptions = typeof PrebuildEnvironmentOptionsSchema.infer

export const CreateEnvironmentPoolResourceBodySchema = type({
  'environmentOptions?': PrebuildEnvironmentOptionsSchema,
  'secrets?': type(type(SecretDataBodySchema).array()).or('null'),
  '+': 'reject',
})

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
})

export type CreateEnvironmentStateChangeBody = typeof CreateEnvironmentStateChangeBodySchema.infer

export const DomainUserCredentialsSchema = type({
  domain: 'string',
  'organizationalUnit?': 'string | null',
  passwordSecretIdentifier: 'string',
  userName: 'string',
  '+': 'reject',
})

export type DomainUserCredentials = typeof DomainUserCredentialsSchema.infer

export const HotPoolSettingsSchema = type({
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type HotPoolSettings = typeof HotPoolSettingsSchema.infer

export const VMDiskTypeSchema = type("'0 (StandardHDD)' | '1 (StandardSSD)' | '2 (PremiumSSD)'")

export type VMDiskType = typeof VMDiskTypeSchema.infer

export const VMSpecsSchema = type({
  diskType: VMDiskTypeSchema,
  imageResourceId: 'string',
  size: 'string',
  subnetResourceId: 'string',
  '+': 'reject',
})

export type VMSpecs = typeof VMSpecsSchema.infer

export const CreateOrUpdatePoolBodySchema = type({
  'domainUserCredentials?': DomainUserCredentialsSchema,
  'hotPoolSettings?': HotPoolSettingsSchema,
  poolGroupName: 'string',
  'tags?': type(type({ '[string]': 'string' })).or('null'),
  'userGroupName?': 'string | null',
  vmSpecs: VMSpecsSchema,
  '+': 'reject',
})

export type CreateOrUpdatePoolBody = typeof CreateOrUpdatePoolBodySchema.infer

export const CreatePoolGroupBodySchema = type({
  displayName: 'string',
  region: AzureLocationSchema,
  'tags?': type(type({ '[string]': 'string' })).or('null'),
  '+': 'reject',
})

export type CreatePoolGroupBody = typeof CreatePoolGroupBodySchema.infer

export const StorageTypeSchema = type("'0 (V1)' | '1 (V2)'")

export type StorageType = typeof StorageTypeSchema.infer

export const PrebuildTemplateInfoSchema = type({
  'container?': ContainerInfoSchema,
  'prebuildConfigurationId?': 'string | null',
  'templateSizeInGB?': 'number',
  'totalTimeSavingsInSeconds?': 'string | null',
  'workFlowRunId?': 'string | null',
  '+': 'reject',
})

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
})

export type CreatePrebuildTemplateBody = typeof CreatePrebuildTemplateBodySchema.infer

export const CreateTemplateResultSchema = type({
  'properties?': type(type({ '[string]': 'string | null' })).or('null'),
  'sasUrl?': 'string | null',
  'templateId?': 'string | null',
  '+': 'reject',
})

export type CreateTemplateResult = typeof CreateTemplateResultSchema.infer

export const DelegateIdentitySchema = type({
  'displayName?': 'string | null',
  'id?': 'string | null',
  'username?': 'string | null',
  '+': 'reject',
})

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
})

export type DeletePrebuildTemplatesBody = typeof DeletePrebuildTemplatesBodySchema.infer

export const EnvironmentBillingInfoSchema = type({
  'id?': 'string | null',
  'name?': 'string | null',
  'sku?': SkuSchema,
  'userId?': 'string | null',
  '+': 'reject',
})

export type EnvironmentBillingInfo = typeof EnvironmentBillingInfoSchema.infer

export const EnvironmentRegistrationCallbackPayloadBodySchema = type({
  'sessionId?': 'string | null',
  'sessionPath?': 'string | null',
  '+': 'reject',
})

export type EnvironmentRegistrationCallbackPayloadBody =
  typeof EnvironmentRegistrationCallbackPayloadBodySchema.infer

export const EnvironmentRegistrationCallbackBodySchema = type({
  'payload?': EnvironmentRegistrationCallbackPayloadBodySchema,
  type: 'string',
  '+': 'reject',
})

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
})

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
})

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
})

export type IssueDelegatePlanAccessTokenBody = typeof IssueDelegatePlanAccessTokenBodySchema.infer

export const SkuInfoResultSchema = type({
  'availableSettings?': AvailableSettingsResultSchema,
  'displayName?': 'string | null',
  'name?': 'string | null',
  'os?': 'string | null',
  '+': 'reject',
})

export type SkuInfoResult = typeof SkuInfoResultSchema.infer

export const LocationInfoResultSchema = type({
  'skus?': type(type(SkuInfoResultSchema).array()).or('null'),
  '+': 'reject',
})

export type LocationInfoResult = typeof LocationInfoResultSchema.infer

export const LocationsResultSchema = type({
  'available?': type(type(AzureLocationSchema).array()).or('null'),
  'current?': AzureLocationSchema,
  'hostnames?': type(type({ '[string]': 'string | null' })).or('null'),
  '+': 'reject',
})

export type LocationsResult = typeof LocationsResultSchema.infer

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

export type MessageCodes = typeof MessageCodesSchema.infer

export const NetworkSettingsResourcePropertiesSchema = type({
  'subnetId?': 'string | null',
  '+': 'reject',
})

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
})

export type NetworkSettingsResource = typeof NetworkSettingsResourceSchema.infer

export const NetworkSettingsResourceListSchema = type({
  'value?': type(type(NetworkSettingsResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type NetworkSettingsResourceList = typeof NetworkSettingsResourceListSchema.infer

export const NotificationDataBodySchema = type({
  'details?': 'string | null',
  'displayMode?': 'string | null',
  'message?': 'string | null',
  'modal?': 'boolean',
  '+': 'reject',
})

export type NotificationDataBody = typeof NotificationDataBodySchema.infer

export const PlanResourceIdentitySchema = type({
  'principalId?': 'string.uuid | null',
  'tenantId?': 'string.uuid | null',
  'type?': 'string | null',
  '+': 'reject',
})

export type PlanResourceIdentity = typeof PlanResourceIdentitySchema.infer

export const PlanResourceKeyVaultPropertiesSchema = type({
  'keyName?': 'string | null',
  'keyVaultUri?': 'string | null',
  'keyVersion?': 'string | null',
  '+': 'reject',
})

export type PlanResourceKeyVaultProperties = typeof PlanResourceKeyVaultPropertiesSchema.infer

export const PlanResourceEncryptionPropertiesSchema = type({
  'keySource?': 'string | null',
  'keyVaultProperties?': PlanResourceKeyVaultPropertiesSchema,
  '+': 'reject',
})

export type PlanResourceEncryptionProperties = typeof PlanResourceEncryptionPropertiesSchema.infer

export const VnetPropertiesSchema = type({ 'subnetId?': 'string | null', '+': 'reject' })

export type VnetProperties = typeof VnetPropertiesSchema.infer

export const PlanResourcePropertiesSchema = type({
  'defaultCodespaceSku?': 'string | null',
  'defaultEnvironmentSku?': 'string | null',
  'encryption?': PlanResourceEncryptionPropertiesSchema,
  'userId?': 'string | null',
  'vnetProperties?': VnetPropertiesSchema,
  '+': 'reject',
})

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
})

export type PlanResource = typeof PlanResourceSchema.infer

export const PlanResourceHeadersSchema = type({
  'clientTenantId?': 'string.uuid | null',
  'homeTenantId?': 'string.uuid | null',
  'identityPrincipalId?': 'string.uuid | null',
  'identityUrl?': 'string | null',
  '+': 'reject',
})

export type PlanResourceHeaders = typeof PlanResourceHeadersSchema.infer

export const PlanResourceListSchema = type({
  'value?': type(type(PlanResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type PlanResourceList = typeof PlanResourceListSchema.infer

export const PlanResourceUpdateBodySchema = type({
  'identity?': PlanResourceIdentitySchema,
  'properties?': PlanResourcePropertiesSchema,
  '+': 'reject',
})

export type PlanResourceUpdateBody = typeof PlanResourceUpdateBodySchema.infer

export const PrebuildModeSchema = type(
  "'0 (None)' | '1 (Blob)' | '2 (CodespacePool)' | '3 (StoragePool)' | '4 (CodespaceAndStoragePool)'",
)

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
})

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
})

export type PoolConfigRequestBody = typeof PoolConfigRequestBodySchema.infer

export const ResourceSubtypeSchema = type(
  "'0 (Default)' | '2 (ShrunkBlob)' | '3 (FullBlob)' | '4 (UserParametersBlob)' | '5 (PrebuildHash)' | '6 (VnetInjected)'",
)

export type ResourceSubtype = typeof ResourceSubtypeSchema.infer

export const ResourceTypeSchema = type(
  "'1 (ComputeVM)' | '2 (StorageFileShare)' | '3 (StorageArchive)' | '4 (KeyVault)' | '5 (OSDisk)' | '6 (NetworkInterface)' | '7 (InputQueue)' | '8 (Snapshot)' | '9 (PoolQueue)' | '10 (VirtualNetwork)' | '11 (NetworkSecurityGroup)' | '12 (LiveShareWorkspace)' | '13 (BasisTunnel)' | '14 (StorageBlockBlob)' | '15 (DataDisk)' | '16 (PortForwardingWorkspace)'",
)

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
})

export type PoolDefinitionInput = typeof PoolDefinitionInputSchema.infer

export const PoolGroupResultSchema = type({
  'displayName?': 'string | null',
  'region?': AzureLocationSchema,
  'tags?': type(type({ '[string]': 'string' })).or('null'),
  '+': 'reject',
})

export type PoolGroupResult = typeof PoolGroupResultSchema.infer

export const ProvisioningStatusResultSchema = type({
  'completedSteps?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'currentStepDescription?': 'string | null',
  'isReady?': 'boolean',
  'operationStartedTimeUtc?': 'string | null',
  'totalSteps?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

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
})

export type PoolResult = typeof PoolResultSchema.infer

export const PoolSettingsBodySchema = type({
  'branchName?': 'string | null',
  'devContainerPath?': 'string | null',
  'pools?': type(type(PoolSchema).array()).or('null'),
  'repoId?': 'string | null',
  'storageType?': StorageTypeSchema,
  '+': 'reject',
})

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
})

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
})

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
})

export type PrebuildTemplateInfoResult = typeof PrebuildTemplateInfoResultSchema.infer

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

export type ProblemDetails = typeof ProblemDetailsSchema.infer

export const ProfileSpecifierSchema = type({
  'oid?': 'string | null',
  'provider?': 'string | null',
  'tid?': 'string | null',
  '+': 'reject',
})

export type ProfileSpecifier = typeof ProfileSpecifierSchema.infer

export const SubscriptionAccountOwnerSchema = type({
  'email?': 'string | null',
  'puid?': 'string | null',
  '+': 'reject',
})

export type SubscriptionAccountOwner = typeof SubscriptionAccountOwnerSchema.infer

export const SubscriptionAdditionalPropertiesSchema = type({
  'billingProperties?': BillingPropertiesSchema,
  'resourceProviderProperties?': 'string | null',
  '+': 'reject',
})

export type SubscriptionAdditionalProperties = typeof SubscriptionAdditionalPropertiesSchema.infer

export const StringStringKeyValuePairSchema = type({
  'key?': 'string | null',
  'value?': 'string | null',
  '+': 'reject',
})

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
})

export type RPSubscriptionProperties = typeof RPSubscriptionPropertiesSchema.infer

export const RPSubscriptionNotificationSchema = type({
  'properties?': RPSubscriptionPropertiesSchema,
  'registrationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'state?': 'string | null',
  '+': 'reject',
})

export type RPSubscriptionNotification = typeof RPSubscriptionNotificationSchema.infer

export const RefreshProfileTelemetryPropertiesRequestSchema = type({
  'partner?': 'string | null',
  'tenantId?': 'string | null',
  'userIds?': 'string | null',
  '+': 'reject',
})

export type RefreshProfileTelemetryPropertiesRequest =
  typeof RefreshProfileTelemetryPropertiesRequestSchema.infer

export const RefreshProfileTelemetryPropertiesResponseSchema = type({
  'failed?': type(type(ProfileSpecifierSchema).array()).or('null'),
  'succeeded?': type(type(ProfileSpecifierSchema).array()).or('null'),
  '+': 'reject',
})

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
})

export type ReplayBillRequestBody = typeof ReplayBillRequestBodySchema.infer

export const SecretFilterTypeSchema = type("'1 (GitRepo)' | '2 (CodespaceName)'")

export type SecretFilterType = typeof SecretFilterTypeSchema.infer

export const SecretFilterBodySchema = type({
  'type?': SecretFilterTypeSchema,
  'value?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
  ).or('null'),
  '+': 'reject',
})

export type SecretFilterBody = typeof SecretFilterBodySchema.infer

export const SecretScopeSchema = type("'1 (Plan)' | '2 (User)'")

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
})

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
})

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
})

export type ScopedUpdateSecretBody = typeof ScopedUpdateSecretBodySchema.infer

export const SystemConfigurationResponseSchema = type({
  'comment?': 'string | null',
  'key?': 'string | null',
  'value?': 'string | null',
  '+': 'reject',
})

export type SystemConfigurationResponse = typeof SystemConfigurationResponseSchema.infer

export const TelemetryDataSchema = type({
  'level?': 'string | null',
  'message?': 'string | null',
  'optionalValues?': type(type({ '[string]': 'string | null' })).or('null'),
  'time?': 'string | null',
  '+': 'reject',
})

export type TelemetryData = typeof TelemetryDataSchema.infer

export const TenantInfoResultSchema = type({ 'id?': 'string.uuid', '+': 'reject' })

export type TenantInfoResult = typeof TenantInfoResultSchema.infer

export const TunnelPortInfoResultSchema = type({
  'portVisibility?': 'string | null',
  'tunnelToken?': 'string | null',
  '+': 'reject',
})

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
})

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
})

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
})

export type UpdateCloudEnvironmentBody = typeof UpdateCloudEnvironmentBodySchema.infer

export const UpdatePoolGroupBodySchema = type({
  displayName: 'string',
  'tags?': type(type({ '[string]': 'string' })).or('null'),
  '+': 'reject',
})

export type UpdatePoolGroupBody = typeof UpdatePoolGroupBodySchema.infer

export const UpdatePrebuildTemplateBodySchema = type({ isSuccess: 'boolean', '+': 'reject' })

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
})

export type UpdatePrebuildTemplateVersionsBody =
  typeof UpdatePrebuildTemplateVersionsBodySchema.infer

export const UpdateSystemConfigurationBodySchema = type({
  'comment?': 'string | null',
  'key?': 'string | null',
  'value?': 'string | null',
  '+': 'reject',
})

export type UpdateSystemConfigurationBody = typeof UpdateSystemConfigurationBodySchema.infer

export const UpdateUserSecretsRequestBodySchema = type({
  'secrets?': type(type(SecretDataBodySchema).array()).or('null'),
  '+': 'reject',
})

export type UpdateUserSecretsRequestBody = typeof UpdateUserSecretsRequestBodySchema.infer

export const VMConnectionTypeSchema = type("'0 (LiveShare)' | '1 (WVD)'")

export type VMConnectionType = typeof VMConnectionTypeSchema.infer

export const VMConnectionInfoSchema = type({
  'connectionType?': VMConnectionTypeSchema,
  'liveShareWorkspaceId?': 'string | null',
  '+': 'reject',
})

export type VMConnectionInfo = typeof VMConnectionInfoSchema.infer

export const VMStatusSchema = type(
  "'0 (Provisioning)' | '1 (Ready)' | '2 (Stopped)' | '3 (Deleted)'",
)

export type VMStatus = typeof VMStatusSchema.infer

export const VMResultSchema = type({
  'connection?': VMConnectionInfoSchema,
  'provisioningStatus?': ProvisioningStatusResultSchema,
  'status?': VMStatusSchema,
  '+': 'reject',
})

export type VMResult = typeof VMResultSchema.infer

export const VmLogsUploadInfoSchema = type({
  'containerName?': 'string | null',
  'message?': 'string | null',
  'pathInContainer?': 'string | null',
  'storageUri?': 'string | null',
  'vmResourceId?': 'string | null',
  '+': 'reject',
})

export type VmLogsUploadInfo = typeof VmLogsUploadInfoSchema.infer

export const BearerSecurityScheme = {
  bearerFormat: 'JWT',
  description: 'JWT auth token for the user. Example: eyJ2...',
  scheme: 'bearer',
  type: 'http',
}

export const postApiV1AgentTelemetryHandler = defineHandler({
  json: { '~standard': type(TelemetryDataSchema).array()['~standard'] },
})

export const postApiV1AgentTelemetryStandaloneHandler = defineHandler({
  json: { '~standard': type(TelemetryDataSchema).array()['~standard'] },
})

export const getApiV1AgentsFamilyHandler = defineHandler({
  param: { '~standard': type({ family: 'string' })['~standard'] },
  response: { '~standard': AgentResponseSchema['~standard'] },
})

export const getApiV1EnvironmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': 'string',
      'planId?': 'string',
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(CloudEnvironmentResultSchema).array()['~standard'] },
})

export const postApiV1EnvironmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'access?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': CreateCloudEnvironmentBodySchema['~standard'] },
  response: { '~standard': CloudEnvironmentResultSchema['~standard'] },
})

export const getApiV1EnvironmentsEnvironmentIdHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'connect?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pfConnect?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': CloudEnvironmentResultSchema['~standard'] },
})

export const deleteApiV1EnvironmentsEnvironmentIdHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string.uuid' })['~standard'] },
})

export const patchApiV1EnvironmentsEnvironmentIdHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string' })['~standard'] },
  json: { '~standard': UpdateCloudEnvironmentBodySchema['~standard'] },
  response: { '~standard': CloudEnvironmentResultSchema['~standard'] },
})

export const postApiV1EnvironmentsEnvironmentIdCallbackHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string' })['~standard'] },
  json: { '~standard': EnvironmentRegistrationCallbackBodySchema['~standard'] },
  response: { '~standard': CloudEnvironmentResultSchema['~standard'] },
})

export const getApiV1EnvironmentsEnvironmentIdArchiveHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string.uuid' })['~standard'] },
  response: { '~standard': UnfilteredCloudEnvironmentResultSchema['~standard'] },
})

export const postApiV1EnvironmentsEnvironmentIdArchiveHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string.uuid' })['~standard'] },
  response: { '~standard': CloudEnvironmentResultSchema['~standard'] },
})

export const postApiV1EnvironmentsEnvironmentIdExportHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string.uuid' })['~standard'] },
  response: { '~standard': CloudEnvironmentResultSchema['~standard'] },
})

export const patchApiV1EnvironmentsEnvironmentIdFolderHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string' })['~standard'] },
  json: { '~standard': CloudEnvironmentFolderBodySchema['~standard'] },
  response: { '~standard': CloudEnvironmentResultSchema['~standard'] },
})

export const getApiV1EnvironmentsEnvironmentIdHeartbeattokenHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string' })['~standard'] },
  response: { '~standard': CloudEnvironmentResultSchema['~standard'] },
})

export const postApiV1EnvironmentsEnvironmentIdNotifyHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string.uuid' })['~standard'] },
  json: { '~standard': NotificationDataBodySchema['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const putApiV1EnvironmentsEnvironmentIdPortsPortHandler = defineHandler({
  param: {
    '~standard': type({
      environmentId: 'string',
      port: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 65535',
        ),
    })['~standard'],
  },
  json: { '~standard': AddForwardedPortSettingsSchema['~standard'] },
})

export const deleteApiV1EnvironmentsEnvironmentIdPortsPortHandler = defineHandler({
  param: {
    '~standard': type({
      environmentId: 'string',
      port: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 65535',
        ),
    })['~standard'],
  },
})

export const patchApiV1EnvironmentsEnvironmentIdRestoreHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string.uuid' })['~standard'] },
})

export const putApiV1EnvironmentsEnvironmentIdSecretsHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string.uuid' })['~standard'] },
  json: { '~standard': UpdateUserSecretsRequestBodySchema['~standard'] },
  response: { '~standard': CloudEnvironmentResultSchema['~standard'] },
})

export const postApiV1EnvironmentsEnvironmentIdShutdownHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string.uuid' })['~standard'] },
  response: { '~standard': CloudEnvironmentResultSchema['~standard'] },
})

export const postApiV1EnvironmentsEnvironmentIdStartHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'access?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': CloudEnvironmentResultSchema['~standard'] },
})

export const getApiV1EnvironmentsEnvironmentIdStateHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string.uuid' })['~standard'] },
})

export const getApiV1EnvironmentsEnvironmentIdUpdatesHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string' })['~standard'] },
  response: { '~standard': CloudEnvironmentResultSchema['~standard'] },
})

export const postApiV1GenevaActionsBillingResendHandler = defineHandler({
  json: { '~standard': ReplayBillRequestBodySchema['~standard'] },
  response: { '~standard': BillSummarySchema['~standard'] },
})

export const getApiV1GenevaActionsBillingEnvironmentIdHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'startTime?': 'string', 'endTime?': 'string' })['~standard'] },
  response: { '~standard': BillSummarySchema['~standard'] },
})

export const getApiV1GenevaActionsBillingEnvironmentIdStateChangesHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string.uuid' })['~standard'] },
  response: { '~standard': EnvironmentStateChangeSchema['~standard'] },
})

export const postApiV1GenevaActionsBillingEnvironmentIdStateChangesHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string.uuid' })['~standard'] },
  json: { '~standard': CreateEnvironmentStateChangeBodySchema['~standard'] },
  response: { '~standard': EnvironmentStateChangeSchema['~standard'] },
})

export const postApiV1GenevaActionsConfigurationTargetHandler = defineHandler({
  param: { '~standard': type({ target: 'string' })['~standard'] },
  json: { '~standard': UpdateSystemConfigurationBodySchema['~standard'] },
  response: { '~standard': SystemConfigurationResponseSchema['~standard'] },
})

export const getApiV1GenevaActionsConfigurationTargetKeyHandler = defineHandler({
  param: { '~standard': type({ target: 'string', key: 'string' })['~standard'] },
  response: { '~standard': SystemConfigurationResponseSchema['~standard'] },
})

export const deleteApiV1GenevaActionsConfigurationTargetKeyHandler = defineHandler({
  param: { '~standard': type({ target: 'string', key: 'string' })['~standard'] },
})

export const getApiV1GenevaActionsEnvironmentsEnvironmentIdHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string' })['~standard'] },
  response: { '~standard': CloudEnvironmentResultSchema['~standard'] },
})

export const deleteApiV1GenevaActionsEnvironmentsEnvironmentIdHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'deletionType?': 'string' })['~standard'] },
})

export const putApiV1GenevaActionsEnvironmentsEnvironmentIdArchiveHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string.uuid' })['~standard'] },
  response: { '~standard': CloudEnvironmentResultSchema['~standard'] },
})

export const getApiV1GenevaActionsEnvironmentsEnvironmentIdArchivedStorageSasTargetBlobHandler =
  defineHandler({
    param: { '~standard': type({ environmentId: 'string', targetBlob: 'string' })['~standard'] },
    response: { '~standard': type('string')['~standard'] },
  })

export const putApiV1GenevaActionsEnvironmentsEnvironmentIdShutdownHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string.uuid' })['~standard'] },
  response: { '~standard': CloudEnvironmentResultSchema['~standard'] },
})

export const postApiV1GenevaActionsEnvironmentsEnvironmentIdUploadRunningVmLogsHandler =
  defineHandler({
    param: { '~standard': type({ environmentId: 'string' })['~standard'] },
    response: { '~standard': VmLogsUploadInfoSchema['~standard'] },
  })

export const postApiV1GenevaActionsPoolsChangeResourceDeletionSettingHandler = defineHandler({
  json: { '~standard': ChangeResourceDeletionRequestBodySchema['~standard'] },
  response: { '~standard': SystemConfigurationResponseSchema['~standard'] },
})

export const postApiV1GenevaActionsPoolsPoolCodeRotatePoolHandler = defineHandler({
  param: { '~standard': type({ poolCode: 'string' })['~standard'] },
})

export const postApiV1GenevaActionsPoolsTargetHandler = defineHandler({
  param: { '~standard': type({ target: 'string' })['~standard'] },
  json: { '~standard': PoolConfigRequestBodySchema['~standard'] },
  response: { '~standard': SystemConfigurationResponseSchema['~standard'] },
})

export const postApiV1GenevaActionsPrebuildsPoolsCreateorupdatesettingsHandler = defineHandler({
  json: { '~standard': PoolSettingsBodySchema['~standard'] },
})

export const postApiV1GenevaActionsPrebuildsPoolsDeleteHandler = defineHandler({
  json: { '~standard': PoolSettingsBodySchema['~standard'] },
})

export const postApiV1GenevaActionsPrivacyRefreshProfileTelemetryPropertiesHandler = defineHandler({
  json: { '~standard': RefreshProfileTelemetryPropertiesRequestSchema['~standard'] },
  response: { '~standard': RefreshProfileTelemetryPropertiesResponseSchema['~standard'] },
})

export const postApiV1GenevaActionsResourcesResourceIdUnderInvestigationHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  response: { '~standard': UnderInvestigationResponseBodySchema['~standard'] },
})

export const postApiV1GenevaActionsVnetPoolDefinitionsHandler = defineHandler({
  json: { '~standard': PoolDefinitionInputSchema['~standard'] },
})

export const deleteApiV1GenevaActionsVnetPoolDefinitionsHandler = defineHandler({
  json: { '~standard': PoolDefinitionInputSchema['~standard'] },
})

export const postApiV1HeartBeatHandler = defineHandler({
  json: { '~standard': HeartBeatBodySchema['~standard'] },
})

export const getApiV1LocationsHandler = defineHandler({
  response: { '~standard': LocationsResultSchema['~standard'] },
})

export const getApiV1LocationsLocationHandler = defineHandler({
  param: { '~standard': type({ location: 'string' })['~standard'] },
  query: { '~standard': type({ 'planId?': 'string' })['~standard'] },
  response: { '~standard': LocationInfoResultSchema['~standard'] },
})

export const putApiV1PrebuildsPoolsPoolIdInstancesHandler = defineHandler({
  param: { '~standard': type({ poolId: 'string' })['~standard'] },
  json: { '~standard': CreateEnvironmentPoolResourceBodySchema['~standard'] },
})

export const postApiV1PrebuildsPoolsPoolIdInstancesHandler = defineHandler({
  param: { '~standard': type({ poolId: 'string' })['~standard'] },
  json: { '~standard': CreateEnvironmentPoolResourceBodySchema['~standard'] },
})

export const getApiV1PrebuildsTemplateEnvironmentIdHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string.uuid' })['~standard'] },
  response: { '~standard': PrebuildTemplateInfoResultSchema['~standard'] },
})

export const getApiV1PrebuildsTemplatesRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationSkusHandler =
  defineHandler({
    param: {
      '~standard': type({
        repoId: 'string',
        branchName: 'string',
        prebuildHash: 'string',
        location: 'string',
      })['~standard'],
    },
    query: { '~standard': type({ 'storageType?': StorageTypeSchema })['~standard'] },
    response: { '~standard': PrebuildReadinessResultSchema['~standard'] },
  })

export const getApiV1SasHandler = defineHandler({
  response: { '~standard': type(ScopedSecretResultBodySchema).array()['~standard'] },
})

export const getApiV1SecretsHandler = defineHandler({
  query: { '~standard': type({ 'planId?': 'string' })['~standard'] },
  response: { '~standard': type(ScopedSecretResultBodySchema).array()['~standard'] },
})

export const postApiV1SecretsHandler = defineHandler({
  query: { '~standard': type({ 'planId?': 'string' })['~standard'] },
  json: { '~standard': ScopedCreateSecretBodySchema['~standard'] },
  response: { '~standard': ScopedSecretResultBodySchema['~standard'] },
})

export const putApiV1SecretsSecretIdHandler = defineHandler({
  param: { '~standard': type({ secretId: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'planId?': 'string' })['~standard'] },
  json: { '~standard': ScopedUpdateSecretBodySchema['~standard'] },
  response: { '~standard': ScopedSecretResultBodySchema['~standard'] },
})

export const deleteApiV1SecretsSecretIdHandler = defineHandler({
  param: { '~standard': type({ secretId: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'planId?': 'string', 'scope?': SecretScopeSchema })['~standard'] },
})

export const getApiV1TenantTenantIdHandler = defineHandler({
  param: { '~standard': type({ tenantId: 'string.uuid' })['~standard'] },
  response: { '~standard': TenantInfoResultSchema['~standard'] },
})

export const putApiV1TenantTenantIdHandler = defineHandler({
  param: { '~standard': type({ tenantId: 'string.uuid' })['~standard'] },
})

export const deleteApiV1TenantTenantIdHandler = defineHandler({
  param: { '~standard': type({ tenantId: 'string.uuid' })['~standard'] },
})

export const postApiV1TokensPlansPlanNameDeleteAllCodespacesHandler = defineHandler({
  param: { '~standard': type({ planName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'expiration?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-subscription-id?': 'string' })['~standard'] },
})

export const postApiV1TokensPlansPlanNameReadAllCodespacesHandler = defineHandler({
  param: { '~standard': type({ planName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'expiration?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-subscription-id?': 'string' })['~standard'] },
})

export const postApiV1TokensPlansPlanNameWriteCodespacesHandler = defineHandler({
  param: { '~standard': type({ planName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'expiration?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-subscription-id?': 'string' })['~standard'] },
})

export const postApiV1TokensPlansPlanNameWriteDelegatesHandler = defineHandler({
  param: { '~standard': type({ planName: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-subscription-id?': 'string' })['~standard'] },
  json: { '~standard': IssueDelegatePlanAccessTokenBodySchema['~standard'] },
})

export const putApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        providerNamespace: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    header: { '~standard': type({ 'headers?': PlanResourceHeadersSchema })['~standard'] },
    json: { '~standard': PlanResourceSchema['~standard'] },
  })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllCodespacesHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        providerNamespace: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      })['~standard'],
    },
  })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllEnvironmentsHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        providerNamespace: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      })['~standard'],
    },
  })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllCodespacesHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        providerNamespace: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      })['~standard'],
    },
  })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllEnvironmentsHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        providerNamespace: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      })['~standard'],
    },
  })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteCodespacesHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        providerNamespace: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      })['~standard'],
    },
  })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteDelegatesHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        providerNamespace: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    json: { '~standard': IssueDelegatePlanAccessTokenBodySchema['~standard'] },
  })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteEnvironmentsHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        providerNamespace: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      })['~standard'],
    },
  })

export const getApiV1TunnelEnvironmentIdPortInfoHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'portNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': TunnelPortInfoResultSchema['~standard'] },
})

export const postApiV1UserSubscriptionsHandler = defineHandler({
  query: { '~standard': type({ 'email?': 'string' })['~standard'] },
})

export const deleteApiV1UserSubscriptionsHandler = defineHandler({
  query: { '~standard': type({ 'email?': 'string' })['~standard'] },
})

export const getApiV1PoolsDefaultHandler = defineHandler({
  query: {
    '~standard': type({
      'skuName?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type(PoolStatusResponseBodySchema).array()['~standard'] },
})

export const putApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeSubscriptionLifeCycleNotificationHandler =
  defineHandler({
    param: { '~standard': type({ subscriptionId: 'string', resourceType: 'string' })['~standard'] },
    json: { '~standard': RPSubscriptionNotificationSchema['~standard'] },
  })

export const postApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeResourceReadBeginHandler =
  defineHandler({
    param: { '~standard': type({ subscriptionId: 'string', resourceType: 'string' })['~standard'] },
    json: { '~standard': NetworkSettingsResourceListSchema['~standard'] },
  })

export const putApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansSubscriptionLifeCycleNotificationHandler =
  defineHandler({
    param: { '~standard': type({ subscriptionId: 'string' })['~standard'] },
    json: { '~standard': RPSubscriptionNotificationSchema['~standard'] },
  })

export const postApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansResourceReadBeginHandler =
  defineHandler({
    param: { '~standard': type({ subscriptionId: 'string' })['~standard'] },
    json: { '~standard': PlanResourceListSchema['~standard'] },
  })

export const putApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansSubscriptionLifeCycleNotificationHandler =
  defineHandler({
    param: { '~standard': type({ subscriptionId: 'string' })['~standard'] },
    json: { '~standard': RPSubscriptionNotificationSchema['~standard'] },
  })

export const postApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansResourceReadBeginHandler =
  defineHandler({
    param: { '~standard': type({ subscriptionId: 'string' })['~standard'] },
    json: { '~standard': PlanResourceListSchema['~standard'] },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceReadBeginHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceType: 'string',
      })['~standard'],
    },
    json: { '~standard': NetworkSettingsResourceListSchema['~standard'] },
  })

export const putApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceType: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    json: { '~standard': NetworkSettingsResourceSchema['~standard'] },
  })

export const deleteApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceType: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    json: { '~standard': NetworkSettingsResourceSchema['~standard'] },
  })

export const patchApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceType: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    json: { '~standard': NetworkSettingsResourceSchema['~standard'] },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationCompletedHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceType: 'string',
        resourceName: 'string',
      })['~standard'],
    },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationValidateHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceType: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    json: { '~standard': NetworkSettingsResourceSchema['~standard'] },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionCompletedHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceType: 'string',
        resourceName: 'string',
      })['~standard'],
    },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionValidateHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceType: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    json: { '~standard': NetworkSettingsResourceSchema['~standard'] },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchCompletedHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceType: 'string',
        resourceName: 'string',
      })['~standard'],
    },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchValidateHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceType: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    json: { '~standard': NetworkSettingsResourceSchema['~standard'] },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceReadBeginHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceType: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    json: { '~standard': NetworkSettingsResourceSchema['~standard'] },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceReadBeginHandler =
  defineHandler({
    param: {
      '~standard': type({ subscriptionId: 'string', resourceGroup: 'string' })['~standard'],
    },
    json: { '~standard': PlanResourceListSchema['~standard'] },
  })

export const putApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    header: { '~standard': type({ 'headers?': PlanResourceHeadersSchema })['~standard'] },
    json: { '~standard': PlanResourceSchema['~standard'] },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllCodespacesHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      })['~standard'],
    },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllEnvironmentsHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      })['~standard'],
    },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllCodespacesHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      })['~standard'],
    },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllEnvironmentsHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      })['~standard'],
    },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadDelegatesHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceName: 'string',
      })['~standard'],
    },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationCompletedHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceName: 'string',
      })['~standard'],
    },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationValidateHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    json: { '~standard': PlanResourceSchema['~standard'] },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceDeletionValidateHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceName: 'string',
      })['~standard'],
    },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchCompletedHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    header: { '~standard': type({ 'headers?': PlanResourceHeadersSchema })['~standard'] },
    json: { '~standard': PlanResourceUpdateBodySchema['~standard'] },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchValidateHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    json: { '~standard': PlanResourceUpdateBodySchema['~standard'] },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceReadBeginHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    json: { '~standard': PlanResourceSchema['~standard'] },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteCodespacesHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      })['~standard'],
    },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteDelegatesHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    json: { '~standard': IssueDelegatePlanAccessTokenBodySchema['~standard'] },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteEnvironmentsHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      })['~standard'],
    },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceReadBeginHandler =
  defineHandler({
    param: {
      '~standard': type({ subscriptionId: 'string', resourceGroup: 'string' })['~standard'],
    },
    json: { '~standard': PlanResourceListSchema['~standard'] },
  })

export const putApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    header: { '~standard': type({ 'headers?': PlanResourceHeadersSchema })['~standard'] },
    json: { '~standard': PlanResourceSchema['~standard'] },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllCodespacesHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      })['~standard'],
    },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllEnvironmentsHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      })['~standard'],
    },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllCodespacesHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      })['~standard'],
    },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllEnvironmentsHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      })['~standard'],
    },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadDelegatesHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceName: 'string',
      })['~standard'],
    },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationCompletedHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceName: 'string',
      })['~standard'],
    },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationValidateHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    json: { '~standard': PlanResourceSchema['~standard'] },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceDeletionValidateHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceName: 'string',
      })['~standard'],
    },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchCompletedHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    header: { '~standard': type({ 'headers?': PlanResourceHeadersSchema })['~standard'] },
    json: { '~standard': PlanResourceUpdateBodySchema['~standard'] },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchValidateHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    json: { '~standard': PlanResourceUpdateBodySchema['~standard'] },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceReadBeginHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    json: { '~standard': PlanResourceSchema['~standard'] },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteCodespacesHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      })['~standard'],
    },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteDelegatesHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    json: { '~standard': IssueDelegatePlanAccessTokenBodySchema['~standard'] },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteEnvironmentsHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceName: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      })['~standard'],
    },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteDelegatesHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceName: 'string',
      })['~standard'],
    },
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteDelegatesHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: 'string',
        resourceGroup: 'string',
        resourceName: 'string',
      })['~standard'],
    },
  })

export const getApiV1TenantTenantIdPoolPoolNameHandler = defineHandler({
  param: { '~standard': type({ tenantId: 'string.uuid', poolName: 'string' })['~standard'] },
  response: { '~standard': PoolResultSchema['~standard'] },
})

export const putApiV1TenantTenantIdPoolPoolNameHandler = defineHandler({
  param: { '~standard': type({ tenantId: 'string.uuid', poolName: 'string' })['~standard'] },
  json: { '~standard': CreateOrUpdatePoolBodySchema['~standard'] },
  response: { '~standard': PoolResultSchema['~standard'] },
})

export const deleteApiV1TenantTenantIdPoolPoolNameHandler = defineHandler({
  param: { '~standard': type({ tenantId: 'string.uuid', poolName: 'string' })['~standard'] },
})

export const patchApiV1TenantTenantIdPoolPoolNameHandler = defineHandler({
  param: { '~standard': type({ tenantId: 'string.uuid', poolName: 'string' })['~standard'] },
  json: { '~standard': CreateOrUpdatePoolBodySchema['~standard'] },
  response: { '~standard': PoolResultSchema['~standard'] },
})

export const getApiV1TenantTenantIdPoolGroupPoolGroupNameHandler = defineHandler({
  param: { '~standard': type({ tenantId: 'string.uuid', poolGroupName: 'string' })['~standard'] },
  response: { '~standard': PoolGroupResultSchema['~standard'] },
})

export const putApiV1TenantTenantIdPoolGroupPoolGroupNameHandler = defineHandler({
  param: { '~standard': type({ tenantId: 'string.uuid', poolGroupName: 'string' })['~standard'] },
  json: { '~standard': CreatePoolGroupBodySchema['~standard'] },
})

export const deleteApiV1TenantTenantIdPoolGroupPoolGroupNameHandler = defineHandler({
  param: { '~standard': type({ tenantId: 'string.uuid', poolGroupName: 'string' })['~standard'] },
})

export const patchApiV1TenantTenantIdPoolGroupPoolGroupNameHandler = defineHandler({
  param: { '~standard': type({ tenantId: 'string.uuid', poolGroupName: 'string' })['~standard'] },
  json: { '~standard': UpdatePoolGroupBodySchema['~standard'] },
})

export const getApiV1TenantTenantIdPoolPoolNameVmHandler = defineHandler({
  param: { '~standard': type({ tenantId: 'string.uuid', poolName: 'string' })['~standard'] },
  response: { '~standard': type(VMResultSchema).array()['~standard'] },
})

export const getApiV1TenantTenantIdPoolPoolNameVmVmNameHandler = defineHandler({
  param: {
    '~standard': type({ tenantId: 'string.uuid', poolName: 'string', vmName: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': VMResultSchema['~standard'] },
})

export const putApiV1TenantTenantIdPoolPoolNameVmVmNameHandler = defineHandler({
  param: {
    '~standard': type({ tenantId: 'string.uuid', poolName: 'string', vmName: 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': ClaimVMBodySchema['~standard'] },
  response: { '~standard': VMResultSchema['~standard'] },
})

export const deleteApiV1TenantTenantIdPoolPoolNameVmVmNameHandler = defineHandler({
  param: {
    '~standard': type({ tenantId: 'string.uuid', poolName: 'string', vmName: 'string' })[
      '~standard'
    ],
  },
})

export const postApiV1TenantTenantIdPoolPoolNameVmVmNameStartHandler = defineHandler({
  param: {
    '~standard': type({ tenantId: 'string.uuid', poolName: 'string', vmName: 'string' })[
      '~standard'
    ],
  },
})

export const postApiV1TenantTenantIdPoolPoolNameVmVmNameStopHandler = defineHandler({
  param: {
    '~standard': type({ tenantId: 'string.uuid', poolName: 'string', vmName: 'string' })[
      '~standard'
    ],
  },
})

export const postApiV2PrebuildsDeleteHandler = defineHandler({
  json: { '~standard': DeletePrebuildTemplatesBodySchema['~standard'] },
})

export const deleteApiV2PrebuildsRepositoryRepoIdBranchBranchNameHandler = defineHandler({
  param: {
    '~standard': type({
      repoId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      branchName: 'string',
    })['~standard'],
  },
})

export const postApiV2PrebuildsTemplatesHandler = defineHandler({
  json: { '~standard': CreatePrebuildTemplateBodySchema['~standard'] },
  response: { '~standard': CreateTemplateResultSchema['~standard'] },
})

export const getApiV2PrebuildsTemplatesSkusRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationDevcontainerpathDevContainerPathHandler =
  defineHandler({
    param: {
      '~standard': type({
        repoId: 'string',
        branchName: 'string',
        prebuildHash: 'string',
        location: 'string',
        devContainerPath: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'storageType?': StorageTypeSchema,
        'fastPathEnabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    response: { '~standard': PrebuildReadinessResultSchema['~standard'] },
  })

export const postApiV2PrebuildsTemplatesUpdatemaxversionsHandler = defineHandler({
  json: { '~standard': UpdatePrebuildTemplateVersionsBodySchema['~standard'] },
})

export const postApiV2PrebuildsTemplatesTemplateIdUpdatestatusHandler = defineHandler({
  param: { '~standard': type({ templateId: 'string.uuid' })['~standard'] },
  json: { '~standard': UpdatePrebuildTemplateBodySchema['~standard'] },
})

export const getHealthHandler = defineHandler({})

export const getInternalNetmonCorrelationHandler = defineHandler({
  query: { '~standard': type({ 'macAddress?': 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getTunnelauthHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'cluster?': 'string',
      'name?': 'string',
      'port?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pb?': 'string',
    })['~standard'],
  },
})

export const postTunnelauthHandler = defineHandler({
  query: {
    '~standard': type({
      'op?': 'string',
      'id?': 'string',
      'cluster?': 'string',
      'name?': 'string',
      'port?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getWarmupHandler = defineHandler({})
