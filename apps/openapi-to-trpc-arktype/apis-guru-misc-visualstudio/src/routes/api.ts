import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AgentResponseSchema,
  AzureLocationSchema,
  BillSummarySchema,
  BillableOwnerBodySchema,
  ChangeResourceDeletionRequestBodySchema,
  CloudEnvironmentResultSchema,
  CloudEnvironmentStateSchema,
  ConnectionInfoBodySchema,
  CreatePrebuildTemplateBodySchema,
  CreateTemplateResultSchema,
  DelegateIdentitySchema,
  DeletePrebuildTemplatesBodySchema,
  DomainUserCredentialsSchema,
  EnvironmentRegistrationCallbackPayloadBodySchema,
  EnvironmentStateChangeSchema,
  ExperimentalFeaturesBodySchema,
  FailoverDetailsSchema,
  HeartBeatBodySchema,
  HotPoolSettingsSchema,
  IdentityBodySchema,
  LocationInfoResultSchema,
  LocationsResultSchema,
  NetmonCorrelationDataBodySchema,
  NetworkSettingsResourcePropertiesSchema,
  NetworkSettingsResourceSchema,
  PersonalizationInfoBodySchema,
  PlanResourceIdentitySchema,
  PlanResourcePropertiesSchema,
  PlanResourceSchema,
  PoolDefinitionInputSchema,
  PoolGroupResultSchema,
  PoolResultSchema,
  PoolSettingsBodySchema,
  PoolStatusResponseBodySchema,
  PrebuildEnvironmentOptionsSchema,
  PrebuildReadinessResultSchema,
  PrebuildTemplateInfoResultSchema,
  PrivacyEnumSchema,
  RPSubscriptionPropertiesSchema,
  RefreshProfileTelemetryPropertiesRequestSchema,
  RefreshProfileTelemetryPropertiesResponseSchema,
  ReplayBillRequestBodySchema,
  RuntimeConstraintsBodySchema,
  ScopedSecretResultBodySchema,
  SecretDataBodySchema,
  SecretFilterBodySchema,
  SecretScopeSchema,
  SecretTypeSchema,
  SeedInfoBodySchema,
  StorageTypeSchema,
  SystemConfigurationResponseSchema,
  TelemetryDataSchema,
  TenantInfoResultSchema,
  TunnelPortInfoResultSchema,
  TunnelTypeSchema,
  UnderInvestigationResponseBodySchema,
  UnfilteredCloudEnvironmentResultSchema,
  UpdatePrebuildTemplateVersionsBodySchema,
  UserIdentitySchema,
  VMResultSchema,
  VMSpecsSchema,
  VmLogsUploadInfoSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiV1AgentTelemetry: t.procedure.input(type(TelemetryDataSchema).array()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1AgentTelemetryStandalone: t.procedure
    .input(type(TelemetryDataSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AgentsFamily: t.procedure
    .input(type({ family: 'string' }))
    .output(AgentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Environments: t.procedure
    .input(type({ 'name?': 'string', 'planId?': 'string', 'deleted?': 'boolean' }))
    .output(type(CloudEnvironmentResultSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Environments: t.procedure
    .input(
      type({
        'access?': 'boolean',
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
      }),
    )
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EnvironmentsEnvironmentId: t.procedure
    .input(
      type({
        environmentId: 'string.uuid',
        'connect?': 'boolean',
        'pfConnect?': 'boolean',
        'deleted?': 'boolean',
      }),
    )
    .output(CloudEnvironmentResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1EnvironmentsEnvironmentId: t.procedure
    .input(type({ environmentId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1EnvironmentsEnvironmentId: t.procedure
    .input(
      type({
        environmentId: 'string',
        'autoShutdownDelayMinutes?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'failoverDetails?': FailoverDetailsSchema,
        'friendlyName?': 'string | null',
        'planAccessToken?': 'string | null',
        'planId?': 'string | null',
        'skuName?': 'string | null',
      }),
    )
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EnvironmentsEnvironmentIdCallback: t.procedure
    .input(
      type({
        environmentId: 'string',
        'payload?': EnvironmentRegistrationCallbackPayloadBodySchema,
        type: 'string',
      }),
    )
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EnvironmentsEnvironmentIdArchive: t.procedure
    .input(type({ environmentId: 'string.uuid' }))
    .output(UnfilteredCloudEnvironmentResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EnvironmentsEnvironmentIdArchive: t.procedure
    .input(type({ environmentId: 'string.uuid' }))
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EnvironmentsEnvironmentIdExport: t.procedure
    .input(type({ environmentId: 'string.uuid' }))
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1EnvironmentsEnvironmentIdFolder: t.procedure
    .input(type({ environmentId: 'string', 'recentFolderPaths?': 'string[] | null' }))
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EnvironmentsEnvironmentIdHeartbeattoken: t.procedure
    .input(type({ environmentId: 'string' }))
    .output(CloudEnvironmentResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EnvironmentsEnvironmentIdNotify: t.procedure
    .input(
      type({
        environmentId: 'string.uuid',
        'details?': 'string | null',
        'displayMode?': 'string | null',
        'message?': 'string | null',
        'modal?': 'boolean',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EnvironmentsEnvironmentIdPortsPort: t.procedure
    .input(
      type({
        environmentId: 'string',
        port: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 65535',
        'privacy?': PrivacyEnumSchema,
        'tunnelType?': TunnelTypeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1EnvironmentsEnvironmentIdPortsPort: t.procedure
    .input(
      type({
        environmentId: 'string',
        port: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 65535',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1EnvironmentsEnvironmentIdRestore: t.procedure
    .input(type({ environmentId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EnvironmentsEnvironmentIdSecrets: t.procedure
    .input(
      type({
        environmentId: 'string.uuid',
        'secrets?': type(type(SecretDataBodySchema).array()).or('null'),
      }),
    )
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EnvironmentsEnvironmentIdShutdown: t.procedure
    .input(type({ environmentId: 'string.uuid' }))
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EnvironmentsEnvironmentIdStart: t.procedure
    .input(type({ environmentId: 'string.uuid', 'access?': 'boolean' }))
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EnvironmentsEnvironmentIdState: t.procedure
    .input(type({ environmentId: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EnvironmentsEnvironmentIdUpdates: t.procedure
    .input(type({ environmentId: 'string' }))
    .output(CloudEnvironmentResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsBillingResend: t.procedure
    .input(ReplayBillRequestBodySchema)
    .output(BillSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GenevaActionsBillingEnvironmentId: t.procedure
    .input(type({ environmentId: 'string.uuid', 'startTime?': 'string', 'endTime?': 'string' }))
    .output(BillSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GenevaActionsBillingEnvironmentIdStateChanges: t.procedure
    .input(type({ environmentId: 'string.uuid' }))
    .output(EnvironmentStateChangeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsBillingEnvironmentIdStateChanges: t.procedure
    .input(
      type({
        environmentId: 'string.uuid',
        'newValue?': CloudEnvironmentStateSchema,
        'oldValue?': CloudEnvironmentStateSchema,
        'time?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      }),
    )
    .output(EnvironmentStateChangeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsConfigurationTarget: t.procedure
    .input(
      type({
        target: 'string',
        'comment?': 'string | null',
        'key?': 'string | null',
        'value?': 'string | null',
      }),
    )
    .output(SystemConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GenevaActionsConfigurationTargetKey: t.procedure
    .input(type({ target: 'string', key: 'string' }))
    .output(SystemConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1GenevaActionsConfigurationTargetKey: t.procedure
    .input(type({ target: 'string', key: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GenevaActionsEnvironmentsEnvironmentId: t.procedure
    .input(type({ environmentId: 'string' }))
    .output(CloudEnvironmentResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1GenevaActionsEnvironmentsEnvironmentId: t.procedure
    .input(type({ environmentId: 'string.uuid', 'deletionType?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1GenevaActionsEnvironmentsEnvironmentIdArchive: t.procedure
    .input(type({ environmentId: 'string.uuid' }))
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GenevaActionsEnvironmentsEnvironmentIdArchivedStorageSasTargetBlob: t.procedure
    .input(type({ environmentId: 'string', targetBlob: 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1GenevaActionsEnvironmentsEnvironmentIdShutdown: t.procedure
    .input(type({ environmentId: 'string.uuid' }))
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsEnvironmentsEnvironmentIdUploadRunningVmLogs: t.procedure
    .input(type({ environmentId: 'string' }))
    .output(VmLogsUploadInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsPoolsChangeResourceDeletionSetting: t.procedure
    .input(ChangeResourceDeletionRequestBodySchema)
    .output(SystemConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsPoolsPoolCodeRotatePool: t.procedure
    .input(type({ poolCode: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsPoolsTarget: t.procedure
    .input(
      type({
        target: 'string',
        'comment?': 'string | null',
        'maxTargetCount?': 'string | null',
        'minTargetCount?': 'string | null',
        'poolCode?': 'string | null',
        'poolType?': 'string | null',
        'region?': 'string | null',
        'targetCount?': 'string | null',
      }),
    )
    .output(SystemConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsPrebuildsPoolsCreateorupdatesettings: t.procedure
    .input(PoolSettingsBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsPrebuildsPoolsDelete: t.procedure
    .input(PoolSettingsBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsPrivacyRefreshProfileTelemetryProperties: t.procedure
    .input(RefreshProfileTelemetryPropertiesRequestSchema)
    .output(RefreshProfileTelemetryPropertiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsResourcesResourceIdUnderInvestigation: t.procedure
    .input(type({ resourceId: 'string' }))
    .output(UnderInvestigationResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsVnetPoolDefinitions: t.procedure
    .input(PoolDefinitionInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1GenevaActionsVnetPoolDefinitions: t.procedure
    .input(PoolDefinitionInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1HeartBeat: t.procedure.input(HeartBeatBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Locations: t.procedure.output(LocationsResultSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1LocationsLocation: t.procedure
    .input(type({ location: 'string', 'planId?': 'string' }))
    .output(LocationInfoResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PrebuildsPoolsPoolIdInstances: t.procedure
    .input(
      type({
        poolId: 'string',
        'environmentOptions?': PrebuildEnvironmentOptionsSchema,
        'secrets?': type(type(SecretDataBodySchema).array()).or('null'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PrebuildsPoolsPoolIdInstances: t.procedure
    .input(
      type({
        poolId: 'string',
        'environmentOptions?': PrebuildEnvironmentOptionsSchema,
        'secrets?': type(type(SecretDataBodySchema).array()).or('null'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PrebuildsTemplateEnvironmentId: t.procedure
    .input(type({ environmentId: 'string.uuid' }))
    .output(PrebuildTemplateInfoResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PrebuildsTemplatesRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationSkus:
    t.procedure
      .input(
        type({
          repoId: 'string',
          branchName: 'string',
          prebuildHash: 'string',
          location: 'string',
          'storageType?': StorageTypeSchema,
        }),
      )
      .output(PrebuildReadinessResultSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV1Sas: t.procedure.output(type(ScopedSecretResultBodySchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Secrets: t.procedure
    .input(type({ 'planId?': 'string' }))
    .output(type(ScopedSecretResultBodySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Secrets: t.procedure
    .input(
      type({
        'planId?': 'string',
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
            .narrow(
              (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
            ),
        ).or('null'),
      }),
    )
    .output(ScopedSecretResultBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SecretsSecretId: t.procedure
    .input(
      type({
        'planId?': 'string',
        secretId: 'string.uuid',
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
            .narrow(
              (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
            ),
        ).or('null'),
      }),
    )
    .output(ScopedSecretResultBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SecretsSecretId: t.procedure
    .input(type({ 'planId?': 'string', 'scope?': SecretScopeSchema, secretId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TenantTenantId: t.procedure
    .input(type({ tenantId: 'string.uuid' }))
    .output(TenantInfoResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TenantTenantId: t.procedure.input(type({ tenantId: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1TenantTenantId: t.procedure.input(type({ tenantId: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1TokensPlansPlanNameDeleteAllCodespaces: t.procedure
    .input(
      type({
        planName: 'string',
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TokensPlansPlanNameReadAllCodespaces: t.procedure
    .input(
      type({
        planName: 'string',
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TokensPlansPlanNameWriteCodespaces: t.procedure
    .input(
      type({
        planName: 'string',
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TokensPlansPlanNameWriteDelegates: t.procedure
    .input(
      type({
        planName: 'string',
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceName:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          providerNamespace: 'string',
          resourceName: 'string',
          'id?': 'string | null',
          'identity?': PlanResourceIdentitySchema,
          'location?': 'string | null',
          'name?': 'string | null',
          'properties?': PlanResourcePropertiesSchema,
          'provisioningState?': 'string | null',
          'tags?': type(type({ '[string]': 'string' })).or('null'),
          'type?': 'string | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllCodespaces:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          providerNamespace: 'string',
          resourceName: 'string',
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllEnvironments:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          providerNamespace: 'string',
          resourceName: 'string',
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllCodespaces:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          providerNamespace: 'string',
          resourceName: 'string',
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllEnvironments:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          providerNamespace: 'string',
          resourceName: 'string',
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteCodespaces:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          providerNamespace: 'string',
          resourceName: 'string',
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteDelegates:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          providerNamespace: 'string',
          resourceName: 'string',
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
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteEnvironments:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          providerNamespace: 'string',
          resourceName: 'string',
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV1TunnelEnvironmentIdPortInfo: t.procedure
    .input(
      type({
        environmentId: 'string.uuid',
        'portNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(TunnelPortInfoResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UserSubscriptions: t.procedure.input(type({ 'email?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1UserSubscriptions: t.procedure.input(type({ 'email?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1PoolsDefault: t.procedure
    .input(type({ 'skuName?': 'string[]' }))
    .output(type(PoolStatusResponseBodySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeSubscriptionLifeCycleNotification:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceType: 'string',
          'properties?': RPSubscriptionPropertiesSchema,
          'registrationDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'state?': 'string | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeResourceReadBegin:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceType: 'string',
          'value?': type(type(NetworkSettingsResourceSchema).array()).or('null'),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansSubscriptionLifeCycleNotification:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          'properties?': RPSubscriptionPropertiesSchema,
          'registrationDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'state?': 'string | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansResourceReadBegin:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          'value?': type(type(PlanResourceSchema).array()).or('null'),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansSubscriptionLifeCycleNotification:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          'properties?': RPSubscriptionPropertiesSchema,
          'registrationDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'state?': 'string | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansResourceReadBegin: t.procedure
    .input(
      type({
        subscriptionId: 'string',
        'value?': type(type(PlanResourceSchema).array()).or('null'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceReadBegin:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceType: 'string',
          'value?': type(type(NetworkSettingsResourceSchema).array()).or('null'),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceName:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceType: 'string',
          resourceName: 'string',
          'id?': 'string | null',
          'location?': 'string | null',
          'name?': 'string | null',
          'properties?': NetworkSettingsResourcePropertiesSchema,
          'provisioningState?': 'string | null',
          'tags?': type(type({ '[string]': 'string' })).or('null'),
          'type?': 'string | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceName:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceType: 'string',
          resourceName: 'string',
          'id?': 'string | null',
          'location?': 'string | null',
          'name?': 'string | null',
          'properties?': NetworkSettingsResourcePropertiesSchema,
          'provisioningState?': 'string | null',
          'tags?': type(type({ '[string]': 'string' })).or('null'),
          'type?': 'string | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceName:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceType: 'string',
          resourceName: 'string',
          'id?': 'string | null',
          'location?': 'string | null',
          'name?': 'string | null',
          'properties?': NetworkSettingsResourcePropertiesSchema,
          'provisioningState?': 'string | null',
          'tags?': type(type({ '[string]': 'string' })).or('null'),
          'type?': 'string | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationCompleted:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceType: 'string',
          resourceName: 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationValidate:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceType: 'string',
          resourceName: 'string',
          'id?': 'string | null',
          'location?': 'string | null',
          'name?': 'string | null',
          'properties?': NetworkSettingsResourcePropertiesSchema,
          'provisioningState?': 'string | null',
          'tags?': type(type({ '[string]': 'string' })).or('null'),
          'type?': 'string | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionCompleted:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceType: 'string',
          resourceName: 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionValidate:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceType: 'string',
          resourceName: 'string',
          'id?': 'string | null',
          'location?': 'string | null',
          'name?': 'string | null',
          'properties?': NetworkSettingsResourcePropertiesSchema,
          'provisioningState?': 'string | null',
          'tags?': type(type({ '[string]': 'string' })).or('null'),
          'type?': 'string | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchCompleted:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceType: 'string',
          resourceName: 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchValidate:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceType: 'string',
          resourceName: 'string',
          'id?': 'string | null',
          'location?': 'string | null',
          'name?': 'string | null',
          'properties?': NetworkSettingsResourcePropertiesSchema,
          'provisioningState?': 'string | null',
          'tags?': type(type({ '[string]': 'string' })).or('null'),
          'type?': 'string | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceReadBegin:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceType: 'string',
          resourceName: 'string',
          'id?': 'string | null',
          'location?': 'string | null',
          'name?': 'string | null',
          'properties?': NetworkSettingsResourcePropertiesSchema,
          'provisioningState?': 'string | null',
          'tags?': type(type({ '[string]': 'string' })).or('null'),
          'type?': 'string | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceReadBegin:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          'value?': type(type(PlanResourceSchema).array()).or('null'),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceName:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceName: 'string',
          'id?': 'string | null',
          'identity?': PlanResourceIdentitySchema,
          'location?': 'string | null',
          'name?': 'string | null',
          'properties?': PlanResourcePropertiesSchema,
          'provisioningState?': 'string | null',
          'tags?': type(type({ '[string]': 'string' })).or('null'),
          'type?': 'string | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllCodespaces:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceName: 'string',
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllEnvironments:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceName: 'string',
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllCodespaces:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceName: 'string',
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllEnvironments:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceName: 'string',
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadDelegates:
    t.procedure
      .input(type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationCompleted:
    t.procedure
      .input(type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationValidate:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceName: 'string',
          'id?': 'string | null',
          'identity?': PlanResourceIdentitySchema,
          'location?': 'string | null',
          'name?': 'string | null',
          'properties?': PlanResourcePropertiesSchema,
          'provisioningState?': 'string | null',
          'tags?': type(type({ '[string]': 'string' })).or('null'),
          'type?': 'string | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceDeletionValidate:
    t.procedure
      .input(type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchCompleted:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceName: 'string',
          'identity?': PlanResourceIdentitySchema,
          'properties?': PlanResourcePropertiesSchema,
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchValidate:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceName: 'string',
          'identity?': PlanResourceIdentitySchema,
          'properties?': PlanResourcePropertiesSchema,
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceReadBegin:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceName: 'string',
          'id?': 'string | null',
          'identity?': PlanResourceIdentitySchema,
          'location?': 'string | null',
          'name?': 'string | null',
          'properties?': PlanResourcePropertiesSchema,
          'provisioningState?': 'string | null',
          'tags?': type(type({ '[string]': 'string' })).or('null'),
          'type?': 'string | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteCodespaces:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceName: 'string',
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteDelegates:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceName: 'string',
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
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteEnvironments:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceName: 'string',
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceReadBegin:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          'value?': type(type(PlanResourceSchema).array()).or('null'),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceName:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceName: 'string',
          'id?': 'string | null',
          'identity?': PlanResourceIdentitySchema,
          'location?': 'string | null',
          'name?': 'string | null',
          'properties?': PlanResourcePropertiesSchema,
          'provisioningState?': 'string | null',
          'tags?': type(type({ '[string]': 'string' })).or('null'),
          'type?': 'string | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllCodespaces:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceName: 'string',
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllEnvironments:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceName: 'string',
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllCodespaces:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceName: 'string',
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllEnvironments:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceName: 'string',
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadDelegates:
    t.procedure
      .input(type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationCompleted:
    t.procedure
      .input(type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationValidate:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceName: 'string',
          'id?': 'string | null',
          'identity?': PlanResourceIdentitySchema,
          'location?': 'string | null',
          'name?': 'string | null',
          'properties?': PlanResourcePropertiesSchema,
          'provisioningState?': 'string | null',
          'tags?': type(type({ '[string]': 'string' })).or('null'),
          'type?': 'string | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceDeletionValidate:
    t.procedure
      .input(type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchCompleted:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceName: 'string',
          'identity?': PlanResourceIdentitySchema,
          'properties?': PlanResourcePropertiesSchema,
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchValidate:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceName: 'string',
          'identity?': PlanResourceIdentitySchema,
          'properties?': PlanResourcePropertiesSchema,
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceReadBegin:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceName: 'string',
          'id?': 'string | null',
          'identity?': PlanResourceIdentitySchema,
          'location?': 'string | null',
          'name?': 'string | null',
          'properties?': PlanResourcePropertiesSchema,
          'provisioningState?': 'string | null',
          'tags?': type(type({ '[string]': 'string' })).or('null'),
          'type?': 'string | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteCodespaces:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceName: 'string',
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteDelegates:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceName: 'string',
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
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteEnvironments:
    t.procedure
      .input(
        type({
          subscriptionId: 'string',
          resourceGroup: 'string',
          resourceName: 'string',
          'expiration?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteDelegates:
    t.procedure
      .input(type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteDelegates:
    t.procedure
      .input(type({ subscriptionId: 'string', resourceGroup: 'string', resourceName: 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV1TenantTenantIdPoolPoolName: t.procedure
    .input(type({ tenantId: 'string.uuid', poolName: 'string' }))
    .output(PoolResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TenantTenantIdPoolPoolName: t.procedure
    .input(
      type({
        tenantId: 'string.uuid',
        poolName: 'string',
        'domainUserCredentials?': DomainUserCredentialsSchema,
        'hotPoolSettings?': HotPoolSettingsSchema,
        poolGroupName: 'string',
        'tags?': type(type({ '[string]': 'string' })).or('null'),
        'userGroupName?': 'string | null',
        vmSpecs: VMSpecsSchema,
      }),
    )
    .output(PoolResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TenantTenantIdPoolPoolName: t.procedure
    .input(type({ tenantId: 'string.uuid', poolName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1TenantTenantIdPoolPoolName: t.procedure
    .input(
      type({
        tenantId: 'string.uuid',
        poolName: 'string',
        'domainUserCredentials?': DomainUserCredentialsSchema,
        'hotPoolSettings?': HotPoolSettingsSchema,
        poolGroupName: 'string',
        'tags?': type(type({ '[string]': 'string' })).or('null'),
        'userGroupName?': 'string | null',
        vmSpecs: VMSpecsSchema,
      }),
    )
    .output(PoolResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TenantTenantIdPoolGroupPoolGroupName: t.procedure
    .input(type({ tenantId: 'string.uuid', poolGroupName: 'string' }))
    .output(PoolGroupResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TenantTenantIdPoolGroupPoolGroupName: t.procedure
    .input(
      type({
        tenantId: 'string.uuid',
        poolGroupName: 'string',
        displayName: 'string',
        region: AzureLocationSchema,
        'tags?': type(type({ '[string]': 'string' })).or('null'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TenantTenantIdPoolGroupPoolGroupName: t.procedure
    .input(type({ tenantId: 'string.uuid', poolGroupName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1TenantTenantIdPoolGroupPoolGroupName: t.procedure
    .input(
      type({
        tenantId: 'string.uuid',
        poolGroupName: 'string',
        displayName: 'string',
        'tags?': type(type({ '[string]': 'string' })).or('null'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TenantTenantIdPoolPoolNameVm: t.procedure
    .input(type({ tenantId: 'string.uuid', poolName: 'string' }))
    .output(type(VMResultSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TenantTenantIdPoolPoolNameVmVmName: t.procedure
    .input(type({ tenantId: 'string.uuid', poolName: 'string', vmName: 'string' }))
    .output(VMResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TenantTenantIdPoolPoolNameVmVmName: t.procedure
    .input(
      type({
        tenantId: 'string.uuid',
        poolName: 'string',
        vmName: 'string',
        user: UserIdentitySchema,
      }),
    )
    .output(VMResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TenantTenantIdPoolPoolNameVmVmName: t.procedure
    .input(type({ tenantId: 'string.uuid', poolName: 'string', vmName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TenantTenantIdPoolPoolNameVmVmNameStart: t.procedure
    .input(type({ tenantId: 'string.uuid', poolName: 'string', vmName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TenantTenantIdPoolPoolNameVmVmNameStop: t.procedure
    .input(type({ tenantId: 'string.uuid', poolName: 'string', vmName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PrebuildsDelete: t.procedure.input(DeletePrebuildTemplatesBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV2PrebuildsRepositoryRepoIdBranchBranchName: t.procedure
    .input(
      type({
        repoId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        branchName: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PrebuildsTemplates: t.procedure
    .input(CreatePrebuildTemplateBodySchema)
    .output(CreateTemplateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PrebuildsTemplatesSkusRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationDevcontainerpathDevContainerPath:
    t.procedure
      .input(
        type({
          repoId: 'string',
          branchName: 'string',
          prebuildHash: 'string',
          location: 'string',
          devContainerPath: 'string',
          'storageType?': StorageTypeSchema,
          'fastPathEnabled?': 'boolean',
        }),
      )
      .output(PrebuildReadinessResultSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2PrebuildsTemplatesUpdatemaxversions: t.procedure
    .input(UpdatePrebuildTemplateVersionsBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PrebuildsTemplatesTemplateIdUpdatestatus: t.procedure
    .input(type({ templateId: 'string.uuid', isSuccess: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
