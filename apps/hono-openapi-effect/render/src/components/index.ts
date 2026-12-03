import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const CursorSchema = Schema.String.annotate({ identifier: 'cursor' })

export type Cursor = Schema.Schema.Type<typeof CursorSchema>

export const AuditLogActorSchema = Schema.Struct({
  type: Schema.Literals(['user', 'rest_api', 'system']).annotate({
    description: 'The type of actor that performed the action',
    jsonSchemaExamples: ['user'],
  }),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Email address of the actor (if applicable)',
      jsonSchemaExamples: ['user@example.com'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier of the actor (if applicable)',
      jsonSchemaExamples: ['usr-123456789'],
    }),
  ),
}).annotate({ identifier: 'auditLogActor' })

export type AuditLogActor = Schema.Schema.Type<typeof AuditLogActorSchema>

export const AuditLogSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the audit log entry',
    jsonSchemaExamples: ['aud-123456789'],
  }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'When the event occurred (ISO 8601 format)',
    jsonSchemaExamples: ['2023-10-01T12:00:00Z'],
  }),
  event: Schema.Literals([
    'AcceptOrgInviteEvent',
    'AcceptTeamInviteEvent',
    'AddOrgMemberEvent',
    'ApplyBlueprintEvent',
    'ChangeEnvironmentProtectionEvent',
    'ChangeOrg2FAEnforcementEvent',
    'ChangeOrgAllowedLoginMethodsEvent',
    'ChangeOrgNameEvent',
    'ChangeOrgRoleEvent',
    'ChangeTeam2FAEnforcementEvent',
    'ChangeTeamAllowedLoginMethodsEvent',
    'ChangeTeamMemberRoleEvent',
    'ChangeWorkspaceDeployHandlingEvent',
    'ChangeWorkspacePrivacyEvent',
    'CreateBuildSourceEvent',
    'DeleteBuildSourceEvent',
    'UpdateBuildSourceEvent',
    'CreateCronJobEvent',
    'CreateEnvVarsEvent',
    'CreateEnvironmentEvent',
    'CreateOrgDomainEvent',
    'CreateOtelIntegrationEvent',
    'CreatePostgresEvent',
    'CreatePrivateLinkEvent',
    'CreateProjectEvent',
    'CreateRedisEvent',
    'CreateSSOConnectionEvent',
    'CreateSavedSearchEvent',
    'CreateServerDiskEvent',
    'CreateServerEvent',
    'CreateWebhookEvent',
    'CreateWorkspaceEvent',
    'DeleteCronJobEvent',
    'DeleteEnvGroupEvent',
    'DeleteEnvVarsEvent',
    'DeleteEnvironmentEvent',
    'DeleteOrgDomainEvent',
    'DeleteOtelIntegrationEvent',
    'DeletePostgresEvent',
    'DeletePrivateLinkEvent',
    'DeleteProjectEvent',
    'DeleteRedisEvent',
    'DeleteSSOConnectionEvent',
    'DeleteSavedSearchEvent',
    'DeleteServerDiskEvent',
    'DeleteServerEvent',
    'DeleteWebhookEvent',
    'DeleteWorkspaceEvent',
    'DocumentDownloadEvent',
    'DownloadDatabaseBackupEvent',
    'EnableRedisInternalAuthEvent',
    'InviteToOrgEvent',
    'InviteToTeamEvent',
    'JoinTeamEvent',
    'LinkBuildSourceEnvGroupEvent',
    'LoginEvent',
    'LogoutEvent',
    'MaintenanceModeEnabledEvent',
    'MaintenanceModeURIUpdatedEvent',
    'MoveEnvironmentResourceEvent',
    'ProvisionOrganizationSCIMToken',
    'RemoveOrgMemberEvent',
    'RemoveUserFromTeamEvent',
    'RestoreDiskSnapshotEvent',
    'ResumePostgresEvent',
    'ResumeServiceEvent',
    'RevokeOrganizationSCIMToken',
    'SignNDAEvent',
    'EndShellEvent',
    'StartShellEvent',
    'SuspendPostgresEvent',
    'SuspendServiceEvent',
    'UnlinkBuildSourceEnvGroupEvent',
    'UpdateEnvVarsEvent',
    'UpdateIPAllowListEvent',
    'UpdateOrgPaymentMethodEvent',
    'UpdateOtelIntegrationEvent',
    'UpdateSSOConnectionEvent',
    'UpdateServiceBuildSourceEvent',
    'UpdateServiceNameEvent',
    'UpdateWebhookEvent',
    'UpdateWorkspacePaymentMethodEvent',
    'VerifyOrgDomainEvent',
    'ViewConnectionInfoEvent',
    'ViewEnvVarValuesEvent',
    'GrantOAuthAccessEvent',
    'RevokeOAuthAccessEvent',
  ]).annotate({
    description: 'The type of event that occurred',
    jsonSchemaExamples: ['CreateServerEvent'],
  }),
  status: Schema.Literals(['success', 'error']).annotate({
    description: 'The status of the event',
    jsonSchemaExamples: ['success'],
  }),
  actor: AuditLogActorSchema,
  metadata: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'Additional context information about the event',
    jsonSchemaExamples: [{ service: 'srv-123456789', field: 'env_vars' }],
  }),
}).annotate({ identifier: 'auditLog' })

export type AuditLog = Schema.Schema.Type<typeof AuditLogSchema>

export const AuditLogWithCursorSchema = Schema.Struct({
  cursor: CursorSchema,
  auditLog: AuditLogSchema,
}).annotate({ identifier: 'auditLogWithCursor' })

export type AuditLogWithCursor = Schema.Schema.Type<typeof AuditLogWithCursorSchema>

export const AutoDeploySchema = Schema.Literals(['yes', 'no'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('yes')))
  .annotate({
    description:
      "Deprecated: use `autoDeployTrigger` instead. You can't set both `autoDeploy` and `autoDeployTrigger` in the same request.\n\n- `yes` is equivalent to `autoDeployTrigger: commit`.\n- `no` is equivalent to `autoDeployTrigger: off`.\n",
    jsonSchemaDeprecated: true,
  })
  .annotate({ identifier: 'autoDeploy' })

export type AutoDeploy = Schema.Schema.Type<typeof AutoDeploySchema>

export const BuildFilterSchema = Schema.Struct({
  paths: Schema.Array(Schema.String),
  ignoredPaths: Schema.Array(Schema.String),
}).annotate({ identifier: 'buildFilter' })

export type BuildFilter = Schema.Schema.Type<typeof BuildFilterSchema>

export const NotifySettingSchema = Schema.Literals(['default', 'notify', 'ignore']).annotate({
  identifier: 'notifySetting',
})

export type NotifySetting = Schema.Schema.Type<typeof NotifySettingSchema>

export const RegistryCredentialSummarySchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
}).annotate({ identifier: 'registryCredentialSummary' })

export type RegistryCredentialSummary = Schema.Schema.Type<typeof RegistryCredentialSummarySchema>

export const SuspenderTypeSchema = Schema.Literals([
  'admin',
  'billing',
  'user',
  'parent_service',
  'stuck_crashlooping',
  'hipaa_enablement',
  'unknown',
]).annotate({ identifier: 'suspenderType' })

export type SuspenderType = Schema.Schema.Type<typeof SuspenderTypeSchema>

export const ServiceTypeSchema = Schema.Literals([
  'static_site',
  'web_service',
  'private_service',
  'background_worker',
  'cron_job',
]).annotate({ identifier: 'serviceType' })

export type ServiceType = Schema.Schema.Type<typeof ServiceTypeSchema>

export const CidrBlockAndDescriptionSchema = Schema.Struct({
  cidrBlock: Schema.String,
  description: Schema.String.annotate({
    description: 'User-provided description of the CIDR block',
  }),
}).annotate({ identifier: 'cidrBlockAndDescription' })

export type CidrBlockAndDescription = Schema.Schema.Type<typeof CidrBlockAndDescriptionSchema>

export const ResourceSchema = Schema.Struct({ id: Schema.String, name: Schema.String }).annotate({
  identifier: 'resource',
})

export type Resource = Schema.Schema.Type<typeof ResourceSchema>

export const PullRequestPreviewsEnabledSchema = Schema.Literals(['yes', 'no'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('no')))
  .annotate({
    description: 'This field has been deprecated. previews.generation should be used in its place.',
    jsonSchemaDeprecated: true,
  })
  .annotate({ identifier: 'pullRequestPreviewsEnabled' })

export type PullRequestPreviewsEnabled = Schema.Schema.Type<typeof PullRequestPreviewsEnabledSchema>

export const PreviewsSchema = Schema.Struct({
  generation: Schema.Literals(['off', 'manual', 'automatic'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('off')))
    .annotate({ description: 'Defaults to "off"' }),
}).annotate({ identifier: 'previews' })

export type Previews = Schema.Schema.Type<typeof PreviewsSchema>

export const BuildPlanSchema = Schema.Literals(['starter', 'performance'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('starter')))
  .annotate({ identifier: 'buildPlan' })

export type BuildPlan = Schema.Schema.Type<typeof BuildPlanSchema>

export const RenderSubdomainPolicySchema = Schema.Literals(['enabled', 'disabled'])
  .annotate({ description: 'Controls whether render.com subdomains are available for the service' })
  .annotate({ identifier: 'renderSubdomainPolicy' })

export type RenderSubdomainPolicy = Schema.Schema.Type<typeof RenderSubdomainPolicySchema>

export const StaticSiteDetailsSchema = Schema.Struct({
  buildCommand: Schema.String,
  ipAllowList: Schema.optionalKey(Schema.Array(CidrBlockAndDescriptionSchema)),
  parentServer: Schema.optionalKey(ResourceSchema),
  publishPath: Schema.String,
  pullRequestPreviewsEnabled: Schema.optionalKey(PullRequestPreviewsEnabledSchema),
  previews: Schema.optionalKey(PreviewsSchema),
  url: Schema.String,
  buildPlan: BuildPlanSchema,
  renderSubdomainPolicy: Schema.optionalKey(RenderSubdomainPolicySchema),
}).annotate({ identifier: 'staticSiteDetails' })

export type StaticSiteDetails = Schema.Schema.Type<typeof StaticSiteDetailsSchema>

export const CacheSchema = Schema.Struct({
  profile: Schema.Literals(['no-cache', 'origin-controlled', 'origin-controlled-all']).pipe(
    Schema.withDecodingDefault(Effect.succeed('no-cache')),
  ),
}).annotate({ identifier: 'cache' })

export type Cache = Schema.Schema.Type<typeof CacheSchema>

export const ServiceEnvSchema = Schema.Literals([
  'docker',
  'elixir',
  'go',
  'node',
  'python',
  'ruby',
  'rust',
  'image',
])
  .annotate({
    description: 'This field has been deprecated, runtime should be used in its place.',
    jsonSchemaDeprecated: true,
  })
  .annotate({ identifier: 'serviceEnv' })

export type ServiceEnv = Schema.Schema.Type<typeof ServiceEnvSchema>

export const RegistryCredentialRegistrySchema = Schema.Literals([
  'GITHUB',
  'GITLAB',
  'DOCKER',
  'GOOGLE_ARTIFACT',
  'AWS_ECR',
])
  .annotate({ description: 'The registry to use this credential with' })
  .annotate({ identifier: 'registryCredentialRegistry' })

export type RegistryCredentialRegistry = Schema.Schema.Type<typeof RegistryCredentialRegistrySchema>

export const RegistryCredentialSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier for this credential' }),
  name: Schema.String.annotate({ description: 'Descriptive name for this credential' }),
  registry: RegistryCredentialRegistrySchema,
  username: Schema.String.annotate({ description: 'The username associated with the credential' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Last updated time for the credential' }),
}).annotate({ identifier: 'registryCredential' })

export type RegistryCredential = Schema.Schema.Type<typeof RegistryCredentialSchema>

export const DockerDetailsSchema = Schema.Struct({
  dockerCommand: Schema.String,
  dockerContext: Schema.String,
  dockerfilePath: Schema.String,
  preDeployCommand: Schema.optionalKey(Schema.String),
  registryCredential: Schema.optionalKey(RegistryCredentialSchema),
}).annotate({ identifier: 'dockerDetails' })

export type DockerDetails = Schema.Schema.Type<typeof DockerDetailsSchema>

export const NativeEnvironmentDetailsSchema = Schema.Struct({
  buildCommand: Schema.String,
  startCommand: Schema.String,
  preDeployCommand: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'nativeEnvironmentDetails' })

export type NativeEnvironmentDetails = Schema.Schema.Type<typeof NativeEnvironmentDetailsSchema>

export const EnvSpecificDetailsSchema = Schema.Union([
  DockerDetailsSchema,
  NativeEnvironmentDetailsSchema,
]).annotate({ identifier: 'envSpecificDetails' })

export type EnvSpecificDetails = Schema.Schema.Type<typeof EnvSpecificDetailsSchema>

export const MaintenanceModeSchema = Schema.Struct({
  enabled: Schema.Boolean,
  uri: Schema.String.annotate({
    description:
      'The page to be served when [maintenance mode](https://render.com/docs/maintenance-mode) is enabled. When empty, the default maintenance mode page is served.',
  }),
}).annotate({ identifier: 'maintenanceMode' })

export type MaintenanceMode = Schema.Schema.Type<typeof MaintenanceModeSchema>

export const ServerPortSchema = Schema.Struct({
  port: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10000] }),
  protocol: Schema.Literals(['TCP', 'UDP']),
}).annotate({ identifier: 'serverPort' })

export type ServerPort = Schema.Schema.Type<typeof ServerPortSchema>

export const PlanSchema = Schema.Literals([
  'starter',
  'starter_plus',
  'standard',
  'standard_plus',
  'pro',
  'pro_plus',
  'pro_max',
  'pro_ultra',
  'free',
  'custom',
  'starter_legacy',
  'standard_legacy',
  'standard_plus_legacy',
  'pro_legacy',
  'pro_plus_legacy',
  '0.5c-512mb',
  '1c-2g',
  '2c-4g',
  '2c-8g',
  '2c-16g',
  '4c-8g',
  '4c-16g',
  '4c-32g',
  '8c-16g',
  '8c-32g',
  '8c-64g',
  '12c-24g',
  '12c-48g',
  '12c-96g',
])
  .annotate({
    description:
      "The compute plan to use. Legacy variants (`*_legacy`) identify grandfathered plans no longer offered for new services. Note that base services on any paid compute plan can't create preview instances with the `free` plan.",
    jsonSchemaExamples: ['starter'],
  })
  .annotate({ identifier: 'plan' })

export type Plan = Schema.Schema.Type<typeof PlanSchema>

export const RegionSchema = Schema.Literals([
  'frankfurt',
  'oregon',
  'ohio',
  'singapore',
  'virginia',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('oregon')))
  .annotate({ description: 'Defaults to "oregon"' })
  .annotate({ identifier: 'region' })

export type Region = Schema.Schema.Type<typeof RegionSchema>

export const ServiceRuntimeSchema = Schema.Literals([
  'docker',
  'elixir',
  'go',
  'node',
  'python',
  'ruby',
  'rust',
  'image',
])
  .annotate({ description: 'Runtime' })
  .annotate({ identifier: 'serviceRuntime' })

export type ServiceRuntime = Schema.Schema.Type<typeof ServiceRuntimeSchema>

export const SshAddressSchema = Schema.String.annotate({
  description: 'The SSH address for the service. Only present for services that have SSH enabled.',
}).annotate({ identifier: 'sshAddress' })

export type SshAddress = Schema.Schema.Type<typeof SshAddressSchema>

export const MaxShutdownDelaySecondsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(300),
)
  .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
  .annotate({
    description:
      'The maximum amount of time (in seconds) that Render waits for your application process to exit gracefully after sending it a SIGTERM signal.',
  })
  .annotate({ identifier: 'maxShutdownDelaySeconds' })

export type MaxShutdownDelaySeconds = Schema.Schema.Type<typeof MaxShutdownDelaySecondsSchema>

export const WebServiceDetailsSchema = Schema.Struct({
  autoscaling: Schema.optionalKey(
    Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
  ),
  cache: Schema.optionalKey(CacheSchema),
  disk: Schema.optionalKey(
    Schema.Struct({
      id: Paths1disks1DiskIdParameters0Schema,
      name: Schema.String,
      sizeGB: Schema.Number.check(Schema.isInt()),
      mountPath: Schema.String,
    }),
  ),
  env: ServiceEnvSchema,
  envSpecificDetails: EnvSpecificDetailsSchema,
  healthCheckPath: Schema.String,
  ipAllowList: Schema.optionalKey(Schema.Array(CidrBlockAndDescriptionSchema)),
  maintenanceMode: Schema.optionalKey(MaintenanceModeSchema),
  numInstances: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'For a *manually* scaled service, this is the number of instances the service is scaled to. DOES NOT indicate the number of running instances for an *autoscaled* service.',
  }),
  openPorts: Schema.Array(ServerPortSchema),
  parentServer: Schema.optionalKey(ResourceSchema),
  plan: PlanSchema,
  pullRequestPreviewsEnabled: Schema.optionalKey(PullRequestPreviewsEnabledSchema),
  previews: Schema.optionalKey(PreviewsSchema),
  region: RegionSchema,
  runtime: ServiceRuntimeSchema,
  sshAddress: Schema.optionalKey(SshAddressSchema),
  url: Schema.String,
  buildPlan: BuildPlanSchema,
  maxShutdownDelaySeconds: Schema.optionalKey(MaxShutdownDelaySecondsSchema),
  renderSubdomainPolicy: Schema.optionalKey(RenderSubdomainPolicySchema),
}).annotate({ identifier: 'webServiceDetails' })

export type WebServiceDetails = Schema.Schema.Type<typeof WebServiceDetailsSchema>

export const PrivateServiceDetailsSchema = Schema.Struct({
  autoscaling: Schema.optionalKey(
    Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
  ),
  disk: Schema.optionalKey(Schema.Unknown),
  env: ServiceEnvSchema,
  envSpecificDetails: EnvSpecificDetailsSchema,
  numInstances: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'For a *manually* scaled service, this is the number of instances the service is scaled to. DOES NOT indicate the number of running instances for an *autoscaled* service.',
  }),
  openPorts: Schema.Array(ServerPortSchema),
  parentServer: Schema.optionalKey(ResourceSchema),
  plan: PlanSchema,
  pullRequestPreviewsEnabled: Schema.optionalKey(PullRequestPreviewsEnabledSchema),
  previews: Schema.optionalKey(PreviewsSchema),
  region: RegionSchema,
  runtime: ServiceRuntimeSchema,
  sshAddress: Schema.optionalKey(SshAddressSchema),
  url: Schema.String,
  buildPlan: BuildPlanSchema,
  maxShutdownDelaySeconds: Schema.optionalKey(MaxShutdownDelaySecondsSchema),
}).annotate({ identifier: 'privateServiceDetails' })

export type PrivateServiceDetails = Schema.Schema.Type<typeof PrivateServiceDetailsSchema>

export const BackgroundWorkerDetailsSchema = Schema.Struct({
  autoscaling: Schema.optionalKey(
    Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
  ),
  disk: Schema.optionalKey(Schema.Unknown),
  env: ServiceEnvSchema,
  envSpecificDetails: EnvSpecificDetailsSchema,
  numInstances: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'For a *manually* scaled service, this is the number of instances the service is scaled to. DOES NOT indicate the number of running instances for an *autoscaled* service.',
  }),
  parentServer: Schema.optionalKey(ResourceSchema),
  plan: PlanSchema,
  pullRequestPreviewsEnabled: Schema.optionalKey(PullRequestPreviewsEnabledSchema),
  previews: Schema.optionalKey(PreviewsSchema),
  region: RegionSchema,
  runtime: ServiceRuntimeSchema,
  sshAddress: Schema.optionalKey(SshAddressSchema),
  buildPlan: BuildPlanSchema,
  maxShutdownDelaySeconds: Schema.optionalKey(MaxShutdownDelaySecondsSchema),
}).annotate({ identifier: 'backgroundWorkerDetails' })

export type BackgroundWorkerDetails = Schema.Schema.Type<typeof BackgroundWorkerDetailsSchema>

export const CronJobDetailsSchema = Schema.Struct({
  env: ServiceEnvSchema,
  envSpecificDetails: EnvSpecificDetailsSchema,
  lastSuccessfulRunAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  plan: PlanSchema,
  region: RegionSchema,
  runtime: ServiceRuntimeSchema,
  schedule: Schema.String,
  buildPlan: BuildPlanSchema,
}).annotate({ identifier: 'cronJobDetails' })

export type CronJobDetails = Schema.Schema.Type<typeof CronJobDetailsSchema>

export const ServiceSchema = Schema.Struct({
  id: Schema.String,
  buildSourceId: Schema.optionalKey(
    Paths1buildSources1BuildSourceIdParameters0Schema.annotate({
      description:
        'The ID of the Build Source the service builds and deploys from, if any. A git-backed Build Source must be in the same region as the service.',
    }),
  ),
  autoDeploy: AutoDeploySchema,
  autoDeployTrigger: Schema.optionalKey(Schema.Unknown),
  branch: Schema.optionalKey(Schema.String),
  buildFilter: Schema.optionalKey(BuildFilterSchema),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  dashboardUrl: Schema.String.annotate({
    description: 'The URL to view the service in the Render Dashboard',
  }),
  environmentId: Schema.optionalKey(Schema.String),
  imagePath: Schema.optionalKey(Schema.String),
  name: Schema.String,
  notifyOnFail: NotifySettingSchema,
  ownerId: Schema.String,
  registryCredential: Schema.optionalKey(RegistryCredentialSummarySchema),
  repo: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['https://github.com/render-examples/flask-hello-world'],
    }),
  ),
  rootDir: Schema.String,
  slug: Schema.String,
  suspended: Schema.Literals(['suspended', 'not_suspended']),
  suspenders: Schema.Array(SuspenderTypeSchema),
  type: ServiceTypeSchema,
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  serviceDetails: Schema.Union([
    StaticSiteDetailsSchema,
    WebServiceDetailsSchema,
    PrivateServiceDetailsSchema,
    BackgroundWorkerDetailsSchema,
    CronJobDetailsSchema,
  ]),
}).annotate({ identifier: 'service' })

export type Service = Schema.Schema.Type<typeof ServiceSchema>

export const DeployStatusSchema = Schema.Literals([
  'created',
  'queued',
  'build_in_progress',
  'update_in_progress',
  'live',
  'deactivated',
  'build_failed',
  'update_failed',
  'canceled',
  'pre_deploy_in_progress',
  'pre_deploy_failed',
]).annotate({ identifier: 'deployStatus' })

export type DeployStatus = Schema.Schema.Type<typeof DeployStatusSchema>

export const DeploySchema = Schema.Struct({
  id: Schema.String,
  buildId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the build this deploy shipped. Only present for deploys of a build from a Build Source.',
    }),
  ),
  commit: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      message: Schema.optionalKey(Schema.String),
      createdAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  image: Schema.optionalKey(
    Schema.Struct({
      ref: Schema.optionalKey(
        Schema.String.annotate({ description: 'Image reference used when creating the deploy' }),
      ),
      sha: Schema.optionalKey(
        Schema.String.annotate({
          description: 'SHA that the image reference was resolved to when creating the deploy',
        }),
      ),
      registryCredential: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Name of credential used to pull the image, if provided',
        }),
      ),
    }).annotate({
      description:
        'Image information used when creating the deploy. Not present for Git-backed deploys',
    }),
  ),
  status: Schema.optionalKey(DeployStatusSchema),
  trigger: Schema.optionalKey(
    Schema.Literals([
      'api',
      'blueprint_sync',
      'deploy_hook',
      'deployed_by_render',
      'manual',
      'other',
      'new_commit',
      'rollback',
      'service_resumed',
      'service_updated',
    ]),
  ),
  startedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  finishedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ identifier: 'deploy' })

export type Deploy = Schema.Schema.Type<typeof DeploySchema>

export const DeployWithCursorSchema = Schema.Struct({
  deploy: Schema.optionalKey(DeploySchema),
  cursor: Schema.optionalKey(CursorSchema),
}).annotate({ identifier: 'deployWithCursor' })

export type DeployWithCursor = Schema.Schema.Type<typeof DeployWithCursorSchema>

export const DeployListSchema = Schema.Array(DeployWithCursorSchema).annotate({
  identifier: 'deployList',
})

export type DeployList = Schema.Schema.Type<typeof DeployListSchema>

export const WorkflowVersionWithCursorSchema = Schema.Struct({
  workflowVersion:
    Paths1workflowversions1WorkflowVersionIdGetResponses200ContentApplication1jsonSchema,
  cursor: CursorSchema,
}).annotate({ identifier: 'workflowVersionWithCursor' })

export type WorkflowVersionWithCursor = Schema.Schema.Type<typeof WorkflowVersionWithCursorSchema>

export const WorkflowWithCursorSchema = Schema.Struct({
  workflow: Paths1workflowsPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
}).annotate({ identifier: 'workflowWithCursor' })

export type WorkflowWithCursor = Schema.Schema.Type<typeof WorkflowWithCursorSchema>

export const TaskWithCursorSchema = Schema.Struct({
  task: Paths1tasks1TaskIdGetResponses200ContentApplication1jsonSchema,
  cursor: CursorSchema,
}).annotate({ identifier: 'taskWithCursor' })

export type TaskWithCursor = Schema.Schema.Type<typeof TaskWithCursorSchema>

export const ServiceAndDeploySchema = Schema.Struct({
  service: Schema.optionalKey(ServiceSchema),
  deployId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'serviceAndDeploy' })

export type ServiceAndDeploy = Schema.Schema.Type<typeof ServiceAndDeploySchema>

export const DedicatedIPStatusSchema = Schema.Literals([
  'UNKNOWN',
  'CREATING',
  'PENDING',
  'RUNNING',
  'FAILED',
  'DELETING',
  'DELETED',
])
  .annotate({ description: 'Current status of a dedicated IP set.' })
  .annotate({ identifier: 'dedicatedIPStatus' })

export type DedicatedIPStatus = Schema.Schema.Type<typeof DedicatedIPStatusSchema>

export const DedicatedIPSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier for this dedicated IP set.' }),
  name: Schema.String.annotate({ description: 'Descriptive name for this dedicated IP set.' }),
  description: Schema.String.annotate({
    description: 'Free-form description for this dedicated IP set.',
  }),
  ownerId: Schema.String.annotate({
    description: 'The ID of the workspace that owns this dedicated IP set.',
  }),
  region: RegionSchema,
  environmentIds: Schema.Array(Schema.String).annotate({
    description:
      'Environments this dedicated IP set applies to. If empty, it applies to all services in the workspace within its region.\n',
  }),
  ips: Schema.Array(Schema.String).annotate({
    description: 'The IPv4 addresses assigned to this dedicated IP set.\n',
  }),
  status: DedicatedIPStatusSchema,
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Time the dedicated IP set was created.' }),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time the dedicated IP set was last updated.' }),
  ),
}).annotate({ identifier: 'dedicatedIP' })

export type DedicatedIP = Schema.Schema.Type<typeof DedicatedIPSchema>

export const DedicatedIPPOSTSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name for the dedicated IP set.' }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Free-form description for the dedicated IP set.' }),
  ),
  ownerId: Schema.String.annotate({
    description: 'The ID of the workspace that will own this dedicated IP set.',
  }),
  region: RegionSchema,
  environmentIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Environments to scope the dedicated IP set to. If omitted or empty, it applies to all services in the workspace within its region.\n',
    }),
  ),
})
  .annotate({ description: 'Input for creating a dedicated IP set.' })
  .annotate({ identifier: 'dedicatedIPPOST' })

export type DedicatedIPPOST = Schema.Schema.Type<typeof DedicatedIPPOSTSchema>

export const DedicatedIPPATCHSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  environmentIds: Schema.optionalKey(Schema.Array(Schema.String)),
})
  .annotate({
    description:
      'Input for updating a dedicated IP set. All fields are optional. Omitted fields are left unchanged. Provide `environmentIds: []` to switch from environment-scoped to workspace-scoped.\n',
  })
  .annotate({ identifier: 'dedicatedIPPATCH' })

export type DedicatedIPPATCH = Schema.Schema.Type<typeof DedicatedIPPATCHSchema>

export const ImageSchema = Schema.Struct({
  ownerId: Schema.String.annotate({
    description:
      'The ID of the owner for this image. This should match the owner of the service as well as the owner of any specified registry credential.',
  }),
  registryCredentialId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional reference to the registry credential passed to the image repository to retrieve this image.',
    }),
  ),
  imagePath: Schema.String.annotate({
    description: 'Path to the image used for this server (e.g docker.io/library/nginx:latest).',
  }),
}).annotate({ identifier: 'image' })

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const DockerDetailsPATCHSchema = Schema.Struct({
  dockerCommand: Schema.optionalKey(Schema.String),
  dockerContext: Schema.optionalKey(Schema.String),
  dockerfilePath: Schema.optionalKey(Schema.String),
  registryCredentialId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional reference to the registry credential for this build. Omit the field to leave the stored credential unchanged; send an empty string to clear it.',
    }),
  ),
}).annotate({ identifier: 'dockerDetailsPATCH' })

export type DockerDetailsPATCH = Schema.Schema.Type<typeof DockerDetailsPATCHSchema>

export const NativeEnvironmentDetailsPATCHSchema = Schema.Struct({
  buildCommand: Schema.optionalKey(Schema.String),
  startCommand: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'nativeEnvironmentDetailsPATCH' })

export type NativeEnvironmentDetailsPATCH = Schema.Schema.Type<
  typeof NativeEnvironmentDetailsPATCHSchema
>

export const EnvSpecificDetailsPATCHSchema = Schema.Union([
  DockerDetailsPATCHSchema,
  NativeEnvironmentDetailsPATCHSchema,
]).annotate({ identifier: 'envSpecificDetailsPATCH' })

export type EnvSpecificDetailsPATCH = Schema.Schema.Type<typeof EnvSpecificDetailsPATCHSchema>

export const DockerDetailsPOSTSchema = Schema.Struct({
  dockerCommand: Schema.optionalKey(Schema.String),
  dockerContext: Schema.optionalKey(Schema.String),
  dockerfilePath: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defaults to "./Dockerfile"' }),
  ),
  registryCredentialId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'dockerDetailsPOST' })

export type DockerDetailsPOST = Schema.Schema.Type<typeof DockerDetailsPOSTSchema>

export const NativeEnvironmentDetailsPOSTSchema = Schema.Struct({
  buildCommand: Schema.String,
  startCommand: Schema.String,
})
  .annotate({ description: 'Fields for native environment (runtime) services' })
  .annotate({ identifier: 'nativeEnvironmentDetailsPOST' })

export type NativeEnvironmentDetailsPOST = Schema.Schema.Type<
  typeof NativeEnvironmentDetailsPOSTSchema
>

export const EnvSpecificDetailsPOSTSchema = Schema.Union([
  DockerDetailsPOSTSchema,
  NativeEnvironmentDetailsPOSTSchema,
]).annotate({ identifier: 'envSpecificDetailsPOST' })

export type EnvSpecificDetailsPOST = Schema.Schema.Type<typeof EnvSpecificDetailsPOSTSchema>

export const ServiceDiskSchema = Schema.Struct({
  name: Schema.String,
  mountPath: Schema.String,
  sizeGB: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'Defaults to 1',
    }),
  ),
}).annotate({ identifier: 'serviceDisk' })

export type ServiceDisk = Schema.Schema.Type<typeof ServiceDiskSchema>

export const DiskWithCursorSchema = Schema.Struct({
  disk: Paths1disksPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
}).annotate({ identifier: 'diskWithCursor' })

export type DiskWithCursor = Schema.Schema.Type<typeof DiskWithCursorSchema>

export const InstanceIdSchema = Schema.String.annotate({
  description:
    "When a service with a disk is scaled, the instanceId is used to identify the instance that the disk is attached to. Each instance's disks get their own snapshots, and can be restored separately.",
}).annotate({ identifier: 'instanceId' })

export type InstanceId = Schema.Schema.Type<typeof InstanceIdSchema>

export const DiskSnapshotSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  snapshotKey: Schema.optionalKey(Schema.String),
  instanceId: Schema.optionalKey(InstanceIdSchema),
}).annotate({ identifier: 'diskSnapshot' })

export type DiskSnapshot = Schema.Schema.Type<typeof DiskSnapshotSchema>

export const SnapshotRestorePOSTSchema = Schema.Struct({
  snapshotKey: Schema.String,
  instanceId: Schema.optionalKey(InstanceIdSchema),
}).annotate({ identifier: 'snapshotRestorePOST' })

export type SnapshotRestorePOST = Schema.Schema.Type<typeof SnapshotRestorePOSTSchema>

export const ServiceWithCursorSchema = Schema.Struct({
  service: ServiceSchema,
  cursor: CursorSchema,
}).annotate({ identifier: 'serviceWithCursor' })

export type ServiceWithCursor = Schema.Schema.Type<typeof ServiceWithCursorSchema>

export const ServiceListSchema = Schema.Array(ServiceWithCursorSchema).annotate({
  identifier: 'serviceList',
})

export type ServiceList = Schema.Schema.Type<typeof ServiceListSchema>

export const HeaderInputSchema = Schema.Struct({
  path: Schema.String.annotate({
    description:
      'The request path to add the header to. Wildcards will cause headers to be applied to all matching paths.',
    jsonSchemaExamples: ['/static/*'],
  }),
  name: Schema.String.annotate({
    description: 'Header name',
    jsonSchemaExamples: ['Cache-Control'],
  }),
  value: Schema.String.annotate({
    description: 'Header value',
    jsonSchemaExamples: ['public, max-age=604800'],
  }),
}).annotate({ identifier: 'headerInput' })

export type HeaderInput = Schema.Schema.Type<typeof HeaderInputSchema>

export const RouteTypeSchema = Schema.Literals(['redirect', 'rewrite']).annotate({
  identifier: 'routeType',
})

export type RouteType = Schema.Schema.Type<typeof RouteTypeSchema>

export const RoutePostSchema = Schema.Struct({
  type: RouteTypeSchema,
  source: Schema.String.annotate({ jsonSchemaExamples: ['/:bar/foo'] }),
  destination: Schema.String.annotate({ jsonSchemaExamples: ['/foo/:bar'] }),
  priority: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Redirect and Rewrite Rules are applied in priority order starting at 0. Defaults to last in the priority list.',
    }),
  ),
}).annotate({ identifier: 'routePost' })

export type RoutePost = Schema.Schema.Type<typeof RoutePostSchema>

export const StaticSiteDetailsPOSTSchema = Schema.Struct({
  buildCommand: Schema.optionalKey(Schema.String),
  headers: Schema.optionalKey(Schema.Array(HeaderInputSchema)),
  publishPath: Schema.optionalKey(Schema.String.annotate({ description: 'Defaults to "public"' })),
  pullRequestPreviewsEnabled: Schema.optionalKey(PullRequestPreviewsEnabledSchema),
  previews: Schema.optionalKey(PreviewsSchema),
  routes: Schema.optionalKey(Schema.Array(RoutePostSchema)),
  renderSubdomainPolicy: Schema.optionalKey(RenderSubdomainPolicySchema),
  ipAllowList: Schema.optionalKey(Schema.Array(CidrBlockAndDescriptionSchema)),
}).annotate({ identifier: 'staticSiteDetailsPOST' })

export type StaticSiteDetailsPOST = Schema.Schema.Type<typeof StaticSiteDetailsPOSTSchema>

export const WebServiceDetailsPOSTSchema = Schema.Struct({
  buildSourceId: Schema.optionalKey(
    Paths1buildSources1BuildSourceIdParameters0Schema.annotate({
      description:
        'The ID of the Build Source to build and deploy from. Provides all source and build configuration: omit `repo`, `branch`, `image`, `buildFilter`, `runtime`, and build-related `envSpecificDetails` fields when set. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
    }),
  ),
  autoscaling: Schema.optionalKey(
    Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
  ),
  disk: Schema.optionalKey(ServiceDiskSchema),
  env: Schema.optionalKey(ServiceEnvSchema),
  runtime: Schema.optionalKey(
    ServiceRuntimeSchema.annotate({
      description:
        'Required unless `buildSourceId` is set, since the build source provides its own runtime.',
    }),
  ),
  envSpecificDetails: Schema.optionalKey(EnvSpecificDetailsPOSTSchema),
  healthCheckPath: Schema.optionalKey(Schema.String),
  maintenanceMode: Schema.optionalKey(MaintenanceModeSchema),
  numInstances: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'Defaults to 1',
    }),
  ),
  plan: PlanSchema.pipe(Schema.withDecodingDefault(Effect.succeed('0.5c-512mb'))).annotate({
    description:
      'The compute plan to use. If omitted, defaults to `0.5c-512mb` when creating a new service.',
  }),
  preDeployCommand: Schema.optionalKey(Schema.String),
  pullRequestPreviewsEnabled: Schema.optionalKey(PullRequestPreviewsEnabledSchema),
  previews: Schema.optionalKey(PreviewsSchema),
  region: Schema.optionalKey(RegionSchema),
  maxShutdownDelaySeconds: Schema.optionalKey(MaxShutdownDelaySecondsSchema),
  renderSubdomainPolicy: Schema.optionalKey(RenderSubdomainPolicySchema),
  ipAllowList: Schema.optionalKey(Schema.Array(CidrBlockAndDescriptionSchema)),
}).annotate({ identifier: 'webServiceDetailsPOST' })

export type WebServiceDetailsPOST = Schema.Schema.Type<typeof WebServiceDetailsPOSTSchema>

export const PaidPlanSchema = Schema.Literals([
  'starter',
  'standard',
  'pro',
  'pro_plus',
  'pro_max',
  'pro_ultra',
  '0.5c-512mb',
  '1c-2g',
  '2c-4g',
  '2c-8g',
  '2c-16g',
  '4c-8g',
  '4c-16g',
  '4c-32g',
  '8c-16g',
  '8c-32g',
  '8c-64g',
  '12c-24g',
  '12c-48g',
  '12c-96g',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('0.5c-512mb')))
  .annotate({ description: 'Defaults to `0.5c-512mb` when creating a new service.' })
  .annotate({ identifier: 'paidPlan' })

export type PaidPlan = Schema.Schema.Type<typeof PaidPlanSchema>

export const PrivateServiceDetailsPOSTSchema = Schema.Struct({
  buildSourceId: Schema.optionalKey(
    Paths1buildSources1BuildSourceIdParameters0Schema.annotate({
      description:
        'The ID of the Build Source to build and deploy from. Provides all source and build configuration: omit `repo`, `branch`, `image`, `buildFilter`, `runtime`, and build-related `envSpecificDetails` fields when set. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
    }),
  ),
  autoscaling: Schema.optionalKey(
    Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
  ),
  disk: Schema.optionalKey(ServiceDiskSchema),
  env: Schema.optionalKey(ServiceEnvSchema),
  runtime: Schema.optionalKey(
    ServiceRuntimeSchema.annotate({
      description:
        'Required unless `buildSourceId` is set, since the build source provides its own runtime.',
    }),
  ),
  envSpecificDetails: Schema.optionalKey(EnvSpecificDetailsPOSTSchema),
  numInstances: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: 'Defaults to 1' }),
  plan: Schema.optionalKey(PaidPlanSchema),
  preDeployCommand: Schema.optionalKey(Schema.String),
  pullRequestPreviewsEnabled: Schema.optionalKey(PullRequestPreviewsEnabledSchema),
  previews: Schema.optionalKey(PreviewsSchema),
  region: Schema.optionalKey(RegionSchema),
  maxShutdownDelaySeconds: Schema.optionalKey(MaxShutdownDelaySecondsSchema),
}).annotate({ identifier: 'privateServiceDetailsPOST' })

export type PrivateServiceDetailsPOST = Schema.Schema.Type<typeof PrivateServiceDetailsPOSTSchema>

export const BackgroundWorkerDetailsPOSTSchema = Schema.Struct({
  buildSourceId: Schema.optionalKey(
    Paths1buildSources1BuildSourceIdParameters0Schema.annotate({
      description:
        'The ID of the Build Source to build and deploy from. Provides all source and build configuration: omit `repo`, `branch`, `image`, `buildFilter`, `runtime`, and build-related `envSpecificDetails` fields when set. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
    }),
  ),
  autoscaling: Schema.optionalKey(
    Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
  ),
  disk: Schema.optionalKey(ServiceDiskSchema),
  env: Schema.optionalKey(ServiceEnvSchema),
  runtime: Schema.optionalKey(
    ServiceRuntimeSchema.annotate({
      description:
        'Required unless `buildSourceId` is set, since the build source provides its own runtime.',
    }),
  ),
  envSpecificDetails: Schema.optionalKey(EnvSpecificDetailsPOSTSchema),
  numInstances: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: 'Defaults to 1' }),
  plan: Schema.optionalKey(PaidPlanSchema),
  preDeployCommand: Schema.optionalKey(Schema.String),
  pullRequestPreviewsEnabled: Schema.optionalKey(PullRequestPreviewsEnabledSchema),
  previews: Schema.optionalKey(PreviewsSchema),
  region: Schema.optionalKey(RegionSchema),
  maxShutdownDelaySeconds: Schema.optionalKey(MaxShutdownDelaySecondsSchema),
}).annotate({ identifier: 'backgroundWorkerDetailsPOST' })

export type BackgroundWorkerDetailsPOST = Schema.Schema.Type<
  typeof BackgroundWorkerDetailsPOSTSchema
>

export const CronJobDetailsPOSTSchema = Schema.Struct({
  buildSourceId: Schema.optionalKey(
    Paths1buildSources1BuildSourceIdParameters0Schema.annotate({
      description:
        'The ID of the Build Source to build and deploy from. Provides all source and build configuration: omit `repo`, `branch`, `image`, `buildFilter`, `runtime`, and build-related `envSpecificDetails` fields when set. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
    }),
  ),
  env: Schema.optionalKey(ServiceEnvSchema),
  runtime: Schema.optionalKey(
    ServiceRuntimeSchema.annotate({
      description:
        'Required unless `buildSourceId` is set, since the build source provides its own runtime.',
    }),
  ),
  envSpecificDetails: Schema.optionalKey(EnvSpecificDetailsSchema),
  plan: Schema.optionalKey(PaidPlanSchema),
  region: Schema.optionalKey(RegionSchema),
  schedule: Schema.String,
}).annotate({ identifier: 'cronJobDetailsPOST' })

export type CronJobDetailsPOST = Schema.Schema.Type<typeof CronJobDetailsPOSTSchema>

export const ServicePOSTSchema = Schema.Struct({
  type: ServiceTypeSchema,
  name: Schema.String.annotate({
    description: "The service's name. Must be unique within the workspace.",
  }),
  ownerId: Schema.String.annotate({
    description:
      "The ID of the workspace the service belongs to. Obtain your workspace's ID from its Settings page in the Render Dashboard.",
  }),
  repo: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The service's repository URL. Do not specify a branch in this string (use the `branch` parameter instead).",
      jsonSchemaExamples: ['https://github.com/render-examples/flask-hello-world'],
    }),
  ),
  autoDeploy: Schema.optionalKey(AutoDeploySchema),
  autoDeployTrigger: Schema.optionalKey(
    Schema.Literals(['commit', 'off', 'checksPass']).annotate({
      description:
        "Controls autodeploy behavior.\n\n- `commit`: Deploy each time a commit is pushed to the service's linked branch.\n- `checksPass`: Deploy each time a commit is pushed to the linked branch, but only after the commit's CI checks pass.\n- `off`: Disable autodeploys.\n",
    }),
  ),
  branch: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The repo branch to pull, build, and deploy. If omitted, uses the repository's default branch.",
    }),
  ),
  image: Schema.optionalKey(ImageSchema),
  buildFilter: Schema.optionalKey(BuildFilterSchema),
  rootDir: Schema.optionalKey(Schema.String),
  envVars: Schema.optionalKey(
    Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
  ),
  secretFiles: Schema.optionalKey(
    Schema.Array(
      Schema.suspend(
        () => Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
      ),
    ),
  ),
  environmentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the environment the service belongs to, if any. Obtain an environment's ID from its Settings page in the Render Dashboard.",
    }),
  ),
  serviceDetails: Schema.optionalKey(
    Schema.Union([
      StaticSiteDetailsPOSTSchema,
      WebServiceDetailsPOSTSchema,
      PrivateServiceDetailsPOSTSchema,
      BackgroundWorkerDetailsPOSTSchema,
      CronJobDetailsPOSTSchema,
    ]),
  ),
}).annotate({ identifier: 'servicePOST' })

export type ServicePOST = Schema.Schema.Type<typeof ServicePOSTSchema>

export const StaticSiteDetailsPATCHSchema = Schema.Struct({
  buildCommand: Schema.optionalKey(Schema.String),
  publishPath: Schema.optionalKey(Schema.String),
  pullRequestPreviewsEnabled: Schema.optionalKey(PullRequestPreviewsEnabledSchema),
  previews: Schema.optionalKey(PreviewsSchema),
  renderSubdomainPolicy: Schema.optionalKey(RenderSubdomainPolicySchema),
  ipAllowList: Schema.optionalKey(Schema.Array(CidrBlockAndDescriptionSchema)),
}).annotate({ identifier: 'staticSiteDetailsPATCH' })

export type StaticSiteDetailsPATCH = Schema.Schema.Type<typeof StaticSiteDetailsPATCHSchema>

export const WebServiceDetailsPATCHSchema = Schema.Struct({
  envSpecificDetails: Schema.optionalKey(EnvSpecificDetailsPATCHSchema),
  healthCheckPath: Schema.optionalKey(Schema.String),
  maintenanceMode: Schema.optionalKey(MaintenanceModeSchema),
  plan: Schema.optionalKey(PlanSchema),
  preDeployCommand: Schema.optionalKey(Schema.String),
  pullRequestPreviewsEnabled: Schema.optionalKey(PullRequestPreviewsEnabledSchema),
  previews: Schema.optionalKey(PreviewsSchema),
  runtime: Schema.optionalKey(ServiceRuntimeSchema),
  maxShutdownDelaySeconds: Schema.optionalKey(MaxShutdownDelaySecondsSchema),
  renderSubdomainPolicy: Schema.optionalKey(RenderSubdomainPolicySchema),
  ipAllowList: Schema.optionalKey(Schema.Array(CidrBlockAndDescriptionSchema)),
  cache: Schema.optionalKey(CacheSchema),
}).annotate({ identifier: 'webServiceDetailsPATCH' })

export type WebServiceDetailsPATCH = Schema.Schema.Type<typeof WebServiceDetailsPATCHSchema>

export const PrivateServiceDetailsPATCHSchema = Schema.Struct({
  envSpecificDetails: Schema.optionalKey(EnvSpecificDetailsPATCHSchema),
  plan: Schema.optionalKey(PaidPlanSchema),
  preDeployCommand: Schema.optionalKey(Schema.String),
  pullRequestPreviewsEnabled: Schema.optionalKey(PullRequestPreviewsEnabledSchema),
  previews: Schema.optionalKey(PreviewsSchema),
  runtime: Schema.optionalKey(ServiceRuntimeSchema),
  maxShutdownDelaySeconds: Schema.optionalKey(MaxShutdownDelaySecondsSchema),
}).annotate({ identifier: 'privateServiceDetailsPATCH' })

export type PrivateServiceDetailsPATCH = Schema.Schema.Type<typeof PrivateServiceDetailsPATCHSchema>

export const BackgroundWorkerDetailsPATCHSchema = Schema.Struct({
  envSpecificDetails: Schema.optionalKey(EnvSpecificDetailsPATCHSchema),
  plan: Schema.optionalKey(PaidPlanSchema),
  preDeployCommand: Schema.optionalKey(Schema.String),
  pullRequestPreviewsEnabled: Schema.optionalKey(PullRequestPreviewsEnabledSchema),
  previews: Schema.optionalKey(PreviewsSchema),
  runtime: Schema.optionalKey(ServiceRuntimeSchema),
  maxShutdownDelaySeconds: Schema.optionalKey(MaxShutdownDelaySecondsSchema),
}).annotate({ identifier: 'backgroundWorkerDetailsPATCH' })

export type BackgroundWorkerDetailsPATCH = Schema.Schema.Type<
  typeof BackgroundWorkerDetailsPATCHSchema
>

export const CronJobDetailsPATCHSchema = Schema.Struct({
  envSpecificDetails: Schema.optionalKey(EnvSpecificDetailsPATCHSchema),
  plan: Schema.optionalKey(PaidPlanSchema),
  schedule: Schema.optionalKey(Schema.String),
  runtime: Schema.optionalKey(ServiceRuntimeSchema),
}).annotate({ identifier: 'cronJobDetailsPATCH' })

export type CronJobDetailsPATCH = Schema.Schema.Type<typeof CronJobDetailsPATCHSchema>

export const ServicePATCHSchema = Schema.Struct({
  buildSourceId: Schema.optionalKey(
    Paths1buildSources1BuildSourceIdParameters0Schema.annotate({
      description:
        'The ID of the Build Source to link this service to. Cannot be combined with build-configuration changes or other `serviceDetails` fields, except `startCommand`. Linking to a Build Source with a native runtime requires a start command, either in this request or already set on the service. Linking to a Build Source with a Docker or image runtime rejects a start command. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
    }),
  ),
  autoDeploy: Schema.optionalKey(AutoDeploySchema),
  autoDeployTrigger: Schema.optionalKey(Schema.Unknown),
  repo: Schema.optionalKey(Schema.String),
  branch: Schema.optionalKey(Schema.String),
  image: Schema.optionalKey(ImageSchema),
  name: Schema.optionalKey(Schema.String),
  buildFilter: Schema.optionalKey(BuildFilterSchema),
  rootDir: Schema.optionalKey(Schema.String),
  serviceDetails: Schema.optionalKey(
    Schema.Union([
      StaticSiteDetailsPATCHSchema,
      WebServiceDetailsPATCHSchema,
      PrivateServiceDetailsPATCHSchema,
      BackgroundWorkerDetailsPATCHSchema,
      CronJobDetailsPATCHSchema,
    ]),
  ),
}).annotate({ identifier: 'servicePATCH' })

export type ServicePATCH = Schema.Schema.Type<typeof ServicePATCHSchema>

export const EnvVarValueSchema = Schema.Struct({ value: Schema.String }).annotate({
  identifier: 'envVarValue',
})

export type EnvVarValue = Schema.Schema.Type<typeof EnvVarValueSchema>

export const EnvVarGenerateValueSchema = Schema.Struct({ generateValue: Schema.Boolean }).annotate({
  identifier: 'envVarGenerateValue',
})

export type EnvVarGenerateValue = Schema.Schema.Type<typeof EnvVarGenerateValueSchema>

export const AddUpdateEnvVarInputSchema = Schema.Union([
  EnvVarValueSchema,
  EnvVarGenerateValueSchema,
]).annotate({ identifier: 'addUpdateEnvVarInput' })

export type AddUpdateEnvVarInput = Schema.Schema.Type<typeof AddUpdateEnvVarInputSchema>

export const PreviewInputSchema = Schema.Struct({
  imagePath: Schema.String.annotate({
    description:
      "Must be either a full URL or the relative path to an image. If a relative path, Render uses the base service's image URL as its root. For example, if the base service's image URL is `docker.io/library/nginx:latest`, then valid values are: `docker.io/library/nginx:<any tag or SHA>`, `library/nginx:<any tag or SHA>`, or `nginx:<any tag or SHA>`. Note that the path must match (only the tag or SHA can vary).",
    jsonSchemaExamples: ['docker.io/library/nginx:latest'],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A name for the service preview instance. If not specified, Render generates the name using the base service's name and the specified tag or SHA.",
      jsonSchemaExamples: ['preview'],
    }),
  ),
  plan: Schema.optionalKey(PlanSchema),
}).annotate({ identifier: 'previewInput' })

export type PreviewInput = Schema.Schema.Type<typeof PreviewInputSchema>

export const HeaderSchema = Schema.Struct({
  id: Schema.String,
  path: Schema.String,
  name: Schema.String,
  value: Schema.String,
}).annotate({ identifier: 'header' })

export type Header = Schema.Schema.Type<typeof HeaderSchema>

export const NotificationOverrideWithCursorSchema = Schema.Struct({
  override: Schema.Struct({
    serviceId: Schema.String,
    previewNotificationsEnabled: Schema.suspend(
      () =>
        Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPreviewNotificationsEnabled,
    ),
    notificationsToSend: Schema.suspend(
      () =>
        Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
    ),
  }),
  cursor: CursorSchema,
}).annotate({ identifier: 'notificationOverrideWithCursor' })

export type NotificationOverrideWithCursor = Schema.Schema.Type<
  typeof NotificationOverrideWithCursorSchema
>

export const OwnerSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  email: Schema.String,
  ipAllowList: Schema.optionalKey(Schema.Array(CidrBlockAndDescriptionSchema)),
  twoFactorAuthEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether two-factor authentication is enabled for the owner. Only present if `type` is `user`.',
    }),
  ),
  type: Schema.Literals(['user', 'team']),
}).annotate({ identifier: 'owner' })

export type Owner = Schema.Schema.Type<typeof OwnerSchema>

export const TeamMemberRoleSchema = Schema.Literals([
  'ADMIN',
  'DEVELOPER',
  'WORKSPACE_CONTRIBUTOR',
  'WORKSPACE_BILLING',
  'WORKSPACE_VIEWER',
])
  .annotate({
    description: "The member's workspace role. Values are always returned in uppercase.",
    jsonSchemaExamples: ['DEVELOPER'],
  })
  .annotate({ identifier: 'teamMemberRole' })

export type TeamMemberRole = Schema.Schema.Type<typeof TeamMemberRoleSchema>

export const TeamMemberSchema = Schema.Struct({
  userId: Schema.String,
  name: Schema.String,
  email: Schema.String,
  status: Schema.Literals(['active', 'inactive']),
  role: TeamMemberRoleSchema,
  mfaEnabled: Schema.Boolean,
}).annotate({ identifier: 'teamMember' })

export type TeamMember = Schema.Schema.Type<typeof TeamMemberSchema>

export const TeamMembersSchema = Schema.Array(TeamMemberSchema).annotate({
  identifier: 'teamMembers',
})

export type TeamMembers = Schema.Schema.Type<typeof TeamMembersSchema>

export const OwnerWithCursorSchema = Schema.Struct({
  owner: Schema.optionalKey(OwnerSchema),
  cursor: Schema.optionalKey(CursorSchema),
}).annotate({ identifier: 'ownerWithCursor' })

export type OwnerWithCursor = Schema.Schema.Type<typeof OwnerWithCursorSchema>

export const RouteSchema = Schema.Struct({
  id: Schema.String,
  type: RouteTypeSchema,
  source: Schema.String,
  destination: Schema.String,
  priority: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Redirect and Rewrite Rules are applied in priority order starting at 0',
  }),
}).annotate({ identifier: 'route' })

export type Route = Schema.Schema.Type<typeof RouteSchema>

export const HeaderWithCursorSchema = Schema.Struct({
  header: HeaderSchema,
  cursor: Schema.String,
}).annotate({ identifier: 'headerWithCursor' })

export type HeaderWithCursor = Schema.Schema.Type<typeof HeaderWithCursorSchema>

export const RouteWithCursorSchema = Schema.Struct({
  route: RouteSchema,
  cursor: Schema.String,
}).annotate({ identifier: 'routeWithCursor' })

export type RouteWithCursor = Schema.Schema.Type<typeof RouteWithCursorSchema>

export const RoutePatchSchema = Schema.Struct({
  priority: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Redirect and Rewrite Rules are applied in priority order starting at 0. Moves this route to the specified priority and adjusts other route priorities accordingly.',
  }),
}).annotate({ identifier: 'routePatch' })

export type RoutePatch = Schema.Schema.Type<typeof RoutePatchSchema>

export const RoutePutSchema = Schema.Struct({
  type: RouteTypeSchema,
  source: Schema.String.annotate({ jsonSchemaExamples: ['/:bar/foo'] }),
  destination: Schema.String.annotate({ jsonSchemaExamples: ['/foo/:bar'] }),
}).annotate({ identifier: 'routePut' })

export type RoutePut = Schema.Schema.Type<typeof RoutePutSchema>

export const ServiceTypeShortSchema = Schema.Literals([
  'static',
  'web',
  'pserv',
  'worker',
  'cron',
]).annotate({ identifier: 'serviceTypeShort' })

export type ServiceTypeShort = Schema.Schema.Type<typeof ServiceTypeShortSchema>

export const EnvVarSchema = Schema.Struct({ key: Schema.String, value: Schema.String }).annotate({
  identifier: 'envVar',
})

export type EnvVar = Schema.Schema.Type<typeof EnvVarSchema>

export const EnvVarWithCursorSchema = Schema.Struct({
  envVar: EnvVarSchema,
  cursor: CursorSchema,
}).annotate({ identifier: 'envVarWithCursor' })

export type EnvVarWithCursor = Schema.Schema.Type<typeof EnvVarWithCursorSchema>

export const CustomDomainSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  domainType: Schema.Literals(['apex', 'subdomain']),
  publicSuffix: Schema.String,
  redirectForName: Schema.String,
  verificationStatus: Schema.Literals(['verified', 'unverified']),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  server: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
}).annotate({ identifier: 'customDomain' })

export type CustomDomain = Schema.Schema.Type<typeof CustomDomainSchema>

export const CustomDomainWithCursorSchema = Schema.Struct({
  customDomain: CustomDomainSchema,
  cursor: CursorSchema,
}).annotate({ identifier: 'customDomainWithCursor' })

export type CustomDomainWithCursor = Schema.Schema.Type<typeof CustomDomainWithCursorSchema>

export const ErrorSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A stable, machine-readable identifier present on specific errors that clients can handle specially. Each endpoint documents the codes it can return. The errorCode schema lists the full vocabulary of codes.',
    }),
  ),
}).annotate({ identifier: 'error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ErrorCodeSchema = Schema.Literals([
  'insufficient_token_scope',
  'multiple_regions',
  'duplicate_saved_search_name',
  'too_many_resources',
  'preauth_consent_required',
  'preauth_declined',
  'preauth_attempt_spent',
  'preauth_no_payment_method',
  'preauth_unavailable',
  'cursor_origin_receipt_expired',
  'cursor_origin_receipt_invalid',
  'sandbox_not_running',
  'snapshot_creating',
  'snapshot_not_available',
  'snapshot_plan_mismatch',
  'snapshot_not_found',
  'build_not_found',
  'build_not_succeeded',
  'invalid_sandbox_group_id',
  'invalid_snapshot_id',
  'invalid_owner_id',
  'invalid_status',
  'invalid_cursor',
  'invalid_limit',
  'invalid_snapshot_name',
  'invalid_sandbox_name',
  'sandbox_group_suspended',
  'sandbox_group_limit_reached',
  'default_sandbox_group_not_deletable',
  'invalid_sandbox_plan',
  'invalid_timeout_seconds',
  'build_source_region_mismatch',
  'image_in_use',
])
  .annotate({
    description:
      'The machine-readable codes that can appear in the error object\'s "code" field. The field is a plain string so new codes are not breaking changes; this vocabulary exists so generated clients get typed constants. OpenAPI cannot deprecate individual enum values, so deprecation notes live in x-enum-descriptions.',
  })
  .annotate({ identifier: 'errorCode' })

export type ErrorCode = Schema.Schema.Type<typeof ErrorCodeSchema>

export const KeyValuePlanSchema = Schema.Literals([
  'free',
  'starter',
  'standard',
  'pro',
  'pro_plus',
  'custom',
  '256mb',
  '1g',
  '5g',
  '10g',
  '20g',
  '40g',
]).annotate({ identifier: 'keyValuePlan' })

export type KeyValuePlan = Schema.Schema.Type<typeof KeyValuePlanSchema>

export const MaxmemoryPolicySchema = Schema.Literals([
  'noeviction',
  'allkeys_lfu',
  'allkeys_lru',
  'allkeys_random',
  'volatile_lfu',
  'volatile_lru',
  'volatile_random',
  'volatile_ttl',
])
  .annotate({ description: 'The eviction policy for the Key Value instance' })
  .annotate({ identifier: 'maxmemoryPolicy' })

export type MaxmemoryPolicy = Schema.Schema.Type<typeof MaxmemoryPolicySchema>

export const PersistenceModeSchema = Schema.Literals(['journal_snapshot', 'snapshot', 'off'])
  .annotate({
    description:
      "The persistence mode for the Key Value instance. The default for paid instances is journal_snapshot (both journaling and snapshots). Only turn off persistence if you're using this Key Value instance as a cache and are okay with losing data. Free instances do not have persistence.",
  })
  .annotate({ identifier: 'persistenceMode' })

export type PersistenceMode = Schema.Schema.Type<typeof PersistenceModeSchema>

export const KeyValuePOSTInputSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the Key Value instance' }),
  ownerId: Schema.String.annotate({ description: 'The ID of the owner of the Key Value instance' }),
  plan: KeyValuePlanSchema,
  region: Schema.optionalKey(RegionSchema),
  environmentId: Schema.optionalKey(Schema.String),
  maxmemoryPolicy: Schema.optionalKey(MaxmemoryPolicySchema),
  persistenceMode: Schema.optionalKey(PersistenceModeSchema),
  ipAllowList: Schema.optionalKey(Schema.Array(CidrBlockAndDescriptionSchema)),
})
  .annotate({ description: 'Input type for creating a Key Value instance' })
  .annotate({ identifier: 'keyValuePOSTInput' })

export type KeyValuePOSTInput = Schema.Schema.Type<typeof KeyValuePOSTInputSchema>

export const KeyValuePATCHInputSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the Key Value instance' }),
  ),
  plan: Schema.optionalKey(KeyValuePlanSchema),
  maxmemoryPolicy: Schema.optionalKey(MaxmemoryPolicySchema),
  persistenceMode: Schema.optionalKey(PersistenceModeSchema),
  ipAllowList: Schema.optionalKey(Schema.Array(CidrBlockAndDescriptionSchema)),
})
  .annotate({ description: 'Input type for updating a Key Value instance' })
  .annotate({ identifier: 'keyValuePATCHInput' })

export type KeyValuePATCHInput = Schema.Schema.Type<typeof KeyValuePATCHInputSchema>

export const DatabaseStatusSchema = Schema.Literals([
  'creating',
  'available',
  'unavailable',
  'config_restart',
  'suspended',
  'maintenance_scheduled',
  'maintenance_in_progress',
  'recovery_failed',
  'recovery_in_progress',
  'unknown',
  'updating_instance',
]).annotate({ identifier: 'databaseStatus' })

export type DatabaseStatus = Schema.Schema.Type<typeof DatabaseStatusSchema>

export const KeyValueOptionsSchema = Schema.Struct({
  maxmemoryPolicy: Schema.optionalKey(Schema.String),
  persistenceMode: Schema.optionalKey(PersistenceModeSchema),
})
  .annotate({ description: 'Options for a Key Value instance' })
  .annotate({ identifier: 'keyValueOptions' })

export type KeyValueOptions = Schema.Schema.Type<typeof KeyValueOptionsSchema>

export const KeyValueSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the Key Value instance' }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The creation time of the Key Value instance' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The last updated time of the Key Value instance' }),
  status: DatabaseStatusSchema,
  region: RegionSchema,
  plan: KeyValuePlanSchema,
  name: Schema.String.annotate({ description: 'The name of the Key Value instance' }),
  owner: OwnerSchema,
  options: KeyValueOptionsSchema,
  ipAllowList: Schema.Array(CidrBlockAndDescriptionSchema).annotate({
    description: 'The IP allow list for the Key Value instance',
  }),
  environmentId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the environment the Key Value instance is associated with',
    }),
  ),
  version: Schema.String.annotate({ description: 'The version of Key Value' }),
  dashboardUrl: Schema.String.annotate({
    description: 'The URL to view the Key Value instance in the Render Dashboard',
  }),
})
  .annotate({ description: 'A Key Value instance' })
  .annotate({ identifier: 'keyValue' })

export type KeyValue = Schema.Schema.Type<typeof KeyValueSchema>

export const KeyValueWithCursorSchema = Schema.Struct({
  keyValue: KeyValueSchema,
  cursor: CursorSchema,
}).annotate({ identifier: 'keyValueWithCursor' })

export type KeyValueWithCursor = Schema.Schema.Type<typeof KeyValueWithCursorSchema>

export const KeyValueDetailSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the Key Value instance' }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The creation time of the Key Value instance' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The last updated time of the Key Value instance' }),
  status: DatabaseStatusSchema,
  region: RegionSchema,
  plan: KeyValuePlanSchema,
  name: Schema.String.annotate({ description: 'The name of the Key Value instance' }),
  owner: OwnerSchema,
  options: KeyValueOptionsSchema,
  ipAllowList: Schema.Array(CidrBlockAndDescriptionSchema).annotate({
    description: 'The IP allow list for the Key Value instance',
  }),
  environmentId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the environment the Key Value instance is associated with',
    }),
  ),
  version: Schema.String.annotate({ description: 'The version of Key Value' }),
  maintenance: Schema.optionalKey(Schema.Unknown),
})
  .annotate({ description: 'A Key Value instance' })
  .annotate({ identifier: 'keyValueDetail' })

export type KeyValueDetail = Schema.Schema.Type<typeof KeyValueDetailSchema>

export const KeyValueConnectionInfoSchema = Schema.Struct({
  internalConnectionString: Schema.String.annotate({
    description: 'The connection string to use from within Render',
  }),
  externalConnectionString: Schema.String.annotate({
    description: 'The connection string to use from outside Render',
  }),
  cliCommand: Schema.String.annotate({
    description: 'The CLI (redis-cli or valkey-cli) command to connect to the Key Value instance',
  }),
})
  .annotate({ description: 'A Key Value instance' })
  .annotate({ identifier: 'keyValueConnectionInfo' })

export type KeyValueConnectionInfo = Schema.Schema.Type<typeof KeyValueConnectionInfoSchema>

export const RedisPlanSchema = Schema.Literals([
  'free',
  'starter',
  'standard',
  'pro',
  'pro_plus',
  'custom',
  '256mb',
  '1g',
  '5g',
  '10g',
  '20g',
  '40g',
]).annotate({ identifier: 'redisPlan' })

export type RedisPlan = Schema.Schema.Type<typeof RedisPlanSchema>

export const RedisPOSTInputSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the Redis instance' }),
  ownerId: Schema.String.annotate({ description: 'The ID of the owner of the Redis instance' }),
  plan: RedisPlanSchema,
  region: Schema.optionalKey(RegionSchema),
  environmentId: Schema.optionalKey(Schema.String),
  maxmemoryPolicy: Schema.optionalKey(MaxmemoryPolicySchema),
  persistenceMode: Schema.optionalKey(PersistenceModeSchema),
  ipAllowList: Schema.optionalKey(Schema.Array(CidrBlockAndDescriptionSchema)),
})
  .annotate({ description: 'Input type for creating a Redis instance' })
  .annotate({ identifier: 'redisPOSTInput' })

export type RedisPOSTInput = Schema.Schema.Type<typeof RedisPOSTInputSchema>

export const RedisPATCHInputSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the Redis instance' }),
  ),
  plan: Schema.optionalKey(RedisPlanSchema),
  maxmemoryPolicy: Schema.optionalKey(MaxmemoryPolicySchema),
  persistenceMode: Schema.optionalKey(PersistenceModeSchema),
  ipAllowList: Schema.optionalKey(Schema.Array(CidrBlockAndDescriptionSchema)),
})
  .annotate({ description: 'Input type for updating a Redis instance' })
  .annotate({ identifier: 'redisPATCHInput' })

export type RedisPATCHInput = Schema.Schema.Type<typeof RedisPATCHInputSchema>

export const RedisOptionsSchema = Schema.Struct({
  maxmemoryPolicy: Schema.optionalKey(Schema.String),
  persistenceMode: Schema.optionalKey(PersistenceModeSchema),
})
  .annotate({ description: 'Options for a Redis instance' })
  .annotate({ identifier: 'redisOptions' })

export type RedisOptions = Schema.Schema.Type<typeof RedisOptionsSchema>

export const RedisSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the Redis instance' }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The creation time of the Redis instance' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The last updated time of the Redis instance' }),
  status: DatabaseStatusSchema,
  region: RegionSchema,
  plan: RedisPlanSchema,
  name: Schema.String.annotate({ description: 'The name of the Redis instance' }),
  owner: OwnerSchema,
  options: RedisOptionsSchema,
  ipAllowList: Schema.Array(CidrBlockAndDescriptionSchema).annotate({
    description: 'The IP allow list for the Redis instance',
  }),
  environmentId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the environment the Redis instance is associated with',
    }),
  ),
  version: Schema.String.annotate({ description: 'The version of Redis' }),
  dashboardUrl: Schema.String.annotate({
    description: 'The URL to view the Redis instance in the Render Dashboard',
  }),
})
  .annotate({ description: 'A Redis instance' })
  .annotate({ identifier: 'redis' })

export type Redis = Schema.Schema.Type<typeof RedisSchema>

export const RedisWithCursorSchema = Schema.Struct({
  redis: RedisSchema,
  cursor: CursorSchema,
}).annotate({ identifier: 'redisWithCursor' })

export type RedisWithCursor = Schema.Schema.Type<typeof RedisWithCursorSchema>

export const RedisDetailSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the Redis instance' }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The creation time of the Redis instance' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The last updated time of the Redis instance' }),
  status: DatabaseStatusSchema,
  region: RegionSchema,
  plan: RedisPlanSchema,
  name: Schema.String.annotate({ description: 'The name of the Redis instance' }),
  owner: OwnerSchema,
  options: RedisOptionsSchema,
  ipAllowList: Schema.Array(CidrBlockAndDescriptionSchema).annotate({
    description: 'The IP allow list for the Redis instance',
  }),
  environmentId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the environment the Redis instance is associated with',
    }),
  ),
  version: Schema.String.annotate({ description: 'The version of Redis' }),
  maintenance: Schema.optionalKey(
    Schema.Struct({
      id: Paths1maintenance1MaintenanceRunIDGetParameters0Schema,
      type: Schema.String,
      scheduledAt: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      pendingMaintenanceBy: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'If present, the maintenance run cannot be scheduled for later than this date-time.',
        }),
      ),
      state: Schema.suspend(() => Paths1maintenanceGetParameters2SchemaItems),
    }),
  ),
})
  .annotate({ description: 'A Redis instance' })
  .annotate({ identifier: 'redisDetail' })

export type RedisDetail = Schema.Schema.Type<typeof RedisDetailSchema>

export const RedisConnectionInfoSchema = Schema.Struct({
  internalConnectionString: Schema.String.annotate({
    description: 'The connection string to use from within Render',
  }),
  externalConnectionString: Schema.String.annotate({
    description: 'The connection string to use from outside Render',
  }),
  redisCLICommand: Schema.String.annotate({
    description: 'The Redis CLI command to connect to the Redis instance',
  }),
})
  .annotate({ description: 'A Redis instance' })
  .annotate({ identifier: 'redisConnectionInfo' })

export type RedisConnectionInfo = Schema.Schema.Type<typeof RedisConnectionInfoSchema>

export const DeployModeSchema = Schema.Literals(['deploy_only', 'build_and_deploy'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('build_and_deploy')))
  .annotate({
    description:
      'Controls deployment behavior when triggering a deploy.\n\n- `deploy_only`: Deploy the last successful build without rebuilding (minimizes downtime)\n- `build_and_deploy`: Build new code and deploy it (default behavior when not specified)\n\n**Note:** `deployMode` cannot be combined with `buildId`. `deploy_only` cannot be combined with\n`commitId`, `imageUrl`, or `clearCache`, as those are build related fields.\n',
  })
  .annotate({ identifier: 'DeployMode' })

export type DeployMode = Schema.Schema.Type<typeof DeployModeSchema>

export const ProjectSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the project' }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  name: Schema.String.annotate({ description: 'The name of the project' }),
  owner: OwnerSchema,
  environmentIds: Schema.Array(
    Schema.String.annotate({ description: 'The ID of the environment' }),
  ).annotate({ description: 'The environments associated with the project' }),
})
  .annotate({ description: 'A project is a collection of environments' })
  .annotate({ identifier: 'project' })

export type Project = Schema.Schema.Type<typeof ProjectSchema>

export const ProjectWithCursorSchema = Schema.Struct({
  project: ProjectSchema,
  cursor: CursorSchema,
}).annotate({ identifier: 'projectWithCursor' })

export type ProjectWithCursor = Schema.Schema.Type<typeof ProjectWithCursorSchema>

export const ProtectedStatusSchema = Schema.Literals(['unprotected', 'protected'])
  .annotate({
    description:
      'Indicates whether an environment is `unprotected` or `protected`. Only admin users can perform destructive actions in `protected` environments.',
  })
  .annotate({ identifier: 'protectedStatus' })

export type ProtectedStatus = Schema.Schema.Type<typeof ProtectedStatusSchema>

export const NetworkIsolationEnabledSchema = Schema.Boolean.annotate({
  description: 'Indicates whether network connections across environments are allowed.',
}).annotate({ identifier: 'networkIsolationEnabled' })

export type NetworkIsolationEnabled = Schema.Schema.Type<typeof NetworkIsolationEnabledSchema>

export const ProjectPOSTEnvironmentInputSchema = Schema.Struct({
  name: Schema.String,
  protectedStatus: Schema.optionalKey(ProtectedStatusSchema),
  networkIsolationEnabled: Schema.optionalKey(NetworkIsolationEnabledSchema),
  ipAllowList: Schema.optionalKey(Schema.Array(CidrBlockAndDescriptionSchema)),
}).annotate({ identifier: 'projectPOSTEnvironmentInput' })

export type ProjectPOSTEnvironmentInput = Schema.Schema.Type<
  typeof ProjectPOSTEnvironmentInputSchema
>

export const ProjectPOSTInputSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the project' }),
  ownerId: Schema.String.annotate({
    description: 'The ID of the owner that the project belongs to',
  }),
  environments: Schema.Array(ProjectPOSTEnvironmentInputSchema).annotate({
    description: 'The environments to create when creating the project',
  }),
}).annotate({ identifier: 'projectPOSTInput' })

export type ProjectPOSTInput = Schema.Schema.Type<typeof ProjectPOSTInputSchema>

export const ProjectPATCHInputSchema = Schema.Struct({ name: Schema.optionalKey(Schema.String) })
  .annotate({ description: 'Input type for updating a project' })
  .annotate({ identifier: 'projectPATCHInput' })

export type ProjectPATCHInput = Schema.Schema.Type<typeof ProjectPATCHInputSchema>

export const EnvironmentPOSTInputSchema = Schema.Struct({
  name: Schema.String,
  projectId: Schema.String,
  protectedStatus: Schema.optionalKey(ProtectedStatusSchema),
  networkIsolationEnabled: Schema.optionalKey(NetworkIsolationEnabledSchema),
  ipAllowList: Schema.optionalKey(Schema.Array(CidrBlockAndDescriptionSchema)),
}).annotate({ identifier: 'environmentPOSTInput' })

export type EnvironmentPOSTInput = Schema.Schema.Type<typeof EnvironmentPOSTInputSchema>

export const EnvironmentResourcesPOSTInputSchema = Schema.Struct({
  resourceIds: Schema.Array(
    Schema.String.annotate({
      description: 'The ID of an env group, a service, a Postgres database, or a Redis instance',
    }),
  ),
}).annotate({ identifier: 'environmentResourcesPOSTInput' })

export type EnvironmentResourcesPOSTInput = Schema.Schema.Type<
  typeof EnvironmentResourcesPOSTInputSchema
>

export const EnvironmentPATCHInputSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  networkIsolationEnabled: Schema.optionalKey(NetworkIsolationEnabledSchema),
  protectedStatus: Schema.optionalKey(ProtectedStatusSchema),
  ipAllowList: Schema.optionalKey(Schema.Array(CidrBlockAndDescriptionSchema)),
}).annotate({ identifier: 'environmentPATCHInput' })

export type EnvironmentPATCHInput = Schema.Schema.Type<typeof EnvironmentPATCHInputSchema>

export const EnvironmentSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  projectId: Schema.String,
  databasesIds: Schema.Array(Schema.String),
  ipAllowList: Schema.optionalKey(Schema.Array(CidrBlockAndDescriptionSchema)),
  redisIds: Schema.Array(Schema.String),
  serviceIds: Schema.Array(Schema.String),
  envGroupIds: Schema.Array(Schema.String),
  protectedStatus: ProtectedStatusSchema,
  networkIsolationEnabled: NetworkIsolationEnabledSchema,
}).annotate({ identifier: 'environment' })

export type Environment = Schema.Schema.Type<typeof EnvironmentSchema>

export const EnvironmentWithCursorSchema = Schema.Struct({
  environment: EnvironmentSchema,
  cursor: CursorSchema,
})
  .annotate({ description: 'An environment with a cursor' })
  .annotate({ identifier: 'environmentWithCursor' })

export type EnvironmentWithCursor = Schema.Schema.Type<typeof EnvironmentWithCursorSchema>

export const EnvGroupPOSTInputSchema = Schema.Struct({
  name: Schema.String,
  ownerId: Schema.String,
  envVars: Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
  secretFiles: Schema.optionalKey(
    Schema.Array(
      Schema.suspend(
        () => Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
      ),
    ),
  ),
  serviceIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'List of serviceIds to link the envGroup to' }),
    ),
  ),
  environmentId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'envGroupPOSTInput' })

export type EnvGroupPOSTInput = Schema.Schema.Type<typeof EnvGroupPOSTInputSchema>

export const EnvGroupPATCHInputSchema = Schema.Struct({ name: Schema.String }).annotate({
  identifier: 'envGroupPATCHInput',
})

export type EnvGroupPATCHInput = Schema.Schema.Type<typeof EnvGroupPATCHInputSchema>

export const EnvGroupLinkSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  type: ServiceTypeShortSchema,
}).annotate({ identifier: 'envGroupLink' })

export type EnvGroupLink = Schema.Schema.Type<typeof EnvGroupLinkSchema>

export const EnvGroupMetaSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  ownerId: Schema.String,
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  serviceLinks: Schema.Array(EnvGroupLinkSchema).annotate({
    description: 'List of serviceIds linked to the envGroup',
  }),
  environmentId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'envGroupMeta' })

export type EnvGroupMeta = Schema.Schema.Type<typeof EnvGroupMetaSchema>

export const SecretFileSchema = Schema.Struct({
  name: Schema.String,
  content: Schema.String,
}).annotate({ identifier: 'secretFile' })

export type SecretFile = Schema.Schema.Type<typeof SecretFileSchema>

export const EnvGroupSchema = (() => {
  const M0 = EnvGroupMetaSchema
  const M1 = Schema.Struct({
    envVars: Schema.optionalKey(
      Schema.Array(EnvVarSchema).annotate({
        description:
          "Omitted if the caller doesn't have the permission to read the environment group's secret values.",
      }),
    ),
    secretFiles: Schema.optionalKey(
      Schema.Array(SecretFileSchema).annotate({
        description:
          "Omitted if the caller doesn't have the permission to read the environment group's secret values.",
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'envGroup' })

export type EnvGroup = Schema.Schema.Type<typeof EnvGroupSchema>

export const SecretFileWithCursorSchema = Schema.Struct({
  secretFile: SecretFileSchema,
  cursor: CursorSchema,
}).annotate({ identifier: 'secretFileWithCursor' })

export type SecretFileWithCursor = Schema.Schema.Type<typeof SecretFileWithCursorSchema>

export const ReadReplicaInputSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The display name of the replica instance.' }),
}).annotate({ identifier: 'readReplicaInput' })

export type ReadReplicaInput = Schema.Schema.Type<typeof ReadReplicaInputSchema>

export const ReadReplicasInputSchema = Schema.Array(ReadReplicaInputSchema).annotate({
  identifier: 'readReplicasInput',
})

export type ReadReplicasInput = Schema.Schema.Type<typeof ReadReplicasInputSchema>

export const PostgresVersionSchema = Schema.Literals([
  '11',
  '12',
  '13',
  '14',
  '15',
  '16',
  '17',
  '18',
])
  .annotate({ description: 'The PostgreSQL version' })
  .annotate({ identifier: 'postgresVersion' })

export type PostgresVersion = Schema.Schema.Type<typeof PostgresVersionSchema>

export const PostgresPOSTInputSchema = Schema.Struct({
  databaseName: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('randomly generated')),
  ),
  databaseUser: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('randomly generated')),
  ),
  datadogAPIKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Datadog API key for the Datadog agent to monitor the new database.',
    }),
  ),
  datadogSite: Schema.optionalKey(
    Schema.String.annotate({
      description: "Datadog region to use for monitoring the new database. Defaults to 'US1'.",
      jsonSchemaExamples: ['US1'],
    }),
  ),
  name: Schema.String.annotate({
    description: 'The name of the database as it will appear in the Render Dashboard',
  }),
  enableHighAvailability: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  environmentId: Schema.optionalKey(Schema.String),
  ownerId: Schema.String.annotate({
    description: 'The ID of the workspace to create the database for',
  }),
  plan: Schema.Literals([
    'free',
    'starter',
    'standard',
    'pro',
    'pro_plus',
    'custom',
    'basic_256mb',
    'basic_1gb',
    'basic_4gb',
    'pro_4gb',
    'pro_8gb',
    'pro_16gb',
    'pro_32gb',
    'pro_64gb',
    'pro_128gb',
    'pro_192gb',
    'pro_256gb',
    'pro_384gb',
    'pro_512gb',
    'accelerated_16gb',
    'accelerated_32gb',
    'accelerated_64gb',
    'accelerated_128gb',
    'accelerated_256gb',
    'accelerated_384gb',
    'accelerated_512gb',
    'accelerated_768gb',
    'accelerated_1024gb',
    '0.1c-256mb',
    '0.5c-1g',
    '1c-2g',
    '1c-4g',
    '2c-4g',
    '2c-8g',
    '2c-16g',
    '4c-16g',
    '4c-32g',
    '8c-32g',
    '8c-64g',
    '16c-64g',
    '16c-128g',
    '32c-128g',
    '32c-256g',
    '48c-192g',
    '48c-384g',
    '64c-256g',
    '64c-512g',
    '96c-384g',
    '96c-768g',
    '128c-512g',
    '128c-1024g',
  ]),
  diskSizeGB: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of gigabytes of disk space to allocate for the database',
    }),
  ),
  enableDiskAutoscaling: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  connectionPool: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))).annotate({
    description: "What connection pool to use (if any) out of 'pgbouncer' and 'none'",
  }),
  region: Schema.optionalKey(RegionSchema),
  ipAllowList: Schema.optionalKey(Schema.Array(CidrBlockAndDescriptionSchema)),
  readReplicas: Schema.optionalKey(ReadReplicasInputSchema),
  version: PostgresVersionSchema,
})
  .annotate({ description: 'Input for creating a database' })
  .annotate({ identifier: 'postgresPOSTInput' })

export type PostgresPOSTInput = Schema.Schema.Type<typeof PostgresPOSTInputSchema>

export const PostgresPATCHInputSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  plan: Schema.optionalKey(Schema.Unknown),
  diskSizeGB: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of gigabytes of disk space to allocate for the database',
    }),
  ),
  enableDiskAutoscaling: Schema.optionalKey(Schema.Boolean),
  connectionPool: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))).annotate({
    description: "What connection pool to use (if any) out of 'pgbouncer' and 'none'",
  }),
  enableHighAvailability: Schema.optionalKey(Schema.Boolean),
  datadogAPIKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Datadog API key for the Datadog agent to monitor the database. Pass empty string to remove. Restarts Postgres on change.',
    }),
  ),
  datadogSite: Schema.optionalKey(
    Schema.String.annotate({
      description: "Datadog region to use for monitoring the new database. Defaults to 'US1'.",
      jsonSchemaExamples: ['US1'],
    }),
  ),
  ipAllowList: Schema.optionalKey(Schema.Array(CidrBlockAndDescriptionSchema)),
  readReplicas: Schema.optionalKey(ReadReplicasInputSchema),
}).annotate({ identifier: 'postgresPATCHInput' })

export type PostgresPATCHInput = Schema.Schema.Type<typeof PostgresPATCHInputSchema>

export const ReadReplicaSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The replica instance identifier.' }),
  name: Schema.String.annotate({ description: 'The display name of the replica instance.' }),
}).annotate({ identifier: 'readReplica' })

export type ReadReplica = Schema.Schema.Type<typeof ReadReplicaSchema>

export const ReadReplicasSchema = Schema.Array(ReadReplicaSchema).annotate({
  identifier: 'readReplicas',
})

export type ReadReplicas = Schema.Schema.Type<typeof ReadReplicasSchema>

export const PostgresConnectionInfoSchema = Schema.Struct({
  password: Schema.String,
  internalConnectionString: Schema.String,
  externalConnectionString: Schema.String,
  internalConnectionPoolString: Schema.optionalKey(Schema.String),
  externalConnectionPoolString: Schema.optionalKey(Schema.String),
  psqlCommand: Schema.String,
}).annotate({ identifier: 'postgresConnectionInfo' })

export type PostgresConnectionInfo = Schema.Schema.Type<typeof PostgresConnectionInfoSchema>

export const DatabaseRoleSchema = Schema.Literals(['primary', 'replica']).annotate({
  identifier: 'databaseRole',
})

export type DatabaseRole = Schema.Schema.Type<typeof DatabaseRoleSchema>

export const PostgresSchema = Schema.Struct({
  id: Schema.String,
  ipAllowList: Schema.Array(CidrBlockAndDescriptionSchema),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  expiresAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time at which the database will be expire. Applies to free tier databases only.',
    }),
  ),
  databaseName: Schema.String,
  databaseUser: Schema.String,
  environmentId: Schema.optionalKey(Schema.String),
  highAvailabilityEnabled: Schema.Boolean,
  name: Schema.String,
  owner: OwnerSchema,
  plan: Schema.Unknown,
  diskSizeGB: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  primaryPostgresID: Schema.optionalKey(Schema.String),
  region: RegionSchema,
  readReplicas: ReadReplicasSchema,
  role: DatabaseRoleSchema,
  status: DatabaseStatusSchema,
  version: PostgresVersionSchema,
  suspended: Schema.Literals(['suspended', 'not_suspended']),
  suspenders: Schema.Array(SuspenderTypeSchema),
  dashboardUrl: Schema.String.annotate({
    description: 'The URL to view the Postgres instance in the Render Dashboard',
  }),
  diskAutoscalingEnabled: Schema.Boolean,
  connectionPool: Schema.String.annotate({
    description: "What connection pool to use (if any) out of 'pgbouncer' and 'none'",
  }),
}).annotate({ identifier: 'postgres' })

export type Postgres = Schema.Schema.Type<typeof PostgresSchema>

export const PostgresWithCursorSchema = Schema.Struct({
  postgres: PostgresSchema,
  cursor: CursorSchema,
}).annotate({ identifier: 'postgresWithCursor' })

export type PostgresWithCursor = Schema.Schema.Type<typeof PostgresWithCursorSchema>

export const PostgresDetailSchema = Schema.Struct({
  id: Schema.String,
  ipAllowList: Schema.Array(CidrBlockAndDescriptionSchema),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  expiresAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time at which the database will be expire. Applies to free tier databases only.',
    }),
  ),
  dashboardUrl: Schema.String.annotate({
    description: 'The URL to view the Postgres instance in the Render Dashboard',
  }),
  databaseName: Schema.String,
  databaseUser: Schema.String,
  environmentId: Schema.optionalKey(Schema.String),
  highAvailabilityEnabled: Schema.Boolean,
  maintenance: Schema.optionalKey(Schema.Unknown),
  name: Schema.String,
  owner: OwnerSchema,
  plan: Schema.Unknown,
  diskSizeGB: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  primaryPostgresID: Schema.optionalKey(Schema.String),
  region: RegionSchema,
  readReplicas: ReadReplicasSchema,
  role: DatabaseRoleSchema,
  status: DatabaseStatusSchema,
  version: PostgresVersionSchema,
  suspended: Schema.Literals(['suspended', 'not_suspended']),
  suspenders: Schema.Array(SuspenderTypeSchema),
  diskAutoscalingEnabled: Schema.Boolean,
  connectionPool: Schema.String.annotate({
    description: "What connection pool to use (if any) out of 'pgbouncer' and 'none'",
  }),
}).annotate({ identifier: 'postgresDetail' })

export type PostgresDetail = Schema.Schema.Type<typeof PostgresDetailSchema>

export const CronJobRunSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the run' }),
  status: Schema.Literals(['pending', 'successful', 'unsuccessful', 'canceled']),
  startedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2021-07-15T07:20:05.777035-07:00'] }),
  ),
  finishedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2021-07-15T07:20:05.777035-07:00'] }),
  ),
  triggeredBy: Schema.optionalKey(
    Schema.String.annotate({ description: 'user who triggered the cron job run' }),
  ),
  canceledBy: Schema.optionalKey(
    Schema.String.annotate({ description: 'user who canceled the cron job run' }),
  ),
})
  .annotate({ description: 'A run of a cron job' })
  .annotate({ identifier: 'cronJobRun' })

export type CronJobRun = Schema.Schema.Type<typeof CronJobRunSchema>

export const SandboxWithCursorSchema = Schema.Struct({
  sandbox: Schema.suspend(() => Paths1sandboxesPostResponses201ContentApplication1jsonSchemaAllOf0),
  cursor: CursorSchema,
})
  .annotate({ description: 'A sandbox with a cursor for fetching the next page of results.' })
  .annotate({ identifier: 'sandboxWithCursor' })

export type SandboxWithCursor = Schema.Schema.Type<typeof SandboxWithCursorSchema>

export const ExecutionWithCursorSchema = Schema.Struct({
  execution: Paths1sandboxes1SandboxId1execs1ExecIdGetResponses200ContentApplication1jsonSchema,
  cursor: CursorSchema,
})
  .annotate({
    description: 'A sandbox execution with a cursor for fetching the next page of results.',
  })
  .annotate({ identifier: 'executionWithCursor' })

export type ExecutionWithCursor = Schema.Schema.Type<typeof ExecutionWithCursorSchema>

export const SandboxSnapshotWithCursorSchema = Schema.Struct({
  snapshot: Paths1sandboxes1SandboxId1snapshotsPostResponses202ContentApplication1jsonSchema,
  cursor: CursorSchema,
})
  .annotate({
    description: 'A sandbox snapshot with a cursor for fetching the next page of results.',
  })
  .annotate({ identifier: 'sandboxSnapshotWithCursor' })

export type SandboxSnapshotWithCursor = Schema.Schema.Type<typeof SandboxSnapshotWithCursorSchema>

export const SandboxBuildWithCursorSchema = Schema.Struct({
  build: Paths1sandboxGroups1SandboxGroupId1buildsPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
})
  .annotate({ description: 'A sandbox build with a cursor for fetching the next page of results.' })
  .annotate({ identifier: 'sandboxBuildWithCursor' })

export type SandboxBuildWithCursor = Schema.Schema.Type<typeof SandboxBuildWithCursorSchema>

export const SandboxGroupWithCursorSchema = Schema.Struct({
  sandboxGroup: Paths1sandboxGroupsPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
})
  .annotate({ description: 'A sandbox group with a cursor for fetching the next page of results.' })
  .annotate({ identifier: 'sandboxGroupWithCursor' })

export type SandboxGroupWithCursor = Schema.Schema.Type<typeof SandboxGroupWithCursorSchema>

export const BlueprintWithCursorSchema = Schema.Struct({
  blueprint: Paths1blueprints1BlueprintIdPatchResponses200ContentApplication1jsonSchema,
  cursor: CursorSchema,
})
  .annotate({ description: 'A Blueprint with a cursor' })
  .annotate({ identifier: 'blueprintWithCursor' })

export type BlueprintWithCursor = Schema.Schema.Type<typeof BlueprintWithCursorSchema>

export const SyncWithCursorSchema = Schema.Struct({
  sync: Schema.Struct({
    id: Schema.String.check(Schema.isPattern(/^exe-[0-9a-z]{20}$/)).annotate({
      jsonSchemaExamples: ['exe-cph1rs3idesc73a2b2mg'],
    }),
    commit: Schema.Struct({ id: Schema.String }),
    startedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    completedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    state: Schema.Literals(['created', 'pending', 'running', 'error', 'success']),
  }),
  cursor: CursorSchema,
})
  .annotate({ description: 'A Blueprint sync with a cursor' })
  .annotate({ identifier: 'syncWithCursor' })

export type SyncWithCursor = Schema.Schema.Type<typeof SyncWithCursorSchema>

export const ServiceEventWithCursorSchema = Schema.Struct({
  event: Schema.Struct({
    id: Paths1events1EventIdParameters0Schema,
    timestamp: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    serviceId: Schema.String,
    type: EventTypeParamSchemaAnyOf0ParamsSchema,
    details: Schema.suspend(
      () => Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0,
    ),
  }),
  cursor: CursorSchema,
})
  .annotate({ description: 'A service event with a cursor' })
  .annotate({ identifier: 'serviceEventWithCursor' })

export type ServiceEventWithCursor = Schema.Schema.Type<typeof ServiceEventWithCursorSchema>

export const JobWithCursorSchema = Schema.Struct({
  job: Paths1services1ServiceId1jobsPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
}).annotate({ identifier: 'jobWithCursor' })

export type JobWithCursor = Schema.Schema.Type<typeof JobWithCursorSchema>

export const UserSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The authenticated user's ID." }),
  email: Schema.String,
  name: Schema.String,
}).annotate({ identifier: 'user' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const WebhookWithCursorSchema = Schema.Struct({
  webhook: Paths1webhooksPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
}).annotate({ identifier: 'webhookWithCursor' })

export type WebhookWithCursor = Schema.Schema.Type<typeof WebhookWithCursorSchema>

export const WebhookEventWithCursorSchema = Schema.Struct({
  webhookEvent: Schema.Struct({
    id: Schema.String.annotate({ description: 'the id of the webhook event' }),
    eventId: Schema.String.annotate({
      description: 'the id of the event that triggered the webhook',
    }),
    eventType: Schema.suspend(
      () => Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesType,
    ),
    sentAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    statusCode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    responseBody: Schema.optionalKey(Schema.String),
    error: Schema.optionalKey(
      Schema.String.annotate({
        description: 'error is populated when an error occurs without a response such as a timeout',
      }),
    ),
  }),
  cursor: CursorSchema,
}).annotate({ identifier: 'webhookEventWithCursor' })

export type WebhookEventWithCursor = Schema.Schema.Type<typeof WebhookEventWithCursorSchema>

export const ServiceInstanceSchema = Schema.Struct({
  id: Schema.String,
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ identifier: 'serviceInstance' })

export type ServiceInstance = Schema.Schema.Type<typeof ServiceInstanceSchema>

export const OutboundIpsSchema = Schema.Struct({
  type: Schema.Literals(['shared', 'dedicated']).annotate({
    description:
      '`dedicated` if a dedicated IP set applies to the resource, `shared` if its traffic originates from the shared Render IPs for its region.\n',
  }),
  dedicatedIpId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The dedicated IP set the traffic originates from. Only present when `type` is `dedicated`.',
      jsonSchemaExamples: ['egs-abc123'],
    }),
  ),
  ips: Schema.Array(Schema.String).annotate({
    description: "The IP addresses the resource's outbound traffic originates from.",
  }),
}).annotate({ identifier: 'outboundIps' })

export type OutboundIps = Schema.Schema.Type<typeof OutboundIpsSchema>

export const TaskRunWithCursorSchema = Schema.Struct({
  taskRun: Paths1taskRunsPostResponses202ContentApplication1jsonSchema,
  cursor: CursorSchema,
}).annotate({ identifier: 'taskRunWithCursor' })

export type TaskRunWithCursor = Schema.Schema.Type<typeof TaskRunWithCursorSchema>

export const FlowWithCursorSchema = Schema.Struct({
  flow: Paths1flows1FlowIdGetResponses200ContentApplication1jsonSchema,
  cursor: CursorSchema,
}).annotate({ identifier: 'flowWithCursor' })

export type FlowWithCursor = Schema.Schema.Type<typeof FlowWithCursorSchema>

export const FlowRunWithCursorSchema = Schema.Struct({
  flowRun: Paths1flowRunsPostResponses202ContentApplication1jsonSchema,
  cursor: CursorSchema,
}).annotate({ identifier: 'flowRunWithCursor' })

export type FlowRunWithCursor = Schema.Schema.Type<typeof FlowRunWithCursorSchema>

export const CursorParamParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const CustomDomainIdOrNameParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const DeployIdParamParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const LimitParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
      .annotate({ description: 'Defaults to 20' }),
  ),
)
export const AuditLogLimitParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
      .annotate({ description: 'Defaults to 20' }),
  ),
)
export const OwnerIdPathParamParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const RegionPathParamParamsSchema = resolver(Schema.toStandardSchemaV1(RegionSchema))
export const UserIdPathParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^usr-[0-9a-v]{20}$/)).annotate({
      jsonSchemaExamples: ['usr-5k6m7n8p9q0r1s2t3u4v'],
    }),
  ),
)
export const OwnerIdParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
    ),
  ),
)
export const WorkflowIdParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
    ),
  ),
)
export const WorkflowVersionIdParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
    ),
  ),
)
export const ResourceIdParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const ServiceIdParamParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const CronJobIdParamParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ServiceIdsParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const StartTimeParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2021-06-17T08:15:30Z'] }),
  ),
)
export const EndTimeParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2021-06-17T08:30:30Z'] }),
  ),
)
export const NameParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
    ),
  ),
)
export const ServiceTypeParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(ServiceTypeSchema)),
        ),
      ),
    ),
  ),
)
export const EnvParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(ServiceRuntimeSchema)),
        ),
      ),
    ),
  ),
)
export const RuntimeParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(ServiceRuntimeSchema)),
        ),
      ),
    ),
  ),
)
export const RegionParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(RegionSchema)),
        ),
      ),
    ),
  ),
)
export const SuspendedParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['suspended', 'not_suspended']))),
        ),
      ),
    ),
  ),
)
export const CreatedBeforeParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const CreatedAfterParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const UpdatedBeforeParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const UpdatedAfterParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const ProjectIdParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
    ),
  ),
)
export const EnvironmentIdParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
    ),
  ),
)
export const IncludePreviewsParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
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
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
  ),
)
export const IncludeReplicasParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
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
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
  ),
)
export const EnvGroupIdParamParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const EnvVarKeyParamParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const SecretFileNameParamParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const EventTypeParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Literals([
        'artifact_fetch_failed',
        'artifact_source_changed',
        'autoscaling_config_changed',
        'autoscaling_ended',
        'autoscaling_started',
        'branch_deleted',
        'build_ended',
        'build_started',
        'commit_ignored',
        'cron_job_run_ended',
        'cron_job_run_started',
        'deploy_ended',
        'deploy_started',
        'disk_created',
        'disk_updated',
        'disk_deleted',
        'disk_snapshot_restored',
        'service_disk_usage_high',
        'service_disk_usage_recovered',
        'image_pull_failed',
        'initial_deploy_hook_ended',
        'initial_deploy_hook_started',
        'instance_count_changed',
        'job_run_ended',
        'maintenance_mode_enabled',
        'maintenance_mode_uri_updated',
        'maintenance_ended',
        'maintenance_started',
        'pipeline_minutes_exhausted',
        'plan_changed',
        'pre_deploy_ended',
        'pre_deploy_started',
        'server_available',
        'server_failed',
        'server_hardware_failure',
        'server_restarted',
        'service_resumed',
        'service_suspended',
        'suspender_added',
        'suspender_removed',
        'zero_downtime_redeploy_ended',
        'zero_downtime_redeploy_started',
        'auto_deploy_disabled',
        'auto_deploy_enabled',
      ]),
    ]),
  ),
)

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const _400BadRequestResponse = {
  description: 'The request could not be understood by the server.',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const _400MetricsBadRequestResponse = {
  description:
    "The request could not be understood by the server. The error body's\noptional `code` field identifies specific failures that clients can\nhandle machine-readably.\n\nError codes:\n- `too_many_resources`: the project or environment named by the\n  `project` or `environment` filter contains more resources than a\n  single query supports (maximum 50)\n- `multiple_regions`: the queried resources span more than one region\n",
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const _400TaskRunMetricsBadRequestResponse = {
  description:
    "The request could not be understood by the server. The error body's\noptional `code` field identifies specific failures that clients can\nhandle machine-readably.\n\nError codes:\n- `multiple_regions`: the queried resources span more than one region\n",
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const _401UnauthorizedResponse = {
  description: 'Authorization information is missing or invalid.',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const _402PaymentRequiredResponse = {
  description: 'You must enter payment information to perform this request.',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const _403ForbiddenResponse = {
  description:
    "You do not have permissions for the requested resource. If a scoped API token does not satisfy the endpoint's minimum scope requirements, the response has code insufficient_token_scope and its message lists all minimum required scopes. Broader scopes that include their permissions also satisfy the requirements. Passing this check does not guarantee access to the requested resource or to conditional operations.",
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const _404NotFoundResponse = {
  description: 'Unable to find the requested resource.',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const _406NotAcceptableResponse = {
  description: 'Unable to generate preferred media types as specified by Accept request header.',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const _409ConflictResponse = {
  description: 'The current state of the resource conflicts with this request.',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const _410GoneResponse = {
  description: 'The requested resource is no longer available.',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const _413RequestEntityTooLargeResponse = {
  description: 'The request body exceeded the maximum allowed size.',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const _429RateLimitResponse = {
  description:
    'Rate limit has been surpassed.\n\nRate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and `RateLimit-Reset` on successful responses so clients can track their remaining quota.\n',
  headers: {
    'Retry-After': {
      description: 'Seconds to wait before retrying the request.',
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [30] }),
        ),
      ),
    },
    'RateLimit-Limit': {
      description: 'Maximum number of requests allowed in the current window.',
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [100] }),
        ),
      ),
    },
    'RateLimit-Remaining': {
      description:
        'Number of requests remaining in the current window. `0` when the request rate limit is exceeded; may be nonzero for capacity limits or temporary conflicts.',
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
        ),
      ),
    },
    'RateLimit-Reset': {
      description: 'Seconds until the current rate limit window resets.',
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [30] }),
        ),
      ),
    },
  },
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
      example: { message: 'rate limit exceeded' },
    },
  },
}
export const _500InternalServerErrorResponse = {
  description: 'An unexpected server error has occurred.',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const _503ServiceUnavailableResponse = {
  description: 'Server currently unavailable.',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const _400SandboxGroupBadRequestResponse = {
  description:
    'The request is invalid.\n\n- `invalid_sandbox_group_id`: The group ID is malformed.\n',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const _400SandboxBuildBadRequestResponse = {
  description:
    'The request is invalid.\n\n- `invalid_sandbox_group_id`: The group ID is malformed.\n- The build ID is malformed.\n',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const _400SandboxSnapshotBadRequestResponse = {
  description:
    'The request is invalid.\n\n- `invalid_sandbox_group_id`: The group ID is malformed.\n- `invalid_snapshot_id`: The snapshot ID is malformed.\n',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const _404SandboxBuildNotFoundResponse = {
  description:
    'The requested resource was not found.\n\n- `build_not_found`: The build does not exist or belongs to another sandbox group.\n',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const _409SandboxGroupSuspendedResponse = {
  description:
    'The current state of the resource conflicts with this request.\n\n- `sandbox_group_suspended`: The group is suspended.\n',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const _409SandboxConnectConflictResponse = {
  description:
    'The current state of the resource conflicts with this request.\n\n- `sandbox_not_running`: The sandbox is terminated or errored.\n- `sandbox_group_suspended`: The sandbox group is suspended.\n',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const _429SandboxCredentialRateLimitOrConflictResponse = {
  description:
    'Rate limit has been surpassed.\n\nRate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and `RateLimit-Reset` on successful responses so clients can track their remaining quota.\n\nTemporary conflicts while applying credential changes can also cause this response.\n',
  headers: {
    'Retry-After': {
      description: 'Seconds to wait before retrying the request.',
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [30] }),
        ),
      ),
    },
    'RateLimit-Limit': {
      description: 'Maximum number of requests allowed in the current window.',
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [100] }),
        ),
      ),
    },
    'RateLimit-Remaining': {
      description:
        'Number of requests remaining in the current window. `0` when the request rate limit is exceeded; may be nonzero for capacity limits or temporary conflicts.',
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
        ),
      ),
    },
    'RateLimit-Reset': {
      description: 'Seconds until the current rate limit window resets.',
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [30] }),
        ),
      ),
    },
  },
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
      example: { message: 'rate limit exceeded' },
    },
  },
}
export const Logs200ResponseResponse = {
  description: 'A collection of logs with pagination metadata',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            hasMore: Schema.Boolean.annotate({
              description: 'True if there are more logs to fetch',
            }),
            nextStartTime: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The start time to use in the next query to fetch the next set of logs',
              jsonSchemaExamples: ['2021-07-15T07:20:05.777035-07:00'],
            }),
            nextEndTime: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The end time to use in the next query to fetch the next set of logs',
              jsonSchemaExamples: ['2021-07-15T07:20:05.777035-07:00'],
            }),
            logs: Schema.Array(Paths1logs1subscribeGetResponses101ContentApplication1jsonSchema),
          }).annotate({ description: 'A run of a cron job' }),
        ),
      ),
    },
  },
}
export const LogsValues200ResponseResponse = {
  description: 'An array of possible values for a log label',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
    },
  },
}
