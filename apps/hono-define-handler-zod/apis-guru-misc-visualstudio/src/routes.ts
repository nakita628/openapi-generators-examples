import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const PrivacyEnumSchema = z.union([
  z.literal('0 (Private)'),
  z.literal('1 (Public)'),
  z.literal('2 (Org)'),
])

export type PrivacyEnum = z.infer<typeof PrivacyEnumSchema>

export const TunnelTypeSchema = z.union([z.literal('0 (Basis)'), z.literal('1 (Liveshare)')])

export type TunnelType = z.infer<typeof TunnelTypeSchema>

export const AddForwardedPortSettingsSchema = z.strictObject({
  privacy: PrivacyEnumSchema.exactOptional(),
  tunnelType: TunnelTypeSchema.exactOptional(),
})

export type AddForwardedPortSettings = z.infer<typeof AddForwardedPortSettingsSchema>

export const AgentResponseSchema = z.strictObject({
  assetUri: z.string().nullable().exactOptional(),
  family: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type AgentResponse = z.infer<typeof AgentResponseSchema>

export const AvailableSettingsResultSchema = z.strictObject({
  sku: z.array(z.string()).nullable().exactOptional(),
})

export type AvailableSettingsResult = z.infer<typeof AvailableSettingsResultSchema>

export const AzureLocationSchema = z.union([
  z.literal('101 (EastAsia)'),
  z.literal('102 (SouthEastAsia)'),
  z.literal('201 (AustraliaCentral)'),
  z.literal('202 (AustraliaCentral2)'),
  z.literal('203 (AustraliaEast)'),
  z.literal('205 (AustraliaSouthEast)'),
  z.literal('301 (BrazilSouth)'),
  z.literal('401 (CanadaCentral)'),
  z.literal('402 (CanadaEast)'),
  z.literal('501 (NorthEurope)'),
  z.literal('502 (WestEurope)'),
  z.literal('601 (FranceCentral)'),
  z.literal('602 (FranceSouth)'),
  z.literal('701 (CentralIndia)'),
  z.literal('702 (SouthIndia)'),
  z.literal('703 (WestIndia)'),
  z.literal('801 (JapanEast)'),
  z.literal('802 (JapanWest)'),
  z.literal('901 (KoreaCentral)'),
  z.literal('902 (KoreaSouth)'),
  z.literal('1001 (SouthAfricaNorth)'),
  z.literal('1002 (SouthAfricaWest)'),
  z.literal('1201 (UaeCentral)'),
  z.literal('1202 (UaeNorth)'),
  z.literal('1401 (UkSouth)'),
  z.literal('1402 (UkWest)'),
  z.literal('1501 (CentralUs)'),
  z.literal('1502 (EastUs)'),
  z.literal('1503 (EastUs2)'),
  z.literal('1504 (NorthCentralUs)'),
  z.literal('1505 (SouthCentralUs)'),
  z.literal('1506 (WestCentralUs)'),
  z.literal('1507 (WestUs)'),
  z.literal('1508 (WestUs2)'),
  z.literal('1509 (WestUs3)'),
  z.literal('1601 (CentralUsEuap)'),
  z.literal('1602 (EastUs2Euap)'),
  z.literal('1701 (SwitzerlandNorth)'),
  z.literal('1702 (SwitzerlandWest)'),
  z.literal('1801 (GermanyNorth)'),
  z.literal('1802 (GermanyWestCentral)'),
  z.literal('1901 (NorwayWest)'),
  z.literal('1902 (NorwayEast)'),
])

export type AzureLocation = z.infer<typeof AzureLocationSchema>

export const VsoPlanInfoSchema = z.strictObject({
  location: AzureLocationSchema.exactOptional(),
  name: z.string().nullable().exactOptional(),
  providerNamespace: z.string().nullable().exactOptional(),
  resourceGroup: z.string().nullable().exactOptional(),
  resourceId: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  subscription: z.string().nullable().exactOptional(),
})

export type VsoPlanInfo = z.infer<typeof VsoPlanInfoSchema>

export const CloudEnvironmentStateSchema = z.union([
  z.literal('0 (None)'),
  z.literal('1 (Created)'),
  z.literal('2 (Queued)'),
  z.literal('3 (Provisioning)'),
  z.literal('4 (Available)'),
  z.literal('5 (Awaiting)'),
  z.literal('6 (Unavailable)'),
  z.literal('7 (Deleted)'),
  z.literal('8 (Moved)'),
  z.literal('9 (Shutdown)'),
  z.literal('10 (Archived)'),
  z.literal('11 (Starting)'),
  z.literal('12 (ShuttingDown)'),
  z.literal('13 (Failed)'),
  z.literal('14 (Exporting)'),
  z.literal('15 (Updating)'),
  z.literal('16 (Rebuilding)'),
])

export type CloudEnvironmentState = z.infer<typeof CloudEnvironmentStateSchema>

export const ComputeUsageDetailSchema = z.strictObject({
  sku: z.string().nullable().exactOptional(),
  usage: z.number().exactOptional(),
})

export type ComputeUsageDetail = z.infer<typeof ComputeUsageDetailSchema>

export const StorageUsageDetailSchema = z.strictObject({
  size: z.int32().exactOptional(),
  sizeInKB: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  sku: z.string().nullable().exactOptional(),
  usage: z.number().exactOptional(),
})

export type StorageUsageDetail = z.infer<typeof StorageUsageDetailSchema>

export const ResourceUsageDetailSchema = z.strictObject({
  compute: z.array(ComputeUsageDetailSchema).nullable().exactOptional(),
  storage: z.array(StorageUsageDetailSchema).nullable().exactOptional(),
})

export type ResourceUsageDetail = z.infer<typeof ResourceUsageDetailSchema>

export const SkuSchema = z.strictObject({
  name: z.string().nullable().exactOptional(),
  tier: z.string().nullable().exactOptional(),
})

export type Sku = z.infer<typeof SkuSchema>

export const EnvironmentUsageSchema = z.strictObject({
  endState: CloudEnvironmentStateSchema.exactOptional(),
  id: z.string().nullable().exactOptional(),
  resourceUsage: ResourceUsageDetailSchema.exactOptional(),
  sku: SkuSchema.exactOptional(),
})

export type EnvironmentUsage = z.infer<typeof EnvironmentUsageSchema>

export const BillSummarySchema = z.strictObject({
  billGenerationTime: z.iso.datetime({ offset: true }).exactOptional(),
  environmentId: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  location: AzureLocationSchema.exactOptional(),
  partitionKey: z.string().nullable().exactOptional(),
  periodEnd: z.iso.datetime({ offset: true }).exactOptional(),
  periodStart: z.iso.datetime({ offset: true }).exactOptional(),
  plan: VsoPlanInfoSchema.exactOptional(),
  usage: z.record(z.string(), z.number()).nullable().meta({ deprecated: true }).exactOptional(),
  usageDetail: z.array(EnvironmentUsageSchema).nullable().exactOptional(),
})

export type BillSummary = z.infer<typeof BillSummarySchema>

export const BillableOwnerTypeSchema = z.union([
  z.literal('0 (User)'),
  z.literal('1 (Organization)'),
])

export type BillableOwnerType = z.infer<typeof BillableOwnerTypeSchema>

export const BillableOwnerBodySchema = z.strictObject({
  id: z.string().nullable().exactOptional(),
  login: z.string().nullable().exactOptional(),
  type: BillableOwnerTypeSchema.exactOptional(),
})

export type BillableOwnerBody = z.infer<typeof BillableOwnerBodySchema>

export const BillingPropertiesSchema = z.strictObject({
  billingType: z.string().nullable().exactOptional(),
  channelType: z.string().nullable().exactOptional(),
  paymentType: z.string().nullable().exactOptional(),
  tier: z.string().nullable().exactOptional(),
  workloadType: z.string().nullable().exactOptional(),
})

export type BillingProperties = z.infer<typeof BillingPropertiesSchema>

export const ChangeResourceDeletionRequestBodySchema = z.strictObject({
  comment: z.string().nullable().exactOptional(),
  enabled: z.boolean().exactOptional(),
  poolCode: z.string().nullable().exactOptional(),
  poolType: z.string().nullable().exactOptional(),
  region: z.string().nullable().exactOptional(),
})

export type ChangeResourceDeletionRequestBody = z.infer<
  typeof ChangeResourceDeletionRequestBodySchema
>

export const UserIdentitySchema = z.strictObject({ userPrincipalName: z.string() })

export type UserIdentity = z.infer<typeof UserIdentitySchema>

export const ClaimVMBodySchema = z.strictObject({ user: UserIdentitySchema })

export type ClaimVMBody = z.infer<typeof ClaimVMBodySchema>

export const ClientUsageDataSchema = z.strictObject({
  activeMinutes: z.int32().exactOptional(),
  lastActivity: z.iso.datetime({ offset: true }).exactOptional(),
})

export type ClientUsageData = z.infer<typeof ClientUsageDataSchema>

export const ClientUsageSessionSchema = z.strictObject({
  sessionId: z.string().nullable().exactOptional(),
  usageData: z.record(z.string(), ClientUsageDataSchema).nullable().exactOptional(),
})

export type ClientUsageSession = z.infer<typeof ClientUsageSessionSchema>

export const CloudEnvironmentFolderBodySchema = z.strictObject({
  recentFolderPaths: z.array(z.string()).nullable().exactOptional(),
})

export type CloudEnvironmentFolderBody = z.infer<typeof CloudEnvironmentFolderBodySchema>

export const TunnelPropertiesSchema = z.strictObject({
  clusterId: z.string().nullable().exactOptional(),
  connectAccessToken: z.string().nullable().exactOptional(),
  domain: z.string().nullable().exactOptional(),
  managePortsAccessToken: z.string().nullable().exactOptional(),
  serviceUri: z.string().nullable().exactOptional(),
  tunnelId: z.string().nullable().exactOptional(),
  tunnelName: z.string().nullable().exactOptional(),
})

export type TunnelProperties = z.infer<typeof TunnelPropertiesSchema>

export const ConnectionInfoBodySchema = z.strictObject({
  connectionServiceUri: z.string().nullable().exactOptional(),
  connectionSessionId: z.string().nullable().exactOptional(),
  connectionSessionPath: z.string().nullable().exactOptional(),
  hostPublicKeys: z.array(z.string()).nullable().exactOptional(),
  relayEndpoint: z.string().nullable().exactOptional(),
  relaySasToken: z.string().nullable().exactOptional(),
  sessionToken: z.string().nullable().exactOptional(),
  tunnelProperties: TunnelPropertiesSchema.exactOptional(),
})

export type ConnectionInfoBody = z.infer<typeof ConnectionInfoBodySchema>

export const ContainerInfoBodySchema = z.strictObject({
  id: z.string().nullable().exactOptional(),
  schemaVersion: z.string().nullable().exactOptional(),
})

export type ContainerInfoBody = z.infer<typeof ContainerInfoBodySchema>

export const FailoverDetailsSchema = z.strictObject({
  failoverEnabled: z.boolean().exactOptional(),
  failoverRegion: AzureLocationSchema.exactOptional(),
})

export type FailoverDetails = z.infer<typeof FailoverDetailsSchema>

export const GitStatusSchema = z.strictObject({
  ahead: z.int32().exactOptional(),
  behind: z.int32().exactOptional(),
  branch: z.string().nullable().exactOptional(),
  commit: z.string().nullable().exactOptional(),
  hasUncommittedChanges: z.boolean().exactOptional(),
  hasUnpushedChanges: z.boolean().exactOptional(),
  noGitRepo: z.boolean().exactOptional(),
})

export type GitStatus = z.infer<typeof GitStatusSchema>

export const ConsumerTypeSchema = z.union([
  z.literal('0 (None)'),
  z.literal('1 (System)'),
  z.literal('2 (Trusted)'),
  z.literal('4 (Neutral)'),
  z.literal('8 (Untrusted)'),
  z.literal('9 (Test)'),
])

export type ConsumerType = z.infer<typeof ConsumerTypeSchema>

export const RuntimeConstraintsBodySchema = z.strictObject({
  allowedPortPrivacySettings: z.array(PrivacyEnumSchema).nullable().exactOptional(),
  imageAllowList: z.array(z.string()).nullable().exactOptional(),
})

export type RuntimeConstraintsBody = z.infer<typeof RuntimeConstraintsBodySchema>

export const GitConfigOptionsBodySchema = z.strictObject({
  userEmail: z.string().nullable().exactOptional(),
  userName: z.string().nullable().exactOptional(),
})

export type GitConfigOptionsBody = z.infer<typeof GitConfigOptionsBodySchema>

export const RepositoryInfoBodySchema = z.strictObject({
  branchName: z.string().nullable().exactOptional(),
  commitId: z.string().nullable().exactOptional(),
  createType: z.string().nullable().exactOptional(),
  diskUsage: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  owner: z.string().nullable().exactOptional(),
  prebuildHash: z.string().nullable().exactOptional(),
  repoId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type RepositoryInfoBody = z.infer<typeof RepositoryInfoBodySchema>

export const SeedInfoBodySchema = z.strictObject({
  cloneUrl: z.string().nullable().exactOptional(),
  gitConfig: GitConfigOptionsBodySchema.exactOptional(),
  recurseClone: z.boolean().exactOptional(),
  repository: RepositoryInfoBodySchema.exactOptional(),
  seedMoniker: z.string().nullable().exactOptional(),
  seedType: z.string().nullable().exactOptional(),
})

export type SeedInfoBody = z.infer<typeof SeedInfoBodySchema>

export const SubscriptionDataSchema = z.strictObject({
  computeQuota: z.int32().exactOptional(),
  computeUsage: z.int32().exactOptional(),
  subscriptionId: z.string().nullable().exactOptional(),
  subscriptionState: z.string().nullable().exactOptional(),
})

export type SubscriptionData = z.infer<typeof SubscriptionDataSchema>

export const CloudEnvironmentResultSchema = z.strictObject({
  accessToken: z.string().nullable().exactOptional(),
  active: z.iso.datetime({ offset: true }).exactOptional(),
  autoShutdownDelayMinutes: z.int32().exactOptional(),
  billableOwnerType: BillableOwnerTypeSchema.exactOptional(),
  clientUsage: ClientUsageSessionSchema.exactOptional(),
  connection: ConnectionInfoBodySchema.exactOptional(),
  container: ContainerInfoBodySchema.exactOptional(),
  containerImage: z.string().nullable().exactOptional(),
  createFromPrebuild: z.boolean().exactOptional(),
  created: z.iso.datetime({ offset: true }).exactOptional(),
  displayStorageUtilizationInKb: z.boolean().exactOptional(),
  exportedBlobUrl: z.string().nullable().exactOptional(),
  failoverDetails: FailoverDetailsSchema.exactOptional(),
  features: z.record(z.string(), z.string().nullable()).nullable().exactOptional(),
  friendlyName: z.string().nullable().exactOptional(),
  gitStatus: GitStatusSchema.exactOptional(),
  id: z.string().nullable().exactOptional(),
  lastStateUpdateReason: z.string().nullable().exactOptional(),
  lastUsed: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  location: z.string().nullable().exactOptional(),
  organizationId: z.string().nullable().exactOptional(),
  ownerId: z.string().nullable().exactOptional(),
  planId: z.string().nullable().exactOptional(),
  platform: z.string().nullable().exactOptional(),
  portForwardingConnection: ConnectionInfoBodySchema.exactOptional(),
  prebuildType: z.string().nullable().exactOptional(),
  recentFolders: z.array(z.string()).nullable().exactOptional(),
  resourceTier: ConsumerTypeSchema.exactOptional(),
  runtimeConstraints: RuntimeConstraintsBodySchema.exactOptional(),
  seed: SeedInfoBodySchema.exactOptional(),
  skuDisplayName: z.string().nullable().exactOptional(),
  skuName: z.string().nullable().exactOptional(),
  state: z.string().nullable().exactOptional(),
  storageUtilizationInKb: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  subscriptionData: SubscriptionDataSchema.exactOptional(),
  templateStatus: z.string().nullable().exactOptional(),
  type: z.string().nullable().exactOptional(),
  updated: z.iso.datetime({ offset: true }).exactOptional(),
})

export type CloudEnvironmentResult = z.infer<typeof CloudEnvironmentResultSchema>

export const CollectedDataSchema = z.strictObject({
  environmentId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  parentActivityId: z.string().nullable().exactOptional(),
  timestamp: z.iso.datetime({ offset: true }).exactOptional(),
})

export type CollectedData = z.infer<typeof CollectedDataSchema>

export const ContainerInfoSchema = z.strictObject({
  id: z.string().nullable().exactOptional(),
  imageName: z.string().nullable().exactOptional(),
  schemaVersion: z.string().nullable().exactOptional(),
})

export type ContainerInfo = z.infer<typeof ContainerInfoSchema>

export const ExperimentalFeaturesBodySchema = z.strictObject({
  enableDynamicHttpsDetection: z.boolean().exactOptional(),
  queueResourceAllocation: z.boolean().exactOptional(),
  usePrebuildFastPathIfAvailable: z.boolean().exactOptional(),
  usePrebuiltImages: z.boolean().exactOptional(),
  useStorageV2: z.boolean().exactOptional(),
})

export type ExperimentalFeaturesBody = z.infer<typeof ExperimentalFeaturesBodySchema>

export const IdentityBodySchema = z.strictObject({
  displayName: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  userName: z.string().nullable().exactOptional(),
})

export type IdentityBody = z.infer<typeof IdentityBodySchema>

export const NetmonCorrelationDataBodySchema = z.strictObject({
  billableOwnerCreatedAt: z.string().nullable().exactOptional(),
  billableOwnerDatabaseId: z.string().nullable().exactOptional(),
  billableOwnerGlobalRelayId: z.string().nullable().exactOptional(),
  billableOwnerPlan: z.string().nullable().exactOptional(),
  ownerCreatedAt: z.string().nullable().exactOptional(),
  ownerDatabaseId: z.string().nullable().exactOptional(),
  ownerGlobalRelayId: z.string().nullable().exactOptional(),
  ownerPlan: z.string().nullable().exactOptional(),
  repositoryCreatedAt: z.string().nullable().exactOptional(),
  repositoryDatabaseId: z.string().nullable().exactOptional(),
  repositoryGlobalRelayId: z.string().nullable().exactOptional(),
  repositoryPrivate: z.boolean().exactOptional(),
})

export type NetmonCorrelationDataBody = z.infer<typeof NetmonCorrelationDataBodySchema>

export const PersonalizationInfoBodySchema = z.strictObject({
  dotfilesInstallCommand: z.string().nullable().exactOptional(),
  dotfilesRepository: z.string().nullable().exactOptional(),
  dotfilesTargetPath: z.string().nullable().exactOptional(),
})

export type PersonalizationInfoBody = z.infer<typeof PersonalizationInfoBodySchema>

export const SecretTypeSchema = z.union([
  z.literal('1 (EnvironmentVariable)'),
  z.literal('2 (ContainerRegistry)'),
])

export type SecretType = z.infer<typeof SecretTypeSchema>

export const SecretDataBodySchema = z.strictObject({
  name: z.string().nullable().exactOptional(),
  type: SecretTypeSchema.exactOptional(),
  value: z.string().min(1).max(65536).nullable().exactOptional(),
})

export type SecretDataBody = z.infer<typeof SecretDataBodySchema>

export const CreateCloudEnvironmentBodySchema = z.strictObject({
  analyticsTrackingId: z.string().nullable().exactOptional(),
  autoShutdownDelayMinutes: z.int32().exactOptional(),
  billableOwner: BillableOwnerBodySchema.exactOptional(),
  connection: ConnectionInfoBodySchema.exactOptional(),
  containerImage: z.string().nullable().exactOptional(),
  createAsPrebuild: z.boolean().exactOptional(),
  devContainerJson: z.string().nullable().exactOptional(),
  devContainerPath: z.string().nullable().exactOptional(),
  experimentalFeatures: ExperimentalFeaturesBodySchema.exactOptional(),
  features: z.record(z.string(), z.string().nullable()).nullable().exactOptional(),
  friendlyName: z.string(),
  gitHubApiUrl: z.string().nullable().exactOptional(),
  gitHubAppUrl: z.string().nullable().exactOptional(),
  gitHubPfsAuthEndpoint: z.string().nullable().exactOptional(),
  githubEnvironmentEndpoint: z.string().nullable().exactOptional(),
  hasDevcontainerJson: z.boolean().exactOptional(),
  identity: IdentityBodySchema.exactOptional(),
  label: z.string().nullable().exactOptional(),
  location: z.string().nullable().meta({ deprecated: true }).exactOptional(),
  netmonCorrelationData: NetmonCorrelationDataBodySchema.exactOptional(),
  personalization: PersonalizationInfoBodySchema.exactOptional(),
  planId: z.string().nullable().exactOptional(),
  platform: z.string().nullable().meta({ deprecated: true }).exactOptional(),
  runtimeConstraints: RuntimeConstraintsBodySchema.exactOptional(),
  secrets: z.array(SecretDataBodySchema).nullable().exactOptional(),
  seed: SeedInfoBodySchema.exactOptional(),
  skuName: z.string().nullable().exactOptional(),
  testAccount: z.boolean().exactOptional(),
  type: z.string(),
  userTier: z.string().nullable().exactOptional(),
  workingDirectory: z.string().nullable().exactOptional(),
})

export type CreateCloudEnvironmentBody = z.infer<typeof CreateCloudEnvironmentBodySchema>

export const PrebuildEnvironmentOptionsSchema = z.strictObject({
  correlationId: z.string().nullable().exactOptional(),
})

export type PrebuildEnvironmentOptions = z.infer<typeof PrebuildEnvironmentOptionsSchema>

export const CreateEnvironmentPoolResourceBodySchema = z.strictObject({
  environmentOptions: PrebuildEnvironmentOptionsSchema.exactOptional(),
  secrets: z.array(SecretDataBodySchema).nullable().exactOptional(),
})

export type CreateEnvironmentPoolResourceBody = z.infer<
  typeof CreateEnvironmentPoolResourceBodySchema
>

export const CreateEnvironmentStateChangeBodySchema = z.strictObject({
  newValue: CloudEnvironmentStateSchema.exactOptional(),
  oldValue: CloudEnvironmentStateSchema.exactOptional(),
  time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
})

export type CreateEnvironmentStateChangeBody = z.infer<
  typeof CreateEnvironmentStateChangeBodySchema
>

export const DomainUserCredentialsSchema = z.strictObject({
  domain: z.string(),
  organizationalUnit: z.string().nullable().exactOptional(),
  passwordSecretIdentifier: z.string(),
  userName: z.string(),
})

export type DomainUserCredentials = z.infer<typeof DomainUserCredentialsSchema>

export const HotPoolSettingsSchema = z.strictObject({ size: z.int32().exactOptional() })

export type HotPoolSettings = z.infer<typeof HotPoolSettingsSchema>

export const VMDiskTypeSchema = z.union([
  z.literal('0 (StandardHDD)'),
  z.literal('1 (StandardSSD)'),
  z.literal('2 (PremiumSSD)'),
])

export type VMDiskType = z.infer<typeof VMDiskTypeSchema>

export const VMSpecsSchema = z.strictObject({
  diskType: VMDiskTypeSchema,
  imageResourceId: z.string(),
  size: z.string(),
  subnetResourceId: z.string(),
})

export type VMSpecs = z.infer<typeof VMSpecsSchema>

export const CreateOrUpdatePoolBodySchema = z.strictObject({
  domainUserCredentials: DomainUserCredentialsSchema.exactOptional(),
  hotPoolSettings: HotPoolSettingsSchema.exactOptional(),
  poolGroupName: z.string(),
  tags: z.record(z.string(), z.string()).nullable().exactOptional(),
  userGroupName: z.string().nullable().exactOptional(),
  vmSpecs: VMSpecsSchema,
})

export type CreateOrUpdatePoolBody = z.infer<typeof CreateOrUpdatePoolBodySchema>

export const CreatePoolGroupBodySchema = z.strictObject({
  displayName: z.string(),
  region: AzureLocationSchema,
  tags: z.record(z.string(), z.string()).nullable().exactOptional(),
})

export type CreatePoolGroupBody = z.infer<typeof CreatePoolGroupBodySchema>

export const StorageTypeSchema = z.union([z.literal('0 (V1)'), z.literal('1 (V2)')])

export type StorageType = z.infer<typeof StorageTypeSchema>

export const PrebuildTemplateInfoSchema = z.strictObject({
  container: ContainerInfoSchema.exactOptional(),
  prebuildConfigurationId: z.string().nullable().exactOptional(),
  templateSizeInGB: z.number().exactOptional(),
  totalTimeSavingsInSeconds: z.string().nullable().exactOptional(),
  workFlowRunId: z.string().nullable().exactOptional(),
})

export type PrebuildTemplateInfo = z.infer<typeof PrebuildTemplateInfoSchema>

export const CreatePrebuildTemplateBodySchema = z.strictObject({
  devContainerPath: z.string().nullable().exactOptional(),
  experimentalFeatures: ExperimentalFeaturesBodySchema.exactOptional(),
  features: z.record(z.string(), z.string().nullable()).nullable().exactOptional(),
  friendlyName: z.string(),
  planId: z.string().nullable().exactOptional(),
  seed: SeedInfoBodySchema.exactOptional(),
  storageType: StorageTypeSchema.exactOptional(),
  templateInfo: PrebuildTemplateInfoSchema.exactOptional(),
})

export type CreatePrebuildTemplateBody = z.infer<typeof CreatePrebuildTemplateBodySchema>

export const CreateTemplateResultSchema = z.strictObject({
  properties: z.record(z.string(), z.string().nullable()).nullable().exactOptional(),
  sasUrl: z.string().nullable().exactOptional(),
  templateId: z.string().nullable().exactOptional(),
})

export type CreateTemplateResult = z.infer<typeof CreateTemplateResultSchema>

export const DelegateIdentitySchema = z.strictObject({
  displayName: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  username: z.string().nullable().exactOptional(),
})

export type DelegateIdentity = z.infer<typeof DelegateIdentitySchema>

export const DeletePrebuildTemplatesBodySchema = z.strictObject({
  branchName: z.string(),
  devContainerPath: z.string().nullable().exactOptional(),
  prebuildConfigurationId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  repoId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type DeletePrebuildTemplatesBody = z.infer<typeof DeletePrebuildTemplatesBodySchema>

export const EnvironmentBillingInfoSchema = z.strictObject({
  id: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  sku: SkuSchema.exactOptional(),
  userId: z.string().nullable().exactOptional(),
})

export type EnvironmentBillingInfo = z.infer<typeof EnvironmentBillingInfoSchema>

export const EnvironmentRegistrationCallbackPayloadBodySchema = z.strictObject({
  sessionId: z.string().nullable().exactOptional(),
  sessionPath: z.string().nullable().exactOptional(),
})

export type EnvironmentRegistrationCallbackPayloadBody = z.infer<
  typeof EnvironmentRegistrationCallbackPayloadBodySchema
>

export const EnvironmentRegistrationCallbackBodySchema = z.strictObject({
  payload: EnvironmentRegistrationCallbackPayloadBodySchema.exactOptional(),
  type: z.string(),
})

export type EnvironmentRegistrationCallbackBody = z.infer<
  typeof EnvironmentRegistrationCallbackBodySchema
>

export const EnvironmentStateChangeSchema = z.strictObject({
  environment: EnvironmentBillingInfoSchema.exactOptional(),
  id: z.string().nullable().exactOptional(),
  newValue: CloudEnvironmentStateSchema.exactOptional(),
  oldValue: CloudEnvironmentStateSchema.exactOptional(),
  partitionKey: z.string().nullable().exactOptional(),
  time: z.iso.datetime({ offset: true }).exactOptional(),
})

export type EnvironmentStateChange = z.infer<typeof EnvironmentStateChangeSchema>

export const HeartBeatBodySchema = z.strictObject({
  agentVersion: z.string().nullable().exactOptional(),
  collectedDataList: z.array(CollectedDataSchema).nullable().exactOptional(),
  environmentId: z.string().nullable().exactOptional(),
  resourceId: z.uuid().exactOptional(),
  timeStamp: z.iso.datetime({ offset: true }).exactOptional(),
})

export type HeartBeatBody = z.infer<typeof HeartBeatBodySchema>

export const IssueDelegatePlanAccessTokenBodySchema = z.strictObject({
  environmentIds: z.array(z.string()).nullable().exactOptional(),
  expiration: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  identity: DelegateIdentitySchema.exactOptional(),
  portNumbers: z.array(z.int32()).nullable().exactOptional(),
  scope: z.string().nullable().exactOptional(),
})

export type IssueDelegatePlanAccessTokenBody = z.infer<
  typeof IssueDelegatePlanAccessTokenBodySchema
>

export const SkuInfoResultSchema = z.strictObject({
  availableSettings: AvailableSettingsResultSchema.exactOptional(),
  displayName: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  os: z.string().nullable().exactOptional(),
})

export type SkuInfoResult = z.infer<typeof SkuInfoResultSchema>

export const LocationInfoResultSchema = z.strictObject({
  skus: z.array(SkuInfoResultSchema).nullable().exactOptional(),
})

export type LocationInfoResult = z.infer<typeof LocationInfoResultSchema>

export const LocationsResultSchema = z.strictObject({
  available: z.array(AzureLocationSchema).nullable().exactOptional(),
  current: AzureLocationSchema.exactOptional(),
  hostnames: z.record(z.string(), z.string().nullable()).nullable().exactOptional(),
})

export type LocationsResult = z.infer<typeof LocationsResultSchema>

export const MessageCodesSchema = z.union([
  z.literal('0 (Unknown)'),
  z.literal('1 (ExceededQuota)'),
  z.literal('2 (EnvironmentNameAlreadyExists)'),
  z.literal('3 (EnvironmentDoesNotExist)'),
  z.literal('4 (ShutdownStaticEnvironment)'),
  z.literal('5 (StartStaticEnvironment)'),
  z.literal('6 (EnvironmentNotAvailable)'),
  z.literal('7 (EnvironmentNotShutdown)'),
  z.literal('8 (UnableToAllocateResources)'),
  z.literal('9 (UnableToAllocateResourcesWhileStarting)'),
  z.literal('10 (RequestedAutoShutdownDelayMinutesIsInvalid)'),
  z.literal('11 (UnableToUpdateSku)'),
  z.literal('12 (RequestedSkuIsInvalid)'),
  z.literal('13 (HeartbeatUnhealthy)'),
  z.literal('14 (StartEnvironmentGenericError)'),
  z.literal('15 (RestoringFromArchive)'),
  z.literal('16 (FilePathIsInvalid)'),
  z.literal('17 (TooManyRecentFolders)'),
  z.literal('18 (SubscriptionIsBanned)'),
  z.literal('19 (EnvironmentArchived)'),
  z.literal('20 (SubscriptionStateIsNotRegistered)'),
  z.literal('21 (FeatureDisabled)'),
  z.literal('22 (SubscriptionCannotPerformAction)'),
  z.literal('23 (InvalidLocationChange)'),
  z.literal('24 (PlanDoesNotExist)'),
  z.literal('25 (UnableToResolveEnvironmentNameConflict)'),
  z.literal('26 (ExceededSecretsQuota)'),
  z.literal('27 (InvalidPlanTenant)'),
  z.literal('28 (ExportStaticEnvironment)'),
  z.literal('29 (ExportEnvironmentGenericError)'),
  z.literal('30 (ExceededOrgDevContainerMaxLength)'),
  z.literal('31 (ActionNotAllowedInThisState)'),
  z.literal('32 (ExportRunningEnvironmentError)'),
  z.literal('34 (EnvironmentCreationIsNotAllowed)'),
  z.literal('35 (GitHubProxyError)'),
  z.literal('36 (PrebuildTemplateDeletionIsNotAllowed)'),
  z.literal('37 (TierCapacityIsUnavailable)'),
])

export type MessageCodes = z.infer<typeof MessageCodesSchema>

export const NetworkSettingsResourcePropertiesSchema = z.strictObject({
  subnetId: z.string().nullable().exactOptional(),
})

export type NetworkSettingsResourceProperties = z.infer<
  typeof NetworkSettingsResourcePropertiesSchema
>

export const NetworkSettingsResourceSchema = z.strictObject({
  id: z.string().nullable().exactOptional(),
  location: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  properties: NetworkSettingsResourcePropertiesSchema.exactOptional(),
  provisioningState: z.string().nullable().exactOptional(),
  tags: z.record(z.string(), z.string()).nullable().exactOptional(),
  type: z.string().nullable().exactOptional(),
})

export type NetworkSettingsResource = z.infer<typeof NetworkSettingsResourceSchema>

export const NetworkSettingsResourceListSchema = z.strictObject({
  value: z.array(NetworkSettingsResourceSchema).nullable().exactOptional(),
})

export type NetworkSettingsResourceList = z.infer<typeof NetworkSettingsResourceListSchema>

export const NotificationDataBodySchema = z.strictObject({
  details: z.string().nullable().exactOptional(),
  displayMode: z.string().nullable().exactOptional(),
  message: z.string().nullable().exactOptional(),
  modal: z.boolean().exactOptional(),
})

export type NotificationDataBody = z.infer<typeof NotificationDataBodySchema>

export const PlanResourceIdentitySchema = z.strictObject({
  principalId: z.uuid().nullable().exactOptional(),
  tenantId: z.uuid().nullable().exactOptional(),
  type: z.string().nullable().exactOptional(),
})

export type PlanResourceIdentity = z.infer<typeof PlanResourceIdentitySchema>

export const PlanResourceKeyVaultPropertiesSchema = z.strictObject({
  keyName: z.string().nullable().exactOptional(),
  keyVaultUri: z.string().nullable().exactOptional(),
  keyVersion: z.string().nullable().exactOptional(),
})

export type PlanResourceKeyVaultProperties = z.infer<typeof PlanResourceKeyVaultPropertiesSchema>

export const PlanResourceEncryptionPropertiesSchema = z.strictObject({
  keySource: z.string().nullable().exactOptional(),
  keyVaultProperties: PlanResourceKeyVaultPropertiesSchema.exactOptional(),
})

export type PlanResourceEncryptionProperties = z.infer<
  typeof PlanResourceEncryptionPropertiesSchema
>

export const VnetPropertiesSchema = z.strictObject({
  subnetId: z.string().nullable().exactOptional(),
})

export type VnetProperties = z.infer<typeof VnetPropertiesSchema>

export const PlanResourcePropertiesSchema = z.strictObject({
  defaultCodespaceSku: z.string().nullable().exactOptional(),
  defaultEnvironmentSku: z.string().nullable().exactOptional(),
  encryption: PlanResourceEncryptionPropertiesSchema.exactOptional(),
  userId: z.string().nullable().exactOptional(),
  vnetProperties: VnetPropertiesSchema.exactOptional(),
})

export type PlanResourceProperties = z.infer<typeof PlanResourcePropertiesSchema>

export const PlanResourceSchema = z.strictObject({
  id: z.string().nullable().exactOptional(),
  identity: PlanResourceIdentitySchema.exactOptional(),
  location: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  properties: PlanResourcePropertiesSchema.exactOptional(),
  provisioningState: z.string().nullable().exactOptional(),
  tags: z.record(z.string(), z.string()).nullable().exactOptional(),
  type: z.string().nullable().exactOptional(),
})

export type PlanResource = z.infer<typeof PlanResourceSchema>

export const PlanResourceHeadersSchema = z.strictObject({
  clientTenantId: z.uuid().nullable().exactOptional(),
  homeTenantId: z.uuid().nullable().exactOptional(),
  identityPrincipalId: z.uuid().nullable().exactOptional(),
  identityUrl: z.string().nullable().exactOptional(),
})

export type PlanResourceHeaders = z.infer<typeof PlanResourceHeadersSchema>

export const PlanResourceListSchema = z.strictObject({
  value: z.array(PlanResourceSchema).nullable().exactOptional(),
})

export type PlanResourceList = z.infer<typeof PlanResourceListSchema>

export const PlanResourceUpdateBodySchema = z.strictObject({
  identity: PlanResourceIdentitySchema.exactOptional(),
  properties: PlanResourcePropertiesSchema.exactOptional(),
})

export type PlanResourceUpdateBody = z.infer<typeof PlanResourceUpdateBodySchema>

export const PrebuildModeSchema = z.union([
  z.literal('0 (None)'),
  z.literal('1 (Blob)'),
  z.literal('2 (CodespacePool)'),
  z.literal('3 (StoragePool)'),
  z.literal('4 (CodespaceAndStoragePool)'),
])

export type PrebuildMode = z.infer<typeof PrebuildModeSchema>

export const PoolSchema = z.strictObject({
  poolType: PrebuildModeSchema.exactOptional(),
  skuName: z.string().nullable().exactOptional(),
  targetCount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type Pool = z.infer<typeof PoolSchema>

export const PoolConfigRequestBodySchema = z.strictObject({
  comment: z.string().nullable().exactOptional(),
  maxTargetCount: z.string().nullable().exactOptional(),
  minTargetCount: z.string().nullable().exactOptional(),
  poolCode: z.string().nullable().exactOptional(),
  poolType: z.string().nullable().exactOptional(),
  region: z.string().nullable().exactOptional(),
  targetCount: z.string().nullable().exactOptional(),
})

export type PoolConfigRequestBody = z.infer<typeof PoolConfigRequestBodySchema>

export const ResourceSubtypeSchema = z.union([
  z.literal('0 (Default)'),
  z.literal('2 (ShrunkBlob)'),
  z.literal('3 (FullBlob)'),
  z.literal('4 (UserParametersBlob)'),
  z.literal('5 (PrebuildHash)'),
  z.literal('6 (VnetInjected)'),
])

export type ResourceSubtype = z.infer<typeof ResourceSubtypeSchema>

export const ResourceTypeSchema = z.union([
  z.literal('1 (ComputeVM)'),
  z.literal('2 (StorageFileShare)'),
  z.literal('3 (StorageArchive)'),
  z.literal('4 (KeyVault)'),
  z.literal('5 (OSDisk)'),
  z.literal('6 (NetworkInterface)'),
  z.literal('7 (InputQueue)'),
  z.literal('8 (Snapshot)'),
  z.literal('9 (PoolQueue)'),
  z.literal('10 (VirtualNetwork)'),
  z.literal('11 (NetworkSecurityGroup)'),
  z.literal('12 (LiveShareWorkspace)'),
  z.literal('13 (BasisTunnel)'),
  z.literal('14 (StorageBlockBlob)'),
  z.literal('15 (DataDisk)'),
  z.literal('16 (PortForwardingWorkspace)'),
])

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const PoolDefinitionInputSchema = z.strictObject({
  dimensions: z.record(z.string(), z.string().nullable()),
  isEnabled: z.boolean(),
  location: AzureLocationSchema,
  logicalSkus: z.array(z.string()).nullable().exactOptional(),
  subtype: ResourceSubtypeSchema,
  targetCount: z.int32(),
  type: ResourceTypeSchema,
})

export type PoolDefinitionInput = z.infer<typeof PoolDefinitionInputSchema>

export const PoolGroupResultSchema = z.strictObject({
  displayName: z.string().nullable().exactOptional(),
  region: AzureLocationSchema.exactOptional(),
  tags: z.record(z.string(), z.string()).nullable().exactOptional(),
})

export type PoolGroupResult = z.infer<typeof PoolGroupResultSchema>

export const ProvisioningStatusResultSchema = z.strictObject({
  completedSteps: z.int32().nullable().exactOptional(),
  currentStepDescription: z.string().nullable().exactOptional(),
  isReady: z.boolean().exactOptional(),
  operationStartedTimeUtc: z.string().nullable().exactOptional(),
  totalSteps: z.int32().nullable().exactOptional(),
})

export type ProvisioningStatusResult = z.infer<typeof ProvisioningStatusResultSchema>

export const PoolResultSchema = z.strictObject({
  domainUserCredentials: DomainUserCredentialsSchema.exactOptional(),
  hotPoolSettings: HotPoolSettingsSchema.exactOptional(),
  poolGroupName: z.string(),
  provisioningStatus: ProvisioningStatusResultSchema.exactOptional(),
  tags: z.record(z.string(), z.string()).nullable().exactOptional(),
  userGroupName: z.string().nullable().exactOptional(),
  vmSpecs: VMSpecsSchema,
})

export type PoolResult = z.infer<typeof PoolResultSchema>

export const PoolSettingsBodySchema = z.strictObject({
  branchName: z.string().nullable().exactOptional(),
  devContainerPath: z.string().nullable().exactOptional(),
  pools: z.array(PoolSchema).nullable().exactOptional(),
  repoId: z.string().nullable().exactOptional(),
  storageType: StorageTypeSchema.exactOptional(),
})

export type PoolSettingsBody = z.infer<typeof PoolSettingsBodySchema>

export const PoolStatusResponseBodySchema = z.strictObject({
  allWithLatestVersion: z.boolean().exactOptional(),
  isEnvironmentPool: z.boolean().exactOptional(),
  location: z.string().nullable().exactOptional(),
  poolCode: z.string().nullable().exactOptional(),
  readyUnassignedCount: z.int32().exactOptional(),
  readyUnassignedLatestVersionCount: z.int32().exactOptional(),
  readyUnassignedNotLatestVersionAndIdleCount: z.int32().exactOptional(),
  readyUnassignedNotLatestVersionCount: z.int32().exactOptional(),
  resourceType: z.string().nullable().exactOptional(),
  sku: z.string().nullable().exactOptional(),
})

export type PoolStatusResponseBody = z.infer<typeof PoolStatusResponseBodySchema>

export const PrebuildReadinessResultSchema = z.strictObject({
  branchName: z.string().nullable().exactOptional(),
  devContainerPath: z.string().nullable().exactOptional(),
  location: AzureLocationSchema.exactOptional(),
  poolSkus: z.array(z.string()).nullable().exactOptional(),
  prebuildHash: z.string().nullable().exactOptional(),
  repoId: z.string().nullable().exactOptional(),
  supportedSkus: z.array(z.string()).nullable().exactOptional(),
  templateSkus: z.array(z.string()).nullable().exactOptional(),
})

export type PrebuildReadinessResult = z.infer<typeof PrebuildReadinessResultSchema>

export const PrebuildTemplateInfoResultSchema = z.strictObject({
  branchName: z.string().nullable().exactOptional(),
  commitId: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  isPrebuild: z.boolean().nullable().exactOptional(),
  lastUsedTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  logicalSkus: z.array(z.string()).nullable().exactOptional(),
  prebuildHash: z.string().nullable().exactOptional(),
  repoId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  templateStatus: z.string().nullable().exactOptional(),
})

export type PrebuildTemplateInfoResult = z.infer<typeof PrebuildTemplateInfoResultSchema>

export const ProblemDetailsSchema = z
  .looseObject({
    detail: z.string().nullable().exactOptional(),
    instance: z.string().nullable().exactOptional(),
    status: z.int32().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
    type: z.string().nullable().exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['detail', 'instance', 'status', 'title', 'type'].includes(key) ||
        z.any().safeParse(value).success,
    ),
  )

export type ProblemDetails = z.infer<typeof ProblemDetailsSchema>

export const ProfileSpecifierSchema = z.strictObject({
  oid: z.string().nullable().exactOptional(),
  provider: z.string().nullable().exactOptional(),
  tid: z.string().nullable().exactOptional(),
})

export type ProfileSpecifier = z.infer<typeof ProfileSpecifierSchema>

export const SubscriptionAccountOwnerSchema = z.strictObject({
  email: z.string().nullable().exactOptional(),
  puid: z.string().nullable().exactOptional(),
})

export type SubscriptionAccountOwner = z.infer<typeof SubscriptionAccountOwnerSchema>

export const SubscriptionAdditionalPropertiesSchema = z.strictObject({
  billingProperties: BillingPropertiesSchema.exactOptional(),
  resourceProviderProperties: z.string().nullable().exactOptional(),
})

export type SubscriptionAdditionalProperties = z.infer<
  typeof SubscriptionAdditionalPropertiesSchema
>

export const StringStringKeyValuePairSchema = z.strictObject({
  key: z.string().nullable().exactOptional(),
  value: z.string().nullable().exactOptional(),
})

export type StringStringKeyValuePair = z.infer<typeof StringStringKeyValuePairSchema>

export const RPSubscriptionPropertiesSchema = z.strictObject({
  accountOwner: SubscriptionAccountOwnerSchema.exactOptional(),
  additionalProperties: SubscriptionAdditionalPropertiesSchema.exactOptional(),
  locationPlacementId: z.string().nullable().exactOptional(),
  managedByTenants: z.array(StringStringKeyValuePairSchema).nullable().exactOptional(),
  quotaId: z.string().nullable().exactOptional(),
  registeredFeatures: z.array(StringStringKeyValuePairSchema).nullable().exactOptional(),
  tenantId: z.uuid().exactOptional(),
})

export type RPSubscriptionProperties = z.infer<typeof RPSubscriptionPropertiesSchema>

export const RPSubscriptionNotificationSchema = z.strictObject({
  properties: RPSubscriptionPropertiesSchema.exactOptional(),
  registrationDate: z.iso.datetime({ offset: true }).exactOptional(),
  state: z.string().nullable().exactOptional(),
})

export type RPSubscriptionNotification = z.infer<typeof RPSubscriptionNotificationSchema>

export const RefreshProfileTelemetryPropertiesRequestSchema = z.strictObject({
  partner: z.string().nullable().exactOptional(),
  tenantId: z.string().nullable().exactOptional(),
  userIds: z.string().nullable().exactOptional(),
})

export type RefreshProfileTelemetryPropertiesRequest = z.infer<
  typeof RefreshProfileTelemetryPropertiesRequestSchema
>

export const RefreshProfileTelemetryPropertiesResponseSchema = z.strictObject({
  failed: z.array(ProfileSpecifierSchema).nullable().exactOptional(),
  succeeded: z.array(ProfileSpecifierSchema).nullable().exactOptional(),
})

export type RefreshProfileTelemetryPropertiesResponse = z.infer<
  typeof RefreshProfileTelemetryPropertiesResponseSchema
>

export const ReplayBillRequestBodySchema = z.strictObject({
  endTime: z.iso.datetime({ offset: true }).exactOptional(),
  startTime: z.iso.datetime({ offset: true }).exactOptional(),
})

export type ReplayBillRequestBody = z.infer<typeof ReplayBillRequestBodySchema>

export const SecretFilterTypeSchema = z.union([
  z.literal('1 (GitRepo)'),
  z.literal('2 (CodespaceName)'),
])

export type SecretFilterType = z.infer<typeof SecretFilterTypeSchema>

export const SecretFilterBodySchema = z.strictObject({
  type: SecretFilterTypeSchema.exactOptional(),
  value: z.string().min(1).max(200).nullable().exactOptional(),
})

export type SecretFilterBody = z.infer<typeof SecretFilterBodySchema>

export const SecretScopeSchema = z.union([z.literal('1 (Plan)'), z.literal('2 (User)')])

export type SecretScope = z.infer<typeof SecretScopeSchema>

export const ScopedCreateSecretBodySchema = z.strictObject({
  filters: z.array(SecretFilterBodySchema).nullable().exactOptional(),
  notes: z.string().min(0).max(200).nullable().exactOptional(),
  scope: SecretScopeSchema.exactOptional(),
  secretName: z
    .string()
    .regex(/^(?!CLOUDENV.*$)[a-zA-Z_][a-zA-Z0-9_]{0,199}$/)
    .nullable()
    .exactOptional(),
  type: SecretTypeSchema.exactOptional(),
  value: z.string().min(1).max(65536).nullable().exactOptional(),
})

export type ScopedCreateSecretBody = z.infer<typeof ScopedCreateSecretBodySchema>

export const ScopedSecretResultBodySchema = z.strictObject({
  filters: z.array(SecretFilterBodySchema).nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  lastModified: z.iso.datetime({ offset: true }).exactOptional(),
  notes: z.string().nullable().exactOptional(),
  scope: SecretScopeSchema.exactOptional(),
  secretName: z.string().nullable().exactOptional(),
  type: SecretTypeSchema.exactOptional(),
})

export type ScopedSecretResultBody = z.infer<typeof ScopedSecretResultBodySchema>

export const ScopedUpdateSecretBodySchema = z.strictObject({
  filters: z.array(SecretFilterBodySchema).nullable().exactOptional(),
  notes: z.string().min(0).max(200).nullable().exactOptional(),
  scope: SecretScopeSchema.exactOptional(),
  secretName: z
    .string()
    .regex(/^(?!CLOUDENV.*$)[a-zA-Z_][a-zA-Z0-9_]{0,199}$/)
    .nullable()
    .exactOptional(),
  value: z.string().min(1).max(65536).nullable().exactOptional(),
})

export type ScopedUpdateSecretBody = z.infer<typeof ScopedUpdateSecretBodySchema>

export const SystemConfigurationResponseSchema = z.strictObject({
  comment: z.string().nullable().exactOptional(),
  key: z.string().nullable().exactOptional(),
  value: z.string().nullable().exactOptional(),
})

export type SystemConfigurationResponse = z.infer<typeof SystemConfigurationResponseSchema>

export const TelemetryDataSchema = z.strictObject({
  level: z.string().nullable().exactOptional(),
  message: z.string().nullable().exactOptional(),
  optionalValues: z.record(z.string(), z.string().nullable()).nullable().exactOptional(),
  time: z.string().nullable().exactOptional(),
})

export type TelemetryData = z.infer<typeof TelemetryDataSchema>

export const TenantInfoResultSchema = z.strictObject({ id: z.uuid().exactOptional() })

export type TenantInfoResult = z.infer<typeof TenantInfoResultSchema>

export const TunnelPortInfoResultSchema = z.strictObject({
  portVisibility: z.string().nullable().exactOptional(),
  tunnelToken: z.string().nullable().exactOptional(),
})

export type TunnelPortInfoResult = z.infer<typeof TunnelPortInfoResultSchema>

export const UnderInvestigationResponseBodySchema = z.strictObject({
  investigationStarted: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  resourceId: z.string().nullable().exactOptional(),
  underInvestigation: z.boolean().exactOptional(),
  updated: z.boolean().exactOptional(),
})

export type UnderInvestigationResponseBody = z.infer<typeof UnderInvestigationResponseBodySchema>

export const UnfilteredCloudEnvironmentResultSchema = z.strictObject({
  accessToken: z.string().nullable().exactOptional(),
  active: z.iso.datetime({ offset: true }).exactOptional(),
  autoShutdownDelayMinutes: z.int32().exactOptional(),
  billableOwnerType: BillableOwnerTypeSchema.exactOptional(),
  clientUsage: ClientUsageSessionSchema.exactOptional(),
  connection: ConnectionInfoBodySchema.exactOptional(),
  container: ContainerInfoBodySchema.exactOptional(),
  containerImage: z.string().nullable().exactOptional(),
  createFromPrebuild: z.boolean().exactOptional(),
  created: z.iso.datetime({ offset: true }).exactOptional(),
  displayStorageUtilizationInKb: z.boolean().exactOptional(),
  exportedBlobUrl: z.string().nullable().exactOptional(),
  failoverDetails: FailoverDetailsSchema.exactOptional(),
  features: z.record(z.string(), z.string().nullable()).nullable().exactOptional(),
  friendlyName: z.string().nullable().exactOptional(),
  gitStatus: GitStatusSchema.exactOptional(),
  id: z.string().nullable().exactOptional(),
  lastStateUpdateReason: z.string().nullable().exactOptional(),
  lastUsed: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  location: z.string().nullable().exactOptional(),
  organizationId: z.string().nullable().exactOptional(),
  ownerId: z.string().nullable().exactOptional(),
  planId: z.string().nullable().exactOptional(),
  platform: z.string().nullable().exactOptional(),
  portForwardingConnection: ConnectionInfoBodySchema.exactOptional(),
  prebuildType: z.string().nullable().exactOptional(),
  recentFolders: z.array(z.string()).nullable().exactOptional(),
  resourceTier: ConsumerTypeSchema.exactOptional(),
  runtimeConstraints: RuntimeConstraintsBodySchema.exactOptional(),
  seed: SeedInfoBodySchema.exactOptional(),
  skuDisplayName: z.string().nullable().exactOptional(),
  skuName: z.string().nullable().exactOptional(),
  state: z.string().nullable().exactOptional(),
  storageUtilizationInKb: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  subscriptionData: SubscriptionDataSchema.exactOptional(),
  templateStatus: z.string().nullable().exactOptional(),
  type: z.string().nullable().exactOptional(),
  updated: z.iso.datetime({ offset: true }).exactOptional(),
})

export type UnfilteredCloudEnvironmentResult = z.infer<
  typeof UnfilteredCloudEnvironmentResultSchema
>

export const UpdateCloudEnvironmentBodySchema = z.strictObject({
  autoShutdownDelayMinutes: z.int32().nullable().exactOptional(),
  failoverDetails: FailoverDetailsSchema.exactOptional(),
  friendlyName: z.string().nullable().exactOptional(),
  planAccessToken: z.string().nullable().exactOptional(),
  planId: z.string().nullable().exactOptional(),
  skuName: z.string().nullable().exactOptional(),
})

export type UpdateCloudEnvironmentBody = z.infer<typeof UpdateCloudEnvironmentBodySchema>

export const UpdatePoolGroupBodySchema = z.strictObject({
  displayName: z.string(),
  tags: z.record(z.string(), z.string()).nullable().exactOptional(),
})

export type UpdatePoolGroupBody = z.infer<typeof UpdatePoolGroupBodySchema>

export const UpdatePrebuildTemplateBodySchema = z.strictObject({ isSuccess: z.boolean() })

export type UpdatePrebuildTemplateBody = z.infer<typeof UpdatePrebuildTemplateBodySchema>

export const UpdatePrebuildTemplateVersionsBodySchema = z.strictObject({
  branchName: z.string(),
  devContainerPath: z.string().nullable().exactOptional(),
  maxPrebuildTemplateVersions: z.int32(),
  repoId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type UpdatePrebuildTemplateVersionsBody = z.infer<
  typeof UpdatePrebuildTemplateVersionsBodySchema
>

export const UpdateSystemConfigurationBodySchema = z.strictObject({
  comment: z.string().nullable().exactOptional(),
  key: z.string().nullable().exactOptional(),
  value: z.string().nullable().exactOptional(),
})

export type UpdateSystemConfigurationBody = z.infer<typeof UpdateSystemConfigurationBodySchema>

export const UpdateUserSecretsRequestBodySchema = z.strictObject({
  secrets: z.array(SecretDataBodySchema).nullable().exactOptional(),
})

export type UpdateUserSecretsRequestBody = z.infer<typeof UpdateUserSecretsRequestBodySchema>

export const VMConnectionTypeSchema = z.union([z.literal('0 (LiveShare)'), z.literal('1 (WVD)')])

export type VMConnectionType = z.infer<typeof VMConnectionTypeSchema>

export const VMConnectionInfoSchema = z.strictObject({
  connectionType: VMConnectionTypeSchema.exactOptional(),
  liveShareWorkspaceId: z.string().nullable().exactOptional(),
})

export type VMConnectionInfo = z.infer<typeof VMConnectionInfoSchema>

export const VMStatusSchema = z.union([
  z.literal('0 (Provisioning)'),
  z.literal('1 (Ready)'),
  z.literal('2 (Stopped)'),
  z.literal('3 (Deleted)'),
])

export type VMStatus = z.infer<typeof VMStatusSchema>

export const VMResultSchema = z.strictObject({
  connection: VMConnectionInfoSchema.exactOptional(),
  provisioningStatus: ProvisioningStatusResultSchema.exactOptional(),
  status: VMStatusSchema.exactOptional(),
})

export type VMResult = z.infer<typeof VMResultSchema>

export const VmLogsUploadInfoSchema = z.strictObject({
  containerName: z.string().nullable().exactOptional(),
  message: z.string().nullable().exactOptional(),
  pathInContainer: z.string().nullable().exactOptional(),
  storageUri: z.string().nullable().exactOptional(),
  vmResourceId: z.string().nullable().exactOptional(),
})

export type VmLogsUploadInfo = z.infer<typeof VmLogsUploadInfoSchema>

export const BearerSecurityScheme = {
  bearerFormat: 'JWT',
  description: 'JWT auth token for the user. Example: eyJ2...',
  scheme: 'bearer',
  type: 'http',
}

export const postApiV1AgentTelemetryHandler = defineHandler({ json: z.array(TelemetryDataSchema) })

export const postApiV1AgentTelemetryStandaloneHandler = defineHandler({
  json: z.array(TelemetryDataSchema),
})

export const getApiV1AgentsFamilyHandler = defineHandler({
  param: z.object({ family: z.string() }),
  response: AgentResponseSchema,
})

export const getApiV1EnvironmentsHandler = defineHandler({
  query: z.object({
    name: z.string().exactOptional(),
    planId: z.string().exactOptional(),
    deleted: z.stringbool().default(false).exactOptional(),
  }),
  response: z.array(CloudEnvironmentResultSchema),
})

export const postApiV1EnvironmentsHandler = defineHandler({
  query: z.object({ access: z.stringbool().exactOptional() }),
  json: CreateCloudEnvironmentBodySchema,
  response: CloudEnvironmentResultSchema,
})

export const getApiV1EnvironmentsEnvironmentIdHandler = defineHandler({
  param: z.object({ environmentId: z.uuid() }),
  query: z.object({
    connect: z.stringbool().exactOptional(),
    pfConnect: z.stringbool().exactOptional(),
    deleted: z.stringbool().default(false).exactOptional(),
  }),
  response: CloudEnvironmentResultSchema,
})

export const deleteApiV1EnvironmentsEnvironmentIdHandler = defineHandler({
  param: z.object({ environmentId: z.uuid() }),
})

export const patchApiV1EnvironmentsEnvironmentIdHandler = defineHandler({
  param: z.object({ environmentId: z.string() }),
  json: UpdateCloudEnvironmentBodySchema,
  response: CloudEnvironmentResultSchema,
})

export const postApiV1EnvironmentsEnvironmentIdCallbackHandler = defineHandler({
  param: z.object({ environmentId: z.string() }),
  json: EnvironmentRegistrationCallbackBodySchema,
  response: CloudEnvironmentResultSchema,
})

export const getApiV1EnvironmentsEnvironmentIdArchiveHandler = defineHandler({
  param: z.object({ environmentId: z.uuid() }),
  response: UnfilteredCloudEnvironmentResultSchema,
})

export const postApiV1EnvironmentsEnvironmentIdArchiveHandler = defineHandler({
  param: z.object({ environmentId: z.uuid() }),
  response: CloudEnvironmentResultSchema,
})

export const postApiV1EnvironmentsEnvironmentIdExportHandler = defineHandler({
  param: z.object({ environmentId: z.uuid() }),
  response: CloudEnvironmentResultSchema,
})

export const patchApiV1EnvironmentsEnvironmentIdFolderHandler = defineHandler({
  param: z.object({ environmentId: z.string() }),
  json: CloudEnvironmentFolderBodySchema,
  response: CloudEnvironmentResultSchema,
})

export const getApiV1EnvironmentsEnvironmentIdHeartbeattokenHandler = defineHandler({
  param: z.object({ environmentId: z.string() }),
  response: CloudEnvironmentResultSchema,
})

export const postApiV1EnvironmentsEnvironmentIdNotifyHandler = defineHandler({
  param: z.object({ environmentId: z.uuid() }),
  json: NotificationDataBodySchema,
  response: z.string(),
})

export const putApiV1EnvironmentsEnvironmentIdPortsPortHandler = defineHandler({
  param: z.object({
    environmentId: z.string(),
    port: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1).max(65535),
    ),
  }),
  json: AddForwardedPortSettingsSchema,
})

export const deleteApiV1EnvironmentsEnvironmentIdPortsPortHandler = defineHandler({
  param: z.object({
    environmentId: z.string(),
    port: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1).max(65535),
    ),
  }),
})

export const patchApiV1EnvironmentsEnvironmentIdRestoreHandler = defineHandler({
  param: z.object({ environmentId: z.uuid() }),
})

export const putApiV1EnvironmentsEnvironmentIdSecretsHandler = defineHandler({
  param: z.object({ environmentId: z.uuid() }),
  json: UpdateUserSecretsRequestBodySchema,
  response: CloudEnvironmentResultSchema,
})

export const postApiV1EnvironmentsEnvironmentIdShutdownHandler = defineHandler({
  param: z.object({ environmentId: z.uuid() }),
  response: CloudEnvironmentResultSchema,
})

export const postApiV1EnvironmentsEnvironmentIdStartHandler = defineHandler({
  param: z.object({ environmentId: z.uuid() }),
  query: z.object({ access: z.stringbool().exactOptional() }),
  response: CloudEnvironmentResultSchema,
})

export const getApiV1EnvironmentsEnvironmentIdStateHandler = defineHandler({
  param: z.object({ environmentId: z.uuid() }),
})

export const getApiV1EnvironmentsEnvironmentIdUpdatesHandler = defineHandler({
  param: z.object({ environmentId: z.string() }),
  response: CloudEnvironmentResultSchema,
})

export const postApiV1GenevaActionsBillingResendHandler = defineHandler({
  json: ReplayBillRequestBodySchema,
  response: BillSummarySchema,
})

export const getApiV1GenevaActionsBillingEnvironmentIdHandler = defineHandler({
  param: z.object({ environmentId: z.uuid() }),
  query: z.object({ startTime: z.string().exactOptional(), endTime: z.string().exactOptional() }),
  response: BillSummarySchema,
})

export const getApiV1GenevaActionsBillingEnvironmentIdStateChangesHandler = defineHandler({
  param: z.object({ environmentId: z.uuid() }),
  response: EnvironmentStateChangeSchema,
})

export const postApiV1GenevaActionsBillingEnvironmentIdStateChangesHandler = defineHandler({
  param: z.object({ environmentId: z.uuid() }),
  json: CreateEnvironmentStateChangeBodySchema,
  response: EnvironmentStateChangeSchema,
})

export const postApiV1GenevaActionsConfigurationTargetHandler = defineHandler({
  param: z.object({ target: z.string() }),
  json: UpdateSystemConfigurationBodySchema,
  response: SystemConfigurationResponseSchema,
})

export const getApiV1GenevaActionsConfigurationTargetKeyHandler = defineHandler({
  param: z.object({ target: z.string(), key: z.string() }),
  response: SystemConfigurationResponseSchema,
})

export const deleteApiV1GenevaActionsConfigurationTargetKeyHandler = defineHandler({
  param: z.object({ target: z.string(), key: z.string() }),
})

export const getApiV1GenevaActionsEnvironmentsEnvironmentIdHandler = defineHandler({
  param: z.object({ environmentId: z.string() }),
  response: CloudEnvironmentResultSchema,
})

export const deleteApiV1GenevaActionsEnvironmentsEnvironmentIdHandler = defineHandler({
  param: z.object({ environmentId: z.uuid() }),
  query: z.object({ deletionType: z.string().exactOptional() }),
})

export const putApiV1GenevaActionsEnvironmentsEnvironmentIdArchiveHandler = defineHandler({
  param: z.object({ environmentId: z.uuid() }),
  response: CloudEnvironmentResultSchema,
})

export const getApiV1GenevaActionsEnvironmentsEnvironmentIdArchivedStorageSasTargetBlobHandler =
  defineHandler({
    param: z.object({ environmentId: z.string(), targetBlob: z.string() }),
    response: z.string(),
  })

export const putApiV1GenevaActionsEnvironmentsEnvironmentIdShutdownHandler = defineHandler({
  param: z.object({ environmentId: z.uuid() }),
  response: CloudEnvironmentResultSchema,
})

export const postApiV1GenevaActionsEnvironmentsEnvironmentIdUploadRunningVmLogsHandler =
  defineHandler({
    param: z.object({ environmentId: z.string() }),
    response: VmLogsUploadInfoSchema,
  })

export const postApiV1GenevaActionsPoolsChangeResourceDeletionSettingHandler = defineHandler({
  json: ChangeResourceDeletionRequestBodySchema,
  response: SystemConfigurationResponseSchema,
})

export const postApiV1GenevaActionsPoolsPoolCodeRotatePoolHandler = defineHandler({
  param: z.object({ poolCode: z.string() }),
})

export const postApiV1GenevaActionsPoolsTargetHandler = defineHandler({
  param: z.object({ target: z.string() }),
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
  param: z.object({ resourceId: z.string() }),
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
  param: z.object({ location: z.string() }),
  query: z.object({ planId: z.string().exactOptional() }),
  response: LocationInfoResultSchema,
})

export const putApiV1PrebuildsPoolsPoolIdInstancesHandler = defineHandler({
  param: z.object({ poolId: z.string() }),
  json: CreateEnvironmentPoolResourceBodySchema,
})

export const postApiV1PrebuildsPoolsPoolIdInstancesHandler = defineHandler({
  param: z.object({ poolId: z.string() }),
  json: CreateEnvironmentPoolResourceBodySchema,
})

export const getApiV1PrebuildsTemplateEnvironmentIdHandler = defineHandler({
  param: z.object({ environmentId: z.uuid() }),
  response: PrebuildTemplateInfoResultSchema,
})

export const getApiV1PrebuildsTemplatesRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationSkusHandler =
  defineHandler({
    param: z.object({
      repoId: z.string(),
      branchName: z.string(),
      prebuildHash: z.string(),
      location: z.string(),
    }),
    query: z.object({ storageType: StorageTypeSchema.exactOptional() }),
    response: PrebuildReadinessResultSchema,
  })

export const getApiV1SasHandler = defineHandler({ response: z.array(ScopedSecretResultBodySchema) })

export const getApiV1SecretsHandler = defineHandler({
  query: z.object({ planId: z.string().exactOptional() }),
  response: z.array(ScopedSecretResultBodySchema),
})

export const postApiV1SecretsHandler = defineHandler({
  query: z.object({ planId: z.string().exactOptional() }),
  json: ScopedCreateSecretBodySchema,
  response: ScopedSecretResultBodySchema,
})

export const putApiV1SecretsSecretIdHandler = defineHandler({
  param: z.object({ secretId: z.uuid() }),
  query: z.object({ planId: z.string().exactOptional() }),
  json: ScopedUpdateSecretBodySchema,
  response: ScopedSecretResultBodySchema,
})

export const deleteApiV1SecretsSecretIdHandler = defineHandler({
  param: z.object({ secretId: z.uuid() }),
  query: z.object({ planId: z.string().exactOptional(), scope: SecretScopeSchema.exactOptional() }),
})

export const getApiV1TenantTenantIdHandler = defineHandler({
  param: z.object({ tenantId: z.uuid() }),
  response: TenantInfoResultSchema,
})

export const putApiV1TenantTenantIdHandler = defineHandler({
  param: z.object({ tenantId: z.uuid() }),
})

export const deleteApiV1TenantTenantIdHandler = defineHandler({
  param: z.object({ tenantId: z.uuid() }),
})

export const postApiV1TokensPlansPlanNameDeleteAllCodespacesHandler = defineHandler({
  param: z.object({ planName: z.string() }),
  query: z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() }),
  header: z.object({ 'x-subscription-id': z.string().exactOptional() }),
})

export const postApiV1TokensPlansPlanNameReadAllCodespacesHandler = defineHandler({
  param: z.object({ planName: z.string() }),
  query: z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() }),
  header: z.object({ 'x-subscription-id': z.string().exactOptional() }),
})

export const postApiV1TokensPlansPlanNameWriteCodespacesHandler = defineHandler({
  param: z.object({ planName: z.string() }),
  query: z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() }),
  header: z.object({ 'x-subscription-id': z.string().exactOptional() }),
})

export const postApiV1TokensPlansPlanNameWriteDelegatesHandler = defineHandler({
  param: z.object({ planName: z.string() }),
  header: z.object({ 'x-subscription-id': z.string().exactOptional() }),
  json: IssueDelegatePlanAccessTokenBodySchema,
})

export const putApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      providerNamespace: z.string(),
      resourceName: z.string(),
    }),
    header: z.object({ headers: PlanResourceHeadersSchema.exactOptional() }),
    json: PlanResourceSchema,
  })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllCodespacesHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      providerNamespace: z.string(),
      resourceName: z.string(),
    }),
    query: z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() }),
  })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllEnvironmentsHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      providerNamespace: z.string(),
      resourceName: z.string(),
    }),
    query: z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() }),
  })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllCodespacesHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      providerNamespace: z.string(),
      resourceName: z.string(),
    }),
    query: z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() }),
  })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllEnvironmentsHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      providerNamespace: z.string(),
      resourceName: z.string(),
    }),
    query: z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() }),
  })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteCodespacesHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      providerNamespace: z.string(),
      resourceName: z.string(),
    }),
    query: z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() }),
  })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteDelegatesHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      providerNamespace: z.string(),
      resourceName: z.string(),
    }),
    json: IssueDelegatePlanAccessTokenBodySchema,
  })

export const postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteEnvironmentsHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      providerNamespace: z.string(),
      resourceName: z.string(),
    }),
    query: z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() }),
  })

export const getApiV1TunnelEnvironmentIdPortInfoHandler = defineHandler({
  param: z.object({ environmentId: z.uuid() }),
  query: z.object({
    portNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: TunnelPortInfoResultSchema,
})

export const postApiV1UserSubscriptionsHandler = defineHandler({
  query: z.object({ email: z.string().exactOptional() }),
})

export const deleteApiV1UserSubscriptionsHandler = defineHandler({
  query: z.object({ email: z.string().exactOptional() }),
})

export const getApiV1PoolsDefaultHandler = defineHandler({
  query: z.object({
    skuName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.array(PoolStatusResponseBodySchema),
})

export const putApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeSubscriptionLifeCycleNotificationHandler =
  defineHandler({
    param: z.object({ subscriptionId: z.string(), resourceType: z.string() }),
    json: RPSubscriptionNotificationSchema,
  })

export const postApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeResourceReadBeginHandler =
  defineHandler({
    param: z.object({ subscriptionId: z.string(), resourceType: z.string() }),
    json: NetworkSettingsResourceListSchema,
  })

export const putApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansSubscriptionLifeCycleNotificationHandler =
  defineHandler({
    param: z.object({ subscriptionId: z.string() }),
    json: RPSubscriptionNotificationSchema,
  })

export const postApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansResourceReadBeginHandler =
  defineHandler({ param: z.object({ subscriptionId: z.string() }), json: PlanResourceListSchema })

export const putApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansSubscriptionLifeCycleNotificationHandler =
  defineHandler({
    param: z.object({ subscriptionId: z.string() }),
    json: RPSubscriptionNotificationSchema,
  })

export const postApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansResourceReadBeginHandler =
  defineHandler({ param: z.object({ subscriptionId: z.string() }), json: PlanResourceListSchema })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceReadBeginHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceType: z.string(),
    }),
    json: NetworkSettingsResourceListSchema,
  })

export const putApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceType: z.string(),
      resourceName: z.string(),
    }),
    json: NetworkSettingsResourceSchema,
  })

export const deleteApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceType: z.string(),
      resourceName: z.string(),
    }),
    json: NetworkSettingsResourceSchema,
  })

export const patchApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceType: z.string(),
      resourceName: z.string(),
    }),
    json: NetworkSettingsResourceSchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationCompletedHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceType: z.string(),
      resourceName: z.string(),
    }),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationValidateHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceType: z.string(),
      resourceName: z.string(),
    }),
    json: NetworkSettingsResourceSchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionCompletedHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceType: z.string(),
      resourceName: z.string(),
    }),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionValidateHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceType: z.string(),
      resourceName: z.string(),
    }),
    json: NetworkSettingsResourceSchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchCompletedHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceType: z.string(),
      resourceName: z.string(),
    }),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchValidateHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceType: z.string(),
      resourceName: z.string(),
    }),
    json: NetworkSettingsResourceSchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceReadBeginHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceType: z.string(),
      resourceName: z.string(),
    }),
    json: NetworkSettingsResourceSchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceReadBeginHandler =
  defineHandler({
    param: z.object({ subscriptionId: z.string(), resourceGroup: z.string() }),
    json: PlanResourceListSchema,
  })

export const putApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceName: z.string(),
    }),
    header: z.object({ headers: PlanResourceHeadersSchema.exactOptional() }),
    json: PlanResourceSchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllCodespacesHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceName: z.string(),
    }),
    query: z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() }),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllEnvironmentsHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceName: z.string(),
    }),
    query: z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() }),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllCodespacesHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceName: z.string(),
    }),
    query: z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() }),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllEnvironmentsHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceName: z.string(),
    }),
    query: z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() }),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadDelegatesHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceName: z.string(),
    }),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationCompletedHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceName: z.string(),
    }),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationValidateHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceName: z.string(),
    }),
    json: PlanResourceSchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceDeletionValidateHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceName: z.string(),
    }),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchCompletedHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceName: z.string(),
    }),
    header: z.object({ headers: PlanResourceHeadersSchema.exactOptional() }),
    json: PlanResourceUpdateBodySchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchValidateHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceName: z.string(),
    }),
    json: PlanResourceUpdateBodySchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceReadBeginHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceName: z.string(),
    }),
    json: PlanResourceSchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteCodespacesHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceName: z.string(),
    }),
    query: z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() }),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteDelegatesHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceName: z.string(),
    }),
    json: IssueDelegatePlanAccessTokenBodySchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteEnvironmentsHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceName: z.string(),
    }),
    query: z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() }),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceReadBeginHandler =
  defineHandler({
    param: z.object({ subscriptionId: z.string(), resourceGroup: z.string() }),
    json: PlanResourceListSchema,
  })

export const putApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceName: z.string(),
    }),
    header: z.object({ headers: PlanResourceHeadersSchema.exactOptional() }),
    json: PlanResourceSchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllCodespacesHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceName: z.string(),
    }),
    query: z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() }),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllEnvironmentsHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceName: z.string(),
    }),
    query: z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() }),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllCodespacesHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceName: z.string(),
    }),
    query: z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() }),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllEnvironmentsHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceName: z.string(),
    }),
    query: z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() }),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadDelegatesHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceName: z.string(),
    }),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationCompletedHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceName: z.string(),
    }),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationValidateHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceName: z.string(),
    }),
    json: PlanResourceSchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceDeletionValidateHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceName: z.string(),
    }),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchCompletedHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceName: z.string(),
    }),
    header: z.object({ headers: PlanResourceHeadersSchema.exactOptional() }),
    json: PlanResourceUpdateBodySchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchValidateHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceName: z.string(),
    }),
    json: PlanResourceUpdateBodySchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceReadBeginHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceName: z.string(),
    }),
    json: PlanResourceSchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteCodespacesHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceName: z.string(),
    }),
    query: z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() }),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteDelegatesHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceName: z.string(),
    }),
    json: IssueDelegatePlanAccessTokenBodySchema,
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteEnvironmentsHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceName: z.string(),
    }),
    query: z.object({ expiration: z.iso.datetime({ offset: true }).exactOptional() }),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteDelegatesHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceName: z.string(),
    }),
  })

export const postApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteDelegatesHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.string(),
      resourceGroup: z.string(),
      resourceName: z.string(),
    }),
  })

export const getApiV1TenantTenantIdPoolPoolNameHandler = defineHandler({
  param: z.object({ tenantId: z.uuid(), poolName: z.string() }),
  response: PoolResultSchema,
})

export const putApiV1TenantTenantIdPoolPoolNameHandler = defineHandler({
  param: z.object({ tenantId: z.uuid(), poolName: z.string() }),
  json: CreateOrUpdatePoolBodySchema,
  response: PoolResultSchema,
})

export const deleteApiV1TenantTenantIdPoolPoolNameHandler = defineHandler({
  param: z.object({ tenantId: z.uuid(), poolName: z.string() }),
})

export const patchApiV1TenantTenantIdPoolPoolNameHandler = defineHandler({
  param: z.object({ tenantId: z.uuid(), poolName: z.string() }),
  json: CreateOrUpdatePoolBodySchema,
  response: PoolResultSchema,
})

export const getApiV1TenantTenantIdPoolGroupPoolGroupNameHandler = defineHandler({
  param: z.object({ tenantId: z.uuid(), poolGroupName: z.string() }),
  response: PoolGroupResultSchema,
})

export const putApiV1TenantTenantIdPoolGroupPoolGroupNameHandler = defineHandler({
  param: z.object({ tenantId: z.uuid(), poolGroupName: z.string() }),
  json: CreatePoolGroupBodySchema,
})

export const deleteApiV1TenantTenantIdPoolGroupPoolGroupNameHandler = defineHandler({
  param: z.object({ tenantId: z.uuid(), poolGroupName: z.string() }),
})

export const patchApiV1TenantTenantIdPoolGroupPoolGroupNameHandler = defineHandler({
  param: z.object({ tenantId: z.uuid(), poolGroupName: z.string() }),
  json: UpdatePoolGroupBodySchema,
})

export const getApiV1TenantTenantIdPoolPoolNameVmHandler = defineHandler({
  param: z.object({ tenantId: z.uuid(), poolName: z.string() }),
  response: z.array(VMResultSchema),
})

export const getApiV1TenantTenantIdPoolPoolNameVmVmNameHandler = defineHandler({
  param: z.object({ tenantId: z.uuid(), poolName: z.string(), vmName: z.string() }),
  response: VMResultSchema,
})

export const putApiV1TenantTenantIdPoolPoolNameVmVmNameHandler = defineHandler({
  param: z.object({ tenantId: z.uuid(), poolName: z.string(), vmName: z.string() }),
  json: ClaimVMBodySchema,
  response: VMResultSchema,
})

export const deleteApiV1TenantTenantIdPoolPoolNameVmVmNameHandler = defineHandler({
  param: z.object({ tenantId: z.uuid(), poolName: z.string(), vmName: z.string() }),
})

export const postApiV1TenantTenantIdPoolPoolNameVmVmNameStartHandler = defineHandler({
  param: z.object({ tenantId: z.uuid(), poolName: z.string(), vmName: z.string() }),
})

export const postApiV1TenantTenantIdPoolPoolNameVmVmNameStopHandler = defineHandler({
  param: z.object({ tenantId: z.uuid(), poolName: z.string(), vmName: z.string() }),
})

export const postApiV2PrebuildsDeleteHandler = defineHandler({
  json: DeletePrebuildTemplatesBodySchema,
})

export const deleteApiV2PrebuildsRepositoryRepoIdBranchBranchNameHandler = defineHandler({
  param: z.object({ repoId: z.coerce.bigint().pipe(z.int64()), branchName: z.string() }),
})

export const postApiV2PrebuildsTemplatesHandler = defineHandler({
  json: CreatePrebuildTemplateBodySchema,
  response: CreateTemplateResultSchema,
})

export const getApiV2PrebuildsTemplatesSkusRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationDevcontainerpathDevContainerPathHandler =
  defineHandler({
    param: z.object({
      repoId: z.string(),
      branchName: z.string(),
      prebuildHash: z.string(),
      location: z.string(),
      devContainerPath: z.string(),
    }),
    query: z.object({
      storageType: StorageTypeSchema.exactOptional(),
      fastPathEnabled: z.stringbool().exactOptional(),
    }),
    response: PrebuildReadinessResultSchema,
  })

export const postApiV2PrebuildsTemplatesUpdatemaxversionsHandler = defineHandler({
  json: UpdatePrebuildTemplateVersionsBodySchema,
})

export const postApiV2PrebuildsTemplatesTemplateIdUpdatestatusHandler = defineHandler({
  param: z.object({ templateId: z.uuid() }),
  json: UpdatePrebuildTemplateBodySchema,
})

export const getHealthHandler = defineHandler({})

export const getInternalNetmonCorrelationHandler = defineHandler({
  query: z.object({ macAddress: z.string().exactOptional() }),
  response: z.string(),
})

export const getTunnelauthHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    cluster: z.string().exactOptional(),
    name: z.string().exactOptional(),
    port: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pb: z.string().exactOptional(),
  }),
})

export const postTunnelauthHandler = defineHandler({
  query: z.object({
    op: z.string().exactOptional(),
    id: z.string().exactOptional(),
    cluster: z.string().exactOptional(),
    name: z.string().exactOptional(),
    port: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
})

export const getWarmupHandler = defineHandler({})
