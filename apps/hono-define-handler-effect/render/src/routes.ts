import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const CursorSchema = Schema.String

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
})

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
})

export type AuditLog = Schema.Schema.Type<typeof AuditLogSchema>

export const AuditLogWithCursorSchema = Schema.Struct({
  cursor: CursorSchema,
  auditLog: AuditLogSchema,
})

export type AuditLogWithCursor = Schema.Schema.Type<typeof AuditLogWithCursorSchema>

export const AutoDeploySchema = Schema.Literals(['yes', 'no'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('yes')))
  .annotate({
    description:
      "Deprecated: use `autoDeployTrigger` instead. You can't set both `autoDeploy` and `autoDeployTrigger` in the same request.\n\n- `yes` is equivalent to `autoDeployTrigger: commit`.\n- `no` is equivalent to `autoDeployTrigger: off`.\n",
    jsonSchemaDeprecated: true,
  })

export type AutoDeploy = Schema.Schema.Type<typeof AutoDeploySchema>

export const BuildFilterSchema = Schema.Struct({
  paths: Schema.Array(Schema.String),
  ignoredPaths: Schema.Array(Schema.String),
})

export type BuildFilter = Schema.Schema.Type<typeof BuildFilterSchema>

export const NotifySettingSchema = Schema.Literals(['default', 'notify', 'ignore'])

export type NotifySetting = Schema.Schema.Type<typeof NotifySettingSchema>

export const RegistryCredentialSummarySchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
})

export type RegistryCredentialSummary = Schema.Schema.Type<typeof RegistryCredentialSummarySchema>

export const SuspenderTypeSchema = Schema.Literals([
  'admin',
  'billing',
  'user',
  'parent_service',
  'stuck_crashlooping',
  'hipaa_enablement',
  'unknown',
])

export type SuspenderType = Schema.Schema.Type<typeof SuspenderTypeSchema>

export const ServiceTypeSchema = Schema.Literals([
  'static_site',
  'web_service',
  'private_service',
  'background_worker',
  'cron_job',
])

export type ServiceType = Schema.Schema.Type<typeof ServiceTypeSchema>

export const CidrBlockAndDescriptionSchema = Schema.Struct({
  cidrBlock: Schema.String,
  description: Schema.String.annotate({
    description: 'User-provided description of the CIDR block',
  }),
})

export type CidrBlockAndDescription = Schema.Schema.Type<typeof CidrBlockAndDescriptionSchema>

export const ResourceSchema = Schema.Struct({ id: Schema.String, name: Schema.String })

export type Resource = Schema.Schema.Type<typeof ResourceSchema>

export const PullRequestPreviewsEnabledSchema = Schema.Literals(['yes', 'no'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('no')))
  .annotate({
    description: 'This field has been deprecated. previews.generation should be used in its place.',
    jsonSchemaDeprecated: true,
  })

export type PullRequestPreviewsEnabled = Schema.Schema.Type<typeof PullRequestPreviewsEnabledSchema>

export const PreviewsSchema = Schema.Struct({
  generation: Schema.Literals(['off', 'manual', 'automatic'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('off')))
    .annotate({ description: 'Defaults to "off"' }),
})

export type Previews = Schema.Schema.Type<typeof PreviewsSchema>

export const BuildPlanSchema = Schema.Literals(['starter', 'performance']).pipe(
  Schema.withDecodingDefault(Effect.succeed('starter')),
)

export type BuildPlan = Schema.Schema.Type<typeof BuildPlanSchema>

export const RenderSubdomainPolicySchema = Schema.Literals(['enabled', 'disabled']).annotate({
  description: 'Controls whether render.com subdomains are available for the service',
})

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
})

export type StaticSiteDetails = Schema.Schema.Type<typeof StaticSiteDetailsSchema>

export const CacheSchema = Schema.Struct({
  profile: Schema.Literals(['no-cache', 'origin-controlled', 'origin-controlled-all']).pipe(
    Schema.withDecodingDefault(Effect.succeed('no-cache')),
  ),
})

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
]).annotate({
  description: 'This field has been deprecated, runtime should be used in its place.',
  jsonSchemaDeprecated: true,
})

export type ServiceEnv = Schema.Schema.Type<typeof ServiceEnvSchema>

export const RegistryCredentialRegistrySchema = Schema.Literals([
  'GITHUB',
  'GITLAB',
  'DOCKER',
  'GOOGLE_ARTIFACT',
  'AWS_ECR',
]).annotate({ description: 'The registry to use this credential with' })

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
})

export type RegistryCredential = Schema.Schema.Type<typeof RegistryCredentialSchema>

export const DockerDetailsSchema = Schema.Struct({
  dockerCommand: Schema.String,
  dockerContext: Schema.String,
  dockerfilePath: Schema.String,
  preDeployCommand: Schema.optionalKey(Schema.String),
  registryCredential: Schema.optionalKey(RegistryCredentialSchema),
})

export type DockerDetails = Schema.Schema.Type<typeof DockerDetailsSchema>

export const NativeEnvironmentDetailsSchema = Schema.Struct({
  buildCommand: Schema.String,
  startCommand: Schema.String,
  preDeployCommand: Schema.optionalKey(Schema.String),
})

export type NativeEnvironmentDetails = Schema.Schema.Type<typeof NativeEnvironmentDetailsSchema>

export const EnvSpecificDetailsSchema = Schema.Union([
  DockerDetailsSchema,
  NativeEnvironmentDetailsSchema,
])

export type EnvSpecificDetails = Schema.Schema.Type<typeof EnvSpecificDetailsSchema>

export const MaintenanceModeSchema = Schema.Struct({
  enabled: Schema.Boolean,
  uri: Schema.String.annotate({
    description:
      'The page to be served when [maintenance mode](https://render.com/docs/maintenance-mode) is enabled. When empty, the default maintenance mode page is served.',
  }),
})

export type MaintenanceMode = Schema.Schema.Type<typeof MaintenanceModeSchema>

export const ServerPortSchema = Schema.Struct({
  port: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10000] }),
  protocol: Schema.Literals(['TCP', 'UDP']),
})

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
]).annotate({
  description:
    "The compute plan to use. Legacy variants (`*_legacy`) identify grandfathered plans no longer offered for new services. Note that base services on any paid compute plan can't create preview instances with the `free` plan.",
  jsonSchemaExamples: ['starter'],
})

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
]).annotate({ description: 'Runtime' })

export type ServiceRuntime = Schema.Schema.Type<typeof ServiceRuntimeSchema>

export const SshAddressSchema = Schema.String.annotate({
  description: 'The SSH address for the service. Only present for services that have SSH enabled.',
})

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
})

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
})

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
})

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
})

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
})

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
])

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
})

export type Deploy = Schema.Schema.Type<typeof DeploySchema>

export const DeployWithCursorSchema = Schema.Struct({
  deploy: Schema.optionalKey(DeploySchema),
  cursor: Schema.optionalKey(CursorSchema),
})

export type DeployWithCursor = Schema.Schema.Type<typeof DeployWithCursorSchema>

export const DeployListSchema = Schema.Array(DeployWithCursorSchema)

export type DeployList = Schema.Schema.Type<typeof DeployListSchema>

export const WorkflowVersionWithCursorSchema = Schema.Struct({
  workflowVersion:
    Paths1workflowversions1WorkflowVersionIdGetResponses200ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type WorkflowVersionWithCursor = Schema.Schema.Type<typeof WorkflowVersionWithCursorSchema>

export const WorkflowWithCursorSchema = Schema.Struct({
  workflow: Paths1workflowsPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type WorkflowWithCursor = Schema.Schema.Type<typeof WorkflowWithCursorSchema>

export const TaskWithCursorSchema = Schema.Struct({
  task: Paths1tasks1TaskIdGetResponses200ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type TaskWithCursor = Schema.Schema.Type<typeof TaskWithCursorSchema>

export const ServiceAndDeploySchema = Schema.Struct({
  service: Schema.optionalKey(ServiceSchema),
  deployId: Schema.optionalKey(Schema.String),
})

export type ServiceAndDeploy = Schema.Schema.Type<typeof ServiceAndDeploySchema>

export const DedicatedIPStatusSchema = Schema.Literals([
  'UNKNOWN',
  'CREATING',
  'PENDING',
  'RUNNING',
  'FAILED',
  'DELETING',
  'DELETED',
]).annotate({ description: 'Current status of a dedicated IP set.' })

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
})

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
}).annotate({ description: 'Input for creating a dedicated IP set.' })

export type DedicatedIPPOST = Schema.Schema.Type<typeof DedicatedIPPOSTSchema>

export const DedicatedIPPATCHSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  environmentIds: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  description:
    'Input for updating a dedicated IP set. All fields are optional. Omitted fields are left unchanged. Provide `environmentIds: []` to switch from environment-scoped to workspace-scoped.\n',
})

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
})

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
})

export type DockerDetailsPATCH = Schema.Schema.Type<typeof DockerDetailsPATCHSchema>

export const NativeEnvironmentDetailsPATCHSchema = Schema.Struct({
  buildCommand: Schema.optionalKey(Schema.String),
  startCommand: Schema.optionalKey(Schema.String),
})

export type NativeEnvironmentDetailsPATCH = Schema.Schema.Type<
  typeof NativeEnvironmentDetailsPATCHSchema
>

export const EnvSpecificDetailsPATCHSchema = Schema.Union([
  DockerDetailsPATCHSchema,
  NativeEnvironmentDetailsPATCHSchema,
])

export type EnvSpecificDetailsPATCH = Schema.Schema.Type<typeof EnvSpecificDetailsPATCHSchema>

export const DockerDetailsPOSTSchema = Schema.Struct({
  dockerCommand: Schema.optionalKey(Schema.String),
  dockerContext: Schema.optionalKey(Schema.String),
  dockerfilePath: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defaults to "./Dockerfile"' }),
  ),
  registryCredentialId: Schema.optionalKey(Schema.String),
})

export type DockerDetailsPOST = Schema.Schema.Type<typeof DockerDetailsPOSTSchema>

export const NativeEnvironmentDetailsPOSTSchema = Schema.Struct({
  buildCommand: Schema.String,
  startCommand: Schema.String,
}).annotate({ description: 'Fields for native environment (runtime) services' })

export type NativeEnvironmentDetailsPOST = Schema.Schema.Type<
  typeof NativeEnvironmentDetailsPOSTSchema
>

export const EnvSpecificDetailsPOSTSchema = Schema.Union([
  DockerDetailsPOSTSchema,
  NativeEnvironmentDetailsPOSTSchema,
])

export type EnvSpecificDetailsPOST = Schema.Schema.Type<typeof EnvSpecificDetailsPOSTSchema>

export const ServiceDiskSchema = Schema.Struct({
  name: Schema.String,
  mountPath: Schema.String,
  sizeGB: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'Defaults to 1',
    }),
  ),
})

export type ServiceDisk = Schema.Schema.Type<typeof ServiceDiskSchema>

export const DiskWithCursorSchema = Schema.Struct({
  disk: Paths1disksPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type DiskWithCursor = Schema.Schema.Type<typeof DiskWithCursorSchema>

export const InstanceIdSchema = Schema.String.annotate({
  description:
    "When a service with a disk is scaled, the instanceId is used to identify the instance that the disk is attached to. Each instance's disks get their own snapshots, and can be restored separately.",
})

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
})

export type DiskSnapshot = Schema.Schema.Type<typeof DiskSnapshotSchema>

export const SnapshotRestorePOSTSchema = Schema.Struct({
  snapshotKey: Schema.String,
  instanceId: Schema.optionalKey(InstanceIdSchema),
})

export type SnapshotRestorePOST = Schema.Schema.Type<typeof SnapshotRestorePOSTSchema>

export const ServiceWithCursorSchema = Schema.Struct({
  service: ServiceSchema,
  cursor: CursorSchema,
})

export type ServiceWithCursor = Schema.Schema.Type<typeof ServiceWithCursorSchema>

export const ServiceListSchema = Schema.Array(ServiceWithCursorSchema)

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
})

export type HeaderInput = Schema.Schema.Type<typeof HeaderInputSchema>

export const RouteTypeSchema = Schema.Literals(['redirect', 'rewrite'])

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
})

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
})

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
})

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
})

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
})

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
})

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
})

export type ServicePOST = Schema.Schema.Type<typeof ServicePOSTSchema>

export const StaticSiteDetailsPATCHSchema = Schema.Struct({
  buildCommand: Schema.optionalKey(Schema.String),
  publishPath: Schema.optionalKey(Schema.String),
  pullRequestPreviewsEnabled: Schema.optionalKey(PullRequestPreviewsEnabledSchema),
  previews: Schema.optionalKey(PreviewsSchema),
  renderSubdomainPolicy: Schema.optionalKey(RenderSubdomainPolicySchema),
  ipAllowList: Schema.optionalKey(Schema.Array(CidrBlockAndDescriptionSchema)),
})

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
})

export type WebServiceDetailsPATCH = Schema.Schema.Type<typeof WebServiceDetailsPATCHSchema>

export const PrivateServiceDetailsPATCHSchema = Schema.Struct({
  envSpecificDetails: Schema.optionalKey(EnvSpecificDetailsPATCHSchema),
  plan: Schema.optionalKey(PaidPlanSchema),
  preDeployCommand: Schema.optionalKey(Schema.String),
  pullRequestPreviewsEnabled: Schema.optionalKey(PullRequestPreviewsEnabledSchema),
  previews: Schema.optionalKey(PreviewsSchema),
  runtime: Schema.optionalKey(ServiceRuntimeSchema),
  maxShutdownDelaySeconds: Schema.optionalKey(MaxShutdownDelaySecondsSchema),
})

export type PrivateServiceDetailsPATCH = Schema.Schema.Type<typeof PrivateServiceDetailsPATCHSchema>

export const BackgroundWorkerDetailsPATCHSchema = Schema.Struct({
  envSpecificDetails: Schema.optionalKey(EnvSpecificDetailsPATCHSchema),
  plan: Schema.optionalKey(PaidPlanSchema),
  preDeployCommand: Schema.optionalKey(Schema.String),
  pullRequestPreviewsEnabled: Schema.optionalKey(PullRequestPreviewsEnabledSchema),
  previews: Schema.optionalKey(PreviewsSchema),
  runtime: Schema.optionalKey(ServiceRuntimeSchema),
  maxShutdownDelaySeconds: Schema.optionalKey(MaxShutdownDelaySecondsSchema),
})

export type BackgroundWorkerDetailsPATCH = Schema.Schema.Type<
  typeof BackgroundWorkerDetailsPATCHSchema
>

export const CronJobDetailsPATCHSchema = Schema.Struct({
  envSpecificDetails: Schema.optionalKey(EnvSpecificDetailsPATCHSchema),
  plan: Schema.optionalKey(PaidPlanSchema),
  schedule: Schema.optionalKey(Schema.String),
  runtime: Schema.optionalKey(ServiceRuntimeSchema),
})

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
})

export type ServicePATCH = Schema.Schema.Type<typeof ServicePATCHSchema>

export const EnvVarValueSchema = Schema.Struct({ value: Schema.String })

export type EnvVarValue = Schema.Schema.Type<typeof EnvVarValueSchema>

export const EnvVarGenerateValueSchema = Schema.Struct({ generateValue: Schema.Boolean })

export type EnvVarGenerateValue = Schema.Schema.Type<typeof EnvVarGenerateValueSchema>

export const AddUpdateEnvVarInputSchema = Schema.Union([
  EnvVarValueSchema,
  EnvVarGenerateValueSchema,
])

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
})

export type PreviewInput = Schema.Schema.Type<typeof PreviewInputSchema>

export const HeaderSchema = Schema.Struct({
  id: Schema.String,
  path: Schema.String,
  name: Schema.String,
  value: Schema.String,
})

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
})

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
})

export type Owner = Schema.Schema.Type<typeof OwnerSchema>

export const TeamMemberRoleSchema = Schema.Literals([
  'ADMIN',
  'DEVELOPER',
  'WORKSPACE_CONTRIBUTOR',
  'WORKSPACE_BILLING',
  'WORKSPACE_VIEWER',
]).annotate({
  description: "The member's workspace role. Values are always returned in uppercase.",
  jsonSchemaExamples: ['DEVELOPER'],
})

export type TeamMemberRole = Schema.Schema.Type<typeof TeamMemberRoleSchema>

export const TeamMemberSchema = Schema.Struct({
  userId: Schema.String,
  name: Schema.String,
  email: Schema.String,
  status: Schema.Literals(['active', 'inactive']),
  role: TeamMemberRoleSchema,
  mfaEnabled: Schema.Boolean,
})

export type TeamMember = Schema.Schema.Type<typeof TeamMemberSchema>

export const TeamMembersSchema = Schema.Array(TeamMemberSchema)

export type TeamMembers = Schema.Schema.Type<typeof TeamMembersSchema>

export const OwnerWithCursorSchema = Schema.Struct({
  owner: Schema.optionalKey(OwnerSchema),
  cursor: Schema.optionalKey(CursorSchema),
})

export type OwnerWithCursor = Schema.Schema.Type<typeof OwnerWithCursorSchema>

export const RouteSchema = Schema.Struct({
  id: Schema.String,
  type: RouteTypeSchema,
  source: Schema.String,
  destination: Schema.String,
  priority: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Redirect and Rewrite Rules are applied in priority order starting at 0',
  }),
})

export type Route = Schema.Schema.Type<typeof RouteSchema>

export const HeaderWithCursorSchema = Schema.Struct({ header: HeaderSchema, cursor: Schema.String })

export type HeaderWithCursor = Schema.Schema.Type<typeof HeaderWithCursorSchema>

export const RouteWithCursorSchema = Schema.Struct({ route: RouteSchema, cursor: Schema.String })

export type RouteWithCursor = Schema.Schema.Type<typeof RouteWithCursorSchema>

export const RoutePatchSchema = Schema.Struct({
  priority: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Redirect and Rewrite Rules are applied in priority order starting at 0. Moves this route to the specified priority and adjusts other route priorities accordingly.',
  }),
})

export type RoutePatch = Schema.Schema.Type<typeof RoutePatchSchema>

export const RoutePutSchema = Schema.Struct({
  type: RouteTypeSchema,
  source: Schema.String.annotate({ jsonSchemaExamples: ['/:bar/foo'] }),
  destination: Schema.String.annotate({ jsonSchemaExamples: ['/foo/:bar'] }),
})

export type RoutePut = Schema.Schema.Type<typeof RoutePutSchema>

export const ServiceTypeShortSchema = Schema.Literals(['static', 'web', 'pserv', 'worker', 'cron'])

export type ServiceTypeShort = Schema.Schema.Type<typeof ServiceTypeShortSchema>

export const EnvVarSchema = Schema.Struct({ key: Schema.String, value: Schema.String })

export type EnvVar = Schema.Schema.Type<typeof EnvVarSchema>

export const EnvVarWithCursorSchema = Schema.Struct({ envVar: EnvVarSchema, cursor: CursorSchema })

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
})

export type CustomDomain = Schema.Schema.Type<typeof CustomDomainSchema>

export const CustomDomainWithCursorSchema = Schema.Struct({
  customDomain: CustomDomainSchema,
  cursor: CursorSchema,
})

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
})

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
]).annotate({
  description:
    'The machine-readable codes that can appear in the error object\'s "code" field. The field is a plain string so new codes are not breaking changes; this vocabulary exists so generated clients get typed constants. OpenAPI cannot deprecate individual enum values, so deprecation notes live in x-enum-descriptions.',
})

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
])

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
]).annotate({ description: 'The eviction policy for the Key Value instance' })

export type MaxmemoryPolicy = Schema.Schema.Type<typeof MaxmemoryPolicySchema>

export const PersistenceModeSchema = Schema.Literals([
  'journal_snapshot',
  'snapshot',
  'off',
]).annotate({
  description:
    "The persistence mode for the Key Value instance. The default for paid instances is journal_snapshot (both journaling and snapshots). Only turn off persistence if you're using this Key Value instance as a cache and are okay with losing data. Free instances do not have persistence.",
})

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
}).annotate({ description: 'Input type for creating a Key Value instance' })

export type KeyValuePOSTInput = Schema.Schema.Type<typeof KeyValuePOSTInputSchema>

export const KeyValuePATCHInputSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the Key Value instance' }),
  ),
  plan: Schema.optionalKey(KeyValuePlanSchema),
  maxmemoryPolicy: Schema.optionalKey(MaxmemoryPolicySchema),
  persistenceMode: Schema.optionalKey(PersistenceModeSchema),
  ipAllowList: Schema.optionalKey(Schema.Array(CidrBlockAndDescriptionSchema)),
}).annotate({ description: 'Input type for updating a Key Value instance' })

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
])

export type DatabaseStatus = Schema.Schema.Type<typeof DatabaseStatusSchema>

export const KeyValueOptionsSchema = Schema.Struct({
  maxmemoryPolicy: Schema.optionalKey(Schema.String),
  persistenceMode: Schema.optionalKey(PersistenceModeSchema),
}).annotate({ description: 'Options for a Key Value instance' })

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
}).annotate({ description: 'A Key Value instance' })

export type KeyValue = Schema.Schema.Type<typeof KeyValueSchema>

export const KeyValueWithCursorSchema = Schema.Struct({
  keyValue: KeyValueSchema,
  cursor: CursorSchema,
})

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
}).annotate({ description: 'A Key Value instance' })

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
}).annotate({ description: 'A Key Value instance' })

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
])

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
}).annotate({ description: 'Input type for creating a Redis instance' })

export type RedisPOSTInput = Schema.Schema.Type<typeof RedisPOSTInputSchema>

export const RedisPATCHInputSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the Redis instance' }),
  ),
  plan: Schema.optionalKey(RedisPlanSchema),
  maxmemoryPolicy: Schema.optionalKey(MaxmemoryPolicySchema),
  persistenceMode: Schema.optionalKey(PersistenceModeSchema),
  ipAllowList: Schema.optionalKey(Schema.Array(CidrBlockAndDescriptionSchema)),
}).annotate({ description: 'Input type for updating a Redis instance' })

export type RedisPATCHInput = Schema.Schema.Type<typeof RedisPATCHInputSchema>

export const RedisOptionsSchema = Schema.Struct({
  maxmemoryPolicy: Schema.optionalKey(Schema.String),
  persistenceMode: Schema.optionalKey(PersistenceModeSchema),
}).annotate({ description: 'Options for a Redis instance' })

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
}).annotate({ description: 'A Redis instance' })

export type Redis = Schema.Schema.Type<typeof RedisSchema>

export const RedisWithCursorSchema = Schema.Struct({ redis: RedisSchema, cursor: CursorSchema })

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
}).annotate({ description: 'A Redis instance' })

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
}).annotate({ description: 'A Redis instance' })

export type RedisConnectionInfo = Schema.Schema.Type<typeof RedisConnectionInfoSchema>

export const DeployModeSchema = Schema.Literals(['deploy_only', 'build_and_deploy'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('build_and_deploy')))
  .annotate({
    description:
      'Controls deployment behavior when triggering a deploy.\n\n- `deploy_only`: Deploy the last successful build without rebuilding (minimizes downtime)\n- `build_and_deploy`: Build new code and deploy it (default behavior when not specified)\n\n**Note:** `deployMode` cannot be combined with `buildId`. `deploy_only` cannot be combined with\n`commitId`, `imageUrl`, or `clearCache`, as those are build related fields.\n',
  })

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
}).annotate({ description: 'A project is a collection of environments' })

export type Project = Schema.Schema.Type<typeof ProjectSchema>

export const ProjectWithCursorSchema = Schema.Struct({
  project: ProjectSchema,
  cursor: CursorSchema,
})

export type ProjectWithCursor = Schema.Schema.Type<typeof ProjectWithCursorSchema>

export const ProtectedStatusSchema = Schema.Literals(['unprotected', 'protected']).annotate({
  description:
    'Indicates whether an environment is `unprotected` or `protected`. Only admin users can perform destructive actions in `protected` environments.',
})

export type ProtectedStatus = Schema.Schema.Type<typeof ProtectedStatusSchema>

export const NetworkIsolationEnabledSchema = Schema.Boolean.annotate({
  description: 'Indicates whether network connections across environments are allowed.',
})

export type NetworkIsolationEnabled = Schema.Schema.Type<typeof NetworkIsolationEnabledSchema>

export const ProjectPOSTEnvironmentInputSchema = Schema.Struct({
  name: Schema.String,
  protectedStatus: Schema.optionalKey(ProtectedStatusSchema),
  networkIsolationEnabled: Schema.optionalKey(NetworkIsolationEnabledSchema),
  ipAllowList: Schema.optionalKey(Schema.Array(CidrBlockAndDescriptionSchema)),
})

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
})

export type ProjectPOSTInput = Schema.Schema.Type<typeof ProjectPOSTInputSchema>

export const ProjectPATCHInputSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Input type for updating a project' })

export type ProjectPATCHInput = Schema.Schema.Type<typeof ProjectPATCHInputSchema>

export const EnvironmentPOSTInputSchema = Schema.Struct({
  name: Schema.String,
  projectId: Schema.String,
  protectedStatus: Schema.optionalKey(ProtectedStatusSchema),
  networkIsolationEnabled: Schema.optionalKey(NetworkIsolationEnabledSchema),
  ipAllowList: Schema.optionalKey(Schema.Array(CidrBlockAndDescriptionSchema)),
})

export type EnvironmentPOSTInput = Schema.Schema.Type<typeof EnvironmentPOSTInputSchema>

export const EnvironmentResourcesPOSTInputSchema = Schema.Struct({
  resourceIds: Schema.Array(
    Schema.String.annotate({
      description: 'The ID of an env group, a service, a Postgres database, or a Redis instance',
    }),
  ),
})

export type EnvironmentResourcesPOSTInput = Schema.Schema.Type<
  typeof EnvironmentResourcesPOSTInputSchema
>

export const EnvironmentPATCHInputSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  networkIsolationEnabled: Schema.optionalKey(NetworkIsolationEnabledSchema),
  protectedStatus: Schema.optionalKey(ProtectedStatusSchema),
  ipAllowList: Schema.optionalKey(Schema.Array(CidrBlockAndDescriptionSchema)),
})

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
})

export type Environment = Schema.Schema.Type<typeof EnvironmentSchema>

export const EnvironmentWithCursorSchema = Schema.Struct({
  environment: EnvironmentSchema,
  cursor: CursorSchema,
}).annotate({ description: 'An environment with a cursor' })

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
})

export type EnvGroupPOSTInput = Schema.Schema.Type<typeof EnvGroupPOSTInputSchema>

export const EnvGroupPATCHInputSchema = Schema.Struct({ name: Schema.String })

export type EnvGroupPATCHInput = Schema.Schema.Type<typeof EnvGroupPATCHInputSchema>

export const EnvGroupLinkSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  type: ServiceTypeShortSchema,
})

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
})

export type EnvGroupMeta = Schema.Schema.Type<typeof EnvGroupMetaSchema>

export const SecretFileSchema = Schema.Struct({ name: Schema.String, content: Schema.String })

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
})()

export type EnvGroup = Schema.Schema.Type<typeof EnvGroupSchema>

export const SecretFileWithCursorSchema = Schema.Struct({
  secretFile: SecretFileSchema,
  cursor: CursorSchema,
})

export type SecretFileWithCursor = Schema.Schema.Type<typeof SecretFileWithCursorSchema>

export const ReadReplicaInputSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The display name of the replica instance.' }),
})

export type ReadReplicaInput = Schema.Schema.Type<typeof ReadReplicaInputSchema>

export const ReadReplicasInputSchema = Schema.Array(ReadReplicaInputSchema)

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
]).annotate({ description: 'The PostgreSQL version' })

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
}).annotate({ description: 'Input for creating a database' })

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
})

export type PostgresPATCHInput = Schema.Schema.Type<typeof PostgresPATCHInputSchema>

export const ReadReplicaSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The replica instance identifier.' }),
  name: Schema.String.annotate({ description: 'The display name of the replica instance.' }),
})

export type ReadReplica = Schema.Schema.Type<typeof ReadReplicaSchema>

export const ReadReplicasSchema = Schema.Array(ReadReplicaSchema)

export type ReadReplicas = Schema.Schema.Type<typeof ReadReplicasSchema>

export const PostgresConnectionInfoSchema = Schema.Struct({
  password: Schema.String,
  internalConnectionString: Schema.String,
  externalConnectionString: Schema.String,
  internalConnectionPoolString: Schema.optionalKey(Schema.String),
  externalConnectionPoolString: Schema.optionalKey(Schema.String),
  psqlCommand: Schema.String,
})

export type PostgresConnectionInfo = Schema.Schema.Type<typeof PostgresConnectionInfoSchema>

export const DatabaseRoleSchema = Schema.Literals(['primary', 'replica'])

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
})

export type Postgres = Schema.Schema.Type<typeof PostgresSchema>

export const PostgresWithCursorSchema = Schema.Struct({
  postgres: PostgresSchema,
  cursor: CursorSchema,
})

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
})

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
}).annotate({ description: 'A run of a cron job' })

export type CronJobRun = Schema.Schema.Type<typeof CronJobRunSchema>

export const SandboxWithCursorSchema = Schema.Struct({
  sandbox: Schema.suspend(() => Paths1sandboxesPostResponses201ContentApplication1jsonSchemaAllOf0),
  cursor: CursorSchema,
}).annotate({ description: 'A sandbox with a cursor for fetching the next page of results.' })

export type SandboxWithCursor = Schema.Schema.Type<typeof SandboxWithCursorSchema>

export const ExecutionWithCursorSchema = Schema.Struct({
  execution: Paths1sandboxes1SandboxId1execs1ExecIdGetResponses200ContentApplication1jsonSchema,
  cursor: CursorSchema,
}).annotate({
  description: 'A sandbox execution with a cursor for fetching the next page of results.',
})

export type ExecutionWithCursor = Schema.Schema.Type<typeof ExecutionWithCursorSchema>

export const SandboxSnapshotWithCursorSchema = Schema.Struct({
  snapshot: Paths1sandboxes1SandboxId1snapshotsPostResponses202ContentApplication1jsonSchema,
  cursor: CursorSchema,
}).annotate({
  description: 'A sandbox snapshot with a cursor for fetching the next page of results.',
})

export type SandboxSnapshotWithCursor = Schema.Schema.Type<typeof SandboxSnapshotWithCursorSchema>

export const SandboxBuildWithCursorSchema = Schema.Struct({
  build: Paths1sandboxGroups1SandboxGroupId1buildsPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
}).annotate({ description: 'A sandbox build with a cursor for fetching the next page of results.' })

export type SandboxBuildWithCursor = Schema.Schema.Type<typeof SandboxBuildWithCursorSchema>

export const SandboxGroupWithCursorSchema = Schema.Struct({
  sandboxGroup: Paths1sandboxGroupsPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
}).annotate({ description: 'A sandbox group with a cursor for fetching the next page of results.' })

export type SandboxGroupWithCursor = Schema.Schema.Type<typeof SandboxGroupWithCursorSchema>

export const BlueprintWithCursorSchema = Schema.Struct({
  blueprint: Paths1blueprints1BlueprintIdPatchResponses200ContentApplication1jsonSchema,
  cursor: CursorSchema,
}).annotate({ description: 'A Blueprint with a cursor' })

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
}).annotate({ description: 'A Blueprint sync with a cursor' })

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
}).annotate({ description: 'A service event with a cursor' })

export type ServiceEventWithCursor = Schema.Schema.Type<typeof ServiceEventWithCursorSchema>

export const JobWithCursorSchema = Schema.Struct({
  job: Paths1services1ServiceId1jobsPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type JobWithCursor = Schema.Schema.Type<typeof JobWithCursorSchema>

export const UserSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The authenticated user's ID." }),
  email: Schema.String,
  name: Schema.String,
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const WebhookWithCursorSchema = Schema.Struct({
  webhook: Paths1webhooksPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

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
})

export type WebhookEventWithCursor = Schema.Schema.Type<typeof WebhookEventWithCursorSchema>

export const ServiceInstanceSchema = Schema.Struct({
  id: Schema.String,
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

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
})

export type OutboundIps = Schema.Schema.Type<typeof OutboundIpsSchema>

export const TaskRunWithCursorSchema = Schema.Struct({
  taskRun: Paths1taskRunsPostResponses202ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type TaskRunWithCursor = Schema.Schema.Type<typeof TaskRunWithCursorSchema>

export const FlowWithCursorSchema = Schema.Struct({
  flow: Paths1flows1FlowIdGetResponses200ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type FlowWithCursor = Schema.Schema.Type<typeof FlowWithCursorSchema>

export const FlowRunWithCursorSchema = Schema.Struct({
  flowRun: Paths1flowRunsPostResponses202ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type FlowRunWithCursor = Schema.Schema.Type<typeof FlowRunWithCursorSchema>

export const CursorParamParamsSchema = Schema.String
export const CustomDomainIdOrNameParamParamsSchema = Schema.String
export const DeployIdParamParamsSchema = Schema.String
export const LimitParamParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .annotate({ description: 'Defaults to 20' })
export const AuditLogLimitParamParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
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
  .annotate({ description: 'Defaults to 20' })
export const OwnerIdPathParamParamsSchema = Schema.String
export const RegionPathParamParamsSchema = RegionSchema
export const UserIdPathParamParamsSchema = Schema.String.check(
  Schema.isPattern(/^usr-[0-9a-v]{20}$/),
).annotate({ jsonSchemaExamples: ['usr-5k6m7n8p9q0r1s2t3u4v'] })
export const OwnerIdParamParamsSchema = Schema.Unknown.pipe(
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
)
export const WorkflowIdParamParamsSchema = Schema.Unknown.pipe(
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
)
export const WorkflowVersionIdParamParamsSchema = Schema.Unknown.pipe(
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
)
export const ResourceIdParamParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
)
export const ServiceIdParamParamsSchema = Schema.String
export const CronJobIdParamParamsSchema = Schema.String
export const ServiceIdsParamParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
)
export const StartTimeParamParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ jsonSchemaExamples: ['2021-06-17T08:15:30Z'] })
export const EndTimeParamParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ jsonSchemaExamples: ['2021-06-17T08:30:30Z'] })
export const NameParamParamsSchema = Schema.Unknown.pipe(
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
)
export const ServiceTypeParamParamsSchema = Schema.Unknown.pipe(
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
)
export const EnvParamParamsSchema = Schema.Unknown.pipe(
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
)
export const RuntimeParamParamsSchema = Schema.Unknown.pipe(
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
)
export const RegionParamParamsSchema = Schema.Unknown.pipe(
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
)
export const SuspendedParamParamsSchema = Schema.Unknown.pipe(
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
)
export const CreatedBeforeParamParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const CreatedAfterParamParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const UpdatedBeforeParamParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const UpdatedAfterParamParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const ProjectIdParamParamsSchema = Schema.Unknown.pipe(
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
)
export const EnvironmentIdParamParamsSchema = Schema.Unknown.pipe(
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
)
export const IncludePreviewsParamParamsSchema = Schema.String.check(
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
export const IncludeReplicasParamParamsSchema = Schema.String.check(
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
export const EnvGroupIdParamParamsSchema = Schema.String
export const EnvVarKeyParamParamsSchema = Schema.String
export const SecretFileNameParamParamsSchema = Schema.String
export const EventTypeParamParamsSchema = Schema.Union([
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
])

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const _400BadRequestResponse = {
  description: 'The request could not be understood by the server.',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _400MetricsBadRequestResponse = {
  description:
    "The request could not be understood by the server. The error body's\noptional `code` field identifies specific failures that clients can\nhandle machine-readably.\n\nError codes:\n- `too_many_resources`: the project or environment named by the\n  `project` or `environment` filter contains more resources than a\n  single query supports (maximum 50)\n- `multiple_regions`: the queried resources span more than one region\n",
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _400TaskRunMetricsBadRequestResponse = {
  description:
    "The request could not be understood by the server. The error body's\noptional `code` field identifies specific failures that clients can\nhandle machine-readably.\n\nError codes:\n- `multiple_regions`: the queried resources span more than one region\n",
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _401UnauthorizedResponse = {
  description: 'Authorization information is missing or invalid.',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _402PaymentRequiredResponse = {
  description: 'You must enter payment information to perform this request.',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _403ForbiddenResponse = {
  description:
    "You do not have permissions for the requested resource. If a scoped API token does not satisfy the endpoint's minimum scope requirements, the response has code insufficient_token_scope and its message lists all minimum required scopes. Broader scopes that include their permissions also satisfy the requirements. Passing this check does not guarantee access to the requested resource or to conditional operations.",
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _404NotFoundResponse = {
  description: 'Unable to find the requested resource.',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _406NotAcceptableResponse = {
  description: 'Unable to generate preferred media types as specified by Accept request header.',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _409ConflictResponse = {
  description: 'The current state of the resource conflicts with this request.',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _410GoneResponse = {
  description: 'The requested resource is no longer available.',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _413RequestEntityTooLargeResponse = {
  description: 'The request body exceeded the maximum allowed size.',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _429RateLimitResponse = {
  description:
    'Rate limit has been surpassed.\n\nRate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and `RateLimit-Reset` on successful responses so clients can track their remaining quota.\n',
  headers: {
    'Retry-After': {
      description: 'Seconds to wait before retrying the request.',
      schema: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [30] }),
    },
    'RateLimit-Limit': {
      description: 'Maximum number of requests allowed in the current window.',
      schema: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [100] }),
    },
    'RateLimit-Remaining': {
      description:
        'Number of requests remaining in the current window. `0` when the request rate limit is exceeded; may be nonzero for capacity limits or temporary conflicts.',
      schema: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
    },
    'RateLimit-Reset': {
      description: 'Seconds until the current rate limit window resets.',
      schema: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [30] }),
    },
  },
  content: {
    'application/json': { schema: ErrorSchema, example: { message: 'rate limit exceeded' } },
  },
}
export const _500InternalServerErrorResponse = {
  description: 'An unexpected server error has occurred.',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _503ServiceUnavailableResponse = {
  description: 'Server currently unavailable.',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _400SandboxGroupBadRequestResponse = {
  description:
    'The request is invalid.\n\n- `invalid_sandbox_group_id`: The group ID is malformed.\n',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _400SandboxBuildBadRequestResponse = {
  description:
    'The request is invalid.\n\n- `invalid_sandbox_group_id`: The group ID is malformed.\n- The build ID is malformed.\n',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _400SandboxSnapshotBadRequestResponse = {
  description:
    'The request is invalid.\n\n- `invalid_sandbox_group_id`: The group ID is malformed.\n- `invalid_snapshot_id`: The snapshot ID is malformed.\n',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _404SandboxBuildNotFoundResponse = {
  description:
    'The requested resource was not found.\n\n- `build_not_found`: The build does not exist or belongs to another sandbox group.\n',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _409SandboxGroupSuspendedResponse = {
  description:
    'The current state of the resource conflicts with this request.\n\n- `sandbox_group_suspended`: The group is suspended.\n',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _409SandboxConnectConflictResponse = {
  description:
    'The current state of the resource conflicts with this request.\n\n- `sandbox_not_running`: The sandbox is terminated or errored.\n- `sandbox_group_suspended`: The sandbox group is suspended.\n',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _429SandboxCredentialRateLimitOrConflictResponse = {
  description:
    'Rate limit has been surpassed.\n\nRate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and `RateLimit-Reset` on successful responses so clients can track their remaining quota.\n\nTemporary conflicts while applying credential changes can also cause this response.\n',
  headers: {
    'Retry-After': {
      description: 'Seconds to wait before retrying the request.',
      schema: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [30] }),
    },
    'RateLimit-Limit': {
      description: 'Maximum number of requests allowed in the current window.',
      schema: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [100] }),
    },
    'RateLimit-Remaining': {
      description:
        'Number of requests remaining in the current window. `0` when the request rate limit is exceeded; may be nonzero for capacity limits or temporary conflicts.',
      schema: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
    },
    'RateLimit-Reset': {
      description: 'Seconds until the current rate limit window resets.',
      schema: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [30] }),
    },
  },
  content: {
    'application/json': { schema: ErrorSchema, example: { message: 'rate limit exceeded' } },
  },
}
export const Logs200ResponseResponse = {
  description: 'A collection of logs with pagination metadata',
  content: {
    'application/json': {
      schema: Schema.Struct({
        hasMore: Schema.Boolean.annotate({ description: 'True if there are more logs to fetch' }),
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
    },
  },
}
export const LogsValues200ResponseResponse = {
  description: 'An array of possible values for a log label',
  content: { 'application/json': { schema: Schema.Array(Schema.String) } },
}

export const getBlueprintsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ownerId: Schema.optionalKey(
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
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BlueprintWithCursorSchema)),
})

export const postBlueprintsValidateHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      ownerId: Schema.String.annotate({
        description:
          'The ID of the workspace to validate against. Obtain your workspace ID from its Settings page in the Render Dashboard.',
        jsonSchemaExamples: ['tea-cjnxpkdhshc73d12t9i0'],
      }),
      file: Schema.instanceOf(File).annotate({
        description: 'The render.yaml file to validate, as a binary file.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      valid: Schema.Boolean.annotate({
        description:
          'If `true`, the Blueprint validated successfully. If `false`, at least one validation error occurred.',
      }),
      errors: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            path: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The path to the field with the error (e.g., `services[0].plan`)',
              }),
            ),
            error: Schema.String.annotate({ description: 'The error message' }),
            line: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The line number in the YAML file (1-indexed)',
              }),
            ),
            column: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The column number in the YAML file (1-indexed)',
              }),
            ),
          }),
        ).annotate({
          description: 'A list of validation errors. Only present if `valid` is `false`.',
        }),
      ),
      plan: Schema.optionalKey(
        Schema.Struct({
          services: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The names of services that would be created as part of the Blueprint.',
            }),
          ),
          databases: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The names of Render Postgres databases that would be created as part of the Blueprint.',
            }),
          ),
          keyValue: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The names of Render Key Value instances that would be created as part of the Blueprint.',
            }),
          ),
          envGroups: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The names of environment groups that would be created as part of the Blueprint.',
            }),
          ),
          workflows: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The names of workflows that would be created as part of the Blueprint.',
            }),
          ),
          totalActions: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The total number of actions that would be performed by the Blueprint. In addition to created resources, this includes modifications to individual configuration fields.',
            }),
          ),
        }).annotate({
          description:
            'A summary of the resources that would be created as part of the Blueprint. Only present if `valid` is `true`.',
        }),
      ),
    }),
  ),
})

export const getBlueprintsBlueprintIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      blueprintId: Schema.String.check(Schema.isPattern(/^exs-[0-9a-z]{20}$/)).annotate({
        jsonSchemaExamples: ['exs-cph1rs3idesc73a2b2mg'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Paths1blueprints1BlueprintIdParameters0Schema,
      ownerId: Schema.String.annotate({
        description: 'ID of the workspace that owns this Blueprint.',
      }),
      name: Schema.String,
      status: Schema.Literals(['created', 'paused', 'in_sync', 'syncing', 'error']).annotate({
        description: 'A Blueprint has status `created` until its first Sync is approved.',
      }),
      autoSync: Schema.suspend(
        () =>
          Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesAutoSync,
      ),
      repo: Schema.String,
      branch: Schema.String,
      path: Schema.suspend(
        () =>
          Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPath,
      ),
      lastSync: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      resources: Schema.Array(
        Schema.Struct({
          id: Schema.String,
          name: Schema.String,
          type: Schema.Literals([
            'static_site',
            'web_service',
            'private_service',
            'background_worker',
            'cron_job',
            'redis',
            'key_value',
            'postgres',
            'environment_group',
            'build_source',
            'workflow',
          ]).annotate({ description: 'type of the resource (ex. web_service or postgres)' }),
        }),
      ),
    }),
  ),
})

export const deleteBlueprintsBlueprintIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      blueprintId: Schema.String.check(Schema.isPattern(/^exs-[0-9a-z]{20}$/)).annotate({
        jsonSchemaExamples: ['exs-cph1rs3idesc73a2b2mg'],
      }),
    }),
  ),
})

export const patchBlueprintsBlueprintIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      blueprintId: Schema.String.check(Schema.isPattern(/^exs-[0-9a-z]{20}$/)).annotate({
        jsonSchemaExamples: ['exs-cph1rs3idesc73a2b2mg'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      autoSync: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Configuration value that controls whether or not this blueprint will be re-synced on each git push to the configured branch.\nEven when true, autoSync will not apply when the blueprint has the Created status, which indicates its first sync has not yet been approved.\nOther conditions, such as a locked workspace, can also prevent automatic syncing even when this is true.\n',
        }),
      ),
      path: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Path to the Blueprint file in the repository',
          jsonSchemaExamples: ['render.yaml'],
        }),
      ),
      branch: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({
          description:
            'The Git branch to read the Blueprint file from. Requires Blueprint onboarding early access.\nThe branch must contain a Blueprint file at the configured path.\nUpdating this field does not plan a sync.\n',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Paths1blueprints1BlueprintIdParameters0Schema,
      ownerId: Schema.String.annotate({
        description: 'ID of the workspace that owns this Blueprint.',
      }),
      name: Schema.String,
      status: Schema.suspend(
        () =>
          Paths1blueprints1BlueprintIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
      ),
      autoSync: Schema.suspend(
        () =>
          Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesAutoSync,
      ),
      repo: Schema.String,
      branch: Schema.String,
      path: Schema.suspend(
        () =>
          Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPath,
      ),
      lastSync: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
})

export const getBlueprintsBlueprintIdSyncsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SyncWithCursorSchema)),
})

export const deleteOwnersOwnerIdMembersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ownerId: Schema.String,
      userId: Schema.String.check(Schema.isPattern(/^usr-[0-9a-v]{20}$/)).annotate({
        jsonSchemaExamples: ['usr-5k6m7n8p9q0r1s2t3u4v'],
      }),
    }),
  ),
})

export const patchOwnersOwnerIdMembersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ownerId: Schema.String,
      userId: Schema.String.check(Schema.isPattern(/^usr-[0-9a-v]{20}$/)).annotate({
        jsonSchemaExamples: ['usr-5k6m7n8p9q0r1s2t3u4v'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ role: TeamMemberRoleSchema })),
  response: Schema.toStandardSchemaV1(TeamMemberSchema),
})

export const getOwnersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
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
      email: Schema.optionalKey(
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
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OwnerWithCursorSchema)),
})

export const getOwnersOwnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })),
  response: Schema.toStandardSchemaV1(OwnerSchema),
})

export const getOwnersOwnerIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })),
  response: Schema.toStandardSchemaV1(TeamMembersSchema),
})

export const getOwnersOwnerIdAuditLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2023-01-01T00:00:00Z'] }),
      ),
      endTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2023-12-31T23:59:59Z'] }),
      ),
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AuditLogWithCursorSchema)),
})

export const getDedicatedIpsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ ownerId: Schema.String, environmentId: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DedicatedIPSchema)),
})

export const postDedicatedIpsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DedicatedIPPOSTSchema),
  response: Schema.toStandardSchemaV1(DedicatedIPSchema),
})

export const getDedicatedIpsDedicatedIpIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dedicatedIpId: Schema.String })),
  response: Schema.toStandardSchemaV1(DedicatedIPSchema),
})

export const deleteDedicatedIpsDedicatedIpIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dedicatedIpId: Schema.String })),
})

export const patchDedicatedIpsDedicatedIpIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dedicatedIpId: Schema.String })),
  json: Schema.toStandardSchemaV1(DedicatedIPPATCHSchema),
  response: Schema.toStandardSchemaV1(DedicatedIPSchema),
})

export const getDisksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ownerId: Schema.optionalKey(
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
      diskId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Paths1disks1DiskIdParameters0Schema)),
        ),
      ),
      name: Schema.optionalKey(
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
      createdBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      serviceId: Schema.optionalKey(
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
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DiskWithCursorSchema)),
})

export const postDisksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String,
      sizeGB: Schema.Number.check(Schema.isInt()),
      mountPath: Schema.String,
      serviceId: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Paths1disks1DiskIdParameters0Schema,
      name: Schema.String,
      sizeGB: Schema.Number.check(Schema.isInt()),
      mountPath: Schema.String,
      serviceId: Schema.optionalKey(Schema.String),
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
    }),
  ),
})

export const getDisksDiskIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      diskId: Schema.String.check(Schema.isPattern(/^dsk-[0-9a-z]{20}$/)).annotate({
        jsonSchemaExamples: ['dsk-cph1rs3idesc73a2b2mg'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Paths1disksPostResponses201ContentApplication1jsonSchema),
})

export const deleteDisksDiskIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      diskId: Schema.String.check(Schema.isPattern(/^dsk-[0-9a-z]{20}$/)).annotate({
        jsonSchemaExamples: ['dsk-cph1rs3idesc73a2b2mg'],
      }),
    }),
  ),
})

export const patchDisksDiskIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      diskId: Schema.String.check(Schema.isPattern(/^dsk-[0-9a-z]{20}$/)).annotate({
        jsonSchemaExamples: ['dsk-cph1rs3idesc73a2b2mg'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      sizeGB: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      mountPath: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Paths1disksPostResponses201ContentApplication1jsonSchema),
})

export const getDisksDiskIdSnapshotsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ diskId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(DiskSnapshotSchema)),
})

export const postDisksDiskIdSnapshotsRestoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ diskId: Schema.String })),
  json: Schema.toStandardSchemaV1(SnapshotRestorePOSTSchema),
  response: Schema.toStandardSchemaV1(Paths1disksPostResponses201ContentApplication1jsonSchema),
})

export const getUsersHandler = defineHandler({ response: Schema.toStandardSchemaV1(UserSchema) })

export const getOrganizationsOrgIdAuditLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2023-01-01T00:00:00Z'] }),
      ),
      endTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2023-12-31T23:59:59Z'] }),
      ),
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AuditLogWithCursorSchema)),
})

export const getNotificationSettingsOwnersOwnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ownerId: Schema.String,
      slackEnabled: Schema.Boolean,
      emailEnabled: Schema.Boolean,
      previewNotificationsEnabled: Schema.Boolean,
      notificationsToSend: Schema.suspend(
        () =>
          Paths1notificationSettings1owners1OwnerIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
      ),
    }),
  ),
})

export const patchNotificationSettingsOwnersOwnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      emailEnabled: Schema.optionalKey(Schema.Boolean),
      previewNotificationsEnabled: Schema.optionalKey(Schema.Boolean),
      notificationsToSend: Schema.optionalKey(Schema.Literals(['none', 'failure', 'all'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Paths1notificationSettings1owners1OwnerIdGetResponses200ContentApplication1jsonSchema,
  ),
})

export const getNotificationSettingsOverridesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ownerId: Schema.optionalKey(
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
      serviceId: Schema.optionalKey(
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
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NotificationOverrideWithCursorSchema)),
})

export const getNotificationSettingsOverridesServicesServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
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
  ),
})

export const patchNotificationSettingsOverridesServicesServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      previewNotificationsEnabled: Schema.optionalKey(
        Schema.Literals(['default', 'false', 'true']),
      ),
      notificationsToSend: Schema.optionalKey(
        Schema.Literals(['default', 'none', 'failure', 'all']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Paths1notificationSettings1overrides1services1ServiceIdGetResponses200ContentApplication1jsonSchema,
  ),
})

export const getRegistrycredentialsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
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
      username: Schema.optionalKey(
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
      type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(RegistryCredentialRegistrySchema)),
        ),
      ),
      createdBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ownerId: Schema.optionalKey(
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
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RegistryCredentialSchema)),
})

export const postRegistrycredentialsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      registry: RegistryCredentialRegistrySchema,
      name: Schema.String,
      username: Schema.String,
      authToken: Schema.String,
      ownerId: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(RegistryCredentialSchema),
})

export const getRegistrycredentialsRegistryCredentialIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ registryCredentialId: Schema.String })),
  response: Schema.toStandardSchemaV1(RegistryCredentialSchema),
})

export const deleteRegistrycredentialsRegistryCredentialIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ registryCredentialId: Schema.String })),
})

export const patchRegistrycredentialsRegistryCredentialIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ registryCredentialId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      registry: RegistryCredentialRegistrySchema,
      name: Schema.String,
      username: Schema.String,
      authToken: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(RegistryCredentialSchema),
})

export const getServicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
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
      type: Schema.optionalKey(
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
      environmentId: Schema.optionalKey(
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
      env: Schema.optionalKey(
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
      region: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia'])
              .pipe(Schema.withDecodingDefaultType(Effect.succeed('oregon')))
              .annotate({ description: 'Defaults to "oregon"' }),
          ),
        ),
      ),
      suspended: Schema.optionalKey(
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
      createdBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ownerId: Schema.optionalKey(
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
      includePreviews: Schema.String.check(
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
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ServiceListSchema),
})

export const postServicesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ServicePOSTSchema),
  response: Schema.toStandardSchemaV1(ServiceAndDeploySchema),
})

export const getServicesServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  response: Schema.toStandardSchemaV1(ServiceSchema),
})

export const deleteServicesServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
})

export const patchServicesServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  json: Schema.toStandardSchemaV1(ServicePATCHSchema),
  response: Schema.toStandardSchemaV1(ServiceSchema),
})

export const postServicesServiceIdCachePurgeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
})

export const getServicesServiceIdDeploysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(DeployStatusSchema)),
        ),
      ),
      createdBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      finishedBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      finishedAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(DeployListSchema),
})

export const postServicesServiceIdDeploysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      buildId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The ID of the build to deploy. Cannot be combined with `commitId`, `imageUrl`, or `deployMode`.\n',
        }),
      ),
      clearCache: Schema.Literals(['clear', 'do_not_clear'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('do_not_clear')))
        .annotate({
          description:
            "If `clear`, Render clears the service's build cache before deploying. This can be useful if you're experiencing issues with your build.",
        }),
      commitId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The SHA of a specific Git commit to deploy for a service. Defaults to the latest commit on the service's connected branch. Cannot be combined with `buildId`, `imageUrl`, or `deployMode: deploy_only`.\n\nNote that deploying a specific commit with this endpoint does not disable autodeploys for the service.\n\nYou can toggle autodeploys for your service with the [Update service](https://api-docs.render.com/reference/update-service) endpoint or in the Render Dashboard.\n\nNot supported for cron jobs.\n",
        }),
      ),
      imageUrl: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The URL of the image to deploy for an image-backed service. Cannot be combined with `buildId`, `commitId`, or `deployMode: deploy_only`.\n\nThe host, repository, and image name all must match the currently configured image for the service.\n',
        }),
      ),
      deployMode: Schema.optionalKey(
        DeployModeSchema.annotate({
          description:
            'Deployment mode controlling build and deploy behavior.\n\nDefaults to `build_and_deploy` when not specified.\n\n**Validation:** `deployMode` cannot be combined with `buildId`. `deploy_only` cannot be combined with `commitId`, `imageUrl`, or `clearCache`.\n',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeploySchema),
})

export const getServicesServiceIdDeploysDeployIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ serviceId: Schema.String, deployId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DeploySchema),
})

export const postServicesServiceIdDeploysDeployIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ serviceId: Schema.String, deployId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DeploySchema),
})

export const postServicesServiceIdRollbackHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      deployId: Schema.String.annotate({ description: 'The ID of the deploy to roll back to' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeploySchema),
})

export const getServicesServiceIdEnvVarsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EnvVarWithCursorSchema)),
})

export const putServicesServiceIdEnvVarsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Union([
        Schema.Struct({ key: Schema.String, value: Schema.String }),
        Schema.Struct({
          key: Schema.String,
          generateValue: Schema.Boolean.annotate({
            description:
              'If true, Render generates a strong random value for this environment variable on creation. Cannot be combined with `value`.',
          }),
        }),
      ]),
    ),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EnvVarWithCursorSchema)),
})

export const getServicesServiceIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ serviceId: Schema.String, envVarKey: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(EnvVarSchema),
})

export const putServicesServiceIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ serviceId: Schema.String, envVarKey: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(AddUpdateEnvVarInputSchema),
  response: Schema.toStandardSchemaV1(EnvVarSchema),
})

export const deleteServicesServiceIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ serviceId: Schema.String, envVarKey: Schema.String }),
  ),
})

export const getServicesServiceIdSecretFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SecretFileWithCursorSchema)),
})

export const putServicesServiceIdSecretFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Array(Schema.Struct({ name: Schema.String, content: Schema.String })),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SecretFileWithCursorSchema)),
})

export const getServicesServiceIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ serviceId: Schema.String, envVarKey: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(SecretFileSchema),
})

export const putServicesServiceIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ serviceId: Schema.String, envVarKey: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ content: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(SecretFileSchema),
})

export const deleteServicesServiceIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ serviceId: Schema.String, envVarKey: Schema.String }),
  ),
})

export const getServicesServiceIdEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.optionalKey(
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
      startTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:30:30Z'] }),
      ),
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ServiceEventWithCursorSchema)),
})

export const getServicesServiceIdHeadersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      path: Schema.optionalKey(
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
      name: Schema.optionalKey(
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
      value: Schema.optionalKey(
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
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(HeaderWithCursorSchema)),
})

export const putServicesServiceIdHeadersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(HeaderInputSchema)),
  response: Schema.toStandardSchemaV1(Schema.Array(HeaderSchema)),
})

export const postServicesServiceIdHeadersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  json: Schema.toStandardSchemaV1(HeaderInputSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ headers: Schema.optionalKey(HeaderSchema) })),
})

export const deleteServicesServiceIdHeadersHeaderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ serviceId: Schema.String, headerId: Schema.String }),
  ),
})

export const getServicesServiceIdRoutesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['redirect', 'rewrite']))),
        ),
      ),
      source: Schema.optionalKey(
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
      destination: Schema.optionalKey(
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
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RouteWithCursorSchema)),
})

export const putServicesServiceIdRoutesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(RoutePutSchema)),
  response: Schema.toStandardSchemaV1(Schema.Array(RouteSchema)),
})

export const postServicesServiceIdRoutesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  json: Schema.toStandardSchemaV1(RoutePostSchema),
  response: Schema.toStandardSchemaV1(RouteSchema),
})

export const deleteServicesServiceIdRoutesRouteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ serviceId: Schema.String, routeId: Schema.String }),
  ),
})

export const patchServicesServiceIdRoutesRouteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ serviceId: Schema.String, routeId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(RoutePatchSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ headers: Schema.optionalKey(RouteSchema) })),
})

export const getServicesServiceIdCustomDomainsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      name: Schema.optionalKey(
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
      domainType: Schema.optionalKey(Schema.Literals(['apex', 'subdomain'])),
      verificationStatus: Schema.optionalKey(Schema.Literals(['verified', 'unverified'])),
      createdBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CustomDomainWithCursorSchema)),
})

export const postServicesServiceIdCustomDomainsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(CustomDomainSchema)),
})

export const getServicesServiceIdCustomDomainsCustomDomainNameOrIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ serviceId: Schema.String, customDomainNameOrID: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(CustomDomainSchema),
})

export const deleteServicesServiceIdCustomDomainsCustomDomainNameOrIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ serviceId: Schema.String, customDomainNameOrID: Schema.String }),
  ),
})

export const postServicesServiceIdCustomDomainsCustomDomainNameOrIDVerifyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ serviceId: Schema.String, customDomainNameOrID: Schema.String }),
  ),
})

export const postServicesServiceIdSuspendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
})

export const postServicesServiceIdResumeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
})

export const postServicesServiceIdRestartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
})

export const postServicesServiceIdScaleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      numInstances: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3] }),
    }),
  ),
})

export const putServicesServiceIdAutoscalingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
      min: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The minimum number of instances for the service',
      }),
      max: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The maximum number of instances for the service',
      }),
      criteria: Schema.Struct({
        cpu: Schema.Struct({
          enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          percentage: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Determines when your service will be scaled. If the average resource utilization is significantly above/below the target, we will increase/decrease the number of instances.\n',
          }),
        }),
        memory: Schema.suspend(
          () =>
            Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchemaPropertiesCriteriaPropertiesCpu,
        ),
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
  ),
})

export const deleteServicesServiceIdAutoscalingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
})

export const postServicesServiceIdPreviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  json: Schema.toStandardSchemaV1(PreviewInputSchema),
  response: Schema.toStandardSchemaV1(ServiceAndDeploySchema),
})

export const getServicesServiceIdJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['pending', 'running', 'succeeded', 'failed', 'canceled']),
            ),
          ),
        ),
      ),
      createdBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      startedBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      startedAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      finishedBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      finishedAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(JobWithCursorSchema)),
})

export const postServicesServiceIdJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ startCommand: Schema.String, planId: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Paths1services1ServiceId1jobs1JobIdParameters1Schema,
      serviceId: Schema.String.annotate({ jsonSchemaExamples: ['srv-xxxxx'] }),
      startCommand: Schema.String.annotate({ jsonSchemaExamples: ["echo 'hello world'"] }),
      planId: Schema.String.annotate({ jsonSchemaExamples: ['plan-srv-004'] }),
      status: Schema.optionalKey(
        Schema.suspend(() => Paths1services1ServiceId1jobsGetParameters2SchemaItems),
      ),
      createdAt: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ jsonSchemaExamples: ['2021-07-15T07:20:05.777035-07:00'] }),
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
    }),
  ),
})

export const getServicesServiceIdJobsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      serviceId: Schema.String,
      jobId: Schema.String.check(Schema.isPattern(/^job-[0-9a-z]{20}$/)).annotate({
        jsonSchemaExamples: ['job-cph1rs3idesc73a2b2mg'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Paths1services1ServiceId1jobsPostResponses201ContentApplication1jsonSchema,
  ),
})

export const postServicesServiceIdJobsJobIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Paths1services1ServiceId1jobsPostResponses201ContentApplication1jsonSchema,
  ),
})

export const getServicesServiceIdInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ServiceInstanceSchema)),
})

export const getServicesServiceIdOutboundIpsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })),
  response: Schema.toStandardSchemaV1(OutboundIpsSchema),
})

export const postCronJobsCronJobIdRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ cronJobId: Schema.String })),
  response: Schema.toStandardSchemaV1(CronJobRunSchema),
})

export const deleteCronJobsCronJobIdRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ cronJobId: Schema.String })),
})

export const getEventsEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      eventId: Schema.String.check(Schema.isPattern(/^evt-[0-9a-z]{20}$/)).annotate({
        jsonSchemaExamples: ['evt-cph1rs3idesc73a2b2mg'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Paths1events1EventIdParameters0Schema,
      timestamp: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      serviceId: Schema.String,
      type: Schema.Literals([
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
        'image_pull_failed',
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
        'zero_downtime_redeploy_ended',
        'zero_downtime_redeploy_started',
        'edge_cache_enabled',
        'edge_cache_disabled',
        'edge_cache_purged',
        'auto_deploy_disabled',
        'auto_deploy_enabled',
        'postgres_available',
        'postgres_backup_completed',
        'postgres_backup_failed',
        'postgres_backup_started',
        'postgres_cluster_leader_changed',
        'postgres_connection_pool_changed',
        'postgres_connection_pool_enabled_changed',
        'postgres_created',
        'postgres_disk_size_changed',
        'postgres_disk_autoscaling_enabled_changed',
        'postgres_ha_status_changed',
        'postgres_restarted',
        'postgres_unavailable',
        'postgres_upgrade_failed',
        'postgres_upgrade_started',
        'postgres_upgrade_succeeded',
        'postgres_restore_failed',
        'postgres_restore_succeeded',
        'postgres_read_replicas_changed',
        'postgres_pitr_checkpoint_started',
        'postgres_pitr_checkpoint_failed',
        'postgres_pitr_checkpoint_completed',
        'postgres_read_replica_stale',
        'postgres_wal_archive_failed',
        'key_value_available',
        'key_value_config_restart',
        'key_value_unhealthy',
      ]),
      details: Schema.Union([
        Schema.Union([
          Schema.Struct({
            buildId: Schema.String.annotate({
              description: 'The build published by the build source that could not be fetched.',
            }),
            message: Schema.String,
          }),
          Schema.Struct({
            fromBuildSourceId: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The previously linked build source. Absent when the service was newly attached.',
              }),
            ),
            toBuildSourceId: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The newly linked build source. Absent when the service was detached.',
              }),
            ),
          }),
          Schema.Struct({
            fromConfig: Schema.optionalKey(
              Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
            ),
            toConfig:
              Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
          }),
          Schema.Struct({
            fromInstances: Schema.Number.check(Schema.isInt()),
            toInstances: Schema.Number.check(Schema.isInt()),
          }),
          Schema.Struct({
            fromInstances: Schema.Number.check(Schema.isInt()),
            toInstances: Schema.Number.check(Schema.isInt()),
            currentCPU: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            targetCPU: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            currentMemory: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            targetMemory: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
          Schema.Struct({ deletedBranch: Schema.String, newBranch: Schema.String }),
          Schema.Struct({
            buildId: Schema.String,
            buildStatus: Schema.Literals(['succeeded', 'failed', 'canceled']),
            reason: Schema.Struct({
              buildFailed: Schema.optionalKey(
                Schema.suspend(
                  () =>
                    Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReasonPropertiesNewBuild,
                ),
              ),
              newBuild: Schema.optionalKey(Schema.Struct({ id: Schema.String })),
              newDeploy: Schema.optionalKey(
                Schema.suspend(
                  () =>
                    Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReasonPropertiesNewBuild,
                ),
              ),
              failure: Schema.optionalKey(
                Schema.suspend(
                  () =>
                    Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
                ),
              ),
            }),
            status: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaDeprecated: true }),
          }),
          Schema.Struct({
            buildId: Schema.String,
            trigger: Schema.Struct({
              firstBuild: Schema.Boolean.annotate({
                description: 'Deploy was triggered by service creation',
              }),
              envUpdated: Schema.Boolean.annotate({
                description: 'Deploy was triggered by an environment update',
              }),
              manual: Schema.Boolean.annotate({
                description: 'Deploy was triggered manually from the dashboard',
              }),
              user: Schema.optionalKey(
                Schema.suspend(
                  () =>
                    Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                ),
              ),
              updatedProperty: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Updated property that triggered the deploy',
                }),
              ),
              newCommit: Schema.optionalKey(
                Schema.String.annotate({ description: 'Commit that triggered the deploy' }),
              ),
              deployedByRender: Schema.Boolean.annotate({
                description: 'Deploy was triggered by Render',
              }),
              clearCache: Schema.Boolean.annotate({
                description: 'Whether the cache was cleared for the deploy',
              }),
              rollback: Schema.Boolean.annotate({
                description: 'Whether the deploy was triggered by a rollback',
              }),
              rollbackTargetDeployId: Schema.optionalKey(
                Schema.String.annotate({ description: 'Deploy ID that was rolled back to' }),
              ),
            }),
          }),
          Schema.Struct({
            id: Schema.String.annotate({ description: 'the commit id' }),
            url: Schema.String.annotate({ description: 'the commit url' }),
          }),
          Schema.Struct({
            cronJobRunId: Schema.String,
            status: Schema.Literals(['canceled', 'pending', 'successful', 'unsuccessful']),
            reason: Schema.optionalKey(
              Schema.Struct({
                evicted: Schema.Boolean,
                evictionReason: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Details about why the application was evicted.',
                  }),
                ),
                nonZeroExit: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'If present, the application exited with the specified non-zero status.',
                  }),
                ),
                earlyExit: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If true, the application exited early. Services besides cron jobs should not exit unless receiving a `SIGTERM` signal from Render.',
                  }),
                ),
                oomKilled: Schema.optionalKey(Schema.Struct({ memoryLimit: Schema.String })),
                timedOutSeconds: Schema.optionalKey(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    ),
                ),
                unhealthy: Schema.optionalKey(Schema.String),
                timedOutReason: Schema.optionalKey(Schema.String),
              }),
            ),
            user: Schema.optionalKey(
              Schema.Struct({ id: Schema.String, email: Schema.String }).annotate({
                description: 'User who triggered the action',
              }),
            ),
          }),
          Schema.Struct({ cronJobRunId: Schema.String }),
          Schema.Struct({
            deployId: Schema.String,
            reason: Schema.suspend(
              () =>
                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReason,
            ),
            deployStatus: Schema.suspend(
              () =>
                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesBuildStatus,
            ),
            status: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaDeprecated: true }),
            buildId: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Set when the deploy shipped a build published by the service's linked build source.",
              }),
            ),
          }),
          Schema.Struct({
            deployId: Schema.String,
            trigger: Schema.suspend(
              () =>
                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf7PropertiesTrigger,
            ),
            buildId: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Set when the deploy ships a build published by the service's linked build source.",
              }),
            ),
          }),
          Schema.Struct({
            diskId: Paths1disks1DiskIdParameters0Schema,
            sizeGB: Schema.Number.check(Schema.isInt()),
          }),
          Schema.Struct({
            diskId: Paths1disks1DiskIdParameters0Schema,
            fromSizeGB: Schema.Number.check(Schema.isInt()),
            toSizeGB: Schema.Number.check(Schema.isInt()),
          }),
          Schema.Struct({ diskId: Paths1disks1DiskIdParameters0Schema }),
          Schema.Struct({
            diskId: Paths1disks1DiskIdParameters0Schema,
            instanceId: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The instance whose disk was restored, when the restore named one. A service instance ID, or the service ID for an older single disk.',
              }),
            ),
            snapshotCreatedAt: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'When the restored snapshot was taken' }),
            ),
            triggeredByUser: Schema.NullOr(Schema.String),
          }),
          Schema.Struct({
            diskId: Paths1disks1DiskIdParameters0Schema,
            diskName: Schema.String,
            mountPath: Schema.String,
            usagePercent: Schema.Number,
            thresholdPercent: Schema.Number,
          }),
          Schema.Struct({
            diskId: Paths1disks1DiskIdParameters0Schema,
            diskName: Schema.String,
            mountPath: Schema.String,
            usagePercent: Schema.Number,
            thresholdPercent: Schema.Number,
          }),
          Schema.Struct({ message: Schema.String, imageURL: Schema.String }),
          Schema.Struct({ deployId: Schema.String }),
          Schema.Struct({ deployId: Schema.String }),
          Schema.Struct({
            fromInstances: Schema.Number.check(Schema.isInt()),
            toInstances: Schema.Number.check(Schema.isInt()),
          }),
          Schema.Struct({
            jobId: Paths1services1ServiceId1jobs1JobIdParameters1Schema,
            status: Schema.suspend(() => Paths1services1ServiceId1jobsGetParameters2SchemaItems),
            reason: Schema.optionalKey(
              Schema.suspend(
                () =>
                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
              ),
            ),
          }),
          Schema.Struct({ enabled: Schema.Boolean }),
          Schema.Struct({ fromURI: Schema.String, toURI: Schema.String }),
          Schema.Struct({}),
          Schema.Struct({
            trigger: Schema.Struct({
              user: Schema.optionalKey(
                Schema.suspend(
                  () =>
                    Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                ),
              ),
              manual: Schema.Boolean.annotate({
                description: 'Maintenance was triggered manually',
              }),
              startedByRender: Schema.Boolean.annotate({
                description: 'Maintenance was triggered by Render',
              }),
            }),
          }),
          Schema.Struct({
            buildId: Schema.String,
            trigger: Schema.suspend(
              () =>
                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf7PropertiesTrigger,
            ),
          }),
          Schema.Struct({ from: Schema.String, to: Schema.String }),
          Schema.Struct({
            deployCommandExecutionId: Schema.String,
            deployId: Schema.String,
            preDeployStatus: Schema.suspend(
              () =>
                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesBuildStatus,
            ),
            reason: Schema.suspend(
              () =>
                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReason,
            ),
            status: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaDeprecated: true }),
          }),
          Schema.Struct({ deployCommandExecutionId: Schema.String, deployId: Schema.String }),
          Schema.Struct({}),
          Schema.Struct({
            instanceID: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^srv-[0-9a-z]{20}-[0-9a-z]{5}$/)).annotate({
                jsonSchemaExamples: ['srv-d0cjkelq67qs70c2pugg-sbpkm'],
              }),
            ),
            reason: Schema.optionalKey(
              Schema.suspend(
                () =>
                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
              ),
            ),
          }),
          Schema.Struct({}),
          Schema.Struct({ triggeredByUser: Schema.NullOr(Schema.String) }),
          Schema.Struct({}),
          Schema.Struct({}),
          Schema.Struct({
            actor: Schema.String,
            suspendedByUser: Schema.optionalKey(
              Schema.suspend(
                () =>
                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
              ),
            ),
          }),
          Schema.Struct({
            actor: Schema.String,
            resumedByUser: Schema.optionalKey(
              Schema.suspend(
                () =>
                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
              ),
            ),
          }),
          Schema.Struct({}),
          Schema.Struct({ trigger: Schema.String }),
          Schema.Struct({
            trigger: Schema.Struct({
              manual: Schema.Boolean.annotate({
                description: 'Edge Cache change was triggered manually from the dashboard',
              }),
              user: Schema.optionalKey(
                Schema.suspend(
                  () =>
                    Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                ),
              ),
              system: Schema.Boolean.annotate({
                description: 'Edge Cache Change was triggered by Render',
              }),
            }),
          }),
          Schema.Struct({
            trigger: Schema.suspend(
              () =>
                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf42PropertiesTrigger,
            ),
          }),
          Schema.Struct({
            trigger: Schema.suspend(
              () =>
                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf42PropertiesTrigger,
            ),
          }),
          Schema.Struct({
            reason: Schema.String.annotate({
              description:
                'Why auto-deploy was disabled (manual_deploy, rollback, or setting_change)',
            }),
            fromTrigger: Schema.optionalKey(
              Schema.Unknown.annotate({
                description: 'The auto-deploy trigger value immediately before it was disabled',
              }),
            ),
          }),
          Schema.Struct({
            newTrigger: Schema.optionalKey(
              Schema.Unknown.annotate({
                description: 'The auto-deploy trigger value after it was re-enabled',
              }),
            ),
          }),
        ]),
        Schema.Union([
          Schema.Struct({}),
          Schema.Struct({}),
          Schema.Struct({}),
          Schema.Struct({}),
          Schema.Struct({ leaderId: Schema.optionalKey(Schema.String) }),
          Schema.Struct({
            user: Schema.optionalKey(
              Schema.suspend(
                () =>
                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
              ),
            ),
            from: Schema.String,
            to: Schema.String,
          }),
          Schema.Struct({
            user: Schema.optionalKey(
              Schema.suspend(
                () =>
                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
              ),
            ),
            enabled: Schema.Boolean,
          }),
          Schema.Struct({
            user: Schema.optionalKey(
              Schema.suspend(
                () =>
                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
              ),
            ),
          }),
          Schema.Struct({
            user: Schema.optionalKey(
              Schema.suspend(
                () =>
                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
              ),
            ),
            fromDiskSize: Schema.Number.check(Schema.isInt()),
            toDiskSize: Schema.Number.check(Schema.isInt()),
          }),
          Schema.Struct({ fromStatus: Schema.String, toStatus: Schema.String }),
          Schema.Struct({
            fromReplicas: Schema.Number.check(Schema.isInt()),
            toReplicas: Schema.Number.check(Schema.isInt()),
          }),
          Schema.Struct({
            user: Schema.optionalKey(
              Schema.suspend(
                () =>
                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
              ),
            ),
          }),
          Schema.Struct({}),
          Schema.Struct({ fromVersion: Schema.String, toVersion: Schema.String }),
          Schema.Struct({
            user: Schema.optionalKey(
              Schema.suspend(
                () =>
                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
              ),
            ),
            fromVersion: Schema.String,
            toVersion: Schema.String,
          }),
          Schema.Struct({ fromVersion: Schema.String, toVersion: Schema.String }),
          Schema.Struct({}),
          Schema.Struct({}),
          Schema.Struct({}),
          Schema.Struct({}),
        ]),
        Schema.Union([
          Schema.Struct({}),
          Schema.Struct({ reason: Schema.String, message: Schema.String }),
          Schema.Struct({}),
        ]),
      ]),
    }),
  ),
})

export const getLogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ownerId: Schema.String,
      startTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:30:30Z'] }),
      ),
      direction: Schema.Literals(['forward', 'backward']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('backward')),
      ),
      resource: Schema.optionalKey(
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
      project: Schema.optionalKey(Schema.String),
      environment: Schema.optionalKey(Schema.String),
      region: Schema.optionalKey(Schema.String),
      instance: Schema.optionalKey(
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
      host: Schema.optionalKey(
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
      statusCode: Schema.optionalKey(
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
      method: Schema.optionalKey(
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
      task: Schema.optionalKey(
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
      taskRun: Schema.optionalKey(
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
      sandbox: Schema.optionalKey(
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
      build: Schema.optionalKey(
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
      level: Schema.optionalKey(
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
      type: Schema.optionalKey(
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
      text: Schema.optionalKey(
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
      path: Schema.optionalKey(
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
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      hasMore: Schema.Boolean.annotate({ description: 'True if there are more logs to fetch' }),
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
})

export const getLogsSubscribeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ownerId: Schema.String,
      startTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:30:30Z'] }),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const getLogsValuesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ownerId: Schema.String,
      label: Schema.Literals(['instance', 'host', 'statusCode', 'method', 'level', 'type']),
      startTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:30:30Z'] }),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getLogsStreamsOwnerOwnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ownerId: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the owner.' })),
      endpoint: Schema.optionalKey(
        Schema.String.annotate({ description: 'The endpoint to stream logs to.' }),
      ),
      preview: Schema.optionalKey(
        Schema.suspend(
          () =>
            Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesPreview,
        ),
      ),
    }).annotate({ description: 'Owner log stream settings' }),
  ),
})

export const putLogsStreamsOwnerOwnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      endpoint: Schema.optionalKey(
        Schema.String.annotate({ description: 'The endpoint to stream logs to.' }),
      ),
      token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The optional token to authenticate the log stream.',
        }),
      ),
      preview: Schema.Literals(['send', 'drop']).annotate({
        description: 'Whether to send logs or drop them.',
      }),
    }),
  ),
})

export const deleteLogsStreamsOwnerOwnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })),
})

export const getLogsStreamsResourceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ownerId: Schema.optionalKey(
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
      logStreamId: Schema.optionalKey(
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
      resourceId: Schema.optionalKey(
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
      setting: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['send', 'drop']).annotate({
                description: 'Whether to send logs or drop them.',
              }),
            ),
          ),
        ),
      ),
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Paths1logs1streams1resource1ResourceIdGetResponses200ContentApplication1jsonSchema,
    ),
  ),
})

export const getLogsStreamsResourceResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      resourceId: Schema.optionalKey(
        Schema.String.annotate({ description: 'The ID of the resource.' }),
      ),
      endpoint: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The endpoint to stream logs to. Must be present if setting is send. Cannot be present if setting is drop.',
        }),
      ),
      setting: Schema.optionalKey(
        Schema.suspend(() => Paths1logs1streams1resourceGetParameters3SchemaItems),
      ),
    }).annotate({ description: 'Resource log stream overrides' }),
  ),
})

export const putLogsStreamsResourceResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      endpoint: Schema.optionalKey(
        Schema.suspend(
          () =>
            Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesEndpoint,
        ),
      ),
      token: Schema.optionalKey(
        Schema.suspend(
          () =>
            Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesToken,
        ),
      ),
      setting: Schema.suspend(() => Paths1logs1streams1resourceGetParameters3SchemaItems),
    }),
  ),
})

export const deleteLogsStreamsResourceResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
})

export const getMetricsStreamOwnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Paths1metricsStream1OwnerIdPutResponses200ContentApplication1jsonSchema,
  ),
})

export const putMetricsStreamOwnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider: Schema.optionalKey(
        Schema.Literals([
          'BETTER_STACK',
          'GRAFANA',
          'DATADOG',
          'NEW_RELIC',
          'HONEYCOMB',
          'SIGNOZ',
          'GROUNDCOVER',
          'LOGFIRE',
          'CUSTOM',
        ]).annotate({ description: 'Provider to send metrics to' }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ description: 'The endpoint URL to stream metrics to' }),
      ),
      token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Authentication token for the metrics stream' }),
      ),
    }).annotate({ description: 'Input for creating or updating a metrics stream' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ownerId: Schema.String.annotate({ description: 'The ID of the owner' }),
      provider: Schema.suspend(
        () =>
          Paths1metricsStream1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesProvider,
      ),
      url: Schema.String.annotate({ description: 'The endpoint URL to stream metrics to' }),
    }),
  ),
})

export const deleteMetricsStreamOwnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })),
})

export const getMetricsCpuHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:30:30Z'] }),
      ),
      resolutionSeconds: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(30))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(60)))
        .annotate({ jsonSchemaExamples: [60] }),
      resource: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['srv-xxxxx,dpg-xxxxx,red-xxxxx'] }),
      ),
      service: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['srv-xxxxx'] })),
      project: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['prj-xxxxx'] })),
      environment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['evm-xxxxx'] }),
      ),
      instance: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['srv-xxxxx-yyyy'] }),
      ),
      aggregationMethod: Schema.optionalKey(Schema.Literals(['AVG', 'MAX', 'MIN'])),
      region: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['oregon'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        labels: Schema.Array(
          Schema.Struct({
            field: Schema.String.annotate({ jsonSchemaExamples: ['service'] }),
            value: Schema.String.annotate({ jsonSchemaExamples: ['srv-xxxxx'] }),
          }).annotate({ description: 'A time series datapoint label' }),
        ).annotate({ description: 'List of labels describing the time series' }),
        values: Schema.Array(
          Schema.Struct({
            timestamp: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2021-06-17T08:15:30Z'] }),
            value: Schema.Number.annotate({ jsonSchemaExamples: [1] }),
          }).annotate({ description: 'A time series datapoint value' }),
        ).annotate({ description: 'The values of the time series' }),
        unit: Schema.String.annotate({ jsonSchemaExamples: ['GB'] }),
      }).annotate({ description: 'A time series data point' }),
    ).annotate({ description: 'A collection of time series' }),
  ),
})

export const getMetricsCpuLimitHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:30:30Z'] }),
      ),
    }),
  ),
})

export const getMetricsCpuTargetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:30:30Z'] }),
      ),
    }),
  ),
})

export const getMetricsMemoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:30:30Z'] }),
      ),
    }),
  ),
})

export const getMetricsMemoryLimitHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:30:30Z'] }),
      ),
    }),
  ),
})

export const getMetricsMemoryTargetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:30:30Z'] }),
      ),
    }),
  ),
})

export const getMetricsHttpRequestsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:30:30Z'] }),
      ),
      aggregateBy: Schema.optionalKey(Schema.Literals(['statusCode', 'host'])),
    }),
  ),
})

export const getMetricsHttpLatencyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:30:30Z'] }),
      ),
      host: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['example.com'] })),
      path: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['/graphql'] })),
      quantile: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ jsonSchemaExamples: [0.99] }),
      ),
    }),
  ),
})

export const getMetricsBandwidthHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:30:30Z'] }),
      ),
      resource: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['srv-xxxxx'] })),
    }),
  ),
})

export const getMetricsBandwidthSourcesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:30:30Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            labels: Schema.optionalKey(
              Schema.Struct({
                resource: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['srv-abc123'] }),
                ),
                trafficSource: Schema.optionalKey(
                  Schema.Literals(['total', 'http', 'websocket', 'nat', 'privatelink']).annotate({
                    jsonSchemaExamples: ['http'],
                  }),
                ),
              }),
            ),
            values: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  timestamp: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      jsonSchemaExamples: [1709856000],
                    }),
                  ),
                  value: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
                }),
              ),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const getMetricsDiskUsageHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:30:30Z'] }),
      ),
    }),
  ),
})

export const getMetricsDiskCapacityHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:30:30Z'] }),
      ),
    }),
  ),
})

export const getMetricsInstanceCountHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:30:30Z'] }),
      ),
    }),
  ),
})

export const getMetricsActiveConnectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:30:30Z'] }),
      ),
      resource: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['dpg-xxxxx,red-xxxxx'] }),
      ),
    }),
  ),
})

export const getMetricsReplicationLagHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:30:30Z'] }),
      ),
      resource: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['dpg-xxxxx'] })),
    }),
  ),
})

export const getMetricsFiltersApplicationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:30:30Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        filter: Schema.optionalKey(Schema.Literal('instance')),
        values: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['srv-xxxxx-yyyy'] })),
        ),
      }),
    ).annotate({ description: 'A collection of filter values for application metrics' }),
  ),
})

export const getMetricsFiltersHttpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:30:30Z'] }),
      ),
      statusCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['200'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        filter: Schema.optionalKey(Schema.Literals(['host', 'statusCode'])),
        values: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['api.example.com'] })),
        ),
      }),
    ).annotate({ description: 'A collection of filter values for HTTP metrics' }),
  ),
})

export const getMetricsFiltersPathHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:30:30Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['/user/*'] })).annotate({
      description: 'A collection of suggested paths to filter by',
    }),
  ),
})

export const getMetricsTaskRunsQueuedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:30:30Z'] }),
      ),
      resource: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['tsk-xxxxx'] })),
    }),
  ),
})

export const getMetricsTaskRunsCompletedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-06-17T08:30:30Z'] }),
      ),
      state: Schema.optionalKey(Schema.Literals(['succeeded', 'failed'])),
      aggregateBy: Schema.optionalKey(Schema.Literal('state')),
    }),
  ),
})

export const getKeyValueHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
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
      region: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia'])
              .pipe(Schema.withDecodingDefaultType(Effect.succeed('oregon')))
              .annotate({ description: 'Defaults to "oregon"' }),
          ),
        ),
      ),
      createdBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ownerId: Schema.optionalKey(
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
      environmentId: Schema.optionalKey(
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
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(KeyValueWithCursorSchema)),
})

export const postKeyValueHandler = defineHandler({
  json: Schema.toStandardSchemaV1(KeyValuePOSTInputSchema),
  response: Schema.toStandardSchemaV1(KeyValueDetailSchema),
})

export const getKeyValueRedisIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ redisId: Schema.String })),
  response: Schema.toStandardSchemaV1(KeyValueDetailSchema),
})

export const deleteKeyValueRedisIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ redisId: Schema.String })),
})

export const patchKeyValueRedisIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ redisId: Schema.String })),
  json: Schema.toStandardSchemaV1(KeyValuePATCHInputSchema),
  response: Schema.toStandardSchemaV1(KeyValueDetailSchema),
})

export const getKeyValueRedisIdConnectionInfoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ redisId: Schema.String })),
  response: Schema.toStandardSchemaV1(KeyValueConnectionInfoSchema),
})

export const postKeyValueRedisIdSuspendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ redisId: Schema.String })),
})

export const postKeyValueRedisIdResumeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ redisId: Schema.String })),
})

export const getRedisHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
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
      region: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia'])
              .pipe(Schema.withDecodingDefaultType(Effect.succeed('oregon')))
              .annotate({ description: 'Defaults to "oregon"' }),
          ),
        ),
      ),
      createdBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ownerId: Schema.optionalKey(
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
      environmentId: Schema.optionalKey(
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
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RedisWithCursorSchema)),
})

export const postRedisHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RedisPOSTInputSchema),
  response: Schema.toStandardSchemaV1(RedisDetailSchema),
})

export const getRedisRedisIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ redisId: Schema.String })),
  response: Schema.toStandardSchemaV1(RedisDetailSchema),
})

export const deleteRedisRedisIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ redisId: Schema.String })),
})

export const patchRedisRedisIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ redisId: Schema.String })),
  json: Schema.toStandardSchemaV1(RedisPATCHInputSchema),
  response: Schema.toStandardSchemaV1(RedisDetailSchema),
})

export const getRedisRedisIdConnectionInfoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ redisId: Schema.String })),
  response: Schema.toStandardSchemaV1(RedisConnectionInfoSchema),
})

export const postRedisRedisIdSuspendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ redisId: Schema.String })),
})

export const postRedisRedisIdResumeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ redisId: Schema.String })),
})

export const getPostgresHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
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
      region: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia'])
              .pipe(Schema.withDecodingDefaultType(Effect.succeed('oregon')))
              .annotate({ description: 'Defaults to "oregon"' }),
          ),
        ),
      ),
      suspended: Schema.optionalKey(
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
      createdBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ownerId: Schema.optionalKey(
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
      environmentId: Schema.optionalKey(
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
      includeReplicas: Schema.String.check(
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
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PostgresWithCursorSchema)),
})

export const postPostgresHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PostgresPOSTInputSchema),
  response: Schema.toStandardSchemaV1(PostgresDetailSchema),
})

export const getPostgresPostgresIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })),
  response: Schema.toStandardSchemaV1(PostgresDetailSchema),
})

export const deletePostgresPostgresIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })),
})

export const patchPostgresPostgresIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })),
  json: Schema.toStandardSchemaV1(PostgresPATCHInputSchema),
  response: Schema.toStandardSchemaV1(PostgresDetailSchema),
})

export const getPostgresPostgresIdConnectionInfoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })),
  response: Schema.toStandardSchemaV1(PostgresConnectionInfoSchema),
})

export const getPostgresPostgresIdRecoveryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      recoveryStatus: Schema.Literals(['AVAILABLE', 'BACKUP_NOT_READY', 'NOT_AVAILABLE']).annotate({
        description: 'Availability of point-in-time recovery.',
      }),
      startsAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
})

export const postPostgresPostgresIdRecoveryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      restoreName: Schema.optionalKey(
        Schema.String.annotate({ description: 'Name of the new database.' }),
      ),
      restoreTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'The point in time to restore the database to. See `/recovery-info` for restore availability',
        }),
      ),
      datadogApiKey: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Datadog API key to use for monitoring the new database. Defaults to the API key of the original database. Use an empty string to prevent copying of the API key to the new database.',
        }),
      ),
      datadogSite: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Datadog region code to use for monitoring the new database. Defaults to the region code of the original database. Use an empty string to prevent copying of the region code to the new database.',
        }),
      ),
      plan: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The plan to use for the new database. Defaults to the same plan as the original database. Cannot be a lower tier plan than the original database.',
        }),
      ),
      environmentId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The environment to create the new database in. Defaults to the environment of the original database.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PostgresDetailSchema),
})

export const postPostgresPostgresIdSuspendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })),
})

export const postPostgresPostgresIdResumeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })),
})

export const postPostgresPostgresIdRestartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })),
})

export const postPostgresPostgresIdFailoverHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })),
})

export const getPostgresPostgresIdExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        id: Schema.String,
        createdAt: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ description: 'URL to download the Postgres export' }),
        ),
      }),
    ),
  ),
})

export const postPostgresPostgresIdExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })),
})

export const getPostgresPostgresIdCredentialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        username: Schema.optionalKey(Schema.String),
        default: Schema.optionalKey(Schema.Boolean),
        createdAt: Schema.optionalKey(Schema.String),
        openConnections: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
  ),
})

export const postPostgresPostgresIdCredentialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String.annotate({ description: 'Name of the new user.' }) }),
  ),
})

export const deletePostgresPostgresIdCredentialsUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ postgresId: Schema.String, username: Schema.String }),
  ),
})

export const getPostgresPostgresIdQueryProcessesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      processes: Schema.Array(
        Schema.Struct({
          pid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          databaseName: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          applicationName: Schema.optionalKey(Schema.String),
          clientAddr: Schema.optionalKey(Schema.String),
          backendStart: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          queryStart: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          state: Schema.optionalKey(Schema.String),
          waitEvent: Schema.optionalKey(Schema.String),
          waitEventType: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
          duration: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Duration of the query, in seconds.' }),
          ),
          isLeader: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this process is running against the primary instance of a highly available database.',
            }),
          ),
        }).annotate({ description: 'A single live process from pg_stat_activity.' }),
      ),
    }),
  ),
})

export const getPostgresPostgresIdQueryTopQueriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      topQueries: Schema.Array(
        Schema.Struct({
          queryId: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
          calls: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalTimeMs: Schema.optionalKey(Schema.Number),
          minTimeMs: Schema.optionalKey(Schema.Number),
          maxTimeMs: Schema.optionalKey(Schema.Number),
          meanTimeMs: Schema.optionalKey(Schema.Number),
          stddevTimeMs: Schema.optionalKey(Schema.Number),
          rows: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sharedBlocksHit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sharedBlocksRead: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sharedBlocksDirtied: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sharedBlocksWritten: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          localBlocksHit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          localBlocksRead: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          localBlocksDirtied: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          localBlocksWritten: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          tempBlocksRead: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          tempBlocksWritten: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }).annotate({ description: 'A single query from pg_stat_statements.' }),
      ),
    }),
  ),
})

export const getPostgresPostgresIdQuerySizesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      sizes: Schema.Array(
        Schema.Struct({
          Database: Schema.optionalKey(Schema.String),
          Schema: Schema.optionalKey(Schema.String),
          Table: Schema.optionalKey(Schema.String),
          Index: Schema.optionalKey(Schema.String),
          Bytes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }).annotate({ description: 'The size of an index, table, or database.' }),
      ),
    }),
  ),
})

export const getPostgresPostgresIdQueryTableScansHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ postgresId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      tableScans: Schema.Array(
        Schema.Struct({
          Database: Schema.optionalKey(Schema.String),
          Schema: Schema.optionalKey(Schema.String),
          Table: Schema.optionalKey(Schema.String),
          Scans: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }).annotate({ description: 'The number of sequential scans performed against a table.' }),
      ),
    }),
  ),
})

export const getProjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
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
      createdBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ownerId: Schema.optionalKey(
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
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ProjectWithCursorSchema)),
})

export const postProjectsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ProjectPOSTInputSchema),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const getProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const deleteProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
})

export const patchProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(ProjectPATCHInputSchema),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const getEnvironmentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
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
      projectId: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      createdBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ownerId: Schema.optionalKey(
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
      environmentId: Schema.optionalKey(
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
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EnvironmentWithCursorSchema)),
})

export const postEnvironmentsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EnvironmentPOSTInputSchema),
  response: Schema.toStandardSchemaV1(EnvironmentSchema),
})

export const getEnvironmentsEnvironmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ environmentId: Schema.String })),
  response: Schema.toStandardSchemaV1(EnvironmentSchema),
})

export const deleteEnvironmentsEnvironmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ environmentId: Schema.String })),
})

export const patchEnvironmentsEnvironmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ environmentId: Schema.String })),
  json: Schema.toStandardSchemaV1(EnvironmentPATCHInputSchema),
  response: Schema.toStandardSchemaV1(EnvironmentSchema),
})

export const postEnvironmentsEnvironmentIdResourcesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ environmentId: Schema.String })),
  json: Schema.toStandardSchemaV1(EnvironmentResourcesPOSTInputSchema),
  response: Schema.toStandardSchemaV1(EnvironmentSchema),
})

export const deleteEnvironmentsEnvironmentIdResourcesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ environmentId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      resourceIds: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.annotate({
              description:
                'The ID of an env group, a service, a Postgres database, or a Redis instance',
            }),
          ),
        ),
      ),
    }),
  ),
})

export const getEnvGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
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
      createdBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ownerId: Schema.optionalKey(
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
      environmentId: Schema.optionalKey(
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
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EnvGroupMetaSchema)),
})

export const postEnvGroupsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EnvGroupPOSTInputSchema),
  response: Schema.toStandardSchemaV1(EnvGroupSchema),
})

export const getEnvGroupsEnvGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ envGroupId: Schema.String })),
  response: Schema.toStandardSchemaV1(EnvGroupSchema),
})

export const deleteEnvGroupsEnvGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ envGroupId: Schema.String })),
})

export const patchEnvGroupsEnvGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ envGroupId: Schema.String })),
  json: Schema.toStandardSchemaV1(EnvGroupPATCHInputSchema),
  response: Schema.toStandardSchemaV1(EnvGroupSchema),
})

export const postEnvGroupsEnvGroupIdServicesServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ envGroupId: Schema.String, serviceId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(EnvGroupSchema),
})

export const deleteEnvGroupsEnvGroupIdServicesServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ envGroupId: Schema.String, serviceId: Schema.String }),
  ),
})

export const getEnvGroupsEnvGroupIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ envGroupId: Schema.String, envVarKey: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(EnvVarSchema),
})

export const putEnvGroupsEnvGroupIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ envGroupId: Schema.String, envVarKey: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(AddUpdateEnvVarInputSchema),
  response: Schema.toStandardSchemaV1(EnvGroupSchema),
})

export const deleteEnvGroupsEnvGroupIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ envGroupId: Schema.String, envVarKey: Schema.String }),
  ),
})

export const getEnvGroupsEnvGroupIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ envGroupId: Schema.String, envVarKey: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(SecretFileSchema),
})

export const putEnvGroupsEnvGroupIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ envGroupId: Schema.String, envVarKey: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ content: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(EnvGroupSchema),
})

export const deleteEnvGroupsEnvGroupIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ envGroupId: Schema.String, envVarKey: Schema.String }),
  ),
})

export const getMaintenanceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      resourceId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.annotate({
                description:
                  'The Id of a resource that can undergo maintenance (Id of a service, a Postgres instance, or a Redis instance)',
              }),
            ),
          ),
        ),
      ),
      ownerId: Schema.optionalKey(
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
      state: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'scheduled',
                'in_progress',
                'user_fix_required',
                'cancelled',
                'succeeded',
                'failed',
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Paths1maintenance1MaintenanceRunIDGetResponses200ContentApplication1jsonSchema),
  ),
})

export const getMaintenanceMaintenanceRunIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      maintenanceRunID: Schema.String.check(Schema.isPattern(/^mrn-[0-9a-z]{20}$/)).annotate({
        jsonSchemaExamples: ['mrn-cph1rs3idesc73a2b2mg'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
      resourceId: Schema.suspend(() => Paths1maintenanceGetParameters0SchemaItems),
    }),
  ),
})

export const patchMaintenanceMaintenanceRunIDHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      scheduledAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'The date-time at which the maintenance is scheduled to start. This must be before the pendingMaintenanceBy date-time.',
        }),
      ),
    }),
  ),
})

export const postMaintenanceMaintenanceRunIDTriggerHandler = defineHandler({})

export const getBuildSourcesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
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
      ownerId: Schema.optionalKey(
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
      projectId: Schema.optionalKey(Schema.String),
      includePreviews: Schema.String.check(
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
      createdBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        buildSource: Paths1buildSourcesPostResponses201ContentApplication1jsonSchema,
        cursor: Schema.String,
      }),
    ),
  ),
})

export const postBuildSourcesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ownerId: Schema.String,
      name: Schema.String,
      projectId: Schema.optionalKey(Schema.String),
      git: Schema.Struct({
        branch: Schema.optionalKey(Schema.String),
        buildCommand: Schema.optionalKey(Schema.String),
        buildFilter: Schema.optionalKey(
          Schema.suspend(
            () =>
              Paths1buildSources1BuildSourceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesGitPropertiesBuildFilter,
          ),
        ),
        dockerContext: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Directory passed to `docker build` as the build context, relative to the repository root. Only valid for the `docker` runtime. Defaults to ".".\n',
          }),
        ),
        dockerfilePath: Schema.optionalKey(Schema.String),
        runtime: Schema.Literals([
          'docker',
          'elixir',
          'go',
          'node',
          'python',
          'ruby',
          'rust',
        ]).annotate({
          description:
            'Build runtime for the build source. Static sites are not supported for build sources.\n',
        }),
        registryCredentialId: Schema.optionalKey(Schema.String),
        region: Schema.Literals(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia'])
          .pipe(Schema.withDecodingDefault(Effect.succeed('oregon')))
          .annotate({ description: 'Defaults to "oregon"' }),
        repoUrl: Schema.optionalKey(Schema.String),
        rootDir: Schema.optionalKey(Schema.String),
      }),
      image: Schema.optionalKey(
        Schema.Struct({
          ownerId: Schema.String,
          registryCredentialId: Schema.optionalKey(Schema.String),
          imageUrl: Schema.String,
        }),
      ),
      serviceIds: Schema.optionalKey(Schema.Array(Schema.String)),
      envVars: Schema.optionalKey(
        Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
      ),
      secretFiles: Schema.optionalKey(
        Schema.Array(
          Schema.suspend(
            () =>
              Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
          ),
        ).annotate({
          description: "Secret files for the build source's build. Only valid for `git` sources.\n",
        }),
      ),
      envGroupIds: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'IDs of env groups to link to the build source. Only valid for `git` sources; env groups must belong to the same workspace and must not be scoped to an environment.\n',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Paths1buildSources1BuildSourceIdParameters0Schema,
      name: Schema.String,
      ownerId: Schema.String.annotate({
        description: 'ID of the workspace this build source belongs to.',
      }),
      projectId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'ID of the project this build source is scoped to, if any.',
        }),
      ),
      git: Schema.optionalKey(
        Schema.suspend(
          () => Paths1buildSourcesPostRequestBodyContentApplication1jsonSchemaPropertiesGit,
        ).annotate({
          description:
            'Present when the build source is currently build-based. Mutually exclusive with `image`.\n',
        }),
      ),
      image: Schema.optionalKey(
        Schema.suspend(
          () => Paths1buildSourcesPostRequestBodyContentApplication1jsonSchemaPropertiesImage,
        ).annotate({
          description:
            'Present when the build source is currently image-based. Mutually exclusive with `git`.\n',
        }),
      ),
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
      serviceLinks: Schema.Array(
        Schema.Struct({ id: Schema.String, name: Schema.String }),
      ).annotate({ description: 'Services currently linked to this build source.' }),
    }),
  ),
})

export const getBuildSourcesBuildSourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ buildSourceId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Paths1buildSourcesPostResponses201ContentApplication1jsonSchema,
  ),
})

export const deleteBuildSourcesBuildSourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ buildSourceId: Schema.String })),
})

export const patchBuildSourcesBuildSourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ buildSourceId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      git: Schema.optionalKey(
        Schema.Struct({
          branch: Schema.optionalKey(Schema.String),
          buildCommand: Schema.optionalKey(Schema.String),
          buildFilter: Schema.optionalKey(
            Schema.Struct({
              paths: Schema.Array(Schema.String),
              ignoredPaths: Schema.Array(Schema.String),
            }).annotate({
              description:
                'Glob patterns matched against files changed by a commit. When set, a commit only triggers a build when at least one changed file matches `paths` and none match `ignoredPaths`. Useful for monorepos where a single repo backs many services.\n',
            }),
          ),
          dockerContext: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Directory passed to `docker build` as the build context, relative to the repository root. Only valid for the `docker` runtime.\n',
            }),
          ),
          dockerfilePath: Schema.optionalKey(Schema.String),
          runtime: Schema.optionalKey(
            Schema.Literals(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust']).annotate({
              description:
                'Build runtime for the build source. Static sites are not supported for build sources.\n',
            }),
          ),
          registryCredentialId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional reference to the registry credential for this build. Omit the field to leave the stored credential unchanged; send an empty string to clear it.\n',
            }),
          ),
          region: Schema.optionalKey(
            Schema.Literals(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia']).annotate({
              description:
                'Region for the build. Honored only when this PATCH performs an image→build transition; rejected on a pure build patch (the cluster is pinned for an existing build), and must match the prior build region when switching back to build after time as an external image. Defaults to "oregon" for first-time builds.\n',
            }),
          ),
          repoUrl: Schema.optionalKey(Schema.String),
          rootDir: Schema.optionalKey(Schema.String),
        }),
      ),
      image: Schema.optionalKey(
        Schema.Struct({
          imageUrl: Schema.optionalKey(Schema.String),
          registryCredentialId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional reference to the registry credential passed to the image repository to retrieve this image. Omit the field to leave the stored credential unchanged; send an empty string to clear it.\n',
            }),
          ),
        }).annotate({
          description:
            "Patch shape for a build source's image identity. Unset fields are left unchanged on the underlying image reference. ownerId is intentionally omitted — a build source's owner is fixed at creation, and changing the image's owner would amount to a different identity.\n",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Paths1buildSourcesPostResponses201ContentApplication1jsonSchema,
  ),
})

export const getBuildSourcesBuildSourceIdBuildsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        build:
          Paths1buildSources1BuildSourceId1builds1BuildIdGetResponses200ContentApplication1jsonSchema,
        cursor: Schema.String,
      }),
    ),
  ),
})

export const postBuildSourcesBuildSourceIdBuildsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      clearCache: Schema.Literals(['clear', 'do_not_clear'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('do_not_clear')))
        .annotate({
          description:
            "If `clear`, Render clears the build source's build cache before building. This can be useful if you're experiencing issues with your build.",
        }),
      deploy: Schema.optionalKey(
        Schema.Struct({
          serviceScope: Schema.Literals(['autodeploy_only', 'none', 'custom']).annotate({
            description:
              'Which linked services the build deploys to:\n\n- `autodeploy_only`: every linked service with autodeploy on, including services set to deploy after CI checks pass. Services with autodeploy off do not get a deploy.\n- `none`: no services. The build runs and deploys nothing.\n- `custom`: the linked services in `serviceIds`, regardless of their autodeploy setting.\n',
          }),
          serviceIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'IDs of the linked services to deploy to. Required when `serviceScope` is `custom`, and not allowed with the other scopes. You must be authorized to trigger a deploy for each service that you include in this list.\n',
            }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 =
        Paths1buildSources1BuildSourceId1builds1BuildIdGetResponses200ContentApplication1jsonSchema
      const M1 = Schema.Struct({
        deploys: Schema.Array(
          Schema.Struct({ serviceId: Schema.String, deployId: Schema.String }),
        ).annotate({ description: 'The deploys that the build started, one for each service.' }),
        skippedServices: Schema.Array(
          Schema.Struct({
            serviceId: Schema.String,
            reason: Schema.Literals(['suspended', 'deploys_shut_off']).annotate({
              description:
                "Why the service did not get a deploy:\n\n- `suspended`: the service is suspended.\n- `deploys_shut_off`: Render has temporarily paused deploys for the service's plan tier.\n",
            }),
          }),
        ).annotate({
          description:
            'Services in `deploy.serviceScope` that did not get a deploy, with the reason for each. The build still runs for the other services. For `autodeploy_only`, suspended services are not listed.\n',
        }),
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
    })(),
  ),
})

export const getBuildSourcesBuildSourceIdBuildsBuildIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ buildId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Paths1buildSources1BuildSourceId1builds1BuildIdParameters1Schema,
      buildSourceId: Paths1buildSources1BuildSourceIdParameters0Schema,
      buildRun: Schema.optionalKey(
        Schema.Struct({
          id: Schema.String,
          status: Schema.optionalKey(
            Schema.Literals([
              'created',
              'inProgress',
              'succeeded',
              'failed',
              'canceled',
              'unknown',
            ]),
          ),
          buildStartedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          buildFinishedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          runtime: Schema.optionalKey(
            Schema.Literals(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust']),
          ),
          commitId: Schema.optionalKey(Schema.String),
          commitUrl: Schema.optionalKey(Schema.String),
        }).annotate({
          description:
            'The Render build run that produced this build. Present when the build source is currently build-based. Mutually exclusive with `image`.\n',
        }),
      ),
      image: Schema.optionalKey(
        Schema.Struct({
          imageVersionId: Schema.optionalKey(Schema.String),
          SHA: Schema.optionalKey(Schema.String),
          ref: Schema.optionalKey(Schema.String),
          imageUrl: Schema.optionalKey(Schema.String),
          registryCredentialId: Schema.optionalKey(Schema.String),
        }).annotate({
          description:
            'Present when the build source is currently image-based. Mutually exclusive with `buildRun`.\n',
        }),
      ),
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
      assetsDeletedAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
})

export const getBuildSourcesBuildSourceIdEnvVarsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EnvVarWithCursorSchema)),
})

export const putBuildSourcesBuildSourceIdEnvVarsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EnvVarWithCursorSchema)),
})

export const getBuildSourcesBuildSourceIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ envVarKey: Schema.String })),
  response: Schema.toStandardSchemaV1(EnvVarSchema),
})

export const putBuildSourcesBuildSourceIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ envVarKey: Schema.String })),
  json: Schema.toStandardSchemaV1(AddUpdateEnvVarInputSchema),
  response: Schema.toStandardSchemaV1(EnvVarSchema),
})

export const deleteBuildSourcesBuildSourceIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ envVarKey: Schema.String })),
})

export const getBuildSourcesBuildSourceIdSecretFilesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SecretFileWithCursorSchema)),
})

export const putBuildSourcesBuildSourceIdSecretFilesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.suspend(
        () => Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SecretFileWithCursorSchema)),
})

export const getBuildSourcesBuildSourceIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ envVarKey: Schema.String })),
  response: Schema.toStandardSchemaV1(SecretFileSchema),
})

export const putBuildSourcesBuildSourceIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ envVarKey: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Struct({ content: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(SecretFileSchema),
})

export const deleteBuildSourcesBuildSourceIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ envVarKey: Schema.String })),
})

export const postBuildSourcesBuildSourceIdEnvGroupsEnvGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ envGroupId: Schema.String })),
  response: Schema.toStandardSchemaV1(EnvGroupSchema),
})

export const deleteBuildSourcesBuildSourceIdEnvGroupsEnvGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ envGroupId: Schema.String })),
})

export const getWebhooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      ownerId: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(WebhookWithCursorSchema)),
})

export const postWebhooksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ownerId: Schema.String.annotate({
        description:
          'The ID of the owner (team or personal user) whose resources should be returned',
      }),
      url: Schema.String,
      name: Schema.String,
      enabled: Schema.Boolean,
      eventFilter: Schema.Array(
        Schema.suspend(
          () => Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesType,
        ),
      ).annotate({
        description:
          'The event types that will trigger the webhook. An empty list means all event types will trigger the webhook.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Paths1webhooks1WebhookIdParameters0Schema,
      url: Schema.String,
      name: Schema.String,
      secret: Schema.String,
      enabled: Schema.Boolean,
      eventFilter: Schema.suspend(
        () => Paths1webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventFilter,
      ),
    }),
  ),
})

export const getWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      webhookId: Schema.String.check(Schema.isPattern(/^whk-[0-9a-z]{20}$/)).annotate({
        jsonSchemaExamples: ['whk-d04m9b1r0fns73ckp94f'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Paths1webhooksPostResponses201ContentApplication1jsonSchema),
})

export const deleteWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      webhookId: Schema.String.check(Schema.isPattern(/^whk-[0-9a-z]{20}$/)).annotate({
        jsonSchemaExamples: ['whk-d04m9b1r0fns73ckp94f'],
      }),
    }),
  ),
})

export const patchWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      webhookId: Schema.String.check(Schema.isPattern(/^whk-[0-9a-z]{20}$/)).annotate({
        jsonSchemaExamples: ['whk-d04m9b1r0fns73ckp94f'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      url: Schema.optionalKey(Schema.String),
      enabled: Schema.optionalKey(Schema.Boolean),
      eventFilter: Schema.optionalKey(
        Schema.suspend(
          () => Paths1webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventFilter,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Paths1webhooksPostResponses201ContentApplication1jsonSchema),
})

export const getWebhooksWebhookIdEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sentBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      sentAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(WebhookEventWithCursorSchema)),
})

export const getWorkflowsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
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
      ownerId: Schema.optionalKey(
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
      workflowID: Schema.optionalKey(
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
      environmentId: Schema.optionalKey(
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
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(WorkflowWithCursorSchema)),
})

export const postWorkflowsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String,
      ownerId: Schema.String,
      buildConfig: Schema.Struct({
        branch: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The branch to use for the build, if applicable.',
          }),
        ),
        buildCommand: Schema.String.annotate({
          description:
            'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
        }),
        repo: Schema.String.check(Schema.isPattern(/\S/)).annotate({
          description: 'The repository URL to use for the build. Cannot be blank.',
        }),
        rootDir: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The root directory of the repository to use for the build, if applicable.',
          }),
        ),
        runtime: Schema.suspend(
          () =>
            Paths1workflows1WorkflowIdPatchRequestBodyContentApplication1jsonSchemaPropertiesBuildConfigPropertiesRuntime,
        ),
      }),
      runCommand: Schema.String.check(Schema.isPattern(/\S/)).annotate({
        description: 'The command to run the workflow. Cannot be blank.',
      }),
      region: Schema.Literals(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('oregon')))
        .annotate({ description: 'Defaults to "oregon"' }),
      autoDeployTrigger: Schema.Literals(['commit', 'off', 'checksPass'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('commit')))
        .annotate({
          description:
            'Controls autodeploy behavior. "commit" deploys when a commit is pushed to the branch. "checksPass" waits for CI checks to pass before deploying. "off" disables autodeploy.',
        }),
      envVars: Schema.optionalKey(
        Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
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
      buildConfig: Schema.suspend(
        () => Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesBuildConfig,
      ),
      runCommand: Schema.String.annotate({ description: 'Command to run the workflow.' }),
      region: Schema.suspend(
        () => Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesRegion,
      ),
      environmentId: Schema.optionalKey(Schema.String),
      slug: Schema.optionalKey(Schema.String),
      autoDeployTrigger: Schema.optionalKey(
        Schema.suspend(
          () =>
            Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
        ),
      ),
      defaultVersionId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'ID of the workflow version that new task runs use by default. Omitted until a version has been registered.',
        }),
      ),
    }),
  ),
})

export const getWorkflowsWorkflowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workflowId: Schema.String })),
  response: Schema.toStandardSchemaV1(Paths1workflowsPostResponses201ContentApplication1jsonSchema),
})

export const deleteWorkflowsWorkflowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workflowId: Schema.String })),
})

export const patchWorkflowsWorkflowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workflowId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      buildConfig: Schema.optionalKey(
        Schema.Struct({
          branch: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The branch to use for the build, if applicable.',
            }),
          ),
          buildCommand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
            }),
          ),
          repo: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/\S/)).annotate({
              description: 'The repository URL to use for the build. Cannot be blank.',
            }),
          ),
          rootDir: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The root directory of the repository to use for the build, if applicable.',
            }),
          ),
          runtime: Schema.optionalKey(
            Schema.Literals(['elixir', 'go', 'node', 'python', 'ruby']).annotate({
              description: 'The runtime environment for the workflow (e.g., node, python, etc.).',
            }),
          ),
        }).annotate({
          description:
            "A partial update to a workflow's build config. Every field is optional; omitted fields are left unchanged.",
        }),
      ),
      runCommand: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/\S/)).annotate({
          description: 'The command to run the workflow. Cannot be blank.',
        }),
      ),
      autoDeployTrigger: Schema.optionalKey(
        Schema.suspend(
          () =>
            Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Paths1workflowsPostResponses201ContentApplication1jsonSchema),
})

export const getWorkflowversionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ownerId: Schema.optionalKey(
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
      workflowID: Schema.optionalKey(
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
      workflowVersionId: Schema.optionalKey(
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
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(WorkflowVersionWithCursorSchema)),
})

export const postWorkflowversionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ workflowId: Schema.String, commit: Schema.optionalKey(Schema.String) }),
  ),
})

export const getWorkflowversionsWorkflowVersionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workflowVersionId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      workflowId: Schema.String,
      name: Schema.String,
      createdAt: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      status: Schema.Literals([
        'created',
        'building',
        'registering',
        'build_failed',
        'registration_failed',
        'ready',
      ]),
    }),
  ),
})

export const getTasksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ownerId: Schema.optionalKey(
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
      taskSlug: Schema.optionalKey(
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
      workflowVersionId: Schema.optionalKey(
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
      workflowId: Schema.optionalKey(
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
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TaskWithCursorSchema)),
})

export const getTasksTaskIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      name: Schema.String,
      createdAt: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      workflowId: Schema.optionalKey(Schema.String),
      workflowVersionId: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getTaskRunsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      rootTaskRunId: Schema.optionalKey(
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
      ownerId: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TaskRunWithCursorSchema)),
})

export const postTaskRunsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      task: Schema.String.check(Schema.isPattern(/\S/)).annotate({
        description:
          'A task slug in the format workflow-slug/task-name. An optional version can be appended (workflow-slug/task-name:version). If no version is provided, the latest version is used. Cannot be blank.',
        jsonSchemaExamples: ['my-workflow-slug/my-task, my-workflow-slug/my-task:SHA123'],
      }),
      input: Schema.Union([
        Schema.Array(Schema.Unknown).annotate({
          description: 'Positional arguments passed to the task function',
        }),
        Schema.Record(Schema.String, Schema.Unknown).annotate({
          description: 'Named parameters passed to the task function as keyword arguments',
        }),
      ]).annotate({
        description:
          'Input data for a task. Can be either an array (for positional arguments) or an object (for named parameters).',
      }),
      idempotencyKey: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({
          description:
            "A client-generated key that makes starting a task run safe to retry. Repeating a request with the same key within 24 hours returns the task run that the first request started instead of starting another one; the repeated request's input is ignored. Keys are scoped to a workflow. Omit the key to always start a new run.",
          jsonSchemaExamples: ['6b2f1f7a-6a0e-4f6f-9d1a-2b1d0d5f6c11'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      taskId: Schema.String,
      status: Schema.suspend(
        () => Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
      ),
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
      parentTaskRunId: Schema.String,
      parentTaskAttempt: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The 0-indexed attempt of the parent task run that spawned this task run. Omitted for root task runs and for task runs created before this field was introduced.',
        }),
      ),
      rootTaskRunId: Schema.String,
      retries: Schema.Number.check(Schema.isInt()),
      attempts: Schema.Array(
        Schema.Struct({
          taskRunId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the task run this attempt belongs to.',
            }),
          ),
          attempt: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The 0-indexed attempt number.',
          }),
          status: Schema.suspend(
            () =>
              Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
          ),
          enqueuedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          startedAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          completedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    }),
  ),
})

export const getTaskRunsEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      taskRunIds: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).annotate({ jsonSchemaExamples: [['trn-1234', 'trn-5678']] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ accept: Schema.optionalKey(Schema.Literal('text/event-stream')) }),
  ),
})

export const getTaskRunsTaskRunIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskRunId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      taskId: Schema.String,
      status: Schema.Literals([
        'pending',
        'running',
        'completed',
        'succeeded',
        'failed',
        'canceled',
        'paused',
        'suspended',
        'sleeping',
      ]),
      results: Schema.Array(Schema.Unknown),
      error: Schema.optionalKey(
        Schema.String.annotate({ description: 'Error message if the task run failed.' }),
      ),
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
      input: Schema.suspend(
        () => Paths1taskRunsPostRequestBodyContentApplication1jsonSchemaPropertiesInput,
      ),
      parentTaskRunId: Schema.String,
      parentTaskAttempt: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The 0-indexed attempt of the parent task run that spawned this task run. Omitted for root task runs and for task runs created before this field was introduced.',
        }),
      ),
      rootTaskRunId: Schema.String,
      retries: Schema.Number.check(Schema.isInt()),
      attempts: Schema.Array(
        Schema.Struct({
          taskRunId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the task run this attempt belongs to.',
            }),
          ),
          attempt: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The 0-indexed attempt number.',
          }),
          status: Schema.suspend(
            () =>
              Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
          ),
          enqueuedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          startedAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          completedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          error: Schema.optionalKey(
            Schema.String.annotate({ description: 'Error message if the task attempt failed.' }),
          ),
          results: Schema.optionalKey(
            Schema.suspend(
              () =>
                Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesResults,
            ),
          ),
        }),
      ),
    }),
  ),
})

export const deleteTaskRunsTaskRunIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskRunId: Schema.String })),
})

export const getFlowsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ownerId: Schema.optionalKey(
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
      flowSlug: Schema.optionalKey(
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
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(FlowWithCursorSchema)),
})

export const getFlowsFlowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ flowId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['flw-d0hp8fs9c44c73a6f1qg'] }),
      name: Schema.String,
      createdAt: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      workflowId: Schema.optionalKey(Schema.String),
      workflowVersionId: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getFlowRunsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      flowId: Schema.optionalKey(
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
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'pending',
                'running',
                'succeeded',
                'failed',
                'canceled',
                'paused',
                'suspended',
                'sleeping',
              ]).annotate({ description: 'The status of a flow run.' }),
            ),
          ),
        ),
      ),
      ownerId: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(FlowRunWithCursorSchema)),
})

export const postFlowRunsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      flow: Schema.String.check(Schema.isPattern(/\S/)).annotate({
        description:
          'A flow slug in the format workflow-slug/flow-name. An optional version can be appended (workflow-slug/flow-name:version). If no version is provided, the latest version is used. Cannot be blank.',
        jsonSchemaExamples: ['my-workflow-slug/my-flow'],
      }),
      input: Schema.Union([
        Schema.Array(Schema.Unknown).annotate({
          description: 'Positional arguments passed to the flow function',
        }),
        Schema.Record(Schema.String, Schema.Unknown).annotate({
          description: 'Named parameters passed to the flow function as keyword arguments',
        }),
      ]).annotate({
        description:
          'Input data for a flow. Can be either an array (for positional arguments) or an object (for named parameters).',
      }),
      idempotencyKey: Schema.optionalKey(
        Schema.suspend(
          () => Paths1taskRunsPostRequestBodyContentApplication1jsonSchemaPropertiesIdempotencyKey,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['frn-d0hp8fs9c44c73a6f1qg'] }),
      flowId: Schema.String.annotate({ jsonSchemaExamples: ['flw-d0hp8fs9c44c73a6f1qg'] }),
      status: Schema.suspend(() => Paths1flowRunsGetParameters4SchemaItems),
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
    }),
  ),
})

export const getFlowRunsFlowRunIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ flowRunId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['frn-d0hp8fs9c44c73a6f1qg'] }),
      flowId: Schema.String.annotate({ jsonSchemaExamples: ['flw-d0hp8fs9c44c73a6f1qg'] }),
      status: Schema.suspend(() => Paths1flowRunsGetParameters4SchemaItems),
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
      input: Schema.suspend(
        () => Paths1flowRunsPostRequestBodyContentApplication1jsonSchemaPropertiesInput,
      ),
      results: Schema.Array(Schema.Unknown),
      error: Schema.optionalKey(
        Schema.String.annotate({ description: 'Error message if the flow run failed.' }),
      ),
      errorDetails: Schema.optionalKey(
        Schema.Struct({
          code: Schema.Literals([
            'flow_determinism_error',
            'flow_step_limit_exceeded',
            'flow_payload_too_large',
            'flow_history_too_large',
          ]),
          message: Schema.String,
          seq: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          subKey: Schema.optionalKey(Schema.String),
          flowAttempt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          kind: Schema.optionalKey(Schema.Literals(['input_hash', 'type', 'unknown_type'])),
          expected: Schema.optionalKey(Schema.String),
          actual: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          value: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
      attempts: Schema.Array(
        Schema.Struct({
          attempt: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The 0-indexed attempt number.',
          }),
          status: Schema.suspend(() => Paths1flowRunsGetParameters4SchemaItems),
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
          error: Schema.optionalKey(
            Schema.String.annotate({ description: 'Error message if the attempt failed.' }),
          ),
        }),
      ).annotate({
        description:
          "The flow run's attempts. A flow run gets a new attempt when it resumes after its process is interrupted; it replays completed steps instead of rerunning them.",
      }),
    }),
  ),
})

export const deleteFlowRunsFlowRunIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ flowRunId: Schema.String })),
})

export const postFlowRunsFlowRunIdSignalsChannelNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelName: Schema.String.check(
        Schema.isPattern(/^[A-Za-z0-9 ._-]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      payload: Schema.optionalKey(
        Schema.NullOr(Schema.Unknown).annotate({
          description:
            'The JSON value the flow receives with the signal, up to 250 KB once whitespace is removed. Omit it, or send null, to deliver a signal with no value.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      flowRunId: Schema.String.annotate({ jsonSchemaExamples: ['frn-d0hp8fs9c44c73a6f1qg'] }),
      channelName: Schema.String.annotate({ jsonSchemaExamples: ['approval'] }),
      id: Schema.String.annotate({
        description: 'The ID of the delivered signal.',
        jsonSchemaExamples: ['019a7c1e-6f2b-7c3d-9a41-2f6c8e0b5d17'],
      }),
    }),
  ),
})

export const getFlowRunsFlowRunIdStepsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      steps: Schema.Array(
        Schema.Struct({
          seq: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description:
              "The step's position in the flow run. Steps are numbered densely in the order the flow started them.",
          }),
          stepKey: Schema.String.annotate({ description: "The SDK's key for the step." }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "For inline steps, the function's name. For detached steps, the task's registered name. Omitted for sleep steps.",
            }),
          ),
          type: Schema.suspend(
            () =>
              Paths1flowRuns1FlowRunId1steps1StepSeqGetResponses200ContentApplication1jsonSchemaPropertiesType,
          ),
          status: Schema.suspend(
            () =>
              Paths1flowRuns1FlowRunId1steps1StepSeqGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
          ),
          startedAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          completedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          wakeAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'For sleep steps, when the sleep ends.' }),
          ),
          childTaskRunId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'For detached steps, the ID of the task run the step started.',
              jsonSchemaExamples: ['trn-d0hp8fs9c44c73a6f1qg'],
            }),
          ),
        }),
      ),
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Pass as the `cursor` query parameter to fetch the next page. Absent on the last page.',
        }),
      ),
      hasMore: Schema.Boolean.annotate({
        description: 'Whether another page of steps follows this one.',
      }),
    }),
  ),
})

export const getFlowRunsFlowRunIdStepsStepSeqHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      stepSeq: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      stepKey: Schema.optionalKey(Schema.String),
      includeAttempts: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      failedAttempts: Schema.optionalKey(
        Schema.Array(
          Schema.suspend(
            () =>
              Paths1flowRuns1FlowRunId1steps1StepSeq1attempts1AttemptGetResponses200ContentApplication1jsonSchemaAllOf0,
          ),
        ),
      ),
      seq: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          "The step's position in the flow run. Steps are numbered densely in the order the flow started them.",
      }),
      stepKey: Schema.String.annotate({ description: "The SDK's key for the step." }),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "For inline steps, the function's name. For detached steps, the task's registered name. Omitted for sleep steps.",
        }),
      ),
      type: Schema.Literals(['inline', 'detached', 'sleep']).annotate({
        description:
          "The kind of step. `inline` runs a function inside the flow's process and retries in place. `detached` runs a registered task as its own task run. `sleep` is a durable sleep.",
      }),
      status: Schema.Literals(['running', 'succeeded', 'failed']).annotate({
        description: '`running` until the step records an outcome, then `succeeded` or `failed`.',
      }),
      startedAt: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      completedAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      wakeAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'For sleep steps, when the sleep ends.' }),
      ),
      childTaskRunId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'For detached steps, the ID of the task run the step started.',
          jsonSchemaExamples: ['trn-d0hp8fs9c44c73a6f1qg'],
        }),
      ),
      input: Schema.optionalKey(
        Schema.Unknown.annotate({
          description: "The step's input. For detached steps, the input of the child task run.",
        }),
      ),
      result: Schema.optionalKey(
        Schema.NullOr(Schema.Unknown).annotate({
          description:
            "The step's result. Present only when the step succeeded; null when the step returned no value.",
        }),
      ),
      error: Schema.optionalKey(
        Schema.String.annotate({ description: 'Error message if the step failed.' }),
      ),
    }),
  ),
})

export const getFlowRunsFlowRunIdStepsStepSeqAttemptsAttemptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      attempt: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
        Schema.isLessThanOrEqualToBigInt(4294967295n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ...Schema.Struct({
        attempt: Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(4294967295n),
          ),
        flowAttempt: Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(4294967295n),
          ),
        startedAt: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        completedAt: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        retryAt: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }).fields,
      ...Schema.Struct({ error: Schema.String }).fields,
    }),
  ),
})

export const getSandboxesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ownerId: Schema.String,
      sandboxGroupId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^sbg-[0-9a-v]{20}$/)).annotate({
          description: 'The ID of the sandbox group.',
          jsonSchemaExamples: ['sbg-cph1rs3idesc73a2b2mg'],
        }),
      ),
      name: Schema.optionalKey(Schema.String),
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'creating',
                'running',
                'suspending',
                'suspended',
                'resuming',
                'errored',
                'terminated',
              ]).annotate({ description: "The sandbox's current status." }),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SandboxWithCursorSchema)),
})

export const postSandboxesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ownerId: Schema.String.annotate({
        description: 'The ID of the workspace the sandbox belongs to.',
      }),
      sandboxGroupId: Schema.optionalKey(
        Paths1sandboxesGetParameters1Schema.annotate({
          description:
            "The ID of the sandbox group to create the sandbox in. Defaults to the workspace's default group.",
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ).annotate({
          description:
            'A label for the sandbox, such as `my-agent`, up to 64 characters. Names do not have to be unique; use the sandbox ID to identify a specific sandbox. Must not start with `sbx-`.\n',
        }),
      ),
      networkPolicy: Schema.Struct({
        type: Schema.optionalKey(
          Schema.Literals(['allow-all', 'deny-all', 'allow-list'])
            .annotate({
              description:
                'How Render handles outbound traffic from the sandbox. The `allow-list` policy requires `rules`.',
            })
            .annotate({
              description:
                "How Render handles outbound traffic from the sandbox. The `allow-list` policy requires `rules`. Required unless `default` is provided. If `networkPolicy` is omitted, defaults to `allow-all`, or to the source sandbox's policy when creating a sandbox from a snapshot.\n",
            }),
        ),
        default: Schema.optionalKey(
          Schema.suspend(
            () =>
              Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesTypeAllOf0,
          ).annotate({
            description: 'A deprecated alias for `type`. Use `type` instead.',
            jsonSchemaDeprecated: true,
          }),
        ),
        rules: Schema.Array(
          Schema.Struct({
            domain: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 253, {
                expected: 'a string of at most 253 characters',
              }),
            ).annotate({
              description:
                'The hostname this rule allows, up to 253 characters. Matching is exact: `foo.local` does not match `api.foo.local`. Use a separate rule or `*.foo.local` for subdomains. A wildcard is allowed only as the leftmost label.\n',
              jsonSchemaExamples: ['*.bar.local'],
            }),
            protocol: Schema.Literal('https')
              .pipe(Schema.withDecodingDefault(Effect.succeed('https')))
              .annotate({
                description:
                  'The protocol allowed for this destination. Defaults to `https`. The `allow-list` policy blocks outbound traffic that uses other protocols.',
              }),
          }).annotate({
            description:
              'A destination that sandboxes can access when the network policy is `allow-list`.',
          }),
        )
          .check(Schema.isMaxLength(100))
          .annotate({
            description:
              'Destinations the sandbox may reach, required when the policy is `allow-list` and rejected otherwise. Each domain may be listed once.\n',
          }),
      }).annotate({
        description:
          'The outbound traffic policy to apply to the sandbox. Provide `type` or its deprecated alias `default`. If both are provided, they must match.\n',
      }),
      plan: Schema.optionalKey(
        Schema.Union([
          Schema.Literals([
            'starter',
            'standard',
            'pro',
            '1c-2g',
            '2c-4g',
            '4c-8g',
            '8c-16g',
          ]).annotate({
            description:
              'The compute plan for the sandbox. The `starter`, `standard`, and `pro` plans are deprecated.',
          }),
          Schema.String,
        ]).annotate({
          description: 'The compute plan for the sandbox. See `sandboxPlan` for known values.',
        }),
      ),
      timeoutSeconds: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The maximum time the sandbox can run continuously, in seconds. The sandbox terminates when this time elapses. If the sandbox is suspended and later resumed, this timeout restarts.\n\nUse 0 to disable the runtime timeout. Positive values must be between 60 and 2592000 (30 days). Defaults to 86400, or to the source sandbox's runtime timeout when creating a sandbox from a snapshot.\n",
        }),
      ),
      idleTimeoutSeconds: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(86400),
        ).annotate({
          description:
            "The number of seconds of inactivity before Render suspends the sandbox. Use 0 to disable automatic idle suspension. Positive values must be between 60 and 86400. Defaults to 900, or to the source sandbox's idle timeout when creating a sandbox from a snapshot.\n",
        }),
      ),
      env: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description: 'The environment variables to set when creating the sandbox.',
        }),
      ),
      snapshotId: Schema.optionalKey(
        Paths1sandboxGroups1SandboxGroupId1snapshots1SnapshotIdParameters1Schema.annotate({
          description:
            "The ID of the snapshot to create the sandbox from instead of the base image. The snapshot must be `available` and belong to the same sandbox group. For a `runtime` snapshot, `plan` must match the snapshot's plan. The new sandbox inherits the source sandbox's network policy, timeout, and idle timeout. Provide `networkPolicy`, `timeoutSeconds`, or `idleTimeoutSeconds` to override these settings.\n",
        }),
      ),
      snapshotName: Schema.optionalKey(
        Schema.suspend(
          () =>
            Paths1sandboxes1SandboxId1snapshotsPostRequestBodyContentApplication1jsonSchemaPropertiesName,
        ).annotate({
          description:
            'The name of the snapshot to create the sandbox from. Uses the most recently created snapshot with this name in the sandbox group that is `available` and unexpired. Cannot be combined with `snapshotId`. The same restore requirements as `snapshotId` apply.\n',
        }),
      ),
      buildId: Schema.optionalKey(
        Paths1sandboxGroups1SandboxGroupId1builds1BuildIdParameters1Schema.annotate({
          description:
            'The ID of the build to create the sandbox from instead of the base image. The build must have succeeded and belong to the same sandbox group. Cannot be combined with `buildName`, `snapshotId`, or `snapshotName`.\n',
        }),
      ),
      buildName: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({
          description:
            'The name of the build to create the sandbox from instead of the base image. Uses the newest successful build with this name in the sandbox group. Cannot be combined with `buildId`, `snapshotId`, or `snapshotName`.\n',
        }),
      ),
    }).annotate({
      description:
        'The sandbox to create, including its compute plan, network policy, and optional source build or snapshot.',
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ...Schema.Struct({
        id: Paths1sandboxes1SandboxIdParameters0Schema,
        name: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The label set when the sandbox was created.',
          }),
        ),
        sandboxGroupId: Schema.optionalKey(
          Paths1sandboxesGetParameters1Schema.annotate({
            description: 'The ID of the sandbox group this sandbox belongs to.',
          }),
        ),
        status: Schema.suspend(() => Paths1sandboxesGetParameters5SchemaItems),
        plan: Schema.Union([
          Schema.suspend(
            () => Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesPlanAnyOf0,
          ),
          Schema.String,
        ]).annotate({
          description: "The sandbox's compute plan. See `sandboxPlan` for known values.",
        }),
        networkPolicy: Schema.Struct({
          type: Schema.suspend(
            () =>
              Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesTypeAllOf0,
          ).annotate({
            description:
              'How Render handles outbound traffic from the sandbox. The `allow-list` policy requires `rules`.',
          }),
          default: Schema.optionalKey(
            Schema.suspend(
              () =>
                Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesTypeAllOf0,
            ).annotate({
              description:
                'A deprecated alias for `type`, returned with the same value. Read `type` instead.',
              jsonSchemaDeprecated: true,
            }),
          ),
          rules: Schema.optionalKey(
            Schema.Array(
              Schema.suspend(
                () =>
                  Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesRulesItems,
              ),
            )
              .check(Schema.isMaxLength(100))
              .annotate({
                description:
                  'Destinations the sandbox may reach, present when `type` is `allow-list` and absent otherwise. Each domain may be listed once.\n',
              }),
          ),
        }).annotate({ description: 'The policy that controls outbound traffic from the sandbox.' }),
        region: Schema.String.annotate({
          description: 'The Render region where the sandbox runs.',
          jsonSchemaExamples: ['oregon'],
        }),
        timeoutSeconds: Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The maximum time the sandbox can run continuously, in seconds. The sandbox terminates when this time elapses. If the sandbox is suspended and later resumed, this timeout restarts. A value of 0 disables the runtime timeout.\n',
          jsonSchemaExamples: [86400],
        }),
        idleTimeoutSeconds: Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The number of seconds of inactivity before Render suspends the sandbox. A value of 0 disables automatic idle suspension.',
          jsonSchemaExamples: [900],
        }),
        createdAt: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'The timestamp when the sandbox was created, in ISO 8601 format.',
          jsonSchemaExamples: ['2026-04-01T18:30:00Z'],
        }),
        terminatedAt: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ).annotate({
            description:
              'The timestamp when the sandbox was terminated, in ISO 8601 format. Null if the sandbox has not been terminated.',
          }),
        ),
      }).annotate({
        description:
          'An isolated compute environment for running code, executing commands, and transferring files.',
      }).fields,
      ...Schema.Struct({}).fields,
    }),
  ),
})

export const getSandboxesSandboxIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sandboxId: Schema.String.check(Schema.isPattern(/^sbx-[0-9a-v]{25}$/)).annotate({
        description: 'The ID of the sandbox.',
        jsonSchemaExamples: ['sbx-1cd4gcph1rs3idesc73a2b2mg'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Paths1sandboxesPostResponses201ContentApplication1jsonSchema),
})

export const getSandboxesSandboxIdExecsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ExecutionWithCursorSchema)),
})

export const getSandboxesSandboxIdExecsExecIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      execId: Schema.String.check(Schema.isPattern(/^exe-[0-9a-v]{20}$/)).annotate({
        description: 'The ID of the sandbox execution.',
        jsonSchemaExamples: ['exe-cph1rs3idesc73a2b2mg'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Paths1sandboxes1SandboxId1execs1ExecIdParameters1Schema,
      sandboxId: Paths1sandboxes1SandboxIdParameters0Schema,
      type: Schema.Literals(['runs', 'files']).annotate({
        description: 'Whether the execution is a command run or a file transfer.',
      }),
      operation: Schema.Literals(['sync', 'stream', 'upload', 'download']).annotate({
        description: 'The command run or file transfer operation authorized by the connect token.',
      }),
      command: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The command run in the sandbox, or the target path for a file transfer. Command text may be redacted or truncated. Omitted if you do not have permission to view execution commands.\n',
        }),
      ),
      userId: Schema.String.annotate({
        description: 'The ID of the user the execution token was created for.',
        jsonSchemaExamples: ['usr-cph1rs3idesc73a2b2mg'],
      }),
      startedAt: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The timestamp when the execution token was created, in ISO 8601 format.',
        jsonSchemaExamples: ['2026-08-01T10:00:00Z'],
      }),
      stoppedAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'The timestamp when the execution stopped, in ISO 8601 format. Omitted until a result is available.',
          jsonSchemaExamples: ['2026-08-01T10:05:00Z'],
        }),
      ),
      exitCode: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The execution exit code. Omitted until a result is available.',
          jsonSchemaExamples: [0],
        }),
      ),
    }).annotate({
      description:
        'A record of a command run or file transfer in a sandbox. `startedAt` records when the connect token was created. The command can appear while the execution is running. `stoppedAt` and `exitCode` are omitted until Render receives the result or finalizes the execution when the sandbox stops.\n',
    }),
  ),
})

export const postSandboxesSandboxIdTerminateHandler = defineHandler({})

export const postSandboxesSandboxIdSuspendHandler = defineHandler({})

export const postSandboxesSandboxIdSnapshotsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      kind: Schema.suspend(
        () =>
          Paths1sandboxes1SandboxId1snapshotsPostResponses202ContentApplication1jsonSchemaPropertiesKind,
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed('runtime')))
        .annotate({ description: 'The state to capture in the snapshot. Defaults to `runtime`.' }),
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ).annotate({
          description:
            'A case-sensitive name for snapshots in a sandbox group, up to 64 characters. Must not start with `snp-`. Multiple snapshots can share a name. When creating a sandbox by snapshot name, Render uses the most recently created snapshot with that name that is `available` and unexpired.\n',
          jsonSchemaExamples: ['gold'],
        }),
      ),
      ttlSeconds: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
          description:
            "The snapshot's lifetime after its last use, in seconds. Creating a sandbox from this snapshot resets its remaining lifetime to this duration. Use 0 to keep the snapshot until you delete it. Defaults to Render's snapshot lifetime. Cannot be combined with `expiresAt`.\n",
        }),
      ),
      expiresAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'The expiration timestamp, in ISO 8601 format. Deprecated; use `ttlSeconds` instead. Must be in the future. Render sets the snapshot lifetime to the duration between the request and this timestamp.\n',
          jsonSchemaDeprecated: true,
        }),
      ),
    }).annotate({ description: 'The settings for the sandbox snapshot to capture.' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Paths1sandboxGroups1SandboxGroupId1snapshots1SnapshotIdParameters1Schema,
      sandboxGroupId: Paths1sandboxesGetParameters1Schema,
      sourceSandboxId: Paths1sandboxes1SandboxIdParameters0Schema.annotate({
        description:
          'The ID of the sandbox this snapshot was captured from, recorded for reference.',
      }),
      name: Schema.optionalKey(
        Schema.NullOr(
          Schema.suspend(
            () =>
              Paths1sandboxes1SandboxId1snapshotsPostRequestBodyContentApplication1jsonSchemaPropertiesName,
          ),
        ).annotate({
          description:
            'The name assigned when the snapshot was created. Cannot be changed. Null if no name was provided.',
        }),
      ),
      kind: Schema.Literals(['filesystem', 'runtime']).annotate({
        description:
          'The state to capture. A `filesystem` snapshot captures the writable filesystem and can be restored to any plan. A `runtime` snapshot also captures memory and CPU state and must be restored to the source sandbox plan.\n',
      }),
      status: Schema.suspend(
        () => Paths1sandboxGroups1SandboxGroupId1snapshotsGetParameters4SchemaItems,
      ),
      plan: Schema.Union([
        Schema.suspend(
          () => Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesPlanAnyOf0,
        ),
        Schema.String,
      ]).annotate({
        description:
          "The source sandbox's compute plan when the snapshot was captured. See `sandboxPlan` for known values.",
      }),
      requestedAt: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The timestamp when the snapshot was requested, in ISO 8601 format.',
      }),
      capturedAt: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'The timestamp when capture completed, in ISO 8601 format. Null until the snapshot is `available`.',
        }),
      ),
      expiresAt: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The timestamp after which the snapshot can no longer be retrieved or restored, in ISO 8601 format. Each time you create a sandbox from this snapshot, Render resets its expiration to `ttlSeconds` seconds after that use. For snapshots with no expiration (`ttlSeconds: 0`), this is `9999-12-31T23:59:59Z`.\n',
      }),
      ttlSeconds: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
          description:
            "The snapshot's lifetime after its last use, in seconds. A value of 0 means the snapshot does not expire. If omitted, Render's default snapshot lifetime applies.\n",
        }),
      ),
      sizeBytes: Schema.optionalKey(
        Schema.NullOr(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        ).annotate({
          description:
            'The size of the snapshot, in bytes. Null until the snapshot is `available`.',
        }),
      ),
      error: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The reason the snapshot failed. Null unless its status is `failed`.',
        }),
      ),
    }).annotate({
      description:
        'A saved filesystem or runtime state that can be used to create another sandbox.',
    }),
  ),
})

export const postSandboxesSandboxIdRunsOperationTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ operation: Schema.Literals(['sync', 'stream']) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      executionId: Schema.String.annotate({
        description: 'The ID of the sandbox execution.',
        jsonSchemaExamples: ['exe-cph1rs3idesc73a2b2mg'],
      }),
      token: Schema.String.annotate({
        description:
          'A short-lived bearer token that authorizes only the requested operation on this sandbox.',
      }),
      uri: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL to send the authorized command run or file transfer request to.',
        jsonSchemaExamples: ['https://sbx-abc123.oregon.sandbox.onrender.com/runs/stream'],
      }),
      method: Schema.String.annotate({
        description: 'The HTTP method to use when sending the request to `uri`.',
        jsonSchemaExamples: ['POST'],
      }),
      expiresAt: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The timestamp when the token expires, in ISO 8601 format. Start the authorized operation before this time.',
        jsonSchemaExamples: ['2026-07-10T12:00:00Z'],
      }),
    }).annotate({
      description:
        'A short-lived connect token and the URL to use it with. Send the request to `uri` using `method`, with `token` as the bearer token. Include a request body if the operation requires one.\n',
    }),
  ),
})

export const postSandboxesSandboxIdFilesOperationTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ operation: Schema.Literals(['upload', 'download']) }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Paths1sandboxes1SandboxId1runs1Operation1tokenPostResponses201ContentApplication1jsonSchema,
  ),
})

export const getSandboxGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ownerId: Schema.String,
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SandboxGroupWithCursorSchema)),
})

export const postSandboxGroupsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ownerId: Schema.String.annotate({
        description: 'The ID of the workspace to create the sandbox group in.',
        jsonSchemaExamples: ['tea-cph1rs3idesc73a2b2mg'],
      }),
      name: Schema.String.annotate({
        description: "The sandbox group's name. Must be unique within the workspace.",
        jsonSchemaExamples: ['CI agents'],
      }),
      region: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('oregon'))).annotate({
        description: "The Render region where the group's sandboxes run. Defaults to `oregon`.",
        jsonSchemaExamples: ['oregon'],
      }),
      environmentId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The ID of an environment in the workspace to create the group in. If you omit it, the group isn't in a project. Creating a group in a protected environment requires an admin.",
          jsonSchemaExamples: ['evm-cph1rs3idesc73a2b2mg'],
        }),
      ),
    }).annotate({ description: 'The sandbox group to create.' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Paths1sandboxesGetParameters1Schema,
      ownerId: Schema.String.annotate({
        description: 'The ID of the workspace this group belongs to.',
        jsonSchemaExamples: ['tea-cph1rs3idesc73a2b2mg'],
      }),
      name: Schema.String.annotate({
        description: "The sandbox group's name.",
        jsonSchemaExamples: ['Default'],
      }),
      region: Schema.String.annotate({
        description: "The Render region where the group's sandboxes run.",
        jsonSchemaExamples: ['oregon'],
      }),
      isDefault: Schema.Boolean.annotate({
        description:
          "Whether this is the workspace's default sandbox group. Create requests that omit `sandboxGroupId` use this group.",
      }),
      environmentId: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            "The ID of the environment that contains this group. Null if the group isn't in a project. To move a group, add it to or remove it from an environment with `/environments/{environmentId}/resources`.",
        }),
      ),
      concurrencyLimit: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
      ).annotate({
        description:
          "The maximum number of active sandboxes allowed in this group, capped by Render's limit for the workspace.",
      }),
      createdAt: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The timestamp when the sandbox group was created, in ISO 8601 format.',
        jsonSchemaExamples: ['2026-07-02T18:30:00Z'],
      }),
      updatedAt: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The timestamp when the sandbox group was last updated, in ISO 8601 format.',
        jsonSchemaExamples: ['2026-07-02T18:30:00Z'],
      }),
    }).annotate({
      description:
        'A group of sandboxes in a workspace that share a region, concurrency limit, and credentials.',
    }),
  ),
})

export const getSandboxGroupsSandboxGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sandboxGroupId: Paths1sandboxesGetParameters1Schema }),
  ),
  response: Schema.toStandardSchemaV1(
    Paths1sandboxGroupsPostResponses201ContentApplication1jsonSchema,
  ),
})

export const patchSandboxGroupsSandboxGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sandboxGroupId: Paths1sandboxesGetParameters1Schema }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      concurrencyLimit: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
      ).annotate({
        description:
          "The maximum number of active sandboxes allowed in this group. Must be at least 1. Render caps this value at the workspace's limit and returns the effective limit. Lowering the limit does not stop existing sandboxes.\n",
        jsonSchemaExamples: [10],
      }),
    }).annotate({ description: "The sandbox group's concurrency settings to update." }),
  ),
  response: Schema.toStandardSchemaV1(
    Paths1sandboxGroupsPostResponses201ContentApplication1jsonSchema,
  ),
})

export const getSandboxGroupsSandboxGroupIdCredentialsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
    ).check(Schema.isMaxLength(25)),
  ),
})

export const postSandboxGroupsSandboxGroupIdCredentialsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Paths1sandboxGroups1SandboxGroupId1credentials1CredentialIdParameters1Schema,
      domain: Schema.String.annotate({
        description:
          'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported.\n',
      }),
      value: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 5120, {
          expected: 'a string of at most 5120 characters',
        }),
      ).annotate({ description: 'The secret value to store, up to 5 KiB (5120 UTF-8 bytes).' }),
      enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
        description: 'Whether this credential is enabled for injection. Defaults to `true`.',
      }),
      methods: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. Omit or provide an empty list to match any method.\n',
        }),
      ),
      paths: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. Omit or provide an empty list to match any path.\n',
        }),
      ),
      injection: Schema.Struct({
        type: Schema.Literals(['header', 'basic', 'cookie', 'query']).annotate({
          description:
            'How Render adds the credential to a matching request. For `basic`, the value after applying `template` must have the form `username:password`. Do not provide `name`.\n',
        }),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The header, cookie, or query parameter to set. Required for `header`, `cookie`, and `query`. Headers that control routing or connection behavior cannot be used.\n',
          }),
        ),
        template: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A template containing 1–5 occurrences of `${SECRET}`, such as `Bearer ${SECRET}`. Render replaces each occurrence with the secret value. Omit to use the secret value without a template.\n',
            jsonSchemaExamples: ['Bearer ${SECRET}'],
          }),
        ),
      }).annotate({
        description:
          'Settings for injecting the secret value into matching outbound HTTPS requests.',
      }),
    }).annotate({
      description:
        'The credential configuration to create, including request matching and injection settings.',
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Paths1sandboxGroups1SandboxGroupId1credentials1CredentialIdParameters1Schema,
      domain: Schema.String.annotate({
        description:
          'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported.\n',
        jsonSchemaExamples: ['api.render.com'],
      }),
      version: Schema.optionalKey(
        Schema.suspend(
          () =>
            Paths1sandboxGroups1SandboxGroupId1credentials1CredentialId1versionsGetResponses200ContentApplication1jsonSchemaItems,
        ),
      ),
      enabled: Schema.Boolean.annotate({
        description: 'Whether this credential is enabled for injection.',
      }),
      methods: Schema.Array(Schema.String).annotate({
        description:
          'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. An empty list matches any method.\n',
      }),
      paths: Schema.Array(Schema.String).annotate({
        description:
          'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. An empty list matches any path.\n',
      }),
      injection: Schema.suspend(
        () =>
          Paths1sandboxGroups1SandboxGroupId1credentialsPostRequestBodyContentApplication1jsonSchemaPropertiesInjection,
      ),
    }).annotate({
      description:
        'A credential configured for injection into matching outbound HTTPS requests from sandboxes in one sandbox group. Each credential stores its own secret value. These endpoints do not return secret values, including to admins.\n\nCredential injection supports HTTPS requests on port 443. Avoid overlapping credential configurations for the same hostname. Multiple matching credentials are not combined.\n',
    }),
  ),
})

export const getSandboxGroupsSandboxGroupIdCredentialsCredentialIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      credentialId: Schema.String.check(
        Schema.isPattern(/^[A-Za-z0-9._~-]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description:
          'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
        jsonSchemaExamples: ['my-inference-key'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
  ),
})

export const deleteSandboxGroupsSandboxGroupIdCredentialsCredentialIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      credentialId: Schema.String.check(
        Schema.isPattern(/^[A-Za-z0-9._~-]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description:
          'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
        jsonSchemaExamples: ['my-inference-key'],
      }),
    }),
  ),
})

export const patchSandboxGroupsSandboxGroupIdCredentialsCredentialIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      credentialId: Schema.String.check(
        Schema.isPattern(/^[A-Za-z0-9._~-]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description:
          'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
        jsonSchemaExamples: ['my-inference-key'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      value: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 5120, {
            expected: 'a string of at most 5120 characters',
          }),
        ).annotate({
          description:
            'The replacement secret value, up to 5 KiB (5120 UTF-8 bytes). Requires an admin. Omit to preserve the current value.',
        }),
      ),
      domain: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported. Omit to preserve the current hostname.\n',
        }),
      ),
      enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether this credential is enabled for injection. Omit to preserve the current setting.',
        }),
      ),
      methods: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. An empty list matches any method. Omit to preserve the current filter.\n',
        }),
      ),
      paths: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. An empty list matches any path. Omit to preserve the current filter.\n',
        }),
      ),
      injection: Schema.optionalKey(
        Schema.suspend(
          () =>
            Paths1sandboxGroups1SandboxGroupId1credentialsPostRequestBodyContentApplication1jsonSchemaPropertiesInjection,
        ),
      ),
    }).annotate({
      description:
        'The credential settings to update. Omitted top-level fields keep their current values. Providing `injection` replaces the entire object. Its `template` defaults to `${SECRET}` when omitted. Empty `methods` or `paths` lists remove those filters. Developers can update `injection`, `methods`, `paths`, and `enabled`. Changing `domain` or `value` requires an admin.\n\nChanges to routing, injection, or enabled state create a new version. Setting `value` creates a new version even if the secret value is unchanged. The credential ID cannot be changed.\n',
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
  ),
})

export const getSandboxGroupsSandboxGroupIdCredentialsCredentialIdVersionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        id: Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          )
          .annotate({
            description:
              'The ID of the credential version. Each new version receives a higher ID, including versions created by a restore.',
          }),
        updatedAt: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'The timestamp when this credential version was created, in ISO 8601 format.',
        }),
        updatedBy: Schema.String.annotate({
          description: 'The ID of the authenticated identity that created this credential version.',
        }),
        fingerprint: Schema.String.check(Schema.isPattern(/^[0-9a-f]{64}$/)).annotate({
          description:
            'A fingerprint of the routing settings, injection settings, and secret value. Matching fingerprints identify equivalent credential configurations within the same sandbox group. Fingerprints cannot be compared across groups.\n',
        }),
        restoredFromVersionId: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            )
            .annotate({
              description:
                'The ID of the credential version restored to create this version. Omitted for versions created by a create or update request.',
            }),
        ),
      }).annotate({
        description:
          'Metadata for a credential version. These endpoints do not return secret values.',
      }),
    ),
  ),
})

export const postSandboxGroupsSandboxGroupIdCredentialsCredentialIdRestoreHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      versionId: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
        )
        .annotate({
          description:
            'The ID of a retained credential version to restore as a new current version.',
        }),
    }).annotate({ description: 'The retained credential version to restore.' }),
  ),
  response: Schema.toStandardSchemaV1(
    Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
  ),
})

export const getSandboxGroupsSandboxGroupIdBuildsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      name: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['pending', 'running', 'succeeded', 'failed']).annotate({
                description: "The sandbox build's current status.",
              }),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SandboxBuildWithCursorSchema)),
})

export const postSandboxGroupsSandboxGroupIdBuildsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description:
          "The name used to select this image when creating a sandbox, between 1 and 255 characters. Can't start with `sbb-`, the prefix reserved for build IDs. Multiple builds can share a name.",
      }),
      sourceImage: Schema.String.annotate({
        description: 'The container image to convert, specified by tag or digest.',
        jsonSchemaExamples: ['python:3.13'],
      }),
      registryCredential: Schema.optionalKey(
        Schema.Struct({
          username: Schema.String.annotate({
            description: 'The username used to authenticate with the image registry.',
          }),
          password: Schema.String.annotate({
            description: 'The password used to authenticate with the image registry.',
          }),
        }).annotate({
          description:
            'Credentials used to pull `sourceImage` from a private registry for this build.',
        }),
      ),
    }).annotate({ description: 'The source container image and settings for the sandbox build.' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Paths1sandboxGroups1SandboxGroupId1builds1BuildIdParameters1Schema,
      sandboxGroupId: Paths1sandboxesGetParameters1Schema,
      name: Schema.String.annotate({
        description:
          'The name used to select this image when creating a sandbox. Multiple builds can share a name.',
      }),
      source: Schema.Struct({
        repository: Schema.String.annotate({
          description: 'The registry and repository path containing the source image.',
          jsonSchemaExamples: ['docker.io/library'],
        }),
        image: Schema.String.annotate({
          description: 'The name of the source image.',
          jsonSchemaExamples: ['python'],
        }),
        reference: Schema.String.annotate({
          description: 'The tag or digest identifying the source image version.',
          jsonSchemaExamples: ['3.13'],
        }),
      }).annotate({ description: 'The source container image used for this build.' }),
      sourceDigest: Schema.String.annotate({
        description: 'The digest of the source image converted by this build.',
        jsonSchemaExamples: ['sha256:c19d4a1...'],
      }),
      status: Schema.suspend(
        () => Paths1sandboxGroups1SandboxGroupId1buildsGetParameters3SchemaItems,
      ),
      failureReason: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'A description of why the build failed. Null unless the status is `failed`. May include error text from the image registry. When displaying errors, use `failureCode` to select the main message and show this value as additional detail.\n',
        }),
      ),
      failureCode: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'A machine-readable reason the build failed. Null unless the status is `failed`. See `sandboxBuildFailureCode` for known codes. Treat unrecognized codes as `internal_error`.\n',
          jsonSchemaExamples: ['image_pull_failed'],
        }),
      ),
      createdAt: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The timestamp when the sandbox build was created, in ISO 8601 format.',
      }),
      finishedAt: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'The timestamp when the build succeeded or failed, in ISO 8601 format. Null while the build is pending or running.',
        }),
      ),
    }).annotate({
      description: 'A build that converts a container image into an image that sandboxes can use.',
    }),
  ),
})

export const getSandboxGroupsSandboxGroupIdBuildsBuildIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      buildId: Schema.String.check(Schema.isPattern(/^sbb-[0-9a-v]{20}$/)).annotate({
        description: 'The ID of the sandbox build.',
        jsonSchemaExamples: ['sbb-cph1rs3idesc73a2b2mg'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Paths1sandboxGroups1SandboxGroupId1buildsPostResponses201ContentApplication1jsonSchema,
  ),
})

export const deleteSandboxGroupsSandboxGroupIdBuildsBuildIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      buildId: Schema.String.check(Schema.isPattern(/^sbb-[0-9a-v]{20}$/)).annotate({
        description: 'The ID of the sandbox build.',
        jsonSchemaExamples: ['sbb-cph1rs3idesc73a2b2mg'],
      }),
    }),
  ),
})

export const getSandboxGroupsSandboxGroupIdSnapshotsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ownerId: Schema.String,
      name: Schema.optionalKey(Schema.String),
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['creating', 'available', 'failed']).annotate({
                description: "The snapshot's current status.",
              }),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SandboxSnapshotWithCursorSchema)),
})

export const getSandboxGroupsSandboxGroupIdSnapshotsSnapshotIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      snapshotId: Schema.String.check(Schema.isPattern(/^snp-[0-9a-v]{20}$/)).annotate({
        description: 'The ID of the sandbox snapshot.',
        jsonSchemaExamples: ['snp-cph1rs3idesc73a2b2mg'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Paths1sandboxes1SandboxId1snapshotsPostResponses202ContentApplication1jsonSchema,
  ),
})

export const deleteSandboxGroupsSandboxGroupIdSnapshotsSnapshotIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      snapshotId: Schema.String.check(Schema.isPattern(/^snp-[0-9a-v]{20}$/)).annotate({
        description: 'The ID of the sandbox snapshot.',
        jsonSchemaExamples: ['snp-cph1rs3idesc73a2b2mg'],
      }),
    }),
  ),
})
