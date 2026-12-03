import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CursorSchema = v.string()

export type Cursor = v.InferOutput<typeof CursorSchema>

export const AuditLogActorSchema = v.object({
  type: v.pipe(
    v.picklist(['user', 'rest_api', 'system']),
    v.description('The type of actor that performed the action'),
    v.metadata({ examples: ['user'] }),
  ),
  email: v.optional(
    v.pipe(
      v.string(),
      v.description('Email address of the actor (if applicable)'),
      v.metadata({ examples: ['user@example.com'] }),
    ),
  ),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description('Unique identifier of the actor (if applicable)'),
      v.metadata({ examples: ['usr-123456789'] }),
    ),
  ),
})

export type AuditLogActor = v.InferOutput<typeof AuditLogActorSchema>

export const AuditLogSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('Unique identifier for the audit log entry'),
    v.metadata({ examples: ['aud-123456789'] }),
  ),
  timestamp: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('When the event occurred (ISO 8601 format)'),
    v.metadata({ examples: ['2023-10-01T12:00:00Z'] }),
  ),
  event: v.pipe(
    v.picklist([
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
    ]),
    v.description('The type of event that occurred'),
    v.metadata({ examples: ['CreateServerEvent'] }),
  ),
  status: v.pipe(
    v.picklist(['success', 'error']),
    v.description('The status of the event'),
    v.metadata({ examples: ['success'] }),
  ),
  actor: AuditLogActorSchema,
  metadata: v.pipe(
    v.record(v.string(), v.string()),
    v.description('Additional context information about the event'),
    v.metadata({ examples: [{ service: 'srv-123456789', field: 'env_vars' }] }),
  ),
})

export type AuditLog = v.InferOutput<typeof AuditLogSchema>

export const AuditLogWithCursorSchema = v.object({ cursor: CursorSchema, auditLog: AuditLogSchema })

export type AuditLogWithCursor = v.InferOutput<typeof AuditLogWithCursorSchema>

export const AutoDeploySchema = v.pipe(
  v.optional(v.picklist(['yes', 'no']), 'yes'),
  v.description(
    "Deprecated: use `autoDeployTrigger` instead. You can't set both `autoDeploy` and `autoDeployTrigger` in the same request.\n\n- `yes` is equivalent to `autoDeployTrigger: commit`.\n- `no` is equivalent to `autoDeployTrigger: off`.\n",
  ),
  v.metadata({ deprecated: true }),
)

export type AutoDeploy = v.InferOutput<typeof AutoDeploySchema>

export const BuildFilterSchema = v.object({
  paths: v.array(v.string()),
  ignoredPaths: v.array(v.string()),
})

export type BuildFilter = v.InferOutput<typeof BuildFilterSchema>

export const NotifySettingSchema = v.picklist(['default', 'notify', 'ignore'])

export type NotifySetting = v.InferOutput<typeof NotifySettingSchema>

export const RegistryCredentialSummarySchema = v.object({ id: v.string(), name: v.string() })

export type RegistryCredentialSummary = v.InferOutput<typeof RegistryCredentialSummarySchema>

export const SuspenderTypeSchema = v.picklist([
  'admin',
  'billing',
  'user',
  'parent_service',
  'stuck_crashlooping',
  'hipaa_enablement',
  'unknown',
])

export type SuspenderType = v.InferOutput<typeof SuspenderTypeSchema>

export const ServiceTypeSchema = v.picklist([
  'static_site',
  'web_service',
  'private_service',
  'background_worker',
  'cron_job',
])

export type ServiceType = v.InferOutput<typeof ServiceTypeSchema>

export const CidrBlockAndDescriptionSchema = v.object({
  cidrBlock: v.string(),
  description: v.pipe(v.string(), v.description('User-provided description of the CIDR block')),
})

export type CidrBlockAndDescription = v.InferOutput<typeof CidrBlockAndDescriptionSchema>

export const ResourceSchema = v.object({ id: v.string(), name: v.string() })

export type Resource = v.InferOutput<typeof ResourceSchema>

export const PullRequestPreviewsEnabledSchema = v.pipe(
  v.optional(v.picklist(['yes', 'no']), 'no'),
  v.description('This field has been deprecated. previews.generation should be used in its place.'),
  v.metadata({ deprecated: true }),
)

export type PullRequestPreviewsEnabled = v.InferOutput<typeof PullRequestPreviewsEnabledSchema>

export const PreviewsSchema = v.object({
  generation: v.pipe(
    v.optional(v.picklist(['off', 'manual', 'automatic']), 'off'),
    v.description('Defaults to "off"'),
  ),
})

export type Previews = v.InferOutput<typeof PreviewsSchema>

export const BuildPlanSchema = v.optional(v.picklist(['starter', 'performance']), 'starter')

export type BuildPlan = v.InferOutput<typeof BuildPlanSchema>

export const RenderSubdomainPolicySchema = v.pipe(
  v.picklist(['enabled', 'disabled']),
  v.description('Controls whether render.com subdomains are available for the service'),
)

export type RenderSubdomainPolicy = v.InferOutput<typeof RenderSubdomainPolicySchema>

export const StaticSiteDetailsSchema = v.object({
  buildCommand: v.string(),
  ipAllowList: v.optional(v.array(CidrBlockAndDescriptionSchema)),
  parentServer: v.optional(ResourceSchema),
  publishPath: v.string(),
  pullRequestPreviewsEnabled: v.optional(PullRequestPreviewsEnabledSchema),
  previews: v.optional(PreviewsSchema),
  url: v.string(),
  buildPlan: BuildPlanSchema,
  renderSubdomainPolicy: v.optional(RenderSubdomainPolicySchema),
})

export type StaticSiteDetails = v.InferOutput<typeof StaticSiteDetailsSchema>

export const CacheSchema = v.object({
  profile: v.optional(
    v.picklist(['no-cache', 'origin-controlled', 'origin-controlled-all']),
    'no-cache',
  ),
})

export type Cache = v.InferOutput<typeof CacheSchema>

export const ServiceEnvSchema = v.pipe(
  v.picklist(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust', 'image']),
  v.description('This field has been deprecated, runtime should be used in its place.'),
  v.metadata({ deprecated: true }),
)

export type ServiceEnv = v.InferOutput<typeof ServiceEnvSchema>

export const RegistryCredentialRegistrySchema = v.pipe(
  v.picklist(['GITHUB', 'GITLAB', 'DOCKER', 'GOOGLE_ARTIFACT', 'AWS_ECR']),
  v.description('The registry to use this credential with'),
)

export type RegistryCredentialRegistry = v.InferOutput<typeof RegistryCredentialRegistrySchema>

export const RegistryCredentialSchema = v.object({
  id: v.pipe(v.string(), v.description('Unique identifier for this credential')),
  name: v.pipe(v.string(), v.description('Descriptive name for this credential')),
  registry: RegistryCredentialRegistrySchema,
  username: v.pipe(v.string(), v.description('The username associated with the credential')),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Last updated time for the credential'),
  ),
})

export type RegistryCredential = v.InferOutput<typeof RegistryCredentialSchema>

export const DockerDetailsSchema = v.object({
  dockerCommand: v.string(),
  dockerContext: v.string(),
  dockerfilePath: v.string(),
  preDeployCommand: v.optional(v.string()),
  registryCredential: v.optional(RegistryCredentialSchema),
})

export type DockerDetails = v.InferOutput<typeof DockerDetailsSchema>

export const NativeEnvironmentDetailsSchema = v.object({
  buildCommand: v.string(),
  startCommand: v.string(),
  preDeployCommand: v.optional(v.string()),
})

export type NativeEnvironmentDetails = v.InferOutput<typeof NativeEnvironmentDetailsSchema>

export const EnvSpecificDetailsSchema = v.union([
  DockerDetailsSchema,
  NativeEnvironmentDetailsSchema,
])

export type EnvSpecificDetails = v.InferOutput<typeof EnvSpecificDetailsSchema>

export const MaintenanceModeSchema = v.object({
  enabled: v.boolean(),
  uri: v.pipe(
    v.string(),
    v.description(
      'The page to be served when [maintenance mode](https://render.com/docs/maintenance-mode) is enabled. When empty, the default maintenance mode page is served.',
    ),
  ),
})

export type MaintenanceMode = v.InferOutput<typeof MaintenanceModeSchema>

export const ServerPortSchema = v.object({
  port: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10000] })),
  protocol: v.picklist(['TCP', 'UDP']),
})

export type ServerPort = v.InferOutput<typeof ServerPortSchema>

export const PlanSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    "The compute plan to use. Legacy variants (`*_legacy`) identify grandfathered plans no longer offered for new services. Note that base services on any paid compute plan can't create preview instances with the `free` plan.",
  ),
  v.metadata({ examples: ['starter'] }),
)

export type Plan = v.InferOutput<typeof PlanSchema>

export const RegionSchema = v.pipe(
  v.optional(v.picklist(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia']), 'oregon'),
  v.description('Defaults to "oregon"'),
)

export type Region = v.InferOutput<typeof RegionSchema>

export const ServiceRuntimeSchema = v.pipe(
  v.picklist(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust', 'image']),
  v.description('Runtime'),
)

export type ServiceRuntime = v.InferOutput<typeof ServiceRuntimeSchema>

export const SshAddressSchema = v.pipe(
  v.string(),
  v.description(
    'The SSH address for the service. Only present for services that have SSH enabled.',
  ),
)

export type SshAddress = v.InferOutput<typeof SshAddressSchema>

export const MaxShutdownDelaySecondsSchema = v.pipe(
  v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(300)), 30),
  v.description(
    'The maximum amount of time (in seconds) that Render waits for your application process to exit gracefully after sending it a SIGTERM signal.',
  ),
)

export type MaxShutdownDelaySeconds = v.InferOutput<typeof MaxShutdownDelaySecondsSchema>

export const WebServiceDetailsSchema = v.object({
  autoscaling: v.optional(
    Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
  ),
  cache: v.optional(CacheSchema),
  disk: v.optional(
    v.object({
      id: Paths1disks1DiskIdParameters0Schema,
      name: v.string(),
      sizeGB: v.pipe(v.number(), v.integer()),
      mountPath: v.string(),
    }),
  ),
  env: ServiceEnvSchema,
  envSpecificDetails: EnvSpecificDetailsSchema,
  healthCheckPath: v.string(),
  ipAllowList: v.optional(v.array(CidrBlockAndDescriptionSchema)),
  maintenanceMode: v.optional(MaintenanceModeSchema),
  numInstances: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'For a *manually* scaled service, this is the number of instances the service is scaled to. DOES NOT indicate the number of running instances for an *autoscaled* service.',
    ),
  ),
  openPorts: v.array(ServerPortSchema),
  parentServer: v.optional(ResourceSchema),
  plan: PlanSchema,
  pullRequestPreviewsEnabled: v.optional(PullRequestPreviewsEnabledSchema),
  previews: v.optional(PreviewsSchema),
  region: RegionSchema,
  runtime: ServiceRuntimeSchema,
  sshAddress: v.optional(SshAddressSchema),
  url: v.string(),
  buildPlan: BuildPlanSchema,
  maxShutdownDelaySeconds: v.optional(MaxShutdownDelaySecondsSchema),
  renderSubdomainPolicy: v.optional(RenderSubdomainPolicySchema),
})

export type WebServiceDetails = v.InferOutput<typeof WebServiceDetailsSchema>

export const PrivateServiceDetailsSchema = v.object({
  autoscaling: v.optional(
    Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
  ),
  disk: v.optional(v.unknown()),
  env: ServiceEnvSchema,
  envSpecificDetails: EnvSpecificDetailsSchema,
  numInstances: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'For a *manually* scaled service, this is the number of instances the service is scaled to. DOES NOT indicate the number of running instances for an *autoscaled* service.',
    ),
  ),
  openPorts: v.array(ServerPortSchema),
  parentServer: v.optional(ResourceSchema),
  plan: PlanSchema,
  pullRequestPreviewsEnabled: v.optional(PullRequestPreviewsEnabledSchema),
  previews: v.optional(PreviewsSchema),
  region: RegionSchema,
  runtime: ServiceRuntimeSchema,
  sshAddress: v.optional(SshAddressSchema),
  url: v.string(),
  buildPlan: BuildPlanSchema,
  maxShutdownDelaySeconds: v.optional(MaxShutdownDelaySecondsSchema),
})

export type PrivateServiceDetails = v.InferOutput<typeof PrivateServiceDetailsSchema>

export const BackgroundWorkerDetailsSchema = v.object({
  autoscaling: v.optional(
    Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
  ),
  disk: v.optional(v.unknown()),
  env: ServiceEnvSchema,
  envSpecificDetails: EnvSpecificDetailsSchema,
  numInstances: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'For a *manually* scaled service, this is the number of instances the service is scaled to. DOES NOT indicate the number of running instances for an *autoscaled* service.',
    ),
  ),
  parentServer: v.optional(ResourceSchema),
  plan: PlanSchema,
  pullRequestPreviewsEnabled: v.optional(PullRequestPreviewsEnabledSchema),
  previews: v.optional(PreviewsSchema),
  region: RegionSchema,
  runtime: ServiceRuntimeSchema,
  sshAddress: v.optional(SshAddressSchema),
  buildPlan: BuildPlanSchema,
  maxShutdownDelaySeconds: v.optional(MaxShutdownDelaySecondsSchema),
})

export type BackgroundWorkerDetails = v.InferOutput<typeof BackgroundWorkerDetailsSchema>

export const CronJobDetailsSchema = v.object({
  env: ServiceEnvSchema,
  envSpecificDetails: EnvSpecificDetailsSchema,
  lastSuccessfulRunAt: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  plan: PlanSchema,
  region: RegionSchema,
  runtime: ServiceRuntimeSchema,
  schedule: v.string(),
  buildPlan: BuildPlanSchema,
})

export type CronJobDetails = v.InferOutput<typeof CronJobDetailsSchema>

export const ServiceSchema = v.object({
  id: v.string(),
  buildSourceId: v.optional(
    v.pipe(
      Paths1buildSources1BuildSourceIdParameters0Schema,
      v.description(
        'The ID of the Build Source the service builds and deploys from, if any. A git-backed Build Source must be in the same region as the service.',
      ),
    ),
  ),
  autoDeploy: AutoDeploySchema,
  autoDeployTrigger: v.optional(v.unknown()),
  branch: v.optional(v.string()),
  buildFilter: v.optional(BuildFilterSchema),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  dashboardUrl: v.pipe(
    v.string(),
    v.description('The URL to view the service in the Render Dashboard'),
  ),
  environmentId: v.optional(v.string()),
  imagePath: v.optional(v.string()),
  name: v.string(),
  notifyOnFail: NotifySettingSchema,
  ownerId: v.string(),
  registryCredential: v.optional(RegistryCredentialSummarySchema),
  repo: v.optional(
    v.pipe(
      v.string(),
      v.metadata({ examples: ['https://github.com/render-examples/flask-hello-world'] }),
    ),
  ),
  rootDir: v.string(),
  slug: v.string(),
  suspended: v.picklist(['suspended', 'not_suspended']),
  suspenders: v.array(SuspenderTypeSchema),
  type: ServiceTypeSchema,
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  serviceDetails: v.union([
    StaticSiteDetailsSchema,
    WebServiceDetailsSchema,
    PrivateServiceDetailsSchema,
    BackgroundWorkerDetailsSchema,
    CronJobDetailsSchema,
  ]),
})

export type Service = v.InferOutput<typeof ServiceSchema>

export const DeployStatusSchema = v.picklist([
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

export type DeployStatus = v.InferOutput<typeof DeployStatusSchema>

export const DeploySchema = v.object({
  id: v.string(),
  buildId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The ID of the build this deploy shipped. Only present for deploys of a build from a Build Source.',
      ),
    ),
  ),
  commit: v.optional(
    v.partial(
      v.object({
        id: v.string(),
        message: v.string(),
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  ),
  image: v.optional(
    v.pipe(
      v.partial(
        v.object({
          ref: v.pipe(v.string(), v.description('Image reference used when creating the deploy')),
          sha: v.pipe(
            v.string(),
            v.description('SHA that the image reference was resolved to when creating the deploy'),
          ),
          registryCredential: v.pipe(
            v.string(),
            v.description('Name of credential used to pull the image, if provided'),
          ),
        }),
      ),
      v.description(
        'Image information used when creating the deploy. Not present for Git-backed deploys',
      ),
    ),
  ),
  status: v.optional(DeployStatusSchema),
  trigger: v.optional(
    v.picklist([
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
  startedAt: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  finishedAt: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  createdAt: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updatedAt: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type Deploy = v.InferOutput<typeof DeploySchema>

export const DeployWithCursorSchema = v.partial(
  v.object({ deploy: DeploySchema, cursor: CursorSchema }),
)

export type DeployWithCursor = v.InferOutput<typeof DeployWithCursorSchema>

export const DeployListSchema = v.array(DeployWithCursorSchema)

export type DeployList = v.InferOutput<typeof DeployListSchema>

export const WorkflowVersionWithCursorSchema = v.object({
  workflowVersion:
    Paths1workflowversions1WorkflowVersionIdGetResponses200ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type WorkflowVersionWithCursor = v.InferOutput<typeof WorkflowVersionWithCursorSchema>

export const WorkflowWithCursorSchema = v.object({
  workflow: Paths1workflowsPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type WorkflowWithCursor = v.InferOutput<typeof WorkflowWithCursorSchema>

export const TaskWithCursorSchema = v.object({
  task: Paths1tasks1TaskIdGetResponses200ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type TaskWithCursor = v.InferOutput<typeof TaskWithCursorSchema>

export const ServiceAndDeploySchema = v.partial(
  v.object({ service: ServiceSchema, deployId: v.string() }),
)

export type ServiceAndDeploy = v.InferOutput<typeof ServiceAndDeploySchema>

export const DedicatedIPStatusSchema = v.pipe(
  v.picklist(['UNKNOWN', 'CREATING', 'PENDING', 'RUNNING', 'FAILED', 'DELETING', 'DELETED']),
  v.description('Current status of a dedicated IP set.'),
)

export type DedicatedIPStatus = v.InferOutput<typeof DedicatedIPStatusSchema>

export const DedicatedIPSchema = v.object({
  id: v.pipe(v.string(), v.description('Unique identifier for this dedicated IP set.')),
  name: v.pipe(v.string(), v.description('Descriptive name for this dedicated IP set.')),
  description: v.pipe(
    v.string(),
    v.description('Free-form description for this dedicated IP set.'),
  ),
  ownerId: v.pipe(
    v.string(),
    v.description('The ID of the workspace that owns this dedicated IP set.'),
  ),
  region: RegionSchema,
  environmentIds: v.pipe(
    v.array(v.string()),
    v.description(
      'Environments this dedicated IP set applies to. If empty, it applies to all services in the workspace within its region.\n',
    ),
  ),
  ips: v.pipe(
    v.array(v.string()),
    v.description('The IPv4 addresses assigned to this dedicated IP set.\n'),
  ),
  status: DedicatedIPStatusSchema,
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Time the dedicated IP set was created.'),
  ),
  updatedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time the dedicated IP set was last updated.'),
    ),
  ),
})

export type DedicatedIP = v.InferOutput<typeof DedicatedIPSchema>

export const DedicatedIPPOSTSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Name for the dedicated IP set.')),
    description: v.optional(
      v.pipe(v.string(), v.description('Free-form description for the dedicated IP set.')),
    ),
    ownerId: v.pipe(
      v.string(),
      v.description('The ID of the workspace that will own this dedicated IP set.'),
    ),
    region: RegionSchema,
    environmentIds: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Environments to scope the dedicated IP set to. If omitted or empty, it applies to all services in the workspace within its region.\n',
        ),
      ),
    ),
  }),
  v.description('Input for creating a dedicated IP set.'),
)

export type DedicatedIPPOST = v.InferOutput<typeof DedicatedIPPOSTSchema>

export const DedicatedIPPATCHSchema = v.pipe(
  v.partial(
    v.object({ name: v.string(), description: v.string(), environmentIds: v.array(v.string()) }),
  ),
  v.description(
    'Input for updating a dedicated IP set. All fields are optional. Omitted fields are left unchanged. Provide `environmentIds: []` to switch from environment-scoped to workspace-scoped.\n',
  ),
)

export type DedicatedIPPATCH = v.InferOutput<typeof DedicatedIPPATCHSchema>

export const ImageSchema = v.object({
  ownerId: v.pipe(
    v.string(),
    v.description(
      'The ID of the owner for this image. This should match the owner of the service as well as the owner of any specified registry credential.',
    ),
  ),
  registryCredentialId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional reference to the registry credential passed to the image repository to retrieve this image.',
      ),
    ),
  ),
  imagePath: v.pipe(
    v.string(),
    v.description('Path to the image used for this server (e.g docker.io/library/nginx:latest).'),
  ),
})

export type Image = v.InferOutput<typeof ImageSchema>

export const DockerDetailsPATCHSchema = v.partial(
  v.object({
    dockerCommand: v.string(),
    dockerContext: v.string(),
    dockerfilePath: v.string(),
    registryCredentialId: v.pipe(
      v.string(),
      v.description(
        'Optional reference to the registry credential for this build. Omit the field to leave the stored credential unchanged; send an empty string to clear it.',
      ),
    ),
  }),
)

export type DockerDetailsPATCH = v.InferOutput<typeof DockerDetailsPATCHSchema>

export const NativeEnvironmentDetailsPATCHSchema = v.partial(
  v.object({ buildCommand: v.string(), startCommand: v.string() }),
)

export type NativeEnvironmentDetailsPATCH = v.InferOutput<
  typeof NativeEnvironmentDetailsPATCHSchema
>

export const EnvSpecificDetailsPATCHSchema = v.union([
  DockerDetailsPATCHSchema,
  NativeEnvironmentDetailsPATCHSchema,
])

export type EnvSpecificDetailsPATCH = v.InferOutput<typeof EnvSpecificDetailsPATCHSchema>

export const DockerDetailsPOSTSchema = v.partial(
  v.object({
    dockerCommand: v.string(),
    dockerContext: v.string(),
    dockerfilePath: v.pipe(v.string(), v.description('Defaults to "./Dockerfile"')),
    registryCredentialId: v.string(),
  }),
)

export type DockerDetailsPOST = v.InferOutput<typeof DockerDetailsPOSTSchema>

export const NativeEnvironmentDetailsPOSTSchema = v.pipe(
  v.object({ buildCommand: v.string(), startCommand: v.string() }),
  v.description('Fields for native environment (runtime) services'),
)

export type NativeEnvironmentDetailsPOST = v.InferOutput<typeof NativeEnvironmentDetailsPOSTSchema>

export const EnvSpecificDetailsPOSTSchema = v.union([
  DockerDetailsPOSTSchema,
  NativeEnvironmentDetailsPOSTSchema,
])

export type EnvSpecificDetailsPOST = v.InferOutput<typeof EnvSpecificDetailsPOSTSchema>

export const ServiceDiskSchema = v.object({
  name: v.string(),
  mountPath: v.string(),
  sizeGB: v.optional(
    v.pipe(v.pipe(v.number(), v.integer(), v.minValue(1)), v.description('Defaults to 1')),
  ),
})

export type ServiceDisk = v.InferOutput<typeof ServiceDiskSchema>

export const DiskWithCursorSchema = v.object({
  disk: Paths1disksPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type DiskWithCursor = v.InferOutput<typeof DiskWithCursorSchema>

export const InstanceIdSchema = v.pipe(
  v.string(),
  v.description(
    "When a service with a disk is scaled, the instanceId is used to identify the instance that the disk is attached to. Each instance's disks get their own snapshots, and can be restored separately.",
  ),
)

export type InstanceId = v.InferOutput<typeof InstanceIdSchema>

export const DiskSnapshotSchema = v.partial(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    snapshotKey: v.string(),
    instanceId: InstanceIdSchema,
  }),
)

export type DiskSnapshot = v.InferOutput<typeof DiskSnapshotSchema>

export const SnapshotRestorePOSTSchema = v.object({
  snapshotKey: v.string(),
  instanceId: v.optional(InstanceIdSchema),
})

export type SnapshotRestorePOST = v.InferOutput<typeof SnapshotRestorePOSTSchema>

export const ServiceWithCursorSchema = v.object({ service: ServiceSchema, cursor: CursorSchema })

export type ServiceWithCursor = v.InferOutput<typeof ServiceWithCursorSchema>

export const ServiceListSchema = v.array(ServiceWithCursorSchema)

export type ServiceList = v.InferOutput<typeof ServiceListSchema>

export const HeaderInputSchema = v.object({
  path: v.pipe(
    v.string(),
    v.description(
      'The request path to add the header to. Wildcards will cause headers to be applied to all matching paths.',
    ),
    v.metadata({ examples: ['/static/*'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('Header name'),
    v.metadata({ examples: ['Cache-Control'] }),
  ),
  value: v.pipe(
    v.string(),
    v.description('Header value'),
    v.metadata({ examples: ['public, max-age=604800'] }),
  ),
})

export type HeaderInput = v.InferOutput<typeof HeaderInputSchema>

export const RouteTypeSchema = v.picklist(['redirect', 'rewrite'])

export type RouteType = v.InferOutput<typeof RouteTypeSchema>

export const RoutePostSchema = v.object({
  type: RouteTypeSchema,
  source: v.pipe(v.string(), v.metadata({ examples: ['/:bar/foo'] })),
  destination: v.pipe(v.string(), v.metadata({ examples: ['/foo/:bar'] })),
  priority: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Redirect and Rewrite Rules are applied in priority order starting at 0. Defaults to last in the priority list.',
      ),
    ),
  ),
})

export type RoutePost = v.InferOutput<typeof RoutePostSchema>

export const StaticSiteDetailsPOSTSchema = v.partial(
  v.object({
    buildCommand: v.string(),
    headers: v.array(HeaderInputSchema),
    publishPath: v.pipe(v.string(), v.description('Defaults to "public"')),
    pullRequestPreviewsEnabled: PullRequestPreviewsEnabledSchema,
    previews: PreviewsSchema,
    routes: v.array(RoutePostSchema),
    renderSubdomainPolicy: RenderSubdomainPolicySchema,
    ipAllowList: v.array(CidrBlockAndDescriptionSchema),
  }),
)

export type StaticSiteDetailsPOST = v.InferOutput<typeof StaticSiteDetailsPOSTSchema>

export const WebServiceDetailsPOSTSchema = v.object({
  buildSourceId: v.optional(
    v.pipe(
      Paths1buildSources1BuildSourceIdParameters0Schema,
      v.description(
        'The ID of the Build Source to build and deploy from. Provides all source and build configuration: omit `repo`, `branch`, `image`, `buildFilter`, `runtime`, and build-related `envSpecificDetails` fields when set. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
      ),
    ),
  ),
  autoscaling: v.optional(
    Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
  ),
  disk: v.optional(ServiceDiskSchema),
  env: v.optional(ServiceEnvSchema),
  runtime: v.optional(
    v.pipe(
      ServiceRuntimeSchema,
      v.description(
        'Required unless `buildSourceId` is set, since the build source provides its own runtime.',
      ),
    ),
  ),
  envSpecificDetails: v.optional(EnvSpecificDetailsPOSTSchema),
  healthCheckPath: v.optional(v.string()),
  maintenanceMode: v.optional(MaintenanceModeSchema),
  numInstances: v.optional(
    v.pipe(v.pipe(v.number(), v.integer(), v.minValue(1)), v.description('Defaults to 1')),
  ),
  plan: v.pipe(
    v.optional(PlanSchema, '0.5c-512mb'),
    v.description(
      'The compute plan to use. If omitted, defaults to `0.5c-512mb` when creating a new service.',
    ),
  ),
  preDeployCommand: v.optional(v.string()),
  pullRequestPreviewsEnabled: v.optional(PullRequestPreviewsEnabledSchema),
  previews: v.optional(PreviewsSchema),
  region: v.optional(RegionSchema),
  maxShutdownDelaySeconds: v.optional(MaxShutdownDelaySecondsSchema),
  renderSubdomainPolicy: v.optional(RenderSubdomainPolicySchema),
  ipAllowList: v.optional(v.array(CidrBlockAndDescriptionSchema)),
})

export type WebServiceDetailsPOST = v.InferOutput<typeof WebServiceDetailsPOSTSchema>

export const PaidPlanSchema = v.pipe(
  v.optional(
    v.picklist([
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
    ]),
    '0.5c-512mb',
  ),
  v.description('Defaults to `0.5c-512mb` when creating a new service.'),
)

export type PaidPlan = v.InferOutput<typeof PaidPlanSchema>

export const PrivateServiceDetailsPOSTSchema = v.object({
  buildSourceId: v.optional(
    v.pipe(
      Paths1buildSources1BuildSourceIdParameters0Schema,
      v.description(
        'The ID of the Build Source to build and deploy from. Provides all source and build configuration: omit `repo`, `branch`, `image`, `buildFilter`, `runtime`, and build-related `envSpecificDetails` fields when set. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
      ),
    ),
  ),
  autoscaling: v.optional(
    Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
  ),
  disk: v.optional(ServiceDiskSchema),
  env: v.optional(ServiceEnvSchema),
  runtime: v.optional(
    v.pipe(
      ServiceRuntimeSchema,
      v.description(
        'Required unless `buildSourceId` is set, since the build source provides its own runtime.',
      ),
    ),
  ),
  envSpecificDetails: v.optional(EnvSpecificDetailsPOSTSchema),
  numInstances: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
    v.description('Defaults to 1'),
  ),
  plan: v.optional(PaidPlanSchema),
  preDeployCommand: v.optional(v.string()),
  pullRequestPreviewsEnabled: v.optional(PullRequestPreviewsEnabledSchema),
  previews: v.optional(PreviewsSchema),
  region: v.optional(RegionSchema),
  maxShutdownDelaySeconds: v.optional(MaxShutdownDelaySecondsSchema),
})

export type PrivateServiceDetailsPOST = v.InferOutput<typeof PrivateServiceDetailsPOSTSchema>

export const BackgroundWorkerDetailsPOSTSchema = v.object({
  buildSourceId: v.optional(
    v.pipe(
      Paths1buildSources1BuildSourceIdParameters0Schema,
      v.description(
        'The ID of the Build Source to build and deploy from. Provides all source and build configuration: omit `repo`, `branch`, `image`, `buildFilter`, `runtime`, and build-related `envSpecificDetails` fields when set. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
      ),
    ),
  ),
  autoscaling: v.optional(
    Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
  ),
  disk: v.optional(ServiceDiskSchema),
  env: v.optional(ServiceEnvSchema),
  runtime: v.optional(
    v.pipe(
      ServiceRuntimeSchema,
      v.description(
        'Required unless `buildSourceId` is set, since the build source provides its own runtime.',
      ),
    ),
  ),
  envSpecificDetails: v.optional(EnvSpecificDetailsPOSTSchema),
  numInstances: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
    v.description('Defaults to 1'),
  ),
  plan: v.optional(PaidPlanSchema),
  preDeployCommand: v.optional(v.string()),
  pullRequestPreviewsEnabled: v.optional(PullRequestPreviewsEnabledSchema),
  previews: v.optional(PreviewsSchema),
  region: v.optional(RegionSchema),
  maxShutdownDelaySeconds: v.optional(MaxShutdownDelaySecondsSchema),
})

export type BackgroundWorkerDetailsPOST = v.InferOutput<typeof BackgroundWorkerDetailsPOSTSchema>

export const CronJobDetailsPOSTSchema = v.object({
  buildSourceId: v.optional(
    v.pipe(
      Paths1buildSources1BuildSourceIdParameters0Schema,
      v.description(
        'The ID of the Build Source to build and deploy from. Provides all source and build configuration: omit `repo`, `branch`, `image`, `buildFilter`, `runtime`, and build-related `envSpecificDetails` fields when set. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
      ),
    ),
  ),
  env: v.optional(ServiceEnvSchema),
  runtime: v.optional(
    v.pipe(
      ServiceRuntimeSchema,
      v.description(
        'Required unless `buildSourceId` is set, since the build source provides its own runtime.',
      ),
    ),
  ),
  envSpecificDetails: v.optional(EnvSpecificDetailsSchema),
  plan: v.optional(PaidPlanSchema),
  region: v.optional(RegionSchema),
  schedule: v.string(),
})

export type CronJobDetailsPOST = v.InferOutput<typeof CronJobDetailsPOSTSchema>

export const ServicePOSTSchema = v.object({
  type: ServiceTypeSchema,
  name: v.pipe(
    v.string(),
    v.description("The service's name. Must be unique within the workspace."),
  ),
  ownerId: v.pipe(
    v.string(),
    v.description(
      "The ID of the workspace the service belongs to. Obtain your workspace's ID from its Settings page in the Render Dashboard.",
    ),
  ),
  repo: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The service's repository URL. Do not specify a branch in this string (use the `branch` parameter instead).",
      ),
      v.metadata({ examples: ['https://github.com/render-examples/flask-hello-world'] }),
    ),
  ),
  autoDeploy: v.optional(AutoDeploySchema),
  autoDeployTrigger: v.optional(
    v.pipe(
      v.picklist(['commit', 'off', 'checksPass']),
      v.description(
        "Controls autodeploy behavior.\n\n- `commit`: Deploy each time a commit is pushed to the service's linked branch.\n- `checksPass`: Deploy each time a commit is pushed to the linked branch, but only after the commit's CI checks pass.\n- `off`: Disable autodeploys.\n",
      ),
    ),
  ),
  branch: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The repo branch to pull, build, and deploy. If omitted, uses the repository's default branch.",
      ),
    ),
  ),
  image: v.optional(ImageSchema),
  buildFilter: v.optional(BuildFilterSchema),
  rootDir: v.optional(v.string()),
  envVars: v.optional(Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema),
  secretFiles: v.optional(
    v.array(
      v.lazy(
        () => Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
      ),
    ),
  ),
  environmentId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The ID of the environment the service belongs to, if any. Obtain an environment's ID from its Settings page in the Render Dashboard.",
      ),
    ),
  ),
  serviceDetails: v.optional(
    v.union([
      StaticSiteDetailsPOSTSchema,
      WebServiceDetailsPOSTSchema,
      PrivateServiceDetailsPOSTSchema,
      BackgroundWorkerDetailsPOSTSchema,
      CronJobDetailsPOSTSchema,
    ]),
  ),
})

export type ServicePOST = v.InferOutput<typeof ServicePOSTSchema>

export const StaticSiteDetailsPATCHSchema = v.partial(
  v.object({
    buildCommand: v.string(),
    publishPath: v.string(),
    pullRequestPreviewsEnabled: PullRequestPreviewsEnabledSchema,
    previews: PreviewsSchema,
    renderSubdomainPolicy: RenderSubdomainPolicySchema,
    ipAllowList: v.array(CidrBlockAndDescriptionSchema),
  }),
)

export type StaticSiteDetailsPATCH = v.InferOutput<typeof StaticSiteDetailsPATCHSchema>

export const WebServiceDetailsPATCHSchema = v.partial(
  v.object({
    envSpecificDetails: EnvSpecificDetailsPATCHSchema,
    healthCheckPath: v.string(),
    maintenanceMode: MaintenanceModeSchema,
    plan: PlanSchema,
    preDeployCommand: v.string(),
    pullRequestPreviewsEnabled: PullRequestPreviewsEnabledSchema,
    previews: PreviewsSchema,
    runtime: ServiceRuntimeSchema,
    maxShutdownDelaySeconds: MaxShutdownDelaySecondsSchema,
    renderSubdomainPolicy: RenderSubdomainPolicySchema,
    ipAllowList: v.array(CidrBlockAndDescriptionSchema),
    cache: CacheSchema,
  }),
)

export type WebServiceDetailsPATCH = v.InferOutput<typeof WebServiceDetailsPATCHSchema>

export const PrivateServiceDetailsPATCHSchema = v.partial(
  v.object({
    envSpecificDetails: EnvSpecificDetailsPATCHSchema,
    plan: PaidPlanSchema,
    preDeployCommand: v.string(),
    pullRequestPreviewsEnabled: PullRequestPreviewsEnabledSchema,
    previews: PreviewsSchema,
    runtime: ServiceRuntimeSchema,
    maxShutdownDelaySeconds: MaxShutdownDelaySecondsSchema,
  }),
)

export type PrivateServiceDetailsPATCH = v.InferOutput<typeof PrivateServiceDetailsPATCHSchema>

export const BackgroundWorkerDetailsPATCHSchema = v.partial(
  v.object({
    envSpecificDetails: EnvSpecificDetailsPATCHSchema,
    plan: PaidPlanSchema,
    preDeployCommand: v.string(),
    pullRequestPreviewsEnabled: PullRequestPreviewsEnabledSchema,
    previews: PreviewsSchema,
    runtime: ServiceRuntimeSchema,
    maxShutdownDelaySeconds: MaxShutdownDelaySecondsSchema,
  }),
)

export type BackgroundWorkerDetailsPATCH = v.InferOutput<typeof BackgroundWorkerDetailsPATCHSchema>

export const CronJobDetailsPATCHSchema = v.partial(
  v.object({
    envSpecificDetails: EnvSpecificDetailsPATCHSchema,
    plan: PaidPlanSchema,
    schedule: v.string(),
    runtime: ServiceRuntimeSchema,
  }),
)

export type CronJobDetailsPATCH = v.InferOutput<typeof CronJobDetailsPATCHSchema>

export const ServicePATCHSchema = v.partial(
  v.object({
    buildSourceId: v.pipe(
      Paths1buildSources1BuildSourceIdParameters0Schema,
      v.description(
        'The ID of the Build Source to link this service to. Cannot be combined with build-configuration changes or other `serviceDetails` fields, except `startCommand`. Linking to a Build Source with a native runtime requires a start command, either in this request or already set on the service. Linking to a Build Source with a Docker or image runtime rejects a start command. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
      ),
    ),
    autoDeploy: AutoDeploySchema,
    autoDeployTrigger: v.unknown(),
    repo: v.string(),
    branch: v.string(),
    image: ImageSchema,
    name: v.string(),
    buildFilter: BuildFilterSchema,
    rootDir: v.string(),
    serviceDetails: v.union([
      StaticSiteDetailsPATCHSchema,
      WebServiceDetailsPATCHSchema,
      PrivateServiceDetailsPATCHSchema,
      BackgroundWorkerDetailsPATCHSchema,
      CronJobDetailsPATCHSchema,
    ]),
  }),
)

export type ServicePATCH = v.InferOutput<typeof ServicePATCHSchema>

export const EnvVarValueSchema = v.object({ value: v.string() })

export type EnvVarValue = v.InferOutput<typeof EnvVarValueSchema>

export const EnvVarGenerateValueSchema = v.object({ generateValue: v.boolean() })

export type EnvVarGenerateValue = v.InferOutput<typeof EnvVarGenerateValueSchema>

export const AddUpdateEnvVarInputSchema = v.union([EnvVarValueSchema, EnvVarGenerateValueSchema])

export type AddUpdateEnvVarInput = v.InferOutput<typeof AddUpdateEnvVarInputSchema>

export const PreviewInputSchema = v.object({
  imagePath: v.pipe(
    v.string(),
    v.description(
      "Must be either a full URL or the relative path to an image. If a relative path, Render uses the base service's image URL as its root. For example, if the base service's image URL is `docker.io/library/nginx:latest`, then valid values are: `docker.io/library/nginx:<any tag or SHA>`, `library/nginx:<any tag or SHA>`, or `nginx:<any tag or SHA>`. Note that the path must match (only the tag or SHA can vary).",
    ),
    v.metadata({ examples: ['docker.io/library/nginx:latest'] }),
  ),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "A name for the service preview instance. If not specified, Render generates the name using the base service's name and the specified tag or SHA.",
      ),
      v.metadata({ examples: ['preview'] }),
    ),
  ),
  plan: v.optional(PlanSchema),
})

export type PreviewInput = v.InferOutput<typeof PreviewInputSchema>

export const HeaderSchema = v.object({
  id: v.string(),
  path: v.string(),
  name: v.string(),
  value: v.string(),
})

export type Header = v.InferOutput<typeof HeaderSchema>

export const NotificationOverrideWithCursorSchema = v.object({
  override: v.object({
    serviceId: v.string(),
    previewNotificationsEnabled: v.lazy(
      () =>
        Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPreviewNotificationsEnabled,
    ),
    notificationsToSend: v.lazy(
      () =>
        Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
    ),
  }),
  cursor: CursorSchema,
})

export type NotificationOverrideWithCursor = v.InferOutput<
  typeof NotificationOverrideWithCursorSchema
>

export const OwnerSchema = v.object({
  id: v.string(),
  name: v.string(),
  email: v.string(),
  ipAllowList: v.optional(v.array(CidrBlockAndDescriptionSchema)),
  twoFactorAuthEnabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether two-factor authentication is enabled for the owner. Only present if `type` is `user`.',
      ),
    ),
  ),
  type: v.picklist(['user', 'team']),
})

export type Owner = v.InferOutput<typeof OwnerSchema>

export const TeamMemberRoleSchema = v.pipe(
  v.picklist([
    'ADMIN',
    'DEVELOPER',
    'WORKSPACE_CONTRIBUTOR',
    'WORKSPACE_BILLING',
    'WORKSPACE_VIEWER',
  ]),
  v.description("The member's workspace role. Values are always returned in uppercase."),
  v.metadata({ examples: ['DEVELOPER'] }),
)

export type TeamMemberRole = v.InferOutput<typeof TeamMemberRoleSchema>

export const TeamMemberSchema = v.object({
  userId: v.string(),
  name: v.string(),
  email: v.string(),
  status: v.picklist(['active', 'inactive']),
  role: TeamMemberRoleSchema,
  mfaEnabled: v.boolean(),
})

export type TeamMember = v.InferOutput<typeof TeamMemberSchema>

export const TeamMembersSchema = v.array(TeamMemberSchema)

export type TeamMembers = v.InferOutput<typeof TeamMembersSchema>

export const OwnerWithCursorSchema = v.partial(
  v.object({ owner: OwnerSchema, cursor: CursorSchema }),
)

export type OwnerWithCursor = v.InferOutput<typeof OwnerWithCursorSchema>

export const RouteSchema = v.object({
  id: v.string(),
  type: RouteTypeSchema,
  source: v.string(),
  destination: v.string(),
  priority: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Redirect and Rewrite Rules are applied in priority order starting at 0'),
  ),
})

export type Route = v.InferOutput<typeof RouteSchema>

export const HeaderWithCursorSchema = v.object({ header: HeaderSchema, cursor: v.string() })

export type HeaderWithCursor = v.InferOutput<typeof HeaderWithCursorSchema>

export const RouteWithCursorSchema = v.object({ route: RouteSchema, cursor: v.string() })

export type RouteWithCursor = v.InferOutput<typeof RouteWithCursorSchema>

export const RoutePatchSchema = v.object({
  priority: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Redirect and Rewrite Rules are applied in priority order starting at 0. Moves this route to the specified priority and adjusts other route priorities accordingly.',
    ),
  ),
})

export type RoutePatch = v.InferOutput<typeof RoutePatchSchema>

export const RoutePutSchema = v.object({
  type: RouteTypeSchema,
  source: v.pipe(v.string(), v.metadata({ examples: ['/:bar/foo'] })),
  destination: v.pipe(v.string(), v.metadata({ examples: ['/foo/:bar'] })),
})

export type RoutePut = v.InferOutput<typeof RoutePutSchema>

export const ServiceTypeShortSchema = v.picklist(['static', 'web', 'pserv', 'worker', 'cron'])

export type ServiceTypeShort = v.InferOutput<typeof ServiceTypeShortSchema>

export const EnvVarSchema = v.object({ key: v.string(), value: v.string() })

export type EnvVar = v.InferOutput<typeof EnvVarSchema>

export const EnvVarWithCursorSchema = v.object({ envVar: EnvVarSchema, cursor: CursorSchema })

export type EnvVarWithCursor = v.InferOutput<typeof EnvVarWithCursorSchema>

export const CustomDomainSchema = v.object({
  id: v.string(),
  name: v.string(),
  domainType: v.picklist(['apex', 'subdomain']),
  publicSuffix: v.string(),
  redirectForName: v.string(),
  verificationStatus: v.picklist(['verified', 'unverified']),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  server: v.optional(v.partial(v.object({ id: v.string(), name: v.string() }))),
})

export type CustomDomain = v.InferOutput<typeof CustomDomainSchema>

export const CustomDomainWithCursorSchema = v.object({
  customDomain: CustomDomainSchema,
  cursor: CursorSchema,
})

export type CustomDomainWithCursor = v.InferOutput<typeof CustomDomainWithCursorSchema>

export const ErrorSchema = v.partial(
  v.object({
    id: v.string(),
    message: v.string(),
    code: v.pipe(
      v.string(),
      v.description(
        'A stable, machine-readable identifier present on specific errors that clients can handle specially. Each endpoint documents the codes it can return. The errorCode schema lists the full vocabulary of codes.',
      ),
    ),
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorCodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'The machine-readable codes that can appear in the error object\'s "code" field. The field is a plain string so new codes are not breaking changes; this vocabulary exists so generated clients get typed constants. OpenAPI cannot deprecate individual enum values, so deprecation notes live in x-enum-descriptions.',
  ),
)

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const KeyValuePlanSchema = v.picklist([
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

export type KeyValuePlan = v.InferOutput<typeof KeyValuePlanSchema>

export const MaxmemoryPolicySchema = v.pipe(
  v.picklist([
    'noeviction',
    'allkeys_lfu',
    'allkeys_lru',
    'allkeys_random',
    'volatile_lfu',
    'volatile_lru',
    'volatile_random',
    'volatile_ttl',
  ]),
  v.description('The eviction policy for the Key Value instance'),
)

export type MaxmemoryPolicy = v.InferOutput<typeof MaxmemoryPolicySchema>

export const PersistenceModeSchema = v.pipe(
  v.picklist(['journal_snapshot', 'snapshot', 'off']),
  v.description(
    "The persistence mode for the Key Value instance. The default for paid instances is journal_snapshot (both journaling and snapshots). Only turn off persistence if you're using this Key Value instance as a cache and are okay with losing data. Free instances do not have persistence.",
  ),
)

export type PersistenceMode = v.InferOutput<typeof PersistenceModeSchema>

export const KeyValuePOSTInputSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('The name of the Key Value instance')),
    ownerId: v.pipe(v.string(), v.description('The ID of the owner of the Key Value instance')),
    plan: KeyValuePlanSchema,
    region: v.optional(RegionSchema),
    environmentId: v.optional(v.string()),
    maxmemoryPolicy: v.optional(MaxmemoryPolicySchema),
    persistenceMode: v.optional(PersistenceModeSchema),
    ipAllowList: v.optional(v.array(CidrBlockAndDescriptionSchema)),
  }),
  v.description('Input type for creating a Key Value instance'),
)

export type KeyValuePOSTInput = v.InferOutput<typeof KeyValuePOSTInputSchema>

export const KeyValuePATCHInputSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The name of the Key Value instance')),
      plan: KeyValuePlanSchema,
      maxmemoryPolicy: MaxmemoryPolicySchema,
      persistenceMode: PersistenceModeSchema,
      ipAllowList: v.array(CidrBlockAndDescriptionSchema),
    }),
  ),
  v.description('Input type for updating a Key Value instance'),
)

export type KeyValuePATCHInput = v.InferOutput<typeof KeyValuePATCHInputSchema>

export const DatabaseStatusSchema = v.picklist([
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

export type DatabaseStatus = v.InferOutput<typeof DatabaseStatusSchema>

export const KeyValueOptionsSchema = v.pipe(
  v.partial(v.object({ maxmemoryPolicy: v.string(), persistenceMode: PersistenceModeSchema })),
  v.description('Options for a Key Value instance'),
)

export type KeyValueOptions = v.InferOutput<typeof KeyValueOptionsSchema>

export const KeyValueSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The ID of the Key Value instance')),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The creation time of the Key Value instance'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The last updated time of the Key Value instance'),
    ),
    status: DatabaseStatusSchema,
    region: RegionSchema,
    plan: KeyValuePlanSchema,
    name: v.pipe(v.string(), v.description('The name of the Key Value instance')),
    owner: OwnerSchema,
    options: KeyValueOptionsSchema,
    ipAllowList: v.pipe(
      v.array(CidrBlockAndDescriptionSchema),
      v.description('The IP allow list for the Key Value instance'),
    ),
    environmentId: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the environment the Key Value instance is associated with'),
      ),
    ),
    version: v.pipe(v.string(), v.description('The version of Key Value')),
    dashboardUrl: v.pipe(
      v.string(),
      v.description('The URL to view the Key Value instance in the Render Dashboard'),
    ),
  }),
  v.description('A Key Value instance'),
)

export type KeyValue = v.InferOutput<typeof KeyValueSchema>

export const KeyValueWithCursorSchema = v.object({ keyValue: KeyValueSchema, cursor: CursorSchema })

export type KeyValueWithCursor = v.InferOutput<typeof KeyValueWithCursorSchema>

export const KeyValueDetailSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The ID of the Key Value instance')),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The creation time of the Key Value instance'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The last updated time of the Key Value instance'),
    ),
    status: DatabaseStatusSchema,
    region: RegionSchema,
    plan: KeyValuePlanSchema,
    name: v.pipe(v.string(), v.description('The name of the Key Value instance')),
    owner: OwnerSchema,
    options: KeyValueOptionsSchema,
    ipAllowList: v.pipe(
      v.array(CidrBlockAndDescriptionSchema),
      v.description('The IP allow list for the Key Value instance'),
    ),
    environmentId: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the environment the Key Value instance is associated with'),
      ),
    ),
    version: v.pipe(v.string(), v.description('The version of Key Value')),
    maintenance: v.optional(v.unknown()),
  }),
  v.description('A Key Value instance'),
)

export type KeyValueDetail = v.InferOutput<typeof KeyValueDetailSchema>

export const KeyValueConnectionInfoSchema = v.pipe(
  v.object({
    internalConnectionString: v.pipe(
      v.string(),
      v.description('The connection string to use from within Render'),
    ),
    externalConnectionString: v.pipe(
      v.string(),
      v.description('The connection string to use from outside Render'),
    ),
    cliCommand: v.pipe(
      v.string(),
      v.description(
        'The CLI (redis-cli or valkey-cli) command to connect to the Key Value instance',
      ),
    ),
  }),
  v.description('A Key Value instance'),
)

export type KeyValueConnectionInfo = v.InferOutput<typeof KeyValueConnectionInfoSchema>

export const RedisPlanSchema = v.picklist([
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

export type RedisPlan = v.InferOutput<typeof RedisPlanSchema>

export const RedisPOSTInputSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('The name of the Redis instance')),
    ownerId: v.pipe(v.string(), v.description('The ID of the owner of the Redis instance')),
    plan: RedisPlanSchema,
    region: v.optional(RegionSchema),
    environmentId: v.optional(v.string()),
    maxmemoryPolicy: v.optional(MaxmemoryPolicySchema),
    persistenceMode: v.optional(PersistenceModeSchema),
    ipAllowList: v.optional(v.array(CidrBlockAndDescriptionSchema)),
  }),
  v.description('Input type for creating a Redis instance'),
)

export type RedisPOSTInput = v.InferOutput<typeof RedisPOSTInputSchema>

export const RedisPATCHInputSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The name of the Redis instance')),
      plan: RedisPlanSchema,
      maxmemoryPolicy: MaxmemoryPolicySchema,
      persistenceMode: PersistenceModeSchema,
      ipAllowList: v.array(CidrBlockAndDescriptionSchema),
    }),
  ),
  v.description('Input type for updating a Redis instance'),
)

export type RedisPATCHInput = v.InferOutput<typeof RedisPATCHInputSchema>

export const RedisOptionsSchema = v.pipe(
  v.partial(v.object({ maxmemoryPolicy: v.string(), persistenceMode: PersistenceModeSchema })),
  v.description('Options for a Redis instance'),
)

export type RedisOptions = v.InferOutput<typeof RedisOptionsSchema>

export const RedisSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The ID of the Redis instance')),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The creation time of the Redis instance'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The last updated time of the Redis instance'),
    ),
    status: DatabaseStatusSchema,
    region: RegionSchema,
    plan: RedisPlanSchema,
    name: v.pipe(v.string(), v.description('The name of the Redis instance')),
    owner: OwnerSchema,
    options: RedisOptionsSchema,
    ipAllowList: v.pipe(
      v.array(CidrBlockAndDescriptionSchema),
      v.description('The IP allow list for the Redis instance'),
    ),
    environmentId: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the environment the Redis instance is associated with'),
      ),
    ),
    version: v.pipe(v.string(), v.description('The version of Redis')),
    dashboardUrl: v.pipe(
      v.string(),
      v.description('The URL to view the Redis instance in the Render Dashboard'),
    ),
  }),
  v.description('A Redis instance'),
)

export type Redis = v.InferOutput<typeof RedisSchema>

export const RedisWithCursorSchema = v.object({ redis: RedisSchema, cursor: CursorSchema })

export type RedisWithCursor = v.InferOutput<typeof RedisWithCursorSchema>

export const RedisDetailSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The ID of the Redis instance')),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The creation time of the Redis instance'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The last updated time of the Redis instance'),
    ),
    status: DatabaseStatusSchema,
    region: RegionSchema,
    plan: RedisPlanSchema,
    name: v.pipe(v.string(), v.description('The name of the Redis instance')),
    owner: OwnerSchema,
    options: RedisOptionsSchema,
    ipAllowList: v.pipe(
      v.array(CidrBlockAndDescriptionSchema),
      v.description('The IP allow list for the Redis instance'),
    ),
    environmentId: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the environment the Redis instance is associated with'),
      ),
    ),
    version: v.pipe(v.string(), v.description('The version of Redis')),
    maintenance: v.optional(
      v.object({
        id: Paths1maintenance1MaintenanceRunIDGetParameters0Schema,
        type: v.string(),
        scheduledAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        pendingMaintenanceBy: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'If present, the maintenance run cannot be scheduled for later than this date-time.',
            ),
          ),
        ),
        state: v.lazy(() => Paths1maintenanceGetParameters2SchemaItems),
      }),
    ),
  }),
  v.description('A Redis instance'),
)

export type RedisDetail = v.InferOutput<typeof RedisDetailSchema>

export const RedisConnectionInfoSchema = v.pipe(
  v.object({
    internalConnectionString: v.pipe(
      v.string(),
      v.description('The connection string to use from within Render'),
    ),
    externalConnectionString: v.pipe(
      v.string(),
      v.description('The connection string to use from outside Render'),
    ),
    redisCLICommand: v.pipe(
      v.string(),
      v.description('The Redis CLI command to connect to the Redis instance'),
    ),
  }),
  v.description('A Redis instance'),
)

export type RedisConnectionInfo = v.InferOutput<typeof RedisConnectionInfoSchema>

export const DeployModeSchema = v.pipe(
  v.optional(v.picklist(['deploy_only', 'build_and_deploy']), 'build_and_deploy'),
  v.description(
    'Controls deployment behavior when triggering a deploy.\n\n- `deploy_only`: Deploy the last successful build without rebuilding (minimizes downtime)\n- `build_and_deploy`: Build new code and deploy it (default behavior when not specified)\n\n**Note:** `deployMode` cannot be combined with `buildId`. `deploy_only` cannot be combined with\n`commitId`, `imageUrl`, or `clearCache`, as those are build related fields.\n',
  ),
)

export type DeployMode = v.InferOutput<typeof DeployModeSchema>

export const ProjectSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The ID of the project')),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    name: v.pipe(v.string(), v.description('The name of the project')),
    owner: OwnerSchema,
    environmentIds: v.pipe(
      v.array(v.pipe(v.string(), v.description('The ID of the environment'))),
      v.description('The environments associated with the project'),
    ),
  }),
  v.description('A project is a collection of environments'),
)

export type Project = v.InferOutput<typeof ProjectSchema>

export const ProjectWithCursorSchema = v.object({ project: ProjectSchema, cursor: CursorSchema })

export type ProjectWithCursor = v.InferOutput<typeof ProjectWithCursorSchema>

export const ProtectedStatusSchema = v.pipe(
  v.picklist(['unprotected', 'protected']),
  v.description(
    'Indicates whether an environment is `unprotected` or `protected`. Only admin users can perform destructive actions in `protected` environments.',
  ),
)

export type ProtectedStatus = v.InferOutput<typeof ProtectedStatusSchema>

export const NetworkIsolationEnabledSchema = v.pipe(
  v.boolean(),
  v.description('Indicates whether network connections across environments are allowed.'),
)

export type NetworkIsolationEnabled = v.InferOutput<typeof NetworkIsolationEnabledSchema>

export const ProjectPOSTEnvironmentInputSchema = v.object({
  name: v.string(),
  protectedStatus: v.optional(ProtectedStatusSchema),
  networkIsolationEnabled: v.optional(NetworkIsolationEnabledSchema),
  ipAllowList: v.optional(v.array(CidrBlockAndDescriptionSchema)),
})

export type ProjectPOSTEnvironmentInput = v.InferOutput<typeof ProjectPOSTEnvironmentInputSchema>

export const ProjectPOSTInputSchema = v.object({
  name: v.pipe(v.string(), v.description('The name of the project')),
  ownerId: v.pipe(v.string(), v.description('The ID of the owner that the project belongs to')),
  environments: v.pipe(
    v.array(ProjectPOSTEnvironmentInputSchema),
    v.description('The environments to create when creating the project'),
  ),
})

export type ProjectPOSTInput = v.InferOutput<typeof ProjectPOSTInputSchema>

export const ProjectPATCHInputSchema = v.pipe(
  v.partial(v.object({ name: v.string() })),
  v.description('Input type for updating a project'),
)

export type ProjectPATCHInput = v.InferOutput<typeof ProjectPATCHInputSchema>

export const EnvironmentPOSTInputSchema = v.object({
  name: v.string(),
  projectId: v.string(),
  protectedStatus: v.optional(ProtectedStatusSchema),
  networkIsolationEnabled: v.optional(NetworkIsolationEnabledSchema),
  ipAllowList: v.optional(v.array(CidrBlockAndDescriptionSchema)),
})

export type EnvironmentPOSTInput = v.InferOutput<typeof EnvironmentPOSTInputSchema>

export const EnvironmentResourcesPOSTInputSchema = v.object({
  resourceIds: v.array(
    v.pipe(
      v.string(),
      v.description('The ID of an env group, a service, a Postgres database, or a Redis instance'),
    ),
  ),
})

export type EnvironmentResourcesPOSTInput = v.InferOutput<
  typeof EnvironmentResourcesPOSTInputSchema
>

export const EnvironmentPATCHInputSchema = v.partial(
  v.object({
    name: v.string(),
    networkIsolationEnabled: NetworkIsolationEnabledSchema,
    protectedStatus: ProtectedStatusSchema,
    ipAllowList: v.array(CidrBlockAndDescriptionSchema),
  }),
)

export type EnvironmentPATCHInput = v.InferOutput<typeof EnvironmentPATCHInputSchema>

export const EnvironmentSchema = v.object({
  id: v.string(),
  name: v.string(),
  projectId: v.string(),
  databasesIds: v.array(v.string()),
  ipAllowList: v.optional(v.array(CidrBlockAndDescriptionSchema)),
  redisIds: v.array(v.string()),
  serviceIds: v.array(v.string()),
  envGroupIds: v.array(v.string()),
  protectedStatus: ProtectedStatusSchema,
  networkIsolationEnabled: NetworkIsolationEnabledSchema,
})

export type Environment = v.InferOutput<typeof EnvironmentSchema>

export const EnvironmentWithCursorSchema = v.pipe(
  v.object({ environment: EnvironmentSchema, cursor: CursorSchema }),
  v.description('An environment with a cursor'),
)

export type EnvironmentWithCursor = v.InferOutput<typeof EnvironmentWithCursorSchema>

export const EnvGroupPOSTInputSchema = v.object({
  name: v.string(),
  ownerId: v.string(),
  envVars: Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
  secretFiles: v.optional(
    v.array(
      v.lazy(
        () => Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
      ),
    ),
  ),
  serviceIds: v.optional(
    v.array(v.pipe(v.string(), v.description('List of serviceIds to link the envGroup to'))),
  ),
  environmentId: v.optional(v.string()),
})

export type EnvGroupPOSTInput = v.InferOutput<typeof EnvGroupPOSTInputSchema>

export const EnvGroupPATCHInputSchema = v.object({ name: v.string() })

export type EnvGroupPATCHInput = v.InferOutput<typeof EnvGroupPATCHInputSchema>

export const EnvGroupLinkSchema = v.object({
  id: v.string(),
  name: v.string(),
  type: ServiceTypeShortSchema,
})

export type EnvGroupLink = v.InferOutput<typeof EnvGroupLinkSchema>

export const EnvGroupMetaSchema = v.object({
  id: v.string(),
  name: v.string(),
  ownerId: v.string(),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  serviceLinks: v.pipe(
    v.array(EnvGroupLinkSchema),
    v.description('List of serviceIds linked to the envGroup'),
  ),
  environmentId: v.optional(v.string()),
})

export type EnvGroupMeta = v.InferOutput<typeof EnvGroupMetaSchema>

export const SecretFileSchema = v.object({ name: v.string(), content: v.string() })

export type SecretFile = v.InferOutput<typeof SecretFileSchema>

export const EnvGroupSchema = v.intersect([
  EnvGroupMetaSchema,
  v.partial(
    v.object({
      envVars: v.pipe(
        v.array(EnvVarSchema),
        v.description(
          "Omitted if the caller doesn't have the permission to read the environment group's secret values.",
        ),
      ),
      secretFiles: v.pipe(
        v.array(SecretFileSchema),
        v.description(
          "Omitted if the caller doesn't have the permission to read the environment group's secret values.",
        ),
      ),
    }),
  ),
])

export type EnvGroup = v.InferOutput<typeof EnvGroupSchema>

export const SecretFileWithCursorSchema = v.object({
  secretFile: SecretFileSchema,
  cursor: CursorSchema,
})

export type SecretFileWithCursor = v.InferOutput<typeof SecretFileWithCursorSchema>

export const ReadReplicaInputSchema = v.object({
  name: v.pipe(v.string(), v.description('The display name of the replica instance.')),
})

export type ReadReplicaInput = v.InferOutput<typeof ReadReplicaInputSchema>

export const ReadReplicasInputSchema = v.array(ReadReplicaInputSchema)

export type ReadReplicasInput = v.InferOutput<typeof ReadReplicasInputSchema>

export const PostgresVersionSchema = v.pipe(
  v.picklist(['11', '12', '13', '14', '15', '16', '17', '18']),
  v.description('The PostgreSQL version'),
)

export type PostgresVersion = v.InferOutput<typeof PostgresVersionSchema>

export const PostgresPOSTInputSchema = v.pipe(
  v.object({
    databaseName: v.optional(v.string(), 'randomly generated'),
    databaseUser: v.optional(v.string(), 'randomly generated'),
    datadogAPIKey: v.optional(
      v.pipe(
        v.string(),
        v.description('The Datadog API key for the Datadog agent to monitor the new database.'),
      ),
    ),
    datadogSite: v.optional(
      v.pipe(
        v.string(),
        v.description("Datadog region to use for monitoring the new database. Defaults to 'US1'."),
        v.metadata({ examples: ['US1'] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the database as it will appear in the Render Dashboard'),
    ),
    enableHighAvailability: v.optional(v.boolean(), false),
    environmentId: v.optional(v.string()),
    ownerId: v.pipe(
      v.string(),
      v.description('The ID of the workspace to create the database for'),
    ),
    plan: v.picklist([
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
    diskSizeGB: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of gigabytes of disk space to allocate for the database'),
      ),
    ),
    enableDiskAutoscaling: v.optional(v.boolean(), false),
    connectionPool: v.pipe(
      v.optional(v.string(), 'none'),
      v.description("What connection pool to use (if any) out of 'pgbouncer' and 'none'"),
    ),
    region: v.optional(RegionSchema),
    ipAllowList: v.optional(v.array(CidrBlockAndDescriptionSchema)),
    readReplicas: v.optional(ReadReplicasInputSchema),
    version: PostgresVersionSchema,
  }),
  v.description('Input for creating a database'),
)

export type PostgresPOSTInput = v.InferOutput<typeof PostgresPOSTInputSchema>

export const PostgresPATCHInputSchema = v.object({
  name: v.optional(v.string()),
  plan: v.optional(v.unknown()),
  diskSizeGB: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of gigabytes of disk space to allocate for the database'),
    ),
  ),
  enableDiskAutoscaling: v.optional(v.boolean()),
  connectionPool: v.pipe(
    v.optional(v.string(), 'none'),
    v.description("What connection pool to use (if any) out of 'pgbouncer' and 'none'"),
  ),
  enableHighAvailability: v.optional(v.boolean()),
  datadogAPIKey: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The Datadog API key for the Datadog agent to monitor the database. Pass empty string to remove. Restarts Postgres on change.',
      ),
    ),
  ),
  datadogSite: v.optional(
    v.pipe(
      v.string(),
      v.description("Datadog region to use for monitoring the new database. Defaults to 'US1'."),
      v.metadata({ examples: ['US1'] }),
    ),
  ),
  ipAllowList: v.optional(v.array(CidrBlockAndDescriptionSchema)),
  readReplicas: v.optional(ReadReplicasInputSchema),
})

export type PostgresPATCHInput = v.InferOutput<typeof PostgresPATCHInputSchema>

export const ReadReplicaSchema = v.object({
  id: v.pipe(v.string(), v.description('The replica instance identifier.')),
  name: v.pipe(v.string(), v.description('The display name of the replica instance.')),
})

export type ReadReplica = v.InferOutput<typeof ReadReplicaSchema>

export const ReadReplicasSchema = v.array(ReadReplicaSchema)

export type ReadReplicas = v.InferOutput<typeof ReadReplicasSchema>

export const PostgresConnectionInfoSchema = v.object({
  password: v.string(),
  internalConnectionString: v.string(),
  externalConnectionString: v.string(),
  internalConnectionPoolString: v.optional(v.string()),
  externalConnectionPoolString: v.optional(v.string()),
  psqlCommand: v.string(),
})

export type PostgresConnectionInfo = v.InferOutput<typeof PostgresConnectionInfoSchema>

export const DatabaseRoleSchema = v.picklist(['primary', 'replica'])

export type DatabaseRole = v.InferOutput<typeof DatabaseRoleSchema>

export const PostgresSchema = v.object({
  id: v.string(),
  ipAllowList: v.array(CidrBlockAndDescriptionSchema),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  expiresAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The time at which the database will be expire. Applies to free tier databases only.',
      ),
    ),
  ),
  databaseName: v.string(),
  databaseUser: v.string(),
  environmentId: v.optional(v.string()),
  highAvailabilityEnabled: v.boolean(),
  name: v.string(),
  owner: OwnerSchema,
  plan: v.unknown(),
  diskSizeGB: v.optional(v.pipe(v.number(), v.integer())),
  primaryPostgresID: v.optional(v.string()),
  region: RegionSchema,
  readReplicas: ReadReplicasSchema,
  role: DatabaseRoleSchema,
  status: DatabaseStatusSchema,
  version: PostgresVersionSchema,
  suspended: v.picklist(['suspended', 'not_suspended']),
  suspenders: v.array(SuspenderTypeSchema),
  dashboardUrl: v.pipe(
    v.string(),
    v.description('The URL to view the Postgres instance in the Render Dashboard'),
  ),
  diskAutoscalingEnabled: v.boolean(),
  connectionPool: v.pipe(
    v.string(),
    v.description("What connection pool to use (if any) out of 'pgbouncer' and 'none'"),
  ),
})

export type Postgres = v.InferOutput<typeof PostgresSchema>

export const PostgresWithCursorSchema = v.object({ postgres: PostgresSchema, cursor: CursorSchema })

export type PostgresWithCursor = v.InferOutput<typeof PostgresWithCursorSchema>

export const PostgresDetailSchema = v.object({
  id: v.string(),
  ipAllowList: v.array(CidrBlockAndDescriptionSchema),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  expiresAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The time at which the database will be expire. Applies to free tier databases only.',
      ),
    ),
  ),
  dashboardUrl: v.pipe(
    v.string(),
    v.description('The URL to view the Postgres instance in the Render Dashboard'),
  ),
  databaseName: v.string(),
  databaseUser: v.string(),
  environmentId: v.optional(v.string()),
  highAvailabilityEnabled: v.boolean(),
  maintenance: v.optional(v.unknown()),
  name: v.string(),
  owner: OwnerSchema,
  plan: v.unknown(),
  diskSizeGB: v.optional(v.pipe(v.number(), v.integer())),
  primaryPostgresID: v.optional(v.string()),
  region: RegionSchema,
  readReplicas: ReadReplicasSchema,
  role: DatabaseRoleSchema,
  status: DatabaseStatusSchema,
  version: PostgresVersionSchema,
  suspended: v.picklist(['suspended', 'not_suspended']),
  suspenders: v.array(SuspenderTypeSchema),
  diskAutoscalingEnabled: v.boolean(),
  connectionPool: v.pipe(
    v.string(),
    v.description("What connection pool to use (if any) out of 'pgbouncer' and 'none'"),
  ),
})

export type PostgresDetail = v.InferOutput<typeof PostgresDetailSchema>

export const CronJobRunSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The ID of the run')),
    status: v.picklist(['pending', 'successful', 'unsuccessful', 'canceled']),
    startedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-07-15T07:20:05.777035-07:00'] }),
      ),
    ),
    finishedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-07-15T07:20:05.777035-07:00'] }),
      ),
    ),
    triggeredBy: v.optional(
      v.pipe(v.string(), v.description('user who triggered the cron job run')),
    ),
    canceledBy: v.optional(v.pipe(v.string(), v.description('user who canceled the cron job run'))),
  }),
  v.description('A run of a cron job'),
)

export type CronJobRun = v.InferOutput<typeof CronJobRunSchema>

export const SandboxWithCursorSchema = v.pipe(
  v.object({
    sandbox: v.lazy(() => Paths1sandboxesPostResponses201ContentApplication1jsonSchemaAllOf0),
    cursor: CursorSchema,
  }),
  v.description('A sandbox with a cursor for fetching the next page of results.'),
)

export type SandboxWithCursor = v.InferOutput<typeof SandboxWithCursorSchema>

export const ExecutionWithCursorSchema = v.pipe(
  v.object({
    execution: Paths1sandboxes1SandboxId1execs1ExecIdGetResponses200ContentApplication1jsonSchema,
    cursor: CursorSchema,
  }),
  v.description('A sandbox execution with a cursor for fetching the next page of results.'),
)

export type ExecutionWithCursor = v.InferOutput<typeof ExecutionWithCursorSchema>

export const SandboxSnapshotWithCursorSchema = v.pipe(
  v.object({
    snapshot: Paths1sandboxes1SandboxId1snapshotsPostResponses202ContentApplication1jsonSchema,
    cursor: CursorSchema,
  }),
  v.description('A sandbox snapshot with a cursor for fetching the next page of results.'),
)

export type SandboxSnapshotWithCursor = v.InferOutput<typeof SandboxSnapshotWithCursorSchema>

export const SandboxBuildWithCursorSchema = v.pipe(
  v.object({
    build: Paths1sandboxGroups1SandboxGroupId1buildsPostResponses201ContentApplication1jsonSchema,
    cursor: CursorSchema,
  }),
  v.description('A sandbox build with a cursor for fetching the next page of results.'),
)

export type SandboxBuildWithCursor = v.InferOutput<typeof SandboxBuildWithCursorSchema>

export const SandboxGroupWithCursorSchema = v.pipe(
  v.object({
    sandboxGroup: Paths1sandboxGroupsPostResponses201ContentApplication1jsonSchema,
    cursor: CursorSchema,
  }),
  v.description('A sandbox group with a cursor for fetching the next page of results.'),
)

export type SandboxGroupWithCursor = v.InferOutput<typeof SandboxGroupWithCursorSchema>

export const BlueprintWithCursorSchema = v.pipe(
  v.object({
    blueprint: Paths1blueprints1BlueprintIdPatchResponses200ContentApplication1jsonSchema,
    cursor: CursorSchema,
  }),
  v.description('A Blueprint with a cursor'),
)

export type BlueprintWithCursor = v.InferOutput<typeof BlueprintWithCursorSchema>

export const SyncWithCursorSchema = v.pipe(
  v.object({
    sync: v.object({
      id: v.pipe(
        v.pipe(v.string(), v.regex(/^exe-[0-9a-z]{20}$/)),
        v.metadata({ examples: ['exe-cph1rs3idesc73a2b2mg'] }),
      ),
      commit: v.object({ id: v.string() }),
      startedAt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      completedAt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      state: v.picklist(['created', 'pending', 'running', 'error', 'success']),
    }),
    cursor: CursorSchema,
  }),
  v.description('A Blueprint sync with a cursor'),
)

export type SyncWithCursor = v.InferOutput<typeof SyncWithCursorSchema>

export const ServiceEventWithCursorSchema = v.pipe(
  v.object({
    event: v.object({
      id: Paths1events1EventIdParameters0Schema,
      timestamp: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      serviceId: v.string(),
      type: EventTypeParamSchemaAnyOf0ParamsSchema,
      details: v.lazy(
        () =>
          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0,
      ),
    }),
    cursor: CursorSchema,
  }),
  v.description('A service event with a cursor'),
)

export type ServiceEventWithCursor = v.InferOutput<typeof ServiceEventWithCursorSchema>

export const JobWithCursorSchema = v.object({
  job: Paths1services1ServiceId1jobsPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type JobWithCursor = v.InferOutput<typeof JobWithCursorSchema>

export const UserSchema = v.object({
  id: v.pipe(v.string(), v.description("The authenticated user's ID.")),
  email: v.string(),
  name: v.string(),
})

export type User = v.InferOutput<typeof UserSchema>

export const WebhookWithCursorSchema = v.object({
  webhook: Paths1webhooksPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type WebhookWithCursor = v.InferOutput<typeof WebhookWithCursorSchema>

export const WebhookEventWithCursorSchema = v.object({
  webhookEvent: v.object({
    id: v.pipe(v.string(), v.description('the id of the webhook event')),
    eventId: v.pipe(v.string(), v.description('the id of the event that triggered the webhook')),
    eventType: v.lazy(
      () => Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesType,
    ),
    sentAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    statusCode: v.optional(v.pipe(v.number(), v.integer())),
    responseBody: v.optional(v.string()),
    error: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'error is populated when an error occurs without a response such as a timeout',
        ),
      ),
    ),
  }),
  cursor: CursorSchema,
})

export type WebhookEventWithCursor = v.InferOutput<typeof WebhookEventWithCursorSchema>

export const ServiceInstanceSchema = v.object({
  id: v.string(),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type ServiceInstance = v.InferOutput<typeof ServiceInstanceSchema>

export const OutboundIpsSchema = v.object({
  type: v.pipe(
    v.picklist(['shared', 'dedicated']),
    v.description(
      '`dedicated` if a dedicated IP set applies to the resource, `shared` if its traffic originates from the shared Render IPs for its region.\n',
    ),
  ),
  dedicatedIpId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The dedicated IP set the traffic originates from. Only present when `type` is `dedicated`.',
      ),
      v.metadata({ examples: ['egs-abc123'] }),
    ),
  ),
  ips: v.pipe(
    v.array(v.string()),
    v.description("The IP addresses the resource's outbound traffic originates from."),
  ),
})

export type OutboundIps = v.InferOutput<typeof OutboundIpsSchema>

export const TaskRunWithCursorSchema = v.object({
  taskRun: Paths1taskRunsPostResponses202ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type TaskRunWithCursor = v.InferOutput<typeof TaskRunWithCursorSchema>

export const FlowWithCursorSchema = v.object({
  flow: Paths1flows1FlowIdGetResponses200ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type FlowWithCursor = v.InferOutput<typeof FlowWithCursorSchema>

export const FlowRunWithCursorSchema = v.object({
  flowRun: Paths1flowRunsPostResponses202ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type FlowRunWithCursor = v.InferOutput<typeof FlowRunWithCursorSchema>

export const CursorParamParamsSchema = v.string()
export const CustomDomainIdOrNameParamParamsSchema = v.string()
export const DeployIdParamParamsSchema = v.string()
export const LimitParamParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(100),
    ),
    '20',
  ),
  v.description('Defaults to 20'),
  v.metadata({ default: 20 }),
)
export const AuditLogLimitParamParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(1000),
    ),
    '20',
  ),
  v.description('Defaults to 20'),
  v.metadata({ default: 20 }),
)
export const OwnerIdPathParamParamsSchema = v.string()
export const RegionPathParamParamsSchema = RegionSchema
export const UserIdPathParamParamsSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^usr-[0-9a-v]{20}$/)),
  v.metadata({ examples: ['usr-5k6m7n8p9q0r1s2t3u4v'] }),
)
export const OwnerIdParamParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const WorkflowIdParamParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const WorkflowVersionIdParamParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const ResourceIdParamParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const ServiceIdParamParamsSchema = v.string()
export const CronJobIdParamParamsSchema = v.string()
export const ServiceIdsParamParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const StartTimeParamParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
)
export const EndTimeParamParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
)
export const NameParamParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const ServiceTypeParamParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(ServiceTypeSchema),
)
export const EnvParamParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(ServiceRuntimeSchema),
)
export const RuntimeParamParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(ServiceRuntimeSchema),
)
export const RegionParamParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(RegionSchema),
)
export const SuspendedParamParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.picklist(['suspended', 'not_suspended'])),
)
export const CreatedBeforeParamParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const CreatedAfterParamParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const UpdatedBeforeParamParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const UpdatedAfterParamParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const ProjectIdParamParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const EnvironmentIdParamParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const IncludePreviewsParamParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'true',
)
export const IncludeReplicasParamParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'true',
)
export const EnvGroupIdParamParamsSchema = v.string()
export const EnvVarKeyParamParamsSchema = v.string()
export const SecretFileNameParamParamsSchema = v.string()
export const EventTypeParamParamsSchema = v.union([
  v.picklist([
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
      schema: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [30] })),
    },
    'RateLimit-Limit': {
      description: 'Maximum number of requests allowed in the current window.',
      schema: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [100] })),
    },
    'RateLimit-Remaining': {
      description:
        'Number of requests remaining in the current window. `0` when the request rate limit is exceeded; may be nonzero for capacity limits or temporary conflicts.',
      schema: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
    },
    'RateLimit-Reset': {
      description: 'Seconds until the current rate limit window resets.',
      schema: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [30] })),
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
      schema: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [30] })),
    },
    'RateLimit-Limit': {
      description: 'Maximum number of requests allowed in the current window.',
      schema: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [100] })),
    },
    'RateLimit-Remaining': {
      description:
        'Number of requests remaining in the current window. `0` when the request rate limit is exceeded; may be nonzero for capacity limits or temporary conflicts.',
      schema: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
    },
    'RateLimit-Reset': {
      description: 'Seconds until the current rate limit window resets.',
      schema: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [30] })),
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
      schema: v.pipe(
        v.object({
          hasMore: v.pipe(v.boolean(), v.description('True if there are more logs to fetch')),
          nextStartTime: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The start time to use in the next query to fetch the next set of logs'),
            v.metadata({ examples: ['2021-07-15T07:20:05.777035-07:00'] }),
          ),
          nextEndTime: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The end time to use in the next query to fetch the next set of logs'),
            v.metadata({ examples: ['2021-07-15T07:20:05.777035-07:00'] }),
          ),
          logs: v.array(Paths1logs1subscribeGetResponses101ContentApplication1jsonSchema),
        }),
        v.description('A run of a cron job'),
      ),
    },
  },
}
export const LogsValues200ResponseResponse = {
  description: 'An array of possible values for a log label',
  content: { 'application/json': { schema: v.array(v.string()) } },
}

export const getBlueprintsHandler = defineHandler({
  query: v.object({
    ownerId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.array(BlueprintWithCursorSchema),
})

export const postBlueprintsValidateHandler = defineHandler({
  form: v.object({
    ownerId: v.pipe(
      v.string(),
      v.description(
        'The ID of the workspace to validate against. Obtain your workspace ID from its Settings page in the Render Dashboard.',
      ),
      v.metadata({ examples: ['tea-cjnxpkdhshc73d12t9i0'] }),
    ),
    file: v.pipe(v.file(), v.description('The render.yaml file to validate, as a binary file.')),
  }),
  response: v.object({
    valid: v.pipe(
      v.boolean(),
      v.description(
        'If `true`, the Blueprint validated successfully. If `false`, at least one validation error occurred.',
      ),
    ),
    errors: v.optional(
      v.pipe(
        v.array(
          v.object({
            path: v.optional(
              v.pipe(
                v.string(),
                v.description('The path to the field with the error (e.g., `services[0].plan`)'),
              ),
            ),
            error: v.pipe(v.string(), v.description('The error message')),
            line: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The line number in the YAML file (1-indexed)'),
              ),
            ),
            column: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The column number in the YAML file (1-indexed)'),
              ),
            ),
          }),
        ),
        v.description('A list of validation errors. Only present if `valid` is `false`.'),
      ),
    ),
    plan: v.optional(
      v.pipe(
        v.partial(
          v.object({
            services: v.pipe(
              v.array(v.string()),
              v.description(
                'The names of services that would be created as part of the Blueprint.',
              ),
            ),
            databases: v.pipe(
              v.array(v.string()),
              v.description(
                'The names of Render Postgres databases that would be created as part of the Blueprint.',
              ),
            ),
            keyValue: v.pipe(
              v.array(v.string()),
              v.description(
                'The names of Render Key Value instances that would be created as part of the Blueprint.',
              ),
            ),
            envGroups: v.pipe(
              v.array(v.string()),
              v.description(
                'The names of environment groups that would be created as part of the Blueprint.',
              ),
            ),
            workflows: v.pipe(
              v.array(v.string()),
              v.description(
                'The names of workflows that would be created as part of the Blueprint.',
              ),
            ),
            totalActions: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The total number of actions that would be performed by the Blueprint. In addition to created resources, this includes modifications to individual configuration fields.',
              ),
            ),
          }),
        ),
        v.description(
          'A summary of the resources that would be created as part of the Blueprint. Only present if `valid` is `true`.',
        ),
      ),
    ),
  }),
})

export const getBlueprintsBlueprintIdHandler = defineHandler({
  param: v.object({
    blueprintId: v.pipe(
      v.pipe(v.string(), v.regex(/^exs-[0-9a-z]{20}$/)),
      v.metadata({ examples: ['exs-cph1rs3idesc73a2b2mg'] }),
    ),
  }),
  response: v.object({
    id: Paths1blueprints1BlueprintIdParameters0Schema,
    ownerId: v.pipe(v.string(), v.description('ID of the workspace that owns this Blueprint.')),
    name: v.string(),
    status: v.pipe(
      v.picklist(['created', 'paused', 'in_sync', 'syncing', 'error']),
      v.description('A Blueprint has status `created` until its first Sync is approved.'),
    ),
    autoSync: v.lazy(
      () =>
        Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesAutoSync,
    ),
    repo: v.string(),
    branch: v.string(),
    path: v.lazy(
      () => Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPath,
    ),
    lastSync: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    resources: v.array(
      v.object({
        id: v.string(),
        name: v.string(),
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description('type of the resource (ex. web_service or postgres)'),
        ),
      }),
    ),
  }),
})

export const deleteBlueprintsBlueprintIdHandler = defineHandler({
  param: v.object({
    blueprintId: v.pipe(
      v.pipe(v.string(), v.regex(/^exs-[0-9a-z]{20}$/)),
      v.metadata({ examples: ['exs-cph1rs3idesc73a2b2mg'] }),
    ),
  }),
})

export const patchBlueprintsBlueprintIdHandler = defineHandler({
  param: v.object({
    blueprintId: v.pipe(
      v.pipe(v.string(), v.regex(/^exs-[0-9a-z]{20}$/)),
      v.metadata({ examples: ['exs-cph1rs3idesc73a2b2mg'] }),
    ),
  }),
  json: v.partial(
    v.object({
      name: v.string(),
      autoSync: v.pipe(
        v.boolean(),
        v.description(
          'Configuration value that controls whether or not this blueprint will be re-synced on each git push to the configured branch.\nEven when true, autoSync will not apply when the blueprint has the Created status, which indicates its first sync has not yet been approved.\nOther conditions, such as a locked workspace, can also prevent automatic syncing even when this is true.\n',
        ),
      ),
      path: v.pipe(
        v.string(),
        v.description('Path to the Blueprint file in the repository'),
        v.metadata({ examples: ['render.yaml'] }),
      ),
      branch: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'The Git branch to read the Blueprint file from. Requires Blueprint onboarding early access.\nThe branch must contain a Blueprint file at the configured path.\nUpdating this field does not plan a sync.\n',
        ),
      ),
    }),
  ),
  response: v.object({
    id: Paths1blueprints1BlueprintIdParameters0Schema,
    ownerId: v.pipe(v.string(), v.description('ID of the workspace that owns this Blueprint.')),
    name: v.string(),
    status: v.lazy(
      () =>
        Paths1blueprints1BlueprintIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
    ),
    autoSync: v.lazy(
      () =>
        Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesAutoSync,
    ),
    repo: v.string(),
    branch: v.string(),
    path: v.lazy(
      () => Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPath,
    ),
    lastSync: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
})

export const getBlueprintsBlueprintIdSyncsHandler = defineHandler({
  query: v.object({
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.array(SyncWithCursorSchema),
})

export const deleteOwnersOwnerIdMembersUserIdHandler = defineHandler({
  param: v.object({
    ownerId: v.string(),
    userId: v.pipe(
      v.pipe(v.string(), v.regex(/^usr-[0-9a-v]{20}$/)),
      v.metadata({ examples: ['usr-5k6m7n8p9q0r1s2t3u4v'] }),
    ),
  }),
})

export const patchOwnersOwnerIdMembersUserIdHandler = defineHandler({
  param: v.object({
    ownerId: v.string(),
    userId: v.pipe(
      v.pipe(v.string(), v.regex(/^usr-[0-9a-v]{20}$/)),
      v.metadata({ examples: ['usr-5k6m7n8p9q0r1s2t3u4v'] }),
    ),
  }),
  json: v.object({ role: TeamMemberRoleSchema }),
  response: TeamMemberSchema,
})

export const getOwnersHandler = defineHandler({
  query: v.object({
    name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.array(OwnerWithCursorSchema),
})

export const getOwnersOwnerIdHandler = defineHandler({
  param: v.object({ ownerId: v.string() }),
  response: OwnerSchema,
})

export const getOwnersOwnerIdMembersHandler = defineHandler({
  param: v.object({ ownerId: v.string() }),
  response: TeamMembersSchema,
})

export const getOwnersOwnerIdAuditLogsHandler = defineHandler({
  param: v.object({ ownerId: v.string() }),
  query: v.object({
    startTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-01-01T00:00:00Z'] }),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-12-31T23:59:59Z'] }),
      ),
    ),
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.array(AuditLogWithCursorSchema),
})

export const getDedicatedIpsHandler = defineHandler({
  query: v.object({ ownerId: v.string(), environmentId: v.optional(v.string()) }),
  response: v.array(DedicatedIPSchema),
})

export const postDedicatedIpsHandler = defineHandler({
  json: DedicatedIPPOSTSchema,
  response: DedicatedIPSchema,
})

export const getDedicatedIpsDedicatedIpIdHandler = defineHandler({
  param: v.object({ dedicatedIpId: v.string() }),
  response: DedicatedIPSchema,
})

export const deleteDedicatedIpsDedicatedIpIdHandler = defineHandler({
  param: v.object({ dedicatedIpId: v.string() }),
})

export const patchDedicatedIpsDedicatedIpIdHandler = defineHandler({
  param: v.object({ dedicatedIpId: v.string() }),
  json: DedicatedIPPATCHSchema,
  response: DedicatedIPSchema,
})

export const getDisksHandler = defineHandler({
  query: v.object({
    ownerId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    diskId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(Paths1disks1DiskIdParameters0Schema),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    createdBefore: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    createdAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updatedBefore: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updatedAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    serviceId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.array(DiskWithCursorSchema),
})

export const postDisksHandler = defineHandler({
  json: v.object({
    name: v.string(),
    sizeGB: v.pipe(v.number(), v.integer()),
    mountPath: v.string(),
    serviceId: v.string(),
  }),
  response: v.object({
    id: Paths1disks1DiskIdParameters0Schema,
    name: v.string(),
    sizeGB: v.pipe(v.number(), v.integer()),
    mountPath: v.string(),
    serviceId: v.optional(v.string()),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
})

export const getDisksDiskIdHandler = defineHandler({
  param: v.object({
    diskId: v.pipe(
      v.pipe(v.string(), v.regex(/^dsk-[0-9a-z]{20}$/)),
      v.metadata({ examples: ['dsk-cph1rs3idesc73a2b2mg'] }),
    ),
  }),
  response: Paths1disksPostResponses201ContentApplication1jsonSchema,
})

export const deleteDisksDiskIdHandler = defineHandler({
  param: v.object({
    diskId: v.pipe(
      v.pipe(v.string(), v.regex(/^dsk-[0-9a-z]{20}$/)),
      v.metadata({ examples: ['dsk-cph1rs3idesc73a2b2mg'] }),
    ),
  }),
})

export const patchDisksDiskIdHandler = defineHandler({
  param: v.object({
    diskId: v.pipe(
      v.pipe(v.string(), v.regex(/^dsk-[0-9a-z]{20}$/)),
      v.metadata({ examples: ['dsk-cph1rs3idesc73a2b2mg'] }),
    ),
  }),
  json: v.partial(
    v.object({ name: v.string(), sizeGB: v.pipe(v.number(), v.integer()), mountPath: v.string() }),
  ),
  response: Paths1disksPostResponses201ContentApplication1jsonSchema,
})

export const getDisksDiskIdSnapshotsHandler = defineHandler({
  param: v.object({ diskId: v.string() }),
  response: v.array(DiskSnapshotSchema),
})

export const postDisksDiskIdSnapshotsRestoreHandler = defineHandler({
  param: v.object({ diskId: v.string() }),
  json: SnapshotRestorePOSTSchema,
  response: Paths1disksPostResponses201ContentApplication1jsonSchema,
})

export const getUsersHandler = defineHandler({ response: UserSchema })

export const getOrganizationsOrgIdAuditLogsHandler = defineHandler({
  param: v.object({ orgId: v.string() }),
  query: v.object({
    startTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-01-01T00:00:00Z'] }),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-12-31T23:59:59Z'] }),
      ),
    ),
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.array(AuditLogWithCursorSchema),
})

export const getNotificationSettingsOwnersOwnerIdHandler = defineHandler({
  param: v.object({ ownerId: v.string() }),
  response: v.object({
    ownerId: v.string(),
    slackEnabled: v.boolean(),
    emailEnabled: v.boolean(),
    previewNotificationsEnabled: v.boolean(),
    notificationsToSend: v.lazy(
      () =>
        Paths1notificationSettings1owners1OwnerIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
    ),
  }),
})

export const patchNotificationSettingsOwnersOwnerIdHandler = defineHandler({
  param: v.object({ ownerId: v.string() }),
  json: v.partial(
    v.object({
      emailEnabled: v.boolean(),
      previewNotificationsEnabled: v.boolean(),
      notificationsToSend: v.picklist(['none', 'failure', 'all']),
    }),
  ),
  response: Paths1notificationSettings1owners1OwnerIdGetResponses200ContentApplication1jsonSchema,
})

export const getNotificationSettingsOverridesHandler = defineHandler({
  query: v.object({
    ownerId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    serviceId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.array(NotificationOverrideWithCursorSchema),
})

export const getNotificationSettingsOverridesServicesServiceIdHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  response: v.object({
    serviceId: v.string(),
    previewNotificationsEnabled: v.lazy(
      () =>
        Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPreviewNotificationsEnabled,
    ),
    notificationsToSend: v.lazy(
      () =>
        Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
    ),
  }),
})

export const patchNotificationSettingsOverridesServicesServiceIdHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  json: v.partial(
    v.object({
      previewNotificationsEnabled: v.picklist(['default', 'false', 'true']),
      notificationsToSend: v.picklist(['default', 'none', 'failure', 'all']),
    }),
  ),
  response:
    Paths1notificationSettings1overrides1services1ServiceIdGetResponses200ContentApplication1jsonSchema,
})

export const getRegistrycredentialsHandler = defineHandler({
  query: v.object({
    name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    username: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(RegistryCredentialRegistrySchema),
      ),
    ),
    createdBefore: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    createdAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updatedBefore: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updatedAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    ownerId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.array(RegistryCredentialSchema),
})

export const postRegistrycredentialsHandler = defineHandler({
  json: v.object({
    registry: RegistryCredentialRegistrySchema,
    name: v.string(),
    username: v.string(),
    authToken: v.string(),
    ownerId: v.string(),
  }),
  response: RegistryCredentialSchema,
})

export const getRegistrycredentialsRegistryCredentialIdHandler = defineHandler({
  param: v.object({ registryCredentialId: v.string() }),
  response: RegistryCredentialSchema,
})

export const deleteRegistrycredentialsRegistryCredentialIdHandler = defineHandler({
  param: v.object({ registryCredentialId: v.string() }),
})

export const patchRegistrycredentialsRegistryCredentialIdHandler = defineHandler({
  param: v.object({ registryCredentialId: v.string() }),
  json: v.object({
    registry: RegistryCredentialRegistrySchema,
    name: v.string(),
    username: v.string(),
    authToken: v.string(),
  }),
  response: RegistryCredentialSchema,
})

export const getServicesHandler = defineHandler({
  query: v.object({
    name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ServiceTypeSchema),
      ),
    ),
    environmentId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    env: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ServiceRuntimeSchema),
      ),
    ),
    region: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(RegionSchema),
      ),
    ),
    suspended: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['suspended', 'not_suspended'])),
      ),
    ),
    createdBefore: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    createdAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updatedBefore: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updatedAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    ownerId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    includePreviews: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: ServiceListSchema,
})

export const postServicesHandler = defineHandler({
  json: ServicePOSTSchema,
  response: ServiceAndDeploySchema,
})

export const getServicesServiceIdHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  response: ServiceSchema,
})

export const deleteServicesServiceIdHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
})

export const patchServicesServiceIdHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  json: ServicePATCHSchema,
  response: ServiceSchema,
})

export const postServicesServiceIdCachePurgeHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
})

export const getServicesServiceIdDeploysHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  query: v.object({
    status: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(DeployStatusSchema),
      ),
    ),
    createdBefore: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    createdAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updatedBefore: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updatedAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    finishedBefore: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    finishedAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: DeployListSchema,
})

export const postServicesServiceIdDeploysHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  json: v.object({
    buildId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ID of the build to deploy. Cannot be combined with `commitId`, `imageUrl`, or `deployMode`.\n',
        ),
      ),
    ),
    clearCache: v.pipe(
      v.optional(v.picklist(['clear', 'do_not_clear']), 'do_not_clear'),
      v.description(
        "If `clear`, Render clears the service's build cache before deploying. This can be useful if you're experiencing issues with your build.",
      ),
    ),
    commitId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The SHA of a specific Git commit to deploy for a service. Defaults to the latest commit on the service's connected branch. Cannot be combined with `buildId`, `imageUrl`, or `deployMode: deploy_only`.\n\nNote that deploying a specific commit with this endpoint does not disable autodeploys for the service.\n\nYou can toggle autodeploys for your service with the [Update service](https://api-docs.render.com/reference/update-service) endpoint or in the Render Dashboard.\n\nNot supported for cron jobs.\n",
        ),
      ),
    ),
    imageUrl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL of the image to deploy for an image-backed service. Cannot be combined with `buildId`, `commitId`, or `deployMode: deploy_only`.\n\nThe host, repository, and image name all must match the currently configured image for the service.\n',
        ),
      ),
    ),
    deployMode: v.optional(
      v.pipe(
        DeployModeSchema,
        v.description(
          'Deployment mode controlling build and deploy behavior.\n\nDefaults to `build_and_deploy` when not specified.\n\n**Validation:** `deployMode` cannot be combined with `buildId`. `deploy_only` cannot be combined with `commitId`, `imageUrl`, or `clearCache`.\n',
        ),
      ),
    ),
  }),
  response: DeploySchema,
})

export const getServicesServiceIdDeploysDeployIdHandler = defineHandler({
  param: v.object({ serviceId: v.string(), deployId: v.string() }),
  response: DeploySchema,
})

export const postServicesServiceIdDeploysDeployIdCancelHandler = defineHandler({
  param: v.object({ serviceId: v.string(), deployId: v.string() }),
  response: DeploySchema,
})

export const postServicesServiceIdRollbackHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  json: v.object({
    deployId: v.pipe(v.string(), v.description('The ID of the deploy to roll back to')),
  }),
  response: DeploySchema,
})

export const getServicesServiceIdEnvVarsHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  query: v.object({
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.array(EnvVarWithCursorSchema),
})

export const putServicesServiceIdEnvVarsHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  json: v.array(
    v.union([
      v.object({ key: v.string(), value: v.string() }),
      v.object({
        key: v.string(),
        generateValue: v.pipe(
          v.boolean(),
          v.description(
            'If true, Render generates a strong random value for this environment variable on creation. Cannot be combined with `value`.',
          ),
        ),
      }),
    ]),
  ),
  response: v.array(EnvVarWithCursorSchema),
})

export const getServicesServiceIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: v.object({ serviceId: v.string(), envVarKey: v.string() }),
  response: EnvVarSchema,
})

export const putServicesServiceIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: v.object({ serviceId: v.string(), envVarKey: v.string() }),
  json: AddUpdateEnvVarInputSchema,
  response: EnvVarSchema,
})

export const deleteServicesServiceIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: v.object({ serviceId: v.string(), envVarKey: v.string() }),
})

export const getServicesServiceIdSecretFilesHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  query: v.object({
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.array(SecretFileWithCursorSchema),
})

export const putServicesServiceIdSecretFilesHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  json: v.array(v.object({ name: v.string(), content: v.string() })),
  response: v.array(SecretFileWithCursorSchema),
})

export const getServicesServiceIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: v.object({ serviceId: v.string(), envVarKey: v.string() }),
  response: SecretFileSchema,
})

export const putServicesServiceIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: v.object({ serviceId: v.string(), envVarKey: v.string() }),
  json: v.partial(v.object({ content: v.string() })),
  response: SecretFileSchema,
})

export const deleteServicesServiceIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: v.object({ serviceId: v.string(), envVarKey: v.string() }),
})

export const getServicesServiceIdEventsHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  query: v.object({
    type: v.optional(
      v.union([
        v.picklist([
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
    startTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
      ),
    ),
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.array(ServiceEventWithCursorSchema),
})

export const getServicesServiceIdHeadersHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  query: v.object({
    path: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    value: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.array(HeaderWithCursorSchema),
})

export const putServicesServiceIdHeadersHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  json: v.array(HeaderInputSchema),
  response: v.array(HeaderSchema),
})

export const postServicesServiceIdHeadersHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  json: HeaderInputSchema,
  response: v.partial(v.object({ headers: HeaderSchema })),
})

export const deleteServicesServiceIdHeadersHeaderIdHandler = defineHandler({
  param: v.object({ serviceId: v.string(), headerId: v.string() }),
})

export const getServicesServiceIdRoutesHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  query: v.object({
    type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['redirect', 'rewrite'])),
      ),
    ),
    source: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    destination: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.array(RouteWithCursorSchema),
})

export const putServicesServiceIdRoutesHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  json: v.array(RoutePutSchema),
  response: v.array(RouteSchema),
})

export const postServicesServiceIdRoutesHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  json: RoutePostSchema,
  response: RouteSchema,
})

export const deleteServicesServiceIdRoutesRouteIdHandler = defineHandler({
  param: v.object({ serviceId: v.string(), routeId: v.string() }),
})

export const patchServicesServiceIdRoutesRouteIdHandler = defineHandler({
  param: v.object({ serviceId: v.string(), routeId: v.string() }),
  json: RoutePatchSchema,
  response: v.partial(v.object({ headers: RouteSchema })),
})

export const getServicesServiceIdCustomDomainsHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  query: v.object({
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
    name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    domainType: v.optional(v.picklist(['apex', 'subdomain'])),
    verificationStatus: v.optional(v.picklist(['verified', 'unverified'])),
    createdBefore: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    createdAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: v.array(CustomDomainWithCursorSchema),
})

export const postServicesServiceIdCustomDomainsHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  json: v.object({ name: v.string() }),
  response: v.array(CustomDomainSchema),
})

export const getServicesServiceIdCustomDomainsCustomDomainNameOrIDHandler = defineHandler({
  param: v.object({ serviceId: v.string(), customDomainNameOrID: v.string() }),
  response: CustomDomainSchema,
})

export const deleteServicesServiceIdCustomDomainsCustomDomainNameOrIDHandler = defineHandler({
  param: v.object({ serviceId: v.string(), customDomainNameOrID: v.string() }),
})

export const postServicesServiceIdCustomDomainsCustomDomainNameOrIDVerifyHandler = defineHandler({
  param: v.object({ serviceId: v.string(), customDomainNameOrID: v.string() }),
})

export const postServicesServiceIdSuspendHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
})

export const postServicesServiceIdResumeHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
})

export const postServicesServiceIdRestartHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
})

export const postServicesServiceIdScaleHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  json: v.object({
    numInstances: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
  }),
})

export const putServicesServiceIdAutoscalingHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  json: v.object({
    enabled: v.optional(v.boolean(), false),
    min: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The minimum number of instances for the service'),
    ),
    max: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The maximum number of instances for the service'),
    ),
    criteria: v.object({
      cpu: v.object({
        enabled: v.optional(v.boolean(), false),
        percentage: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Determines when your service will be scaled. If the average resource utilization is significantly above/below the target, we will increase/decrease the number of instances.\n',
          ),
        ),
      }),
      memory: v.lazy(
        () =>
          Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchemaPropertiesCriteriaPropertiesCpu,
      ),
    }),
  }),
  response: Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
})

export const deleteServicesServiceIdAutoscalingHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
})

export const postServicesServiceIdPreviewHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  json: PreviewInputSchema,
  response: ServiceAndDeploySchema,
})

export const getServicesServiceIdJobsHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  query: v.object({
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
    status: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['pending', 'running', 'succeeded', 'failed', 'canceled'])),
      ),
    ),
    createdBefore: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    createdAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    startedBefore: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    startedAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    finishedBefore: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    finishedAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: v.array(JobWithCursorSchema),
})

export const postServicesServiceIdJobsHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  json: v.object({ startCommand: v.string(), planId: v.optional(v.string()) }),
  response: v.object({
    id: Paths1services1ServiceId1jobs1JobIdParameters1Schema,
    serviceId: v.pipe(v.string(), v.metadata({ examples: ['srv-xxxxx'] })),
    startCommand: v.pipe(v.string(), v.metadata({ examples: ["echo 'hello world'"] })),
    planId: v.pipe(v.string(), v.metadata({ examples: ['plan-srv-004'] })),
    status: v.optional(v.lazy(() => Paths1services1ServiceId1jobsGetParameters2SchemaItems)),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2021-07-15T07:20:05.777035-07:00'] }),
    ),
    startedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-07-15T07:20:05.777035-07:00'] }),
      ),
    ),
    finishedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-07-15T07:20:05.777035-07:00'] }),
      ),
    ),
  }),
})

export const getServicesServiceIdJobsJobIdHandler = defineHandler({
  param: v.object({
    serviceId: v.string(),
    jobId: v.pipe(
      v.pipe(v.string(), v.regex(/^job-[0-9a-z]{20}$/)),
      v.metadata({ examples: ['job-cph1rs3idesc73a2b2mg'] }),
    ),
  }),
  response: Paths1services1ServiceId1jobsPostResponses201ContentApplication1jsonSchema,
})

export const postServicesServiceIdJobsJobIdCancelHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  response: Paths1services1ServiceId1jobsPostResponses201ContentApplication1jsonSchema,
})

export const getServicesServiceIdInstancesHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  response: v.array(ServiceInstanceSchema),
})

export const getServicesServiceIdOutboundIpsHandler = defineHandler({
  param: v.object({ serviceId: v.string() }),
  response: OutboundIpsSchema,
})

export const postCronJobsCronJobIdRunsHandler = defineHandler({
  param: v.object({ cronJobId: v.string() }),
  response: CronJobRunSchema,
})

export const deleteCronJobsCronJobIdRunsHandler = defineHandler({
  param: v.object({ cronJobId: v.string() }),
})

export const getEventsEventIdHandler = defineHandler({
  param: v.object({
    eventId: v.pipe(
      v.pipe(v.string(), v.regex(/^evt-[0-9a-z]{20}$/)),
      v.metadata({ examples: ['evt-cph1rs3idesc73a2b2mg'] }),
    ),
  }),
  response: v.object({
    id: Paths1events1EventIdParameters0Schema,
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    serviceId: v.string(),
    type: v.picklist([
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
    details: v.union([
      v.union([
        v.object({
          buildId: v.pipe(
            v.string(),
            v.description('The build published by the build source that could not be fetched.'),
          ),
          message: v.string(),
        }),
        v.partial(
          v.object({
            fromBuildSourceId: v.pipe(
              v.string(),
              v.description(
                'The previously linked build source. Absent when the service was newly attached.',
              ),
            ),
            toBuildSourceId: v.pipe(
              v.string(),
              v.description('The newly linked build source. Absent when the service was detached.'),
            ),
          }),
        ),
        v.object({
          fromConfig: v.optional(
            Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
          ),
          toConfig: Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
        }),
        v.object({
          fromInstances: v.pipe(v.number(), v.integer()),
          toInstances: v.pipe(v.number(), v.integer()),
        }),
        v.object({
          fromInstances: v.pipe(v.number(), v.integer()),
          toInstances: v.pipe(v.number(), v.integer()),
          currentCPU: v.optional(v.pipe(v.number(), v.integer())),
          targetCPU: v.optional(v.pipe(v.number(), v.integer())),
          currentMemory: v.optional(v.pipe(v.number(), v.integer())),
          targetMemory: v.optional(v.pipe(v.number(), v.integer())),
        }),
        v.object({ deletedBranch: v.string(), newBranch: v.string() }),
        v.object({
          buildId: v.string(),
          buildStatus: v.picklist(['succeeded', 'failed', 'canceled']),
          reason: v.partial(
            v.object({
              buildFailed: v.lazy(
                () =>
                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReasonPropertiesNewBuild,
              ),
              newBuild: v.object({ id: v.string() }),
              newDeploy: v.lazy(
                () =>
                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReasonPropertiesNewBuild,
              ),
              failure: v.lazy(
                () =>
                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
              ),
            }),
          ),
          status: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ deprecated: true })),
        }),
        v.object({
          buildId: v.string(),
          trigger: v.object({
            firstBuild: v.pipe(
              v.boolean(),
              v.description('Deploy was triggered by service creation'),
            ),
            envUpdated: v.pipe(
              v.boolean(),
              v.description('Deploy was triggered by an environment update'),
            ),
            manual: v.pipe(
              v.boolean(),
              v.description('Deploy was triggered manually from the dashboard'),
            ),
            user: v.optional(
              v.lazy(
                () =>
                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
              ),
            ),
            updatedProperty: v.optional(
              v.pipe(v.string(), v.description('Updated property that triggered the deploy')),
            ),
            newCommit: v.optional(
              v.pipe(v.string(), v.description('Commit that triggered the deploy')),
            ),
            deployedByRender: v.pipe(v.boolean(), v.description('Deploy was triggered by Render')),
            clearCache: v.pipe(
              v.boolean(),
              v.description('Whether the cache was cleared for the deploy'),
            ),
            rollback: v.pipe(
              v.boolean(),
              v.description('Whether the deploy was triggered by a rollback'),
            ),
            rollbackTargetDeployId: v.optional(
              v.pipe(v.string(), v.description('Deploy ID that was rolled back to')),
            ),
          }),
        }),
        v.object({
          id: v.pipe(v.string(), v.description('the commit id')),
          url: v.pipe(v.string(), v.description('the commit url')),
        }),
        v.object({
          cronJobRunId: v.string(),
          status: v.picklist(['canceled', 'pending', 'successful', 'unsuccessful']),
          reason: v.optional(
            v.object({
              evicted: v.boolean(),
              evictionReason: v.optional(
                v.pipe(v.string(), v.description('Details about why the application was evicted.')),
              ),
              nonZeroExit: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'If present, the application exited with the specified non-zero status.',
                  ),
                ),
              ),
              earlyExit: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'If true, the application exited early. Services besides cron jobs should not exit unless receiving a `SIGTERM` signal from Render.',
                  ),
                ),
              ),
              oomKilled: v.optional(v.object({ memoryLimit: v.string() })),
              timedOutSeconds: v.optional(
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
              unhealthy: v.optional(v.string()),
              timedOutReason: v.optional(v.string()),
            }),
          ),
          user: v.optional(
            v.pipe(
              v.object({ id: v.string(), email: v.string() }),
              v.description('User who triggered the action'),
            ),
          ),
        }),
        v.object({ cronJobRunId: v.string() }),
        v.object({
          deployId: v.string(),
          reason: v.lazy(
            () =>
              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReason,
          ),
          deployStatus: v.lazy(
            () =>
              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesBuildStatus,
          ),
          status: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ deprecated: true })),
          buildId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "Set when the deploy shipped a build published by the service's linked build source.",
              ),
            ),
          ),
        }),
        v.object({
          deployId: v.string(),
          trigger: v.lazy(
            () =>
              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf7PropertiesTrigger,
          ),
          buildId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "Set when the deploy ships a build published by the service's linked build source.",
              ),
            ),
          ),
        }),
        v.object({
          diskId: Paths1disks1DiskIdParameters0Schema,
          sizeGB: v.pipe(v.number(), v.integer()),
        }),
        v.object({
          diskId: Paths1disks1DiskIdParameters0Schema,
          fromSizeGB: v.pipe(v.number(), v.integer()),
          toSizeGB: v.pipe(v.number(), v.integer()),
        }),
        v.object({ diskId: Paths1disks1DiskIdParameters0Schema }),
        v.object({
          diskId: Paths1disks1DiskIdParameters0Schema,
          instanceId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The instance whose disk was restored, when the restore named one. A service instance ID, or the service ID for an older single disk.',
              ),
            ),
          ),
          snapshotCreatedAt: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('When the restored snapshot was taken'),
            ),
          ),
          triggeredByUser: v.nullable(v.string()),
        }),
        v.object({
          diskId: Paths1disks1DiskIdParameters0Schema,
          diskName: v.string(),
          mountPath: v.string(),
          usagePercent: v.number(),
          thresholdPercent: v.number(),
        }),
        v.object({
          diskId: Paths1disks1DiskIdParameters0Schema,
          diskName: v.string(),
          mountPath: v.string(),
          usagePercent: v.number(),
          thresholdPercent: v.number(),
        }),
        v.object({ message: v.string(), imageURL: v.string() }),
        v.object({ deployId: v.string() }),
        v.object({ deployId: v.string() }),
        v.object({
          fromInstances: v.pipe(v.number(), v.integer()),
          toInstances: v.pipe(v.number(), v.integer()),
        }),
        v.object({
          jobId: Paths1services1ServiceId1jobs1JobIdParameters1Schema,
          status: v.lazy(() => Paths1services1ServiceId1jobsGetParameters2SchemaItems),
          reason: v.optional(
            v.lazy(
              () =>
                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
            ),
          ),
        }),
        v.object({ enabled: v.boolean() }),
        v.object({ fromURI: v.string(), toURI: v.string() }),
        v.object({}),
        v.object({
          trigger: v.object({
            user: v.optional(
              v.lazy(
                () =>
                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
              ),
            ),
            manual: v.pipe(v.boolean(), v.description('Maintenance was triggered manually')),
            startedByRender: v.pipe(
              v.boolean(),
              v.description('Maintenance was triggered by Render'),
            ),
          }),
        }),
        v.object({
          buildId: v.string(),
          trigger: v.lazy(
            () =>
              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf7PropertiesTrigger,
          ),
        }),
        v.object({ from: v.string(), to: v.string() }),
        v.object({
          deployCommandExecutionId: v.string(),
          deployId: v.string(),
          preDeployStatus: v.lazy(
            () =>
              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesBuildStatus,
          ),
          reason: v.lazy(
            () =>
              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReason,
          ),
          status: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ deprecated: true })),
        }),
        v.object({ deployCommandExecutionId: v.string(), deployId: v.string() }),
        v.object({}),
        v.partial(
          v.object({
            instanceID: v.pipe(
              v.pipe(v.string(), v.regex(/^srv-[0-9a-z]{20}-[0-9a-z]{5}$/)),
              v.metadata({ examples: ['srv-d0cjkelq67qs70c2pugg-sbpkm'] }),
            ),
            reason: v.lazy(
              () =>
                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
            ),
          }),
        ),
        v.object({}),
        v.object({ triggeredByUser: v.nullable(v.string()) }),
        v.object({}),
        v.object({}),
        v.object({
          actor: v.string(),
          suspendedByUser: v.optional(
            v.lazy(
              () =>
                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
            ),
          ),
        }),
        v.object({
          actor: v.string(),
          resumedByUser: v.optional(
            v.lazy(
              () =>
                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
            ),
          ),
        }),
        v.object({}),
        v.object({ trigger: v.string() }),
        v.object({
          trigger: v.object({
            manual: v.pipe(
              v.boolean(),
              v.description('Edge Cache change was triggered manually from the dashboard'),
            ),
            user: v.optional(
              v.lazy(
                () =>
                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
              ),
            ),
            system: v.pipe(v.boolean(), v.description('Edge Cache Change was triggered by Render')),
          }),
        }),
        v.object({
          trigger: v.lazy(
            () =>
              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf42PropertiesTrigger,
          ),
        }),
        v.object({
          trigger: v.lazy(
            () =>
              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf42PropertiesTrigger,
          ),
        }),
        v.object({
          reason: v.pipe(
            v.string(),
            v.description(
              'Why auto-deploy was disabled (manual_deploy, rollback, or setting_change)',
            ),
          ),
          fromTrigger: v.optional(
            v.pipe(
              v.unknown(),
              v.description('The auto-deploy trigger value immediately before it was disabled'),
            ),
          ),
        }),
        v.partial(
          v.object({
            newTrigger: v.pipe(
              v.unknown(),
              v.description('The auto-deploy trigger value after it was re-enabled'),
            ),
          }),
        ),
      ]),
      v.union([
        v.object({}),
        v.object({}),
        v.object({}),
        v.object({}),
        v.partial(v.object({ leaderId: v.string() })),
        v.object({
          user: v.optional(
            v.lazy(
              () =>
                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
            ),
          ),
          from: v.string(),
          to: v.string(),
        }),
        v.object({
          user: v.optional(
            v.lazy(
              () =>
                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
            ),
          ),
          enabled: v.boolean(),
        }),
        v.partial(
          v.object({
            user: v.lazy(
              () =>
                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
            ),
          }),
        ),
        v.object({
          user: v.optional(
            v.lazy(
              () =>
                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
            ),
          ),
          fromDiskSize: v.pipe(v.number(), v.integer()),
          toDiskSize: v.pipe(v.number(), v.integer()),
        }),
        v.object({ fromStatus: v.string(), toStatus: v.string() }),
        v.object({
          fromReplicas: v.pipe(v.number(), v.integer()),
          toReplicas: v.pipe(v.number(), v.integer()),
        }),
        v.partial(
          v.object({
            user: v.lazy(
              () =>
                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
            ),
          }),
        ),
        v.object({}),
        v.object({ fromVersion: v.string(), toVersion: v.string() }),
        v.object({
          user: v.optional(
            v.lazy(
              () =>
                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
            ),
          ),
          fromVersion: v.string(),
          toVersion: v.string(),
        }),
        v.object({ fromVersion: v.string(), toVersion: v.string() }),
        v.object({}),
        v.object({}),
        v.object({}),
        v.object({}),
      ]),
      v.union([v.object({}), v.object({ reason: v.string(), message: v.string() }), v.object({})]),
    ]),
  }),
})

export const getLogsHandler = defineHandler({
  query: v.object({
    ownerId: v.string(),
    startTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
      ),
    ),
    direction: v.optional(v.picklist(['forward', 'backward']), 'backward'),
    resource: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    project: v.optional(v.string()),
    environment: v.optional(v.string()),
    region: v.optional(v.string()),
    instance: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    host: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    statusCode: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    method: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    task: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    taskRun: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sandbox: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    build: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    level: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    text: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    path: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.pipe(
    v.object({
      hasMore: v.pipe(v.boolean(), v.description('True if there are more logs to fetch')),
      nextStartTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The start time to use in the next query to fetch the next set of logs'),
        v.metadata({ examples: ['2021-07-15T07:20:05.777035-07:00'] }),
      ),
      nextEndTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The end time to use in the next query to fetch the next set of logs'),
        v.metadata({ examples: ['2021-07-15T07:20:05.777035-07:00'] }),
      ),
      logs: v.array(Paths1logs1subscribeGetResponses101ContentApplication1jsonSchema),
    }),
    v.description('A run of a cron job'),
  ),
})

export const getLogsSubscribeHandler = defineHandler({
  query: v.object({
    ownerId: v.string(),
    startTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
})

export const getLogsValuesHandler = defineHandler({
  query: v.object({
    ownerId: v.string(),
    label: v.picklist(['instance', 'host', 'statusCode', 'method', 'level', 'type']),
    startTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.array(v.string()),
})

export const getLogsStreamsOwnerOwnerIdHandler = defineHandler({
  param: v.object({ ownerId: v.string() }),
  response: v.pipe(
    v.partial(
      v.object({
        ownerId: v.pipe(v.string(), v.description('The ID of the owner.')),
        endpoint: v.pipe(v.string(), v.description('The endpoint to stream logs to.')),
        preview: v.lazy(
          () =>
            Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesPreview,
        ),
      }),
    ),
    v.description('Owner log stream settings'),
  ),
})

export const putLogsStreamsOwnerOwnerIdHandler = defineHandler({
  param: v.object({ ownerId: v.string() }),
  json: v.object({
    endpoint: v.optional(v.pipe(v.string(), v.description('The endpoint to stream logs to.'))),
    token: v.optional(
      v.pipe(v.string(), v.description('The optional token to authenticate the log stream.')),
    ),
    preview: v.pipe(
      v.picklist(['send', 'drop']),
      v.description('Whether to send logs or drop them.'),
    ),
  }),
})

export const deleteLogsStreamsOwnerOwnerIdHandler = defineHandler({
  param: v.object({ ownerId: v.string() }),
})

export const getLogsStreamsResourceHandler = defineHandler({
  query: v.object({
    ownerId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    logStreamId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    resourceId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    setting: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.picklist(['send', 'drop']), v.description('Whether to send logs or drop them.')),
        ),
      ),
    ),
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.array(
    Paths1logs1streams1resource1ResourceIdGetResponses200ContentApplication1jsonSchema,
  ),
})

export const getLogsStreamsResourceResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  response: v.pipe(
    v.partial(
      v.object({
        resourceId: v.pipe(v.string(), v.description('The ID of the resource.')),
        endpoint: v.pipe(
          v.string(),
          v.description(
            'The endpoint to stream logs to. Must be present if setting is send. Cannot be present if setting is drop.',
          ),
        ),
        setting: v.lazy(() => Paths1logs1streams1resourceGetParameters3SchemaItems),
      }),
    ),
    v.description('Resource log stream overrides'),
  ),
})

export const putLogsStreamsResourceResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  json: v.object({
    endpoint: v.optional(
      v.lazy(
        () =>
          Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesEndpoint,
      ),
    ),
    token: v.optional(
      v.lazy(
        () =>
          Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesToken,
      ),
    ),
    setting: v.lazy(() => Paths1logs1streams1resourceGetParameters3SchemaItems),
  }),
})

export const deleteLogsStreamsResourceResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
})

export const getMetricsStreamOwnerIdHandler = defineHandler({
  param: v.object({ ownerId: v.string() }),
  response: Paths1metricsStream1OwnerIdPutResponses200ContentApplication1jsonSchema,
})

export const putMetricsStreamOwnerIdHandler = defineHandler({
  param: v.object({ ownerId: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        provider: v.pipe(
          v.picklist([
            'BETTER_STACK',
            'GRAFANA',
            'DATADOG',
            'NEW_RELIC',
            'HONEYCOMB',
            'SIGNOZ',
            'GROUNDCOVER',
            'LOGFIRE',
            'CUSTOM',
          ]),
          v.description('Provider to send metrics to'),
        ),
        url: v.pipe(v.string(), v.description('The endpoint URL to stream metrics to')),
        token: v.pipe(v.string(), v.description('Authentication token for the metrics stream')),
      }),
    ),
    v.description('Input for creating or updating a metrics stream'),
  ),
  response: v.object({
    ownerId: v.pipe(v.string(), v.description('The ID of the owner')),
    provider: v.lazy(
      () =>
        Paths1metricsStream1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesProvider,
    ),
    url: v.pipe(v.string(), v.description('The endpoint URL to stream metrics to')),
  }),
})

export const deleteMetricsStreamOwnerIdHandler = defineHandler({
  param: v.object({ ownerId: v.string() }),
})

export const getMetricsCpuHandler = defineHandler({
  query: v.object({
    startTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
      ),
    ),
    resolutionSeconds: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 30 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(30),
        ),
        '60',
      ),
      v.metadata({ examples: [60], default: 60 }),
    ),
    resource: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['srv-xxxxx,dpg-xxxxx,red-xxxxx'] })),
    ),
    service: v.optional(v.pipe(v.string(), v.metadata({ examples: ['srv-xxxxx'] }))),
    project: v.optional(v.pipe(v.string(), v.metadata({ examples: ['prj-xxxxx'] }))),
    environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['evm-xxxxx'] }))),
    instance: v.optional(v.pipe(v.string(), v.metadata({ examples: ['srv-xxxxx-yyyy'] }))),
    aggregationMethod: v.optional(v.picklist(['AVG', 'MAX', 'MIN'])),
    region: v.optional(v.pipe(v.string(), v.metadata({ examples: ['oregon'] }))),
  }),
  response: v.pipe(
    v.array(
      v.pipe(
        v.object({
          labels: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  field: v.pipe(v.string(), v.metadata({ examples: ['service'] })),
                  value: v.pipe(v.string(), v.metadata({ examples: ['srv-xxxxx'] })),
                }),
                v.description('A time series datapoint label'),
              ),
            ),
            v.description('List of labels describing the time series'),
          ),
          values: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  timestamp: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
                  ),
                  value: v.pipe(v.number(), v.metadata({ examples: [1] })),
                }),
                v.description('A time series datapoint value'),
              ),
            ),
            v.description('The values of the time series'),
          ),
          unit: v.pipe(v.string(), v.metadata({ examples: ['GB'] })),
        }),
        v.description('A time series data point'),
      ),
    ),
    v.description('A collection of time series'),
  ),
})

export const getMetricsCpuLimitHandler = defineHandler({
  query: v.partial(
    v.object({
      startTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
      ),
    }),
  ),
})

export const getMetricsCpuTargetHandler = defineHandler({
  query: v.partial(
    v.object({
      startTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
      ),
    }),
  ),
})

export const getMetricsMemoryHandler = defineHandler({
  query: v.partial(
    v.object({
      startTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
      ),
    }),
  ),
})

export const getMetricsMemoryLimitHandler = defineHandler({
  query: v.partial(
    v.object({
      startTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
      ),
    }),
  ),
})

export const getMetricsMemoryTargetHandler = defineHandler({
  query: v.partial(
    v.object({
      startTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
      ),
    }),
  ),
})

export const getMetricsHttpRequestsHandler = defineHandler({
  query: v.partial(
    v.object({
      startTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
      ),
      aggregateBy: v.picklist(['statusCode', 'host']),
    }),
  ),
})

export const getMetricsHttpLatencyHandler = defineHandler({
  query: v.partial(
    v.object({
      startTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
      ),
      host: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
      path: v.pipe(v.string(), v.metadata({ examples: ['/graphql'] })),
      quantile: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        v.metadata({ examples: [0.99] }),
      ),
    }),
  ),
})

export const getMetricsBandwidthHandler = defineHandler({
  query: v.partial(
    v.object({
      startTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
      ),
      resource: v.pipe(v.string(), v.metadata({ examples: ['srv-xxxxx'] })),
    }),
  ),
})

export const getMetricsBandwidthSourcesHandler = defineHandler({
  query: v.partial(
    v.object({
      startTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      data: v.array(
        v.partial(
          v.object({
            labels: v.partial(
              v.object({
                resource: v.pipe(v.string(), v.metadata({ examples: ['srv-abc123'] })),
                trafficSource: v.pipe(
                  v.picklist(['total', 'http', 'websocket', 'nat', 'privatelink']),
                  v.metadata({ examples: ['http'] }),
                ),
              }),
            ),
            values: v.array(
              v.partial(
                v.object({
                  timestamp: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.metadata({ examples: [1709856000] }),
                  ),
                  value: v.pipe(v.number(), v.metadata({ examples: [100] })),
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
  query: v.partial(
    v.object({
      startTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
      ),
    }),
  ),
})

export const getMetricsDiskCapacityHandler = defineHandler({
  query: v.partial(
    v.object({
      startTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
      ),
    }),
  ),
})

export const getMetricsInstanceCountHandler = defineHandler({
  query: v.partial(
    v.object({
      startTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
      ),
    }),
  ),
})

export const getMetricsActiveConnectionsHandler = defineHandler({
  query: v.partial(
    v.object({
      startTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
      ),
      resource: v.pipe(v.string(), v.metadata({ examples: ['dpg-xxxxx,red-xxxxx'] })),
    }),
  ),
})

export const getMetricsReplicationLagHandler = defineHandler({
  query: v.partial(
    v.object({
      startTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
      ),
      resource: v.pipe(v.string(), v.metadata({ examples: ['dpg-xxxxx'] })),
    }),
  ),
})

export const getMetricsFiltersApplicationHandler = defineHandler({
  query: v.partial(
    v.object({
      startTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
      ),
    }),
  ),
  response: v.pipe(
    v.array(
      v.partial(
        v.object({
          filter: v.literal('instance'),
          values: v.array(v.pipe(v.string(), v.metadata({ examples: ['srv-xxxxx-yyyy'] }))),
        }),
      ),
    ),
    v.description('A collection of filter values for application metrics'),
  ),
})

export const getMetricsFiltersHttpHandler = defineHandler({
  query: v.partial(
    v.object({
      startTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
      ),
      statusCode: v.pipe(v.string(), v.metadata({ examples: ['200'] })),
    }),
  ),
  response: v.pipe(
    v.array(
      v.partial(
        v.object({
          filter: v.picklist(['host', 'statusCode']),
          values: v.array(v.pipe(v.string(), v.metadata({ examples: ['api.example.com'] }))),
        }),
      ),
    ),
    v.description('A collection of filter values for HTTP metrics'),
  ),
})

export const getMetricsFiltersPathHandler = defineHandler({
  query: v.partial(
    v.object({
      startTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
      ),
    }),
  ),
  response: v.pipe(
    v.array(v.pipe(v.string(), v.metadata({ examples: ['/user/*'] }))),
    v.description('A collection of suggested paths to filter by'),
  ),
})

export const getMetricsTaskRunsQueuedHandler = defineHandler({
  query: v.partial(
    v.object({
      startTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
      ),
      resource: v.pipe(v.string(), v.metadata({ examples: ['tsk-xxxxx'] })),
    }),
  ),
})

export const getMetricsTaskRunsCompletedHandler = defineHandler({
  query: v.partial(
    v.object({
      startTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
      ),
      endTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
      ),
      state: v.picklist(['succeeded', 'failed']),
      aggregateBy: v.literal('state'),
    }),
  ),
})

export const getKeyValueHandler = defineHandler({
  query: v.object({
    name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    region: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(RegionSchema),
      ),
    ),
    createdBefore: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    createdAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updatedBefore: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updatedAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    ownerId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    environmentId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.array(KeyValueWithCursorSchema),
})

export const postKeyValueHandler = defineHandler({
  json: KeyValuePOSTInputSchema,
  response: KeyValueDetailSchema,
})

export const getKeyValueRedisIdHandler = defineHandler({
  param: v.object({ redisId: v.string() }),
  response: KeyValueDetailSchema,
})

export const deleteKeyValueRedisIdHandler = defineHandler({
  param: v.object({ redisId: v.string() }),
})

export const patchKeyValueRedisIdHandler = defineHandler({
  param: v.object({ redisId: v.string() }),
  json: KeyValuePATCHInputSchema,
  response: KeyValueDetailSchema,
})

export const getKeyValueRedisIdConnectionInfoHandler = defineHandler({
  param: v.object({ redisId: v.string() }),
  response: KeyValueConnectionInfoSchema,
})

export const postKeyValueRedisIdSuspendHandler = defineHandler({
  param: v.object({ redisId: v.string() }),
})

export const postKeyValueRedisIdResumeHandler = defineHandler({
  param: v.object({ redisId: v.string() }),
})

export const getRedisHandler = defineHandler({
  query: v.object({
    name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    region: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(RegionSchema),
      ),
    ),
    createdBefore: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    createdAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updatedBefore: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updatedAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    ownerId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    environmentId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.array(RedisWithCursorSchema),
})

export const postRedisHandler = defineHandler({
  json: RedisPOSTInputSchema,
  response: RedisDetailSchema,
})

export const getRedisRedisIdHandler = defineHandler({
  param: v.object({ redisId: v.string() }),
  response: RedisDetailSchema,
})

export const deleteRedisRedisIdHandler = defineHandler({ param: v.object({ redisId: v.string() }) })

export const patchRedisRedisIdHandler = defineHandler({
  param: v.object({ redisId: v.string() }),
  json: RedisPATCHInputSchema,
  response: RedisDetailSchema,
})

export const getRedisRedisIdConnectionInfoHandler = defineHandler({
  param: v.object({ redisId: v.string() }),
  response: RedisConnectionInfoSchema,
})

export const postRedisRedisIdSuspendHandler = defineHandler({
  param: v.object({ redisId: v.string() }),
})

export const postRedisRedisIdResumeHandler = defineHandler({
  param: v.object({ redisId: v.string() }),
})

export const getPostgresHandler = defineHandler({
  query: v.object({
    name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    region: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(RegionSchema),
      ),
    ),
    suspended: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['suspended', 'not_suspended'])),
      ),
    ),
    createdBefore: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    createdAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updatedBefore: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updatedAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    ownerId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    environmentId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    includeReplicas: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.array(PostgresWithCursorSchema),
})

export const postPostgresHandler = defineHandler({
  json: PostgresPOSTInputSchema,
  response: PostgresDetailSchema,
})

export const getPostgresPostgresIdHandler = defineHandler({
  param: v.object({ postgresId: v.string() }),
  response: PostgresDetailSchema,
})

export const deletePostgresPostgresIdHandler = defineHandler({
  param: v.object({ postgresId: v.string() }),
})

export const patchPostgresPostgresIdHandler = defineHandler({
  param: v.object({ postgresId: v.string() }),
  json: PostgresPATCHInputSchema,
  response: PostgresDetailSchema,
})

export const getPostgresPostgresIdConnectionInfoHandler = defineHandler({
  param: v.object({ postgresId: v.string() }),
  response: PostgresConnectionInfoSchema,
})

export const getPostgresPostgresIdRecoveryHandler = defineHandler({
  param: v.object({ postgresId: v.string() }),
  response: v.object({
    recoveryStatus: v.pipe(
      v.picklist(['AVAILABLE', 'BACKUP_NOT_READY', 'NOT_AVAILABLE']),
      v.description('Availability of point-in-time recovery.'),
    ),
    startsAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
})

export const postPostgresPostgresIdRecoveryHandler = defineHandler({
  param: v.object({ postgresId: v.string() }),
  json: v.partial(
    v.object({
      restoreName: v.pipe(v.string(), v.description('Name of the new database.')),
      restoreTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The point in time to restore the database to. See `/recovery-info` for restore availability',
        ),
      ),
      datadogApiKey: v.pipe(
        v.string(),
        v.description(
          'Datadog API key to use for monitoring the new database. Defaults to the API key of the original database. Use an empty string to prevent copying of the API key to the new database.',
        ),
      ),
      datadogSite: v.pipe(
        v.string(),
        v.description(
          'Datadog region code to use for monitoring the new database. Defaults to the region code of the original database. Use an empty string to prevent copying of the region code to the new database.',
        ),
      ),
      plan: v.pipe(
        v.string(),
        v.description(
          'The plan to use for the new database. Defaults to the same plan as the original database. Cannot be a lower tier plan than the original database.',
        ),
      ),
      environmentId: v.pipe(
        v.string(),
        v.description(
          'The environment to create the new database in. Defaults to the environment of the original database.',
        ),
      ),
    }),
  ),
  response: PostgresDetailSchema,
})

export const postPostgresPostgresIdSuspendHandler = defineHandler({
  param: v.object({ postgresId: v.string() }),
})

export const postPostgresPostgresIdResumeHandler = defineHandler({
  param: v.object({ postgresId: v.string() }),
})

export const postPostgresPostgresIdRestartHandler = defineHandler({
  param: v.object({ postgresId: v.string() }),
})

export const postPostgresPostgresIdFailoverHandler = defineHandler({
  param: v.object({ postgresId: v.string() }),
})

export const getPostgresPostgresIdExportHandler = defineHandler({
  param: v.object({ postgresId: v.string() }),
  response: v.array(
    v.object({
      id: v.string(),
      createdAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      url: v.optional(v.pipe(v.string(), v.description('URL to download the Postgres export'))),
    }),
  ),
})

export const postPostgresPostgresIdExportHandler = defineHandler({
  param: v.object({ postgresId: v.string() }),
})

export const getPostgresPostgresIdCredentialsHandler = defineHandler({
  param: v.object({ postgresId: v.string() }),
  response: v.array(
    v.partial(
      v.object({
        username: v.string(),
        default: v.boolean(),
        createdAt: v.string(),
        openConnections: v.pipe(v.number(), v.integer()),
      }),
    ),
  ),
})

export const postPostgresPostgresIdCredentialsHandler = defineHandler({
  param: v.object({ postgresId: v.string() }),
  json: v.object({ username: v.pipe(v.string(), v.description('Name of the new user.')) }),
})

export const deletePostgresPostgresIdCredentialsUsernameHandler = defineHandler({
  param: v.object({ postgresId: v.string(), username: v.string() }),
})

export const getPostgresPostgresIdQueryProcessesHandler = defineHandler({
  param: v.object({ postgresId: v.string() }),
  response: v.object({
    processes: v.array(
      v.pipe(
        v.partial(
          v.object({
            pid: v.pipe(v.number(), v.integer()),
            databaseName: v.string(),
            username: v.string(),
            applicationName: v.string(),
            clientAddr: v.string(),
            backendStart: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            queryStart: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            state: v.string(),
            waitEvent: v.string(),
            waitEventType: v.string(),
            query: v.string(),
            duration: v.pipe(v.number(), v.description('Duration of the query, in seconds.')),
            isLeader: v.pipe(
              v.boolean(),
              v.description(
                'Whether this process is running against the primary instance of a highly available database.',
              ),
            ),
          }),
        ),
        v.description('A single live process from pg_stat_activity.'),
      ),
    ),
  }),
})

export const getPostgresPostgresIdQueryTopQueriesHandler = defineHandler({
  param: v.object({ postgresId: v.string() }),
  response: v.object({
    topQueries: v.array(
      v.pipe(
        v.partial(
          v.object({
            queryId: v.string(),
            query: v.string(),
            calls: v.pipe(v.number(), v.integer()),
            totalTimeMs: v.number(),
            minTimeMs: v.number(),
            maxTimeMs: v.number(),
            meanTimeMs: v.number(),
            stddevTimeMs: v.number(),
            rows: v.pipe(v.number(), v.integer()),
            sharedBlocksHit: v.pipe(v.number(), v.integer()),
            sharedBlocksRead: v.pipe(v.number(), v.integer()),
            sharedBlocksDirtied: v.pipe(v.number(), v.integer()),
            sharedBlocksWritten: v.pipe(v.number(), v.integer()),
            localBlocksHit: v.pipe(v.number(), v.integer()),
            localBlocksRead: v.pipe(v.number(), v.integer()),
            localBlocksDirtied: v.pipe(v.number(), v.integer()),
            localBlocksWritten: v.pipe(v.number(), v.integer()),
            tempBlocksRead: v.pipe(v.number(), v.integer()),
            tempBlocksWritten: v.pipe(v.number(), v.integer()),
          }),
        ),
        v.description('A single query from pg_stat_statements.'),
      ),
    ),
  }),
})

export const getPostgresPostgresIdQuerySizesHandler = defineHandler({
  param: v.object({ postgresId: v.string() }),
  response: v.object({
    sizes: v.array(
      v.pipe(
        v.partial(
          v.object({
            Database: v.string(),
            Schema: v.string(),
            Table: v.string(),
            Index: v.string(),
            Bytes: v.pipe(v.number(), v.integer()),
          }),
        ),
        v.description('The size of an index, table, or database.'),
      ),
    ),
  }),
})

export const getPostgresPostgresIdQueryTableScansHandler = defineHandler({
  param: v.object({ postgresId: v.string() }),
  response: v.object({
    tableScans: v.array(
      v.pipe(
        v.partial(
          v.object({
            Database: v.string(),
            Schema: v.string(),
            Table: v.string(),
            Scans: v.pipe(v.number(), v.integer()),
          }),
        ),
        v.description('The number of sequential scans performed against a table.'),
      ),
    ),
  }),
})

export const getProjectsHandler = defineHandler({
  query: v.object({
    name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    createdBefore: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    createdAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updatedBefore: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updatedAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    ownerId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.array(ProjectWithCursorSchema),
})

export const postProjectsHandler = defineHandler({
  json: ProjectPOSTInputSchema,
  response: ProjectSchema,
})

export const getProjectsProjectIdHandler = defineHandler({
  param: v.object({ projectId: v.string() }),
  response: ProjectSchema,
})

export const deleteProjectsProjectIdHandler = defineHandler({
  param: v.object({ projectId: v.string() }),
})

export const patchProjectsProjectIdHandler = defineHandler({
  param: v.object({ projectId: v.string() }),
  json: ProjectPATCHInputSchema,
  response: ProjectSchema,
})

export const getEnvironmentsHandler = defineHandler({
  query: v.object({
    name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    projectId: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    createdBefore: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    createdAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updatedBefore: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updatedAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    ownerId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    environmentId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.array(EnvironmentWithCursorSchema),
})

export const postEnvironmentsHandler = defineHandler({
  json: EnvironmentPOSTInputSchema,
  response: EnvironmentSchema,
})

export const getEnvironmentsEnvironmentIdHandler = defineHandler({
  param: v.object({ environmentId: v.string() }),
  response: EnvironmentSchema,
})

export const deleteEnvironmentsEnvironmentIdHandler = defineHandler({
  param: v.object({ environmentId: v.string() }),
})

export const patchEnvironmentsEnvironmentIdHandler = defineHandler({
  param: v.object({ environmentId: v.string() }),
  json: EnvironmentPATCHInputSchema,
  response: EnvironmentSchema,
})

export const postEnvironmentsEnvironmentIdResourcesHandler = defineHandler({
  param: v.object({ environmentId: v.string() }),
  json: EnvironmentResourcesPOSTInputSchema,
  response: EnvironmentSchema,
})

export const deleteEnvironmentsEnvironmentIdResourcesHandler = defineHandler({
  param: v.object({ environmentId: v.string() }),
  query: v.object({
    resourceIds: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.string(),
          v.description(
            'The ID of an env group, a service, a Postgres database, or a Redis instance',
          ),
        ),
      ),
    ),
  }),
})

export const getEnvGroupsHandler = defineHandler({
  query: v.object({
    name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    createdBefore: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    createdAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updatedBefore: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updatedAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    ownerId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    environmentId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.array(EnvGroupMetaSchema),
})

export const postEnvGroupsHandler = defineHandler({
  json: EnvGroupPOSTInputSchema,
  response: EnvGroupSchema,
})

export const getEnvGroupsEnvGroupIdHandler = defineHandler({
  param: v.object({ envGroupId: v.string() }),
  response: EnvGroupSchema,
})

export const deleteEnvGroupsEnvGroupIdHandler = defineHandler({
  param: v.object({ envGroupId: v.string() }),
})

export const patchEnvGroupsEnvGroupIdHandler = defineHandler({
  param: v.object({ envGroupId: v.string() }),
  json: EnvGroupPATCHInputSchema,
  response: EnvGroupSchema,
})

export const postEnvGroupsEnvGroupIdServicesServiceIdHandler = defineHandler({
  param: v.object({ envGroupId: v.string(), serviceId: v.string() }),
  response: EnvGroupSchema,
})

export const deleteEnvGroupsEnvGroupIdServicesServiceIdHandler = defineHandler({
  param: v.object({ envGroupId: v.string(), serviceId: v.string() }),
})

export const getEnvGroupsEnvGroupIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: v.object({ envGroupId: v.string(), envVarKey: v.string() }),
  response: EnvVarSchema,
})

export const putEnvGroupsEnvGroupIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: v.object({ envGroupId: v.string(), envVarKey: v.string() }),
  json: AddUpdateEnvVarInputSchema,
  response: EnvGroupSchema,
})

export const deleteEnvGroupsEnvGroupIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: v.object({ envGroupId: v.string(), envVarKey: v.string() }),
})

export const getEnvGroupsEnvGroupIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: v.object({ envGroupId: v.string(), envVarKey: v.string() }),
  response: SecretFileSchema,
})

export const putEnvGroupsEnvGroupIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: v.object({ envGroupId: v.string(), envVarKey: v.string() }),
  json: v.partial(v.object({ content: v.string() })),
  response: EnvGroupSchema,
})

export const deleteEnvGroupsEnvGroupIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: v.object({ envGroupId: v.string(), envVarKey: v.string() }),
})

export const getMaintenanceHandler = defineHandler({
  query: v.partial(
    v.object({
      resourceId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.description(
              'The Id of a resource that can undergo maintenance (Id of a service, a Postgres instance, or a Redis instance)',
            ),
          ),
        ),
      ),
      ownerId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      state: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'scheduled',
            'in_progress',
            'user_fix_required',
            'cancelled',
            'succeeded',
            'failed',
          ]),
        ),
      ),
    }),
  ),
  response: v.array(Paths1maintenance1MaintenanceRunIDGetResponses200ContentApplication1jsonSchema),
})

export const getMaintenanceMaintenanceRunIDHandler = defineHandler({
  param: v.object({
    maintenanceRunID: v.pipe(
      v.pipe(v.string(), v.regex(/^mrn-[0-9a-z]{20}$/)),
      v.metadata({ examples: ['mrn-cph1rs3idesc73a2b2mg'] }),
    ),
  }),
  response: v.object({
    id: Paths1maintenance1MaintenanceRunIDGetParameters0Schema,
    type: v.string(),
    scheduledAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    pendingMaintenanceBy: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'If present, the maintenance run cannot be scheduled for later than this date-time.',
        ),
      ),
    ),
    state: v.lazy(() => Paths1maintenanceGetParameters2SchemaItems),
    resourceId: v.lazy(() => Paths1maintenanceGetParameters0SchemaItems),
  }),
})

export const patchMaintenanceMaintenanceRunIDHandler = defineHandler({
  json: v.partial(
    v.object({
      scheduledAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date-time at which the maintenance is scheduled to start. This must be before the pendingMaintenanceBy date-time.',
        ),
      ),
    }),
  ),
})

export const postMaintenanceMaintenanceRunIDTriggerHandler = defineHandler({})

export const getBuildSourcesHandler = defineHandler({
  query: v.object({
    name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    ownerId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    projectId: v.optional(v.string()),
    includePreviews: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    createdBefore: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    createdAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updatedBefore: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updatedAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.array(
    v.object({
      buildSource: Paths1buildSourcesPostResponses201ContentApplication1jsonSchema,
      cursor: v.string(),
    }),
  ),
})

export const postBuildSourcesHandler = defineHandler({
  json: v.object({
    ownerId: v.string(),
    name: v.string(),
    projectId: v.optional(v.string()),
    git: v.optional(
      v.object({
        branch: v.optional(v.string()),
        buildCommand: v.optional(v.string()),
        buildFilter: v.optional(
          v.lazy(
            () =>
              Paths1buildSources1BuildSourceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesGitPropertiesBuildFilter,
          ),
        ),
        dockerContext: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Directory passed to `docker build` as the build context, relative to the repository root. Only valid for the `docker` runtime. Defaults to ".".\n',
            ),
          ),
        ),
        dockerfilePath: v.optional(v.string()),
        runtime: v.pipe(
          v.picklist(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust']),
          v.description(
            'Build runtime for the build source. Static sites are not supported for build sources.\n',
          ),
        ),
        registryCredentialId: v.optional(v.string()),
        region: v.pipe(
          v.optional(
            v.picklist(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia']),
            'oregon',
          ),
          v.description('Defaults to "oregon"'),
        ),
        repoUrl: v.optional(v.string()),
        rootDir: v.optional(v.string()),
      }),
    ),
    image: v.optional(
      v.object({
        ownerId: v.string(),
        registryCredentialId: v.optional(v.string()),
        imageUrl: v.string(),
      }),
    ),
    serviceIds: v.optional(v.array(v.string())),
    envVars: v.optional(
      Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
    ),
    secretFiles: v.optional(
      v.pipe(
        v.array(
          v.lazy(
            () =>
              Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
          ),
        ),
        v.description("Secret files for the build source's build. Only valid for `git` sources.\n"),
      ),
    ),
    envGroupIds: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'IDs of env groups to link to the build source. Only valid for `git` sources; env groups must belong to the same workspace and must not be scoped to an environment.\n',
        ),
      ),
    ),
  }),
  response: v.object({
    id: Paths1buildSources1BuildSourceIdParameters0Schema,
    name: v.string(),
    ownerId: v.pipe(v.string(), v.description('ID of the workspace this build source belongs to.')),
    projectId: v.optional(
      v.pipe(
        v.string(),
        v.description('ID of the project this build source is scoped to, if any.'),
      ),
    ),
    git: v.optional(
      v.pipe(
        v.lazy(() => Paths1buildSourcesPostRequestBodyContentApplication1jsonSchemaPropertiesGit),
        v.description(
          'Present when the build source is currently build-based. Mutually exclusive with `image`.\n',
        ),
      ),
    ),
    image: v.optional(
      v.pipe(
        v.lazy(() => Paths1buildSourcesPostRequestBodyContentApplication1jsonSchemaPropertiesImage),
        v.description(
          'Present when the build source is currently image-based. Mutually exclusive with `git`.\n',
        ),
      ),
    ),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    serviceLinks: v.pipe(
      v.array(v.object({ id: v.string(), name: v.string() })),
      v.description('Services currently linked to this build source.'),
    ),
  }),
})

export const getBuildSourcesBuildSourceIdHandler = defineHandler({
  param: v.object({ buildSourceId: v.string() }),
  response: Paths1buildSourcesPostResponses201ContentApplication1jsonSchema,
})

export const deleteBuildSourcesBuildSourceIdHandler = defineHandler({
  param: v.object({ buildSourceId: v.string() }),
})

export const patchBuildSourcesBuildSourceIdHandler = defineHandler({
  param: v.object({ buildSourceId: v.string() }),
  json: v.partial(
    v.object({
      name: v.string(),
      git: v.partial(
        v.object({
          branch: v.string(),
          buildCommand: v.string(),
          buildFilter: v.pipe(
            v.object({ paths: v.array(v.string()), ignoredPaths: v.array(v.string()) }),
            v.description(
              'Glob patterns matched against files changed by a commit. When set, a commit only triggers a build when at least one changed file matches `paths` and none match `ignoredPaths`. Useful for monorepos where a single repo backs many services.\n',
            ),
          ),
          dockerContext: v.pipe(
            v.string(),
            v.description(
              'Directory passed to `docker build` as the build context, relative to the repository root. Only valid for the `docker` runtime.\n',
            ),
          ),
          dockerfilePath: v.string(),
          runtime: v.pipe(
            v.picklist(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust']),
            v.description(
              'Build runtime for the build source. Static sites are not supported for build sources.\n',
            ),
          ),
          registryCredentialId: v.pipe(
            v.string(),
            v.description(
              'Optional reference to the registry credential for this build. Omit the field to leave the stored credential unchanged; send an empty string to clear it.\n',
            ),
          ),
          region: v.pipe(
            v.picklist(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia']),
            v.description(
              'Region for the build. Honored only when this PATCH performs an image→build transition; rejected on a pure build patch (the cluster is pinned for an existing build), and must match the prior build region when switching back to build after time as an external image. Defaults to "oregon" for first-time builds.\n',
            ),
          ),
          repoUrl: v.string(),
          rootDir: v.string(),
        }),
      ),
      image: v.pipe(
        v.partial(
          v.object({
            imageUrl: v.string(),
            registryCredentialId: v.pipe(
              v.string(),
              v.description(
                'Optional reference to the registry credential passed to the image repository to retrieve this image. Omit the field to leave the stored credential unchanged; send an empty string to clear it.\n',
              ),
            ),
          }),
        ),
        v.description(
          "Patch shape for a build source's image identity. Unset fields are left unchanged on the underlying image reference. ownerId is intentionally omitted — a build source's owner is fixed at creation, and changing the image's owner would amount to a different identity.\n",
        ),
      ),
    }),
  ),
  response: Paths1buildSourcesPostResponses201ContentApplication1jsonSchema,
})

export const getBuildSourcesBuildSourceIdBuildsHandler = defineHandler({
  query: v.object({
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.array(
    v.object({
      build:
        Paths1buildSources1BuildSourceId1builds1BuildIdGetResponses200ContentApplication1jsonSchema,
      cursor: v.string(),
    }),
  ),
})

export const postBuildSourcesBuildSourceIdBuildsHandler = defineHandler({
  json: v.object({
    clearCache: v.pipe(
      v.optional(v.picklist(['clear', 'do_not_clear']), 'do_not_clear'),
      v.description(
        "If `clear`, Render clears the build source's build cache before building. This can be useful if you're experiencing issues with your build.",
      ),
    ),
    deploy: v.optional(
      v.object({
        serviceScope: v.pipe(
          v.picklist(['autodeploy_only', 'none', 'custom']),
          v.description(
            'Which linked services the build deploys to:\n\n- `autodeploy_only`: every linked service with autodeploy on, including services set to deploy after CI checks pass. Services with autodeploy off do not get a deploy.\n- `none`: no services. The build runs and deploys nothing.\n- `custom`: the linked services in `serviceIds`, regardless of their autodeploy setting.\n',
          ),
        ),
        serviceIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'IDs of the linked services to deploy to. Required when `serviceScope` is `custom`, and not allowed with the other scopes. You must be authorized to trigger a deploy for each service that you include in this list.\n',
            ),
          ),
        ),
      }),
    ),
  }),
  response: v.intersect([
    Paths1buildSources1BuildSourceId1builds1BuildIdGetResponses200ContentApplication1jsonSchema,
    v.object({
      deploys: v.pipe(
        v.array(v.object({ serviceId: v.string(), deployId: v.string() })),
        v.description('The deploys that the build started, one for each service.'),
      ),
      skippedServices: v.pipe(
        v.array(
          v.object({
            serviceId: v.string(),
            reason: v.pipe(
              v.picklist(['suspended', 'deploys_shut_off']),
              v.description(
                "Why the service did not get a deploy:\n\n- `suspended`: the service is suspended.\n- `deploys_shut_off`: Render has temporarily paused deploys for the service's plan tier.\n",
              ),
            ),
          }),
        ),
        v.description(
          'Services in `deploy.serviceScope` that did not get a deploy, with the reason for each. The build still runs for the other services. For `autodeploy_only`, suspended services are not listed.\n',
        ),
      ),
    }),
  ]),
})

export const getBuildSourcesBuildSourceIdBuildsBuildIdHandler = defineHandler({
  param: v.object({ buildId: v.string() }),
  response: v.object({
    id: Paths1buildSources1BuildSourceId1builds1BuildIdParameters1Schema,
    buildSourceId: Paths1buildSources1BuildSourceIdParameters0Schema,
    buildRun: v.optional(
      v.pipe(
        v.object({
          id: v.string(),
          status: v.optional(
            v.picklist(['created', 'inProgress', 'succeeded', 'failed', 'canceled', 'unknown']),
          ),
          buildStartedAt: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          buildFinishedAt: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          runtime: v.optional(
            v.picklist(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust']),
          ),
          commitId: v.optional(v.string()),
          commitUrl: v.optional(v.string()),
        }),
        v.description(
          'The Render build run that produced this build. Present when the build source is currently build-based. Mutually exclusive with `image`.\n',
        ),
      ),
    ),
    image: v.optional(
      v.pipe(
        v.partial(
          v.object({
            imageVersionId: v.string(),
            SHA: v.string(),
            ref: v.string(),
            imageUrl: v.string(),
            registryCredentialId: v.string(),
          }),
        ),
        v.description(
          'Present when the build source is currently image-based. Mutually exclusive with `buildRun`.\n',
        ),
      ),
    ),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    assetsDeletedAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
})

export const getBuildSourcesBuildSourceIdEnvVarsHandler = defineHandler({
  query: v.object({
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.array(EnvVarWithCursorSchema),
})

export const putBuildSourcesBuildSourceIdEnvVarsHandler = defineHandler({
  json: Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
  response: v.array(EnvVarWithCursorSchema),
})

export const getBuildSourcesBuildSourceIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: v.object({ envVarKey: v.string() }),
  response: EnvVarSchema,
})

export const putBuildSourcesBuildSourceIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: v.object({ envVarKey: v.string() }),
  json: AddUpdateEnvVarInputSchema,
  response: EnvVarSchema,
})

export const deleteBuildSourcesBuildSourceIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: v.object({ envVarKey: v.string() }),
})

export const getBuildSourcesBuildSourceIdSecretFilesHandler = defineHandler({
  query: v.object({
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.array(SecretFileWithCursorSchema),
})

export const putBuildSourcesBuildSourceIdSecretFilesHandler = defineHandler({
  json: v.array(
    v.lazy(
      () => Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
    ),
  ),
  response: v.array(SecretFileWithCursorSchema),
})

export const getBuildSourcesBuildSourceIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: v.object({ envVarKey: v.string() }),
  response: SecretFileSchema,
})

export const putBuildSourcesBuildSourceIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: v.object({ envVarKey: v.string() }),
  json: v.partial(v.object({ content: v.string() })),
  response: SecretFileSchema,
})

export const deleteBuildSourcesBuildSourceIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: v.object({ envVarKey: v.string() }),
})

export const postBuildSourcesBuildSourceIdEnvGroupsEnvGroupIdHandler = defineHandler({
  param: v.object({ envGroupId: v.string() }),
  response: EnvGroupSchema,
})

export const deleteBuildSourcesBuildSourceIdEnvGroupsEnvGroupIdHandler = defineHandler({
  param: v.object({ envGroupId: v.string() }),
})

export const getWebhooksHandler = defineHandler({
  query: v.object({
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
    ownerId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  response: v.array(WebhookWithCursorSchema),
})

export const postWebhooksHandler = defineHandler({
  json: v.object({
    ownerId: v.pipe(
      v.string(),
      v.description(
        'The ID of the owner (team or personal user) whose resources should be returned',
      ),
    ),
    url: v.string(),
    name: v.string(),
    enabled: v.boolean(),
    eventFilter: v.pipe(
      v.array(
        v.lazy(
          () => Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesType,
        ),
      ),
      v.description(
        'The event types that will trigger the webhook. An empty list means all event types will trigger the webhook.',
      ),
    ),
  }),
  response: v.object({
    id: Paths1webhooks1WebhookIdParameters0Schema,
    url: v.string(),
    name: v.string(),
    secret: v.string(),
    enabled: v.boolean(),
    eventFilter: v.lazy(
      () => Paths1webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventFilter,
    ),
  }),
})

export const getWebhooksWebhookIdHandler = defineHandler({
  param: v.object({
    webhookId: v.pipe(
      v.pipe(v.string(), v.regex(/^whk-[0-9a-z]{20}$/)),
      v.metadata({ examples: ['whk-d04m9b1r0fns73ckp94f'] }),
    ),
  }),
  response: Paths1webhooksPostResponses201ContentApplication1jsonSchema,
})

export const deleteWebhooksWebhookIdHandler = defineHandler({
  param: v.object({
    webhookId: v.pipe(
      v.pipe(v.string(), v.regex(/^whk-[0-9a-z]{20}$/)),
      v.metadata({ examples: ['whk-d04m9b1r0fns73ckp94f'] }),
    ),
  }),
})

export const patchWebhooksWebhookIdHandler = defineHandler({
  param: v.object({
    webhookId: v.pipe(
      v.pipe(v.string(), v.regex(/^whk-[0-9a-z]{20}$/)),
      v.metadata({ examples: ['whk-d04m9b1r0fns73ckp94f'] }),
    ),
  }),
  json: v.partial(
    v.object({
      name: v.string(),
      url: v.string(),
      enabled: v.boolean(),
      eventFilter: v.lazy(
        () => Paths1webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventFilter,
      ),
    }),
  ),
  response: Paths1webhooksPostResponses201ContentApplication1jsonSchema,
})

export const getWebhooksWebhookIdEventsHandler = defineHandler({
  query: v.object({
    sentBefore: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    sentAfter: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
    cursor: v.optional(v.string()),
  }),
  response: v.array(WebhookEventWithCursorSchema),
})

export const getWorkflowsHandler = defineHandler({
  query: v.object({
    name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    ownerId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    workflowID: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    environmentId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.array(WorkflowWithCursorSchema),
})

export const postWorkflowsHandler = defineHandler({
  json: v.object({
    name: v.string(),
    ownerId: v.string(),
    buildConfig: v.object({
      branch: v.optional(
        v.pipe(v.string(), v.description('The branch to use for the build, if applicable.')),
      ),
      buildCommand: v.pipe(
        v.string(),
        v.description(
          'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
        ),
      ),
      repo: v.pipe(
        v.pipe(v.string(), v.regex(/\S/)),
        v.description('The repository URL to use for the build. Cannot be blank.'),
      ),
      rootDir: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The root directory of the repository to use for the build, if applicable.',
          ),
        ),
      ),
      runtime: v.lazy(
        () =>
          Paths1workflows1WorkflowIdPatchRequestBodyContentApplication1jsonSchemaPropertiesBuildConfigPropertiesRuntime,
      ),
    }),
    runCommand: v.pipe(
      v.pipe(v.string(), v.regex(/\S/)),
      v.description('The command to run the workflow. Cannot be blank.'),
    ),
    region: v.pipe(
      v.optional(v.picklist(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia']), 'oregon'),
      v.description('Defaults to "oregon"'),
    ),
    autoDeployTrigger: v.pipe(
      v.optional(v.picklist(['commit', 'off', 'checksPass']), 'commit'),
      v.description(
        'Controls autodeploy behavior. "commit" deploys when a commit is pushed to the branch. "checksPass" waits for CI checks to pass before deploying. "off" disables autodeploy.',
      ),
    ),
    envVars: v.optional(
      Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
    ),
  }),
  response: v.object({
    id: v.string(),
    name: v.string(),
    ownerId: v.string(),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    buildConfig: v.lazy(
      () => Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesBuildConfig,
    ),
    runCommand: v.pipe(v.string(), v.description('Command to run the workflow.')),
    region: v.lazy(
      () => Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesRegion,
    ),
    environmentId: v.optional(v.string()),
    slug: v.optional(v.string()),
    autoDeployTrigger: v.optional(
      v.lazy(
        () =>
          Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
      ),
    ),
    defaultVersionId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'ID of the workflow version that new task runs use by default. Omitted until a version has been registered.',
        ),
      ),
    ),
  }),
})

export const getWorkflowsWorkflowIdHandler = defineHandler({
  param: v.object({ workflowId: v.string() }),
  response: Paths1workflowsPostResponses201ContentApplication1jsonSchema,
})

export const deleteWorkflowsWorkflowIdHandler = defineHandler({
  param: v.object({ workflowId: v.string() }),
})

export const patchWorkflowsWorkflowIdHandler = defineHandler({
  param: v.object({ workflowId: v.string() }),
  json: v.partial(
    v.object({
      name: v.string(),
      buildConfig: v.pipe(
        v.partial(
          v.object({
            branch: v.pipe(
              v.string(),
              v.description('The branch to use for the build, if applicable.'),
            ),
            buildCommand: v.pipe(
              v.string(),
              v.description(
                'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
              ),
            ),
            repo: v.pipe(
              v.pipe(v.string(), v.regex(/\S/)),
              v.description('The repository URL to use for the build. Cannot be blank.'),
            ),
            rootDir: v.pipe(
              v.string(),
              v.description(
                'The root directory of the repository to use for the build, if applicable.',
              ),
            ),
            runtime: v.pipe(
              v.picklist(['elixir', 'go', 'node', 'python', 'ruby']),
              v.description('The runtime environment for the workflow (e.g., node, python, etc.).'),
            ),
          }),
        ),
        v.description(
          "A partial update to a workflow's build config. Every field is optional; omitted fields are left unchanged.",
        ),
      ),
      runCommand: v.pipe(
        v.pipe(v.string(), v.regex(/\S/)),
        v.description('The command to run the workflow. Cannot be blank.'),
      ),
      autoDeployTrigger: v.lazy(
        () =>
          Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
      ),
    }),
  ),
  response: Paths1workflowsPostResponses201ContentApplication1jsonSchema,
})

export const getWorkflowversionsHandler = defineHandler({
  query: v.object({
    ownerId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    workflowID: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    workflowVersionId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.array(WorkflowVersionWithCursorSchema),
})

export const postWorkflowversionsHandler = defineHandler({
  json: v.object({ workflowId: v.string(), commit: v.optional(v.string()) }),
})

export const getWorkflowversionsWorkflowVersionIdHandler = defineHandler({
  param: v.object({ workflowVersionId: v.string() }),
  response: v.object({
    id: v.string(),
    workflowId: v.string(),
    name: v.string(),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    status: v.picklist([
      'created',
      'building',
      'registering',
      'build_failed',
      'registration_failed',
      'ready',
    ]),
  }),
})

export const getTasksHandler = defineHandler({
  query: v.object({
    ownerId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    taskSlug: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    workflowVersionId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    workflowId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.array(TaskWithCursorSchema),
})

export const getTasksTaskIdHandler = defineHandler({
  param: v.object({ taskId: v.string() }),
  response: v.object({
    id: v.string(),
    name: v.string(),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    workflowId: v.optional(v.string()),
    workflowVersionId: v.optional(v.string()),
  }),
})

export const getTaskRunsHandler = defineHandler({
  query: v.object({
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
    rootTaskRunId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    ownerId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  response: v.array(TaskRunWithCursorSchema),
})

export const postTaskRunsHandler = defineHandler({
  json: v.object({
    task: v.pipe(
      v.pipe(v.string(), v.regex(/\S/)),
      v.description(
        'A task slug in the format workflow-slug/task-name. An optional version can be appended (workflow-slug/task-name:version). If no version is provided, the latest version is used. Cannot be blank.',
      ),
      v.metadata({ examples: ['my-workflow-slug/my-task, my-workflow-slug/my-task:SHA123'] }),
    ),
    input: v.pipe(
      v.union([
        v.pipe(v.array(v.any()), v.description('Positional arguments passed to the task function')),
        v.pipe(
          v.record(v.string(), v.any()),
          v.description('Named parameters passed to the task function as keyword arguments'),
        ),
      ]),
      v.description(
        'Input data for a task. Can be either an array (for positional arguments) or an object (for named parameters).',
      ),
    ),
    idempotencyKey: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          "A client-generated key that makes starting a task run safe to retry. Repeating a request with the same key within 24 hours returns the task run that the first request started instead of starting another one; the repeated request's input is ignored. Keys are scoped to a workflow. Omit the key to always start a new run.",
        ),
        v.metadata({ examples: ['6b2f1f7a-6a0e-4f6f-9d1a-2b1d0d5f6c11'] }),
      ),
    ),
  }),
  response: v.object({
    id: v.string(),
    taskId: v.string(),
    status: v.lazy(
      () => Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
    ),
    startedAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    completedAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    parentTaskRunId: v.string(),
    parentTaskAttempt: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The 0-indexed attempt of the parent task run that spawned this task run. Omitted for root task runs and for task runs created before this field was introduced.',
        ),
      ),
    ),
    rootTaskRunId: v.string(),
    retries: v.pipe(v.number(), v.integer()),
    attempts: v.array(
      v.object({
        taskRunId: v.optional(
          v.pipe(v.string(), v.description('The ID of the task run this attempt belongs to.')),
        ),
        attempt: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The 0-indexed attempt number.'),
        ),
        status: v.lazy(
          () =>
            Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
        ),
        enqueuedAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        startedAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        completedAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
  }),
})

export const getTaskRunsEventsHandler = defineHandler({
  query: v.object({
    taskRunIds: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      v.metadata({ examples: [['trn-1234', 'trn-5678']] }),
    ),
  }),
  header: v.partial(v.object({ accept: v.literal('text/event-stream') })),
})

export const getTaskRunsTaskRunIdHandler = defineHandler({
  param: v.object({ taskRunId: v.string() }),
  response: v.object({
    id: v.string(),
    taskId: v.string(),
    status: v.picklist([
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
    results: v.array(v.any()),
    error: v.optional(v.pipe(v.string(), v.description('Error message if the task run failed.'))),
    startedAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    completedAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    input: v.lazy(() => Paths1taskRunsPostRequestBodyContentApplication1jsonSchemaPropertiesInput),
    parentTaskRunId: v.string(),
    parentTaskAttempt: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The 0-indexed attempt of the parent task run that spawned this task run. Omitted for root task runs and for task runs created before this field was introduced.',
        ),
      ),
    ),
    rootTaskRunId: v.string(),
    retries: v.pipe(v.number(), v.integer()),
    attempts: v.array(
      v.object({
        taskRunId: v.optional(
          v.pipe(v.string(), v.description('The ID of the task run this attempt belongs to.')),
        ),
        attempt: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The 0-indexed attempt number.'),
        ),
        status: v.lazy(
          () =>
            Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
        ),
        enqueuedAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        startedAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        completedAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        error: v.optional(
          v.pipe(v.string(), v.description('Error message if the task attempt failed.')),
        ),
        results: v.optional(
          v.lazy(
            () =>
              Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesResults,
          ),
        ),
      }),
    ),
  }),
})

export const deleteTaskRunsTaskRunIdHandler = defineHandler({
  param: v.object({ taskRunId: v.string() }),
})

export const getFlowsHandler = defineHandler({
  query: v.object({
    ownerId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    flowSlug: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.array(FlowWithCursorSchema),
})

export const getFlowsFlowIdHandler = defineHandler({
  param: v.object({ flowId: v.string() }),
  response: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['flw-d0hp8fs9c44c73a6f1qg'] })),
    name: v.string(),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    workflowId: v.optional(v.string()),
    workflowVersionId: v.optional(v.string()),
  }),
})

export const getFlowRunsHandler = defineHandler({
  query: v.object({
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
    flowId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.picklist([
              'pending',
              'running',
              'succeeded',
              'failed',
              'canceled',
              'paused',
              'suspended',
              'sleeping',
            ]),
            v.description('The status of a flow run.'),
          ),
        ),
      ),
    ),
    ownerId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  response: v.array(FlowRunWithCursorSchema),
})

export const postFlowRunsHandler = defineHandler({
  json: v.object({
    flow: v.pipe(
      v.pipe(v.string(), v.regex(/\S/)),
      v.description(
        'A flow slug in the format workflow-slug/flow-name. An optional version can be appended (workflow-slug/flow-name:version). If no version is provided, the latest version is used. Cannot be blank.',
      ),
      v.metadata({ examples: ['my-workflow-slug/my-flow'] }),
    ),
    input: v.pipe(
      v.union([
        v.pipe(v.array(v.any()), v.description('Positional arguments passed to the flow function')),
        v.pipe(
          v.record(v.string(), v.any()),
          v.description('Named parameters passed to the flow function as keyword arguments'),
        ),
      ]),
      v.description(
        'Input data for a flow. Can be either an array (for positional arguments) or an object (for named parameters).',
      ),
    ),
    idempotencyKey: v.optional(
      v.lazy(
        () => Paths1taskRunsPostRequestBodyContentApplication1jsonSchemaPropertiesIdempotencyKey,
      ),
    ),
  }),
  response: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['frn-d0hp8fs9c44c73a6f1qg'] })),
    flowId: v.pipe(v.string(), v.metadata({ examples: ['flw-d0hp8fs9c44c73a6f1qg'] })),
    status: v.lazy(() => Paths1flowRunsGetParameters4SchemaItems),
    startedAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    completedAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
})

export const getFlowRunsFlowRunIdHandler = defineHandler({
  param: v.object({ flowRunId: v.string() }),
  response: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['frn-d0hp8fs9c44c73a6f1qg'] })),
    flowId: v.pipe(v.string(), v.metadata({ examples: ['flw-d0hp8fs9c44c73a6f1qg'] })),
    status: v.lazy(() => Paths1flowRunsGetParameters4SchemaItems),
    startedAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    completedAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    input: v.lazy(() => Paths1flowRunsPostRequestBodyContentApplication1jsonSchemaPropertiesInput),
    results: v.array(v.any()),
    error: v.optional(v.pipe(v.string(), v.description('Error message if the flow run failed.'))),
    errorDetails: v.optional(
      v.object({
        code: v.picklist([
          'flow_determinism_error',
          'flow_step_limit_exceeded',
          'flow_payload_too_large',
          'flow_history_too_large',
        ]),
        message: v.string(),
        seq: v.optional(v.pipe(v.number(), v.integer())),
        subKey: v.optional(v.string()),
        flowAttempt: v.optional(v.pipe(v.number(), v.integer())),
        kind: v.optional(v.picklist(['input_hash', 'type', 'unknown_type'])),
        expected: v.optional(v.string()),
        actual: v.optional(v.string()),
        limit: v.optional(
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
        value: v.optional(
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
      }),
    ),
    attempts: v.pipe(
      v.array(
        v.object({
          attempt: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The 0-indexed attempt number.'),
          ),
          status: v.lazy(() => Paths1flowRunsGetParameters4SchemaItems),
          startedAt: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          completedAt: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          error: v.optional(
            v.pipe(v.string(), v.description('Error message if the attempt failed.')),
          ),
        }),
      ),
      v.description(
        "The flow run's attempts. A flow run gets a new attempt when it resumes after its process is interrupted; it replays completed steps instead of rerunning them.",
      ),
    ),
  }),
})

export const deleteFlowRunsFlowRunIdHandler = defineHandler({
  param: v.object({ flowRunId: v.string() }),
})

export const postFlowRunsFlowRunIdSignalsChannelNameHandler = defineHandler({
  param: v.object({
    channelName: v.pipe(
      v.string(),
      v.regex(/^[A-Za-z0-9 ._-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
  }),
  json: v.partial(
    v.object({
      payload: v.pipe(
        v.nullable(v.any()),
        v.description(
          'The JSON value the flow receives with the signal, up to 250 KB once whitespace is removed. Omit it, or send null, to deliver a signal with no value.',
        ),
      ),
    }),
  ),
  response: v.object({
    flowRunId: v.pipe(v.string(), v.metadata({ examples: ['frn-d0hp8fs9c44c73a6f1qg'] })),
    channelName: v.pipe(v.string(), v.metadata({ examples: ['approval'] })),
    id: v.pipe(
      v.string(),
      v.description('The ID of the delivered signal.'),
      v.metadata({ examples: ['019a7c1e-6f2b-7c3d-9a41-2f6c8e0b5d17'] }),
    ),
  }),
})

export const getFlowRunsFlowRunIdStepsHandler = defineHandler({
  query: v.object({
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.object({
    steps: v.array(
      v.object({
        seq: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            "The step's position in the flow run. Steps are numbered densely in the order the flow started them.",
          ),
        ),
        stepKey: v.pipe(v.string(), v.description("The SDK's key for the step.")),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "For inline steps, the function's name. For detached steps, the task's registered name. Omitted for sleep steps.",
            ),
          ),
        ),
        type: v.lazy(
          () =>
            Paths1flowRuns1FlowRunId1steps1StepSeqGetResponses200ContentApplication1jsonSchemaPropertiesType,
        ),
        status: v.lazy(
          () =>
            Paths1flowRuns1FlowRunId1steps1StepSeqGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
        ),
        startedAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        completedAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        wakeAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('For sleep steps, when the sleep ends.'),
          ),
        ),
        childTaskRunId: v.optional(
          v.pipe(
            v.string(),
            v.description('For detached steps, the ID of the task run the step started.'),
            v.metadata({ examples: ['trn-d0hp8fs9c44c73a6f1qg'] }),
          ),
        ),
      }),
    ),
    cursor: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Pass as the `cursor` query parameter to fetch the next page. Absent on the last page.',
        ),
      ),
    ),
    hasMore: v.pipe(v.boolean(), v.description('Whether another page of steps follows this one.')),
  }),
})

export const getFlowRunsFlowRunIdStepsStepSeqHandler = defineHandler({
  param: v.object({
    stepSeq: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
    ),
  }),
  query: v.partial(
    v.object({
      stepKey: v.string(),
      includeAttempts: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.object({
    failedAttempts: v.optional(
      v.array(
        v.lazy(
          () =>
            Paths1flowRuns1FlowRunId1steps1StepSeq1attempts1AttemptGetResponses200ContentApplication1jsonSchemaAllOf0,
        ),
      ),
    ),
    seq: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description(
        "The step's position in the flow run. Steps are numbered densely in the order the flow started them.",
      ),
    ),
    stepKey: v.pipe(v.string(), v.description("The SDK's key for the step.")),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "For inline steps, the function's name. For detached steps, the task's registered name. Omitted for sleep steps.",
        ),
      ),
    ),
    type: v.pipe(
      v.picklist(['inline', 'detached', 'sleep']),
      v.description(
        "The kind of step. `inline` runs a function inside the flow's process and retries in place. `detached` runs a registered task as its own task run. `sleep` is a durable sleep.",
      ),
    ),
    status: v.pipe(
      v.picklist(['running', 'succeeded', 'failed']),
      v.description('`running` until the step records an outcome, then `succeeded` or `failed`.'),
    ),
    startedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    completedAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    wakeAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('For sleep steps, when the sleep ends.'),
      ),
    ),
    childTaskRunId: v.optional(
      v.pipe(
        v.string(),
        v.description('For detached steps, the ID of the task run the step started.'),
        v.metadata({ examples: ['trn-d0hp8fs9c44c73a6f1qg'] }),
      ),
    ),
    input: v.optional(
      v.pipe(
        v.any(),
        v.description("The step's input. For detached steps, the input of the child task run."),
      ),
    ),
    result: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description(
          "The step's result. Present only when the step succeeded; null when the step returned no value.",
        ),
      ),
    ),
    error: v.optional(v.pipe(v.string(), v.description('Error message if the step failed.'))),
  }),
})

export const getFlowRunsFlowRunIdStepsStepSeqAttemptsAttemptHandler = defineHandler({
  param: v.object({
    attempt: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
      v.maxValue(4294967295n),
    ),
  }),
  response: v.intersect([
    v.object({
      attempt: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
        v.maxValue(4294967295n),
      ),
      flowAttempt: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
        v.maxValue(4294967295n),
      ),
      startedAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      completedAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      retryAt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
    v.object({ error: v.string() }),
  ]),
})

export const getSandboxesHandler = defineHandler({
  query: v.object({
    ownerId: v.string(),
    sandboxGroupId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^sbg-[0-9a-v]{20}$/)),
        v.description('The ID of the sandbox group.'),
        v.metadata({ examples: ['sbg-cph1rs3idesc73a2b2mg'] }),
      ),
    ),
    name: v.optional(v.string()),
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
    status: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.picklist([
              'creating',
              'running',
              'suspending',
              'suspended',
              'resuming',
              'errored',
              'terminated',
            ]),
            v.description("The sandbox's current status."),
          ),
        ),
      ),
    ),
  }),
  response: v.array(SandboxWithCursorSchema),
})

export const postSandboxesHandler = defineHandler({
  json: v.pipe(
    v.object({
      ownerId: v.pipe(v.string(), v.description('The ID of the workspace the sandbox belongs to.')),
      sandboxGroupId: v.optional(
        v.pipe(
          Paths1sandboxesGetParameters1Schema,
          v.description(
            "The ID of the sandbox group to create the sandbox in. Defaults to the workspace's default group.",
          ),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description(
            'A label for the sandbox, such as `my-agent`, up to 64 characters. Names do not have to be unique; use the sandbox ID to identify a specific sandbox. Must not start with `sbx-`.\n',
          ),
        ),
      ),
      networkPolicy: v.optional(
        v.pipe(
          v.partial(
            v.object({
              type: v.pipe(
                v.pipe(
                  v.picklist(['allow-all', 'deny-all', 'allow-list']),
                  v.description(
                    'How Render handles outbound traffic from the sandbox. The `allow-list` policy requires `rules`.',
                  ),
                ),
                v.description(
                  "How Render handles outbound traffic from the sandbox. The `allow-list` policy requires `rules`. Required unless `default` is provided. If `networkPolicy` is omitted, defaults to `allow-all`, or to the source sandbox's policy when creating a sandbox from a snapshot.\n",
                ),
              ),
              default: v.pipe(
                v.lazy(
                  () =>
                    Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesTypeAllOf0,
                ),
                v.description('A deprecated alias for `type`. Use `type` instead.'),
                v.metadata({ deprecated: true }),
              ),
              rules: v.pipe(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.object({
                        domain: v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(253)),
                          v.description(
                            'The hostname this rule allows, up to 253 characters. Matching is exact: `foo.local` does not match `api.foo.local`. Use a separate rule or `*.foo.local` for subdomains. A wildcard is allowed only as the leftmost label.\n',
                          ),
                          v.metadata({ examples: ['*.bar.local'] }),
                        ),
                        protocol: v.pipe(
                          v.optional(v.literal('https'), 'https'),
                          v.description(
                            'The protocol allowed for this destination. Defaults to `https`. The `allow-list` policy blocks outbound traffic that uses other protocols.',
                          ),
                        ),
                      }),
                      v.description(
                        'A destination that sandboxes can access when the network policy is `allow-list`.',
                      ),
                    ),
                  ),
                  v.maxLength(100),
                ),
                v.description(
                  'Destinations the sandbox may reach, required when the policy is `allow-list` and rejected otherwise. Each domain may be listed once.\n',
                ),
              ),
            }),
          ),
          v.description(
            'The outbound traffic policy to apply to the sandbox. Provide `type` or its deprecated alias `default`. If both are provided, they must match.\n',
          ),
        ),
      ),
      plan: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.picklist(['starter', 'standard', 'pro', '1c-2g', '2c-4g', '4c-8g', '8c-16g']),
              v.description(
                'The compute plan for the sandbox. The `starter`, `standard`, and `pro` plans are deprecated.',
              ),
            ),
            v.string(),
          ]),
          v.description('The compute plan for the sandbox. See `sandboxPlan` for known values.'),
        ),
      ),
      timeoutSeconds: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The maximum time the sandbox can run continuously, in seconds. The sandbox terminates when this time elapses. If the sandbox is suspended and later resumed, this timeout restarts.\n\nUse 0 to disable the runtime timeout. Positive values must be between 60 and 2592000 (30 days). Defaults to 86400, or to the source sandbox's runtime timeout when creating a sandbox from a snapshot.\n",
          ),
        ),
      ),
      idleTimeoutSeconds: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(86400)),
          v.description(
            "The number of seconds of inactivity before Render suspends the sandbox. Use 0 to disable automatic idle suspension. Positive values must be between 60 and 86400. Defaults to 900, or to the source sandbox's idle timeout when creating a sandbox from a snapshot.\n",
          ),
        ),
      ),
      env: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('The environment variables to set when creating the sandbox.'),
        ),
      ),
      snapshotId: v.optional(
        v.pipe(
          Paths1sandboxGroups1SandboxGroupId1snapshots1SnapshotIdParameters1Schema,
          v.description(
            "The ID of the snapshot to create the sandbox from instead of the base image. The snapshot must be `available` and belong to the same sandbox group. For a `runtime` snapshot, `plan` must match the snapshot's plan. The new sandbox inherits the source sandbox's network policy, timeout, and idle timeout. Provide `networkPolicy`, `timeoutSeconds`, or `idleTimeoutSeconds` to override these settings.\n",
          ),
        ),
      ),
      snapshotName: v.optional(
        v.pipe(
          v.lazy(
            () =>
              Paths1sandboxes1SandboxId1snapshotsPostRequestBodyContentApplication1jsonSchemaPropertiesName,
          ),
          v.description(
            'The name of the snapshot to create the sandbox from. Uses the most recently created snapshot with this name in the sandbox group that is `available` and unexpired. Cannot be combined with `snapshotId`. The same restore requirements as `snapshotId` apply.\n',
          ),
        ),
      ),
      buildId: v.optional(
        v.pipe(
          Paths1sandboxGroups1SandboxGroupId1builds1BuildIdParameters1Schema,
          v.description(
            'The ID of the build to create the sandbox from instead of the base image. The build must have succeeded and belong to the same sandbox group. Cannot be combined with `buildName`, `snapshotId`, or `snapshotName`.\n',
          ),
        ),
      ),
      buildName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'The name of the build to create the sandbox from instead of the base image. Uses the newest successful build with this name in the sandbox group. Cannot be combined with `buildId`, `snapshotId`, or `snapshotName`.\n',
          ),
        ),
      ),
    }),
    v.description(
      'The sandbox to create, including its compute plan, network policy, and optional source build or snapshot.',
    ),
  ),
  response: v.intersect([
    v.pipe(
      v.object({
        id: Paths1sandboxes1SandboxIdParameters0Schema,
        name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The label set when the sandbox was created.'),
          ),
        ),
        sandboxGroupId: v.optional(
          v.pipe(
            Paths1sandboxesGetParameters1Schema,
            v.description('The ID of the sandbox group this sandbox belongs to.'),
          ),
        ),
        status: v.lazy(() => Paths1sandboxesGetParameters5SchemaItems),
        plan: v.pipe(
          v.union([
            v.lazy(
              () => Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesPlanAnyOf0,
            ),
            v.string(),
          ]),
          v.description("The sandbox's compute plan. See `sandboxPlan` for known values."),
        ),
        networkPolicy: v.pipe(
          v.object({
            type: v.pipe(
              v.lazy(
                () =>
                  Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesTypeAllOf0,
              ),
              v.description(
                'How Render handles outbound traffic from the sandbox. The `allow-list` policy requires `rules`.',
              ),
            ),
            default: v.optional(
              v.pipe(
                v.lazy(
                  () =>
                    Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesTypeAllOf0,
                ),
                v.description(
                  'A deprecated alias for `type`, returned with the same value. Read `type` instead.',
                ),
                v.metadata({ deprecated: true }),
              ),
            ),
            rules: v.optional(
              v.pipe(
                v.pipe(
                  v.array(
                    v.lazy(
                      () =>
                        Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesRulesItems,
                    ),
                  ),
                  v.maxLength(100),
                ),
                v.description(
                  'Destinations the sandbox may reach, present when `type` is `allow-list` and absent otherwise. Each domain may be listed once.\n',
                ),
              ),
            ),
          }),
          v.description('The policy that controls outbound traffic from the sandbox.'),
        ),
        region: v.pipe(
          v.string(),
          v.description('The Render region where the sandbox runs.'),
          v.metadata({ examples: ['oregon'] }),
        ),
        timeoutSeconds: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The maximum time the sandbox can run continuously, in seconds. The sandbox terminates when this time elapses. If the sandbox is suspended and later resumed, this timeout restarts. A value of 0 disables the runtime timeout.\n',
          ),
          v.metadata({ examples: [86400] }),
        ),
        idleTimeoutSeconds: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The number of seconds of inactivity before Render suspends the sandbox. A value of 0 disables automatic idle suspension.',
          ),
          v.metadata({ examples: [900] }),
        ),
        createdAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The timestamp when the sandbox was created, in ISO 8601 format.'),
          v.metadata({ examples: ['2026-04-01T18:30:00Z'] }),
        ),
        terminatedAt: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The timestamp when the sandbox was terminated, in ISO 8601 format. Null if the sandbox has not been terminated.',
            ),
          ),
        ),
      }),
      v.description(
        'An isolated compute environment for running code, executing commands, and transferring files.',
      ),
    ),
    v.partial(v.object({})),
  ]),
})

export const getSandboxesSandboxIdHandler = defineHandler({
  param: v.object({
    sandboxId: v.pipe(
      v.pipe(v.string(), v.regex(/^sbx-[0-9a-v]{25}$/)),
      v.description('The ID of the sandbox.'),
      v.metadata({ examples: ['sbx-1cd4gcph1rs3idesc73a2b2mg'] }),
    ),
  }),
  query: v.partial(v.object({ ownerId: v.string() })),
  response: Paths1sandboxesPostResponses201ContentApplication1jsonSchema,
})

export const getSandboxesSandboxIdExecsHandler = defineHandler({
  query: v.object({
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
  }),
  response: v.array(ExecutionWithCursorSchema),
})

export const getSandboxesSandboxIdExecsExecIdHandler = defineHandler({
  param: v.object({
    execId: v.pipe(
      v.pipe(v.string(), v.regex(/^exe-[0-9a-v]{20}$/)),
      v.description('The ID of the sandbox execution.'),
      v.metadata({ examples: ['exe-cph1rs3idesc73a2b2mg'] }),
    ),
  }),
  response: v.pipe(
    v.object({
      id: Paths1sandboxes1SandboxId1execs1ExecIdParameters1Schema,
      sandboxId: Paths1sandboxes1SandboxIdParameters0Schema,
      type: v.pipe(
        v.picklist(['runs', 'files']),
        v.description('Whether the execution is a command run or a file transfer.'),
      ),
      operation: v.pipe(
        v.picklist(['sync', 'stream', 'upload', 'download']),
        v.description(
          'The command run or file transfer operation authorized by the connect token.',
        ),
      ),
      command: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The command run in the sandbox, or the target path for a file transfer. Command text may be redacted or truncated. Omitted if you do not have permission to view execution commands.\n',
          ),
        ),
      ),
      userId: v.pipe(
        v.string(),
        v.description('The ID of the user the execution token was created for.'),
        v.metadata({ examples: ['usr-cph1rs3idesc73a2b2mg'] }),
      ),
      startedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp when the execution token was created, in ISO 8601 format.'),
        v.metadata({ examples: ['2026-08-01T10:00:00Z'] }),
      ),
      stoppedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The timestamp when the execution stopped, in ISO 8601 format. Omitted until a result is available.',
          ),
          v.metadata({ examples: ['2026-08-01T10:05:00Z'] }),
        ),
      ),
      exitCode: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The execution exit code. Omitted until a result is available.'),
          v.metadata({ examples: [0] }),
        ),
      ),
    }),
    v.description(
      'A record of a command run or file transfer in a sandbox. `startedAt` records when the connect token was created. The command can appear while the execution is running. `stoppedAt` and `exitCode` are omitted until Render receives the result or finalizes the execution when the sandbox stops.\n',
    ),
  ),
})

export const postSandboxesSandboxIdTerminateHandler = defineHandler({})

export const postSandboxesSandboxIdSuspendHandler = defineHandler({})

export const postSandboxesSandboxIdSnapshotsHandler = defineHandler({
  json: v.pipe(
    v.object({
      kind: v.pipe(
        v.optional(
          v.lazy(
            () =>
              Paths1sandboxes1SandboxId1snapshotsPostResponses202ContentApplication1jsonSchemaPropertiesKind,
          ),
          'runtime',
        ),
        v.description('The state to capture in the snapshot. Defaults to `runtime`.'),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'A case-sensitive name for snapshots in a sandbox group, up to 64 characters. Must not start with `snp-`. Multiple snapshots can share a name. When creating a sandbox by snapshot name, Render uses the most recently created snapshot with that name that is `available` and unexpired.\n',
          ),
          v.metadata({ examples: ['gold'] }),
        ),
      ),
      ttlSeconds: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            "The snapshot's lifetime after its last use, in seconds. Creating a sandbox from this snapshot resets its remaining lifetime to this duration. Use 0 to keep the snapshot until you delete it. Defaults to Render's snapshot lifetime. Cannot be combined with `expiresAt`.\n",
          ),
        ),
      ),
      expiresAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The expiration timestamp, in ISO 8601 format. Deprecated; use `ttlSeconds` instead. Must be in the future. Render sets the snapshot lifetime to the duration between the request and this timestamp.\n',
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
    }),
    v.description('The settings for the sandbox snapshot to capture.'),
  ),
  response: v.pipe(
    v.object({
      id: Paths1sandboxGroups1SandboxGroupId1snapshots1SnapshotIdParameters1Schema,
      sandboxGroupId: Paths1sandboxesGetParameters1Schema,
      sourceSandboxId: v.pipe(
        Paths1sandboxes1SandboxIdParameters0Schema,
        v.description(
          'The ID of the sandbox this snapshot was captured from, recorded for reference.',
        ),
      ),
      name: v.optional(
        v.pipe(
          v.nullable(
            v.lazy(
              () =>
                Paths1sandboxes1SandboxId1snapshotsPostRequestBodyContentApplication1jsonSchemaPropertiesName,
            ),
          ),
          v.description(
            'The name assigned when the snapshot was created. Cannot be changed. Null if no name was provided.',
          ),
        ),
      ),
      kind: v.pipe(
        v.picklist(['filesystem', 'runtime']),
        v.description(
          'The state to capture. A `filesystem` snapshot captures the writable filesystem and can be restored to any plan. A `runtime` snapshot also captures memory and CPU state and must be restored to the source sandbox plan.\n',
        ),
      ),
      status: v.lazy(() => Paths1sandboxGroups1SandboxGroupId1snapshotsGetParameters4SchemaItems),
      plan: v.pipe(
        v.union([
          v.lazy(
            () => Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesPlanAnyOf0,
          ),
          v.string(),
        ]),
        v.description(
          "The source sandbox's compute plan when the snapshot was captured. See `sandboxPlan` for known values.",
        ),
      ),
      requestedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp when the snapshot was requested, in ISO 8601 format.'),
      ),
      capturedAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The timestamp when capture completed, in ISO 8601 format. Null until the snapshot is `available`.',
          ),
        ),
      ),
      expiresAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The timestamp after which the snapshot can no longer be retrieved or restored, in ISO 8601 format. Each time you create a sandbox from this snapshot, Render resets its expiration to `ttlSeconds` seconds after that use. For snapshots with no expiration (`ttlSeconds: 0`), this is `9999-12-31T23:59:59Z`.\n',
        ),
      ),
      ttlSeconds: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            "The snapshot's lifetime after its last use, in seconds. A value of 0 means the snapshot does not expire. If omitted, Render's default snapshot lifetime applies.\n",
          ),
        ),
      ),
      sizeBytes: v.optional(
        v.pipe(
          v.nullable(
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
          v.description(
            'The size of the snapshot, in bytes. Null until the snapshot is `available`.',
          ),
        ),
      ),
      error: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The reason the snapshot failed. Null unless its status is `failed`.'),
        ),
      ),
    }),
    v.description(
      'A saved filesystem or runtime state that can be used to create another sandbox.',
    ),
  ),
})

export const postSandboxesSandboxIdRunsOperationTokenHandler = defineHandler({
  param: v.object({ operation: v.picklist(['sync', 'stream']) }),
  response: v.pipe(
    v.object({
      executionId: v.pipe(
        v.string(),
        v.description('The ID of the sandbox execution.'),
        v.metadata({ examples: ['exe-cph1rs3idesc73a2b2mg'] }),
      ),
      token: v.pipe(
        v.string(),
        v.description(
          'A short-lived bearer token that authorizes only the requested operation on this sandbox.',
        ),
      ),
      uri: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL to send the authorized command run or file transfer request to.'),
        v.metadata({ examples: ['https://sbx-abc123.oregon.sandbox.onrender.com/runs/stream'] }),
      ),
      method: v.pipe(
        v.string(),
        v.description('The HTTP method to use when sending the request to `uri`.'),
        v.metadata({ examples: ['POST'] }),
      ),
      expiresAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The timestamp when the token expires, in ISO 8601 format. Start the authorized operation before this time.',
        ),
        v.metadata({ examples: ['2026-07-10T12:00:00Z'] }),
      ),
    }),
    v.description(
      'A short-lived connect token and the URL to use it with. Send the request to `uri` using `method`, with `token` as the bearer token. Include a request body if the operation requires one.\n',
    ),
  ),
})

export const postSandboxesSandboxIdFilesOperationTokenHandler = defineHandler({
  param: v.object({ operation: v.picklist(['upload', 'download']) }),
  query: v.object({ path: v.string() }),
  response:
    Paths1sandboxes1SandboxId1runs1Operation1tokenPostResponses201ContentApplication1jsonSchema,
})

export const getSandboxGroupsHandler = defineHandler({
  query: v.object({
    ownerId: v.string(),
    cursor: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
  }),
  response: v.array(SandboxGroupWithCursorSchema),
})

export const postSandboxGroupsHandler = defineHandler({
  json: v.pipe(
    v.object({
      ownerId: v.pipe(
        v.string(),
        v.description('The ID of the workspace to create the sandbox group in.'),
        v.metadata({ examples: ['tea-cph1rs3idesc73a2b2mg'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description("The sandbox group's name. Must be unique within the workspace."),
        v.metadata({ examples: ['CI agents'] }),
      ),
      region: v.pipe(
        v.optional(v.string(), 'oregon'),
        v.description("The Render region where the group's sandboxes run. Defaults to `oregon`."),
        v.metadata({ examples: ['oregon'] }),
      ),
      environmentId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The ID of an environment in the workspace to create the group in. If you omit it, the group isn't in a project. Creating a group in a protected environment requires an admin.",
          ),
          v.metadata({ examples: ['evm-cph1rs3idesc73a2b2mg'] }),
        ),
      ),
    }),
    v.description('The sandbox group to create.'),
  ),
  response: v.pipe(
    v.object({
      id: Paths1sandboxesGetParameters1Schema,
      ownerId: v.pipe(
        v.string(),
        v.description('The ID of the workspace this group belongs to.'),
        v.metadata({ examples: ['tea-cph1rs3idesc73a2b2mg'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description("The sandbox group's name."),
        v.metadata({ examples: ['Default'] }),
      ),
      region: v.pipe(
        v.string(),
        v.description("The Render region where the group's sandboxes run."),
        v.metadata({ examples: ['oregon'] }),
      ),
      isDefault: v.pipe(
        v.boolean(),
        v.description(
          "Whether this is the workspace's default sandbox group. Create requests that omit `sandboxGroupId` use this group.",
        ),
      ),
      environmentId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            "The ID of the environment that contains this group. Null if the group isn't in a project. To move a group, add it to or remove it from an environment with `/environments/{environmentId}/resources`.",
          ),
        ),
      ),
      concurrencyLimit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          "The maximum number of active sandboxes allowed in this group, capped by Render's limit for the workspace.",
        ),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp when the sandbox group was created, in ISO 8601 format.'),
        v.metadata({ examples: ['2026-07-02T18:30:00Z'] }),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp when the sandbox group was last updated, in ISO 8601 format.'),
        v.metadata({ examples: ['2026-07-02T18:30:00Z'] }),
      ),
    }),
    v.description(
      'A group of sandboxes in a workspace that share a region, concurrency limit, and credentials.',
    ),
  ),
})

export const getSandboxGroupsSandboxGroupIdHandler = defineHandler({
  param: v.object({ sandboxGroupId: Paths1sandboxesGetParameters1Schema }),
  response: Paths1sandboxGroupsPostResponses201ContentApplication1jsonSchema,
})

export const patchSandboxGroupsSandboxGroupIdHandler = defineHandler({
  param: v.object({ sandboxGroupId: Paths1sandboxesGetParameters1Schema }),
  json: v.pipe(
    v.object({
      concurrencyLimit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          "The maximum number of active sandboxes allowed in this group. Must be at least 1. Render caps this value at the workspace's limit and returns the effective limit. Lowering the limit does not stop existing sandboxes.\n",
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
    v.description("The sandbox group's concurrency settings to update."),
  ),
  response: Paths1sandboxGroupsPostResponses201ContentApplication1jsonSchema,
})

export const getSandboxGroupsSandboxGroupIdCredentialsHandler = defineHandler({
  response: v.pipe(
    v.array(
      Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
    ),
    v.maxLength(25),
  ),
})

export const postSandboxGroupsSandboxGroupIdCredentialsHandler = defineHandler({
  json: v.pipe(
    v.object({
      id: Paths1sandboxGroups1SandboxGroupId1credentials1CredentialIdParameters1Schema,
      domain: v.pipe(
        v.string(),
        v.description(
          'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported.\n',
        ),
      ),
      value: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(5120)),
        v.description('The secret value to store, up to 5 KiB (5120 UTF-8 bytes).'),
      ),
      enabled: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Whether this credential is enabled for injection. Defaults to `true`.'),
      ),
      methods: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. Omit or provide an empty list to match any method.\n',
          ),
        ),
      ),
      paths: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. Omit or provide an empty list to match any path.\n',
          ),
        ),
      ),
      injection: v.pipe(
        v.object({
          type: v.pipe(
            v.picklist(['header', 'basic', 'cookie', 'query']),
            v.description(
              'How Render adds the credential to a matching request. For `basic`, the value after applying `template` must have the form `username:password`. Do not provide `name`.\n',
            ),
          ),
          name: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The header, cookie, or query parameter to set. Required for `header`, `cookie`, and `query`. Headers that control routing or connection behavior cannot be used.\n',
              ),
            ),
          ),
          template: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'A template containing 1–5 occurrences of `${SECRET}`, such as `Bearer ${SECRET}`. Render replaces each occurrence with the secret value. Omit to use the secret value without a template.\n',
              ),
              v.metadata({ examples: ['Bearer ${SECRET}'] }),
            ),
          ),
        }),
        v.description(
          'Settings for injecting the secret value into matching outbound HTTPS requests.',
        ),
      ),
    }),
    v.description(
      'The credential configuration to create, including request matching and injection settings.',
    ),
  ),
  response: v.pipe(
    v.object({
      id: Paths1sandboxGroups1SandboxGroupId1credentials1CredentialIdParameters1Schema,
      domain: v.pipe(
        v.string(),
        v.description(
          'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported.\n',
        ),
        v.metadata({ examples: ['api.render.com'] }),
      ),
      version: v.optional(
        v.lazy(
          () =>
            Paths1sandboxGroups1SandboxGroupId1credentials1CredentialId1versionsGetResponses200ContentApplication1jsonSchemaItems,
        ),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether this credential is enabled for injection.'),
      ),
      methods: v.pipe(
        v.array(v.string()),
        v.description(
          'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. An empty list matches any method.\n',
        ),
      ),
      paths: v.pipe(
        v.array(v.string()),
        v.description(
          'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. An empty list matches any path.\n',
        ),
      ),
      injection: v.lazy(
        () =>
          Paths1sandboxGroups1SandboxGroupId1credentialsPostRequestBodyContentApplication1jsonSchemaPropertiesInjection,
      ),
    }),
    v.description(
      'A credential configured for injection into matching outbound HTTPS requests from sandboxes in one sandbox group. Each credential stores its own secret value. These endpoints do not return secret values, including to admins.\n\nCredential injection supports HTTPS requests on port 443. Avoid overlapping credential configurations for the same hostname. Multiple matching credentials are not combined.\n',
    ),
  ),
})

export const getSandboxGroupsSandboxGroupIdCredentialsCredentialIdHandler = defineHandler({
  param: v.object({
    credentialId: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9._~-]+$/), v.minCodePoints(1)),
      v.description(
        'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
      ),
      v.metadata({ examples: ['my-inference-key'] }),
    ),
  }),
  response:
    Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
})

export const deleteSandboxGroupsSandboxGroupIdCredentialsCredentialIdHandler = defineHandler({
  param: v.object({
    credentialId: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9._~-]+$/), v.minCodePoints(1)),
      v.description(
        'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
      ),
      v.metadata({ examples: ['my-inference-key'] }),
    ),
  }),
})

export const patchSandboxGroupsSandboxGroupIdCredentialsCredentialIdHandler = defineHandler({
  param: v.object({
    credentialId: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9._~-]+$/), v.minCodePoints(1)),
      v.description(
        'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
      ),
      v.metadata({ examples: ['my-inference-key'] }),
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        value: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(5120)),
          v.description(
            'The replacement secret value, up to 5 KiB (5120 UTF-8 bytes). Requires an admin. Omit to preserve the current value.',
          ),
        ),
        domain: v.pipe(
          v.string(),
          v.description(
            'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported. Omit to preserve the current hostname.\n',
          ),
        ),
        enabled: v.pipe(
          v.boolean(),
          v.description(
            'Whether this credential is enabled for injection. Omit to preserve the current setting.',
          ),
        ),
        methods: v.pipe(
          v.array(v.string()),
          v.description(
            'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. An empty list matches any method. Omit to preserve the current filter.\n',
          ),
        ),
        paths: v.pipe(
          v.array(v.string()),
          v.description(
            'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. An empty list matches any path. Omit to preserve the current filter.\n',
          ),
        ),
        injection: v.lazy(
          () =>
            Paths1sandboxGroups1SandboxGroupId1credentialsPostRequestBodyContentApplication1jsonSchemaPropertiesInjection,
        ),
      }),
    ),
    v.description(
      'The credential settings to update. Omitted top-level fields keep their current values. Providing `injection` replaces the entire object. Its `template` defaults to `${SECRET}` when omitted. Empty `methods` or `paths` lists remove those filters. Developers can update `injection`, `methods`, `paths`, and `enabled`. Changing `domain` or `value` requires an admin.\n\nChanges to routing, injection, or enabled state create a new version. Setting `value` creates a new version even if the secret value is unchanged. The credential ID cannot be changed.\n',
    ),
  ),
  response:
    Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
})

export const getSandboxGroupsSandboxGroupIdCredentialsCredentialIdVersionsHandler = defineHandler({
  response: v.array(
    v.pipe(
      v.object({
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          v.description(
            'The ID of the credential version. Each new version receives a higher ID, including versions created by a restore.',
          ),
        ),
        updatedAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The timestamp when this credential version was created, in ISO 8601 format.',
          ),
        ),
        updatedBy: v.pipe(
          v.string(),
          v.description(
            'The ID of the authenticated identity that created this credential version.',
          ),
        ),
        fingerprint: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9a-f]{64}$/)),
          v.description(
            'A fingerprint of the routing settings, injection settings, and secret value. Matching fingerprints identify equivalent credential configurations within the same sandbox group. Fingerprints cannot be compared across groups.\n',
          ),
        ),
        restoredFromVersionId: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
            ),
            v.description(
              'The ID of the credential version restored to create this version. Omitted for versions created by a create or update request.',
            ),
          ),
        ),
      }),
      v.description(
        'Metadata for a credential version. These endpoints do not return secret values.',
      ),
    ),
  ),
})

export const postSandboxGroupsSandboxGroupIdCredentialsCredentialIdRestoreHandler = defineHandler({
  json: v.pipe(
    v.object({
      versionId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
        v.description(
          'The ID of a retained credential version to restore as a new current version.',
        ),
      ),
    }),
    v.description('The retained credential version to restore.'),
  ),
  response:
    Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
})

export const getSandboxGroupsSandboxGroupIdBuildsHandler = defineHandler({
  query: v.object({
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
    name: v.optional(v.string()),
    status: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.picklist(['pending', 'running', 'succeeded', 'failed']),
            v.description("The sandbox build's current status."),
          ),
        ),
      ),
    ),
  }),
  response: v.array(SandboxBuildWithCursorSchema),
})

export const postSandboxGroupsSandboxGroupIdBuildsHandler = defineHandler({
  json: v.pipe(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          "The name used to select this image when creating a sandbox, between 1 and 255 characters. Can't start with `sbb-`, the prefix reserved for build IDs. Multiple builds can share a name.",
        ),
      ),
      sourceImage: v.pipe(
        v.string(),
        v.description('The container image to convert, specified by tag or digest.'),
        v.metadata({ examples: ['python:3.13'] }),
      ),
      registryCredential: v.optional(
        v.pipe(
          v.object({
            username: v.pipe(
              v.string(),
              v.description('The username used to authenticate with the image registry.'),
            ),
            password: v.pipe(
              v.string(),
              v.description('The password used to authenticate with the image registry.'),
            ),
          }),
          v.description(
            'Credentials used to pull `sourceImage` from a private registry for this build.',
          ),
        ),
      ),
    }),
    v.description('The source container image and settings for the sandbox build.'),
  ),
  response: v.pipe(
    v.object({
      id: Paths1sandboxGroups1SandboxGroupId1builds1BuildIdParameters1Schema,
      sandboxGroupId: Paths1sandboxesGetParameters1Schema,
      name: v.pipe(
        v.string(),
        v.description(
          'The name used to select this image when creating a sandbox. Multiple builds can share a name.',
        ),
      ),
      source: v.pipe(
        v.object({
          repository: v.pipe(
            v.string(),
            v.description('The registry and repository path containing the source image.'),
            v.metadata({ examples: ['docker.io/library'] }),
          ),
          image: v.pipe(
            v.string(),
            v.description('The name of the source image.'),
            v.metadata({ examples: ['python'] }),
          ),
          reference: v.pipe(
            v.string(),
            v.description('The tag or digest identifying the source image version.'),
            v.metadata({ examples: ['3.13'] }),
          ),
        }),
        v.description('The source container image used for this build.'),
      ),
      sourceDigest: v.pipe(
        v.string(),
        v.description('The digest of the source image converted by this build.'),
        v.metadata({ examples: ['sha256:c19d4a1...'] }),
      ),
      status: v.lazy(() => Paths1sandboxGroups1SandboxGroupId1buildsGetParameters3SchemaItems),
      failureReason: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'A description of why the build failed. Null unless the status is `failed`. May include error text from the image registry. When displaying errors, use `failureCode` to select the main message and show this value as additional detail.\n',
          ),
        ),
      ),
      failureCode: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'A machine-readable reason the build failed. Null unless the status is `failed`. See `sandboxBuildFailureCode` for known codes. Treat unrecognized codes as `internal_error`.\n',
          ),
          v.metadata({ examples: ['image_pull_failed'] }),
        ),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp when the sandbox build was created, in ISO 8601 format.'),
      ),
      finishedAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The timestamp when the build succeeded or failed, in ISO 8601 format. Null while the build is pending or running.',
          ),
        ),
      ),
    }),
    v.description('A build that converts a container image into an image that sandboxes can use.'),
  ),
})

export const getSandboxGroupsSandboxGroupIdBuildsBuildIdHandler = defineHandler({
  param: v.object({
    buildId: v.pipe(
      v.pipe(v.string(), v.regex(/^sbb-[0-9a-v]{20}$/)),
      v.description('The ID of the sandbox build.'),
      v.metadata({ examples: ['sbb-cph1rs3idesc73a2b2mg'] }),
    ),
  }),
  response: Paths1sandboxGroups1SandboxGroupId1buildsPostResponses201ContentApplication1jsonSchema,
})

export const deleteSandboxGroupsSandboxGroupIdBuildsBuildIdHandler = defineHandler({
  param: v.object({
    buildId: v.pipe(
      v.pipe(v.string(), v.regex(/^sbb-[0-9a-v]{20}$/)),
      v.description('The ID of the sandbox build.'),
      v.metadata({ examples: ['sbb-cph1rs3idesc73a2b2mg'] }),
    ),
  }),
})

export const getSandboxGroupsSandboxGroupIdSnapshotsHandler = defineHandler({
  query: v.object({
    ownerId: v.string(),
    name: v.optional(v.string()),
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.description('Defaults to 20'),
      v.metadata({ default: 20 }),
    ),
    status: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.picklist(['creating', 'available', 'failed']),
            v.description("The snapshot's current status."),
          ),
        ),
      ),
    ),
  }),
  response: v.array(SandboxSnapshotWithCursorSchema),
})

export const getSandboxGroupsSandboxGroupIdSnapshotsSnapshotIdHandler = defineHandler({
  param: v.object({
    snapshotId: v.pipe(
      v.pipe(v.string(), v.regex(/^snp-[0-9a-v]{20}$/)),
      v.description('The ID of the sandbox snapshot.'),
      v.metadata({ examples: ['snp-cph1rs3idesc73a2b2mg'] }),
    ),
  }),
  query: v.partial(v.object({ ownerId: v.string() })),
  response: Paths1sandboxes1SandboxId1snapshotsPostResponses202ContentApplication1jsonSchema,
})

export const deleteSandboxGroupsSandboxGroupIdSnapshotsSnapshotIdHandler = defineHandler({
  param: v.object({
    snapshotId: v.pipe(
      v.pipe(v.string(), v.regex(/^snp-[0-9a-v]{20}$/)),
      v.description('The ID of the sandbox snapshot.'),
      v.metadata({ examples: ['snp-cph1rs3idesc73a2b2mg'] }),
    ),
  }),
})
