import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CursorSchema = type('string')

export type Cursor = typeof CursorSchema.infer

export const AuditLogActorSchema = type({
  type: type("'user' | 'rest_api' | 'system'").describe(
    'The type of actor that performed the action',
  ),
  'email?': type('string').describe('Email address of the actor (if applicable)'),
  'id?': type('string').describe('Unique identifier of the actor (if applicable)'),
})

export type AuditLogActor = typeof AuditLogActorSchema.infer

export const AuditLogSchema = type({
  id: type('string').describe('Unique identifier for the audit log entry'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the event occurred (ISO 8601 format)'),
  event: type
    .enumerated(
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
    )
    .describe('The type of event that occurred'),
  status: type("'success' | 'error'").describe('The status of the event'),
  actor: AuditLogActorSchema,
  metadata: type({ '[string]': 'string' }).describe(
    'Additional context information about the event',
  ),
})

export type AuditLog = typeof AuditLogSchema.infer

export const AuditLogWithCursorSchema = type({ cursor: CursorSchema, auditLog: AuditLogSchema })

export type AuditLogWithCursor = typeof AuditLogWithCursorSchema.infer

export const AutoDeploySchema = type("'yes' | 'no'").describe(
  "Deprecated: use `autoDeployTrigger` instead. You can't set both `autoDeploy` and `autoDeployTrigger` in the same request.\n\n- `yes` is equivalent to `autoDeployTrigger: commit`.\n- `no` is equivalent to `autoDeployTrigger: off`.\n",
)

export type AutoDeploy = typeof AutoDeploySchema.infer

export const BuildFilterSchema = type({ paths: 'string[]', ignoredPaths: 'string[]' })

export type BuildFilter = typeof BuildFilterSchema.infer

export const NotifySettingSchema = type("'default' | 'notify' | 'ignore'")

export type NotifySetting = typeof NotifySettingSchema.infer

export const RegistryCredentialSummarySchema = type({ id: 'string', name: 'string' })

export type RegistryCredentialSummary = typeof RegistryCredentialSummarySchema.infer

export const SuspenderTypeSchema = type(
  "'admin' | 'billing' | 'user' | 'parent_service' | 'stuck_crashlooping' | 'hipaa_enablement' | 'unknown'",
)

export type SuspenderType = typeof SuspenderTypeSchema.infer

export const ServiceTypeSchema = type(
  "'static_site' | 'web_service' | 'private_service' | 'background_worker' | 'cron_job'",
)

export type ServiceType = typeof ServiceTypeSchema.infer

export const CidrBlockAndDescriptionSchema = type({
  cidrBlock: 'string',
  description: type('string').describe('User-provided description of the CIDR block'),
})

export type CidrBlockAndDescription = typeof CidrBlockAndDescriptionSchema.infer

export const ResourceSchema = type({ id: 'string', name: 'string' })

export type Resource = typeof ResourceSchema.infer

export const PullRequestPreviewsEnabledSchema = type("'yes' | 'no'").describe(
  'This field has been deprecated. previews.generation should be used in its place.',
)

export type PullRequestPreviewsEnabled = typeof PullRequestPreviewsEnabledSchema.infer

export const PreviewsSchema = type({
  'generation?': type("'off' | 'manual' | 'automatic'").describe('Defaults to "off"'),
})

export type Previews = typeof PreviewsSchema.infer

export const BuildPlanSchema = type("'starter' | 'performance'")

export type BuildPlan = typeof BuildPlanSchema.infer

export const RenderSubdomainPolicySchema = type("'enabled' | 'disabled'").describe(
  'Controls whether render.com subdomains are available for the service',
)

export type RenderSubdomainPolicy = typeof RenderSubdomainPolicySchema.infer

export const StaticSiteDetailsSchema = type({
  buildCommand: 'string',
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
  'parentServer?': ResourceSchema,
  publishPath: 'string',
  'pullRequestPreviewsEnabled?': PullRequestPreviewsEnabledSchema,
  'previews?': PreviewsSchema,
  url: 'string',
  buildPlan: BuildPlanSchema,
  'renderSubdomainPolicy?': RenderSubdomainPolicySchema,
})

export type StaticSiteDetails = typeof StaticSiteDetailsSchema.infer

export const CacheSchema = type({
  profile: "'no-cache' | 'origin-controlled' | 'origin-controlled-all'",
})

export type Cache = typeof CacheSchema.infer

export const ServiceEnvSchema = type(
  "'docker' | 'elixir' | 'go' | 'node' | 'python' | 'ruby' | 'rust' | 'image'",
).describe('This field has been deprecated, runtime should be used in its place.')

export type ServiceEnv = typeof ServiceEnvSchema.infer

export const RegistryCredentialRegistrySchema = type(
  "'GITHUB' | 'GITLAB' | 'DOCKER' | 'GOOGLE_ARTIFACT' | 'AWS_ECR'",
).describe('The registry to use this credential with')

export type RegistryCredentialRegistry = typeof RegistryCredentialRegistrySchema.infer

export const RegistryCredentialSchema = type({
  id: type('string').describe('Unique identifier for this credential'),
  name: type('string').describe('Descriptive name for this credential'),
  registry: RegistryCredentialRegistrySchema,
  username: type('string').describe('The username associated with the credential'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last updated time for the credential'),
})

export type RegistryCredential = typeof RegistryCredentialSchema.infer

export const DockerDetailsSchema = type({
  dockerCommand: 'string',
  dockerContext: 'string',
  dockerfilePath: 'string',
  'preDeployCommand?': 'string',
  'registryCredential?': RegistryCredentialSchema,
})

export type DockerDetails = typeof DockerDetailsSchema.infer

export const NativeEnvironmentDetailsSchema = type({
  buildCommand: 'string',
  startCommand: 'string',
  'preDeployCommand?': 'string',
})

export type NativeEnvironmentDetails = typeof NativeEnvironmentDetailsSchema.infer

export const EnvSpecificDetailsSchema = type(DockerDetailsSchema).or(NativeEnvironmentDetailsSchema)

export type EnvSpecificDetails = typeof EnvSpecificDetailsSchema.infer

export const MaintenanceModeSchema = type({
  enabled: 'boolean',
  uri: type('string').describe(
    'The page to be served when [maintenance mode](https://render.com/docs/maintenance-mode) is enabled. When empty, the default maintenance mode page is served.',
  ),
})

export type MaintenanceMode = typeof MaintenanceModeSchema.infer

export const ServerPortSchema = type({ port: 'number.integer', protocol: "'TCP' | 'UDP'" })

export type ServerPort = typeof ServerPortSchema.infer

export const PlanSchema = type
  .enumerated(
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
  )
  .describe(
    "The compute plan to use. Legacy variants (`*_legacy`) identify grandfathered plans no longer offered for new services. Note that base services on any paid compute plan can't create preview instances with the `free` plan.",
  )

export type Plan = typeof PlanSchema.infer

export const RegionSchema = type(
  "'frankfurt' | 'oregon' | 'ohio' | 'singapore' | 'virginia'",
).describe('Defaults to "oregon"')

export type Region = typeof RegionSchema.infer

export const ServiceRuntimeSchema = type(
  "'docker' | 'elixir' | 'go' | 'node' | 'python' | 'ruby' | 'rust' | 'image'",
).describe('Runtime')

export type ServiceRuntime = typeof ServiceRuntimeSchema.infer

export const SshAddressSchema = type('string').describe(
  'The SSH address for the service. Only present for services that have SSH enabled.',
)

export type SshAddress = typeof SshAddressSchema.infer

export const MaxShutdownDelaySecondsSchema = type(
  'number.integer >= 1 & number.integer <= 300',
).describe(
  'The maximum amount of time (in seconds) that Render waits for your application process to exit gracefully after sending it a SIGTERM signal.',
)

export type MaxShutdownDelaySeconds = typeof MaxShutdownDelaySecondsSchema.infer

export const WebServiceDetailsSchema = type({
  'autoscaling?': Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
  'cache?': CacheSchema,
  'disk?': type({
    id: Paths1disks1DiskIdParameters0Schema,
    name: 'string',
    sizeGB: 'number.integer',
    mountPath: 'string',
  }),
  env: ServiceEnvSchema,
  envSpecificDetails: EnvSpecificDetailsSchema,
  healthCheckPath: 'string',
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
  'maintenanceMode?': MaintenanceModeSchema,
  numInstances: type('number.integer').describe(
    'For a *manually* scaled service, this is the number of instances the service is scaled to. DOES NOT indicate the number of running instances for an *autoscaled* service.',
  ),
  openPorts: type(ServerPortSchema).array(),
  'parentServer?': ResourceSchema,
  plan: PlanSchema,
  'pullRequestPreviewsEnabled?': PullRequestPreviewsEnabledSchema,
  'previews?': PreviewsSchema,
  region: RegionSchema,
  runtime: ServiceRuntimeSchema,
  'sshAddress?': SshAddressSchema,
  url: 'string',
  buildPlan: BuildPlanSchema,
  'maxShutdownDelaySeconds?': MaxShutdownDelaySecondsSchema,
  'renderSubdomainPolicy?': RenderSubdomainPolicySchema,
})

export type WebServiceDetails = typeof WebServiceDetailsSchema.infer

export const PrivateServiceDetailsSchema = type({
  'autoscaling?': Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
  'disk?': 'unknown',
  env: ServiceEnvSchema,
  envSpecificDetails: EnvSpecificDetailsSchema,
  numInstances: type('number.integer').describe(
    'For a *manually* scaled service, this is the number of instances the service is scaled to. DOES NOT indicate the number of running instances for an *autoscaled* service.',
  ),
  openPorts: type(ServerPortSchema).array(),
  'parentServer?': ResourceSchema,
  plan: PlanSchema,
  'pullRequestPreviewsEnabled?': PullRequestPreviewsEnabledSchema,
  'previews?': PreviewsSchema,
  region: RegionSchema,
  runtime: ServiceRuntimeSchema,
  'sshAddress?': SshAddressSchema,
  url: 'string',
  buildPlan: BuildPlanSchema,
  'maxShutdownDelaySeconds?': MaxShutdownDelaySecondsSchema,
})

export type PrivateServiceDetails = typeof PrivateServiceDetailsSchema.infer

export const BackgroundWorkerDetailsSchema = type({
  'autoscaling?': Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
  'disk?': 'unknown',
  env: ServiceEnvSchema,
  envSpecificDetails: EnvSpecificDetailsSchema,
  numInstances: type('number.integer').describe(
    'For a *manually* scaled service, this is the number of instances the service is scaled to. DOES NOT indicate the number of running instances for an *autoscaled* service.',
  ),
  'parentServer?': ResourceSchema,
  plan: PlanSchema,
  'pullRequestPreviewsEnabled?': PullRequestPreviewsEnabledSchema,
  'previews?': PreviewsSchema,
  region: RegionSchema,
  runtime: ServiceRuntimeSchema,
  'sshAddress?': SshAddressSchema,
  buildPlan: BuildPlanSchema,
  'maxShutdownDelaySeconds?': MaxShutdownDelaySecondsSchema,
})

export type BackgroundWorkerDetails = typeof BackgroundWorkerDetailsSchema.infer

export const CronJobDetailsSchema = type({
  env: ServiceEnvSchema,
  envSpecificDetails: EnvSpecificDetailsSchema,
  'lastSuccessfulRunAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  plan: PlanSchema,
  region: RegionSchema,
  runtime: ServiceRuntimeSchema,
  schedule: 'string',
  buildPlan: BuildPlanSchema,
})

export type CronJobDetails = typeof CronJobDetailsSchema.infer

export const ServiceSchema = type({
  id: 'string',
  'buildSourceId?': Paths1buildSources1BuildSourceIdParameters0Schema.describe(
    'The ID of the Build Source the service builds and deploys from, if any. A git-backed Build Source must be in the same region as the service.',
  ),
  autoDeploy: AutoDeploySchema,
  'autoDeployTrigger?': 'unknown',
  'branch?': 'string',
  'buildFilter?': BuildFilterSchema,
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dashboardUrl: type('string').describe('The URL to view the service in the Render Dashboard'),
  'environmentId?': 'string',
  'imagePath?': 'string',
  name: 'string',
  notifyOnFail: NotifySettingSchema,
  ownerId: 'string',
  'registryCredential?': RegistryCredentialSummarySchema,
  'repo?': 'string',
  rootDir: 'string',
  slug: 'string',
  suspended: "'suspended' | 'not_suspended'",
  suspenders: type(SuspenderTypeSchema).array(),
  type: ServiceTypeSchema,
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  serviceDetails: type(
    type(
      type(type(StaticSiteDetailsSchema).or(WebServiceDetailsSchema)).or(
        PrivateServiceDetailsSchema,
      ),
    ).or(BackgroundWorkerDetailsSchema),
  ).or(CronJobDetailsSchema),
})

export type Service = typeof ServiceSchema.infer

export const DeployStatusSchema = type(
  "'created' | 'queued' | 'build_in_progress' | 'update_in_progress' | 'live' | 'deactivated' | 'build_failed' | 'update_failed' | 'canceled' | 'pre_deploy_in_progress' | 'pre_deploy_failed'",
)

export type DeployStatus = typeof DeployStatusSchema.infer

export const DeploySchema = type({
  id: 'string',
  'buildId?': type('string').describe(
    'The ID of the build this deploy shipped. Only present for deploys of a build from a Build Source.',
  ),
  'commit?': type({
    'id?': 'string',
    'message?': 'string',
    'createdAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }),
  'image?': type({
    'ref?': type('string').describe('Image reference used when creating the deploy'),
    'sha?': type('string').describe(
      'SHA that the image reference was resolved to when creating the deploy',
    ),
    'registryCredential?': type('string').describe(
      'Name of credential used to pull the image, if provided',
    ),
  }).describe(
    'Image information used when creating the deploy. Not present for Git-backed deploys',
  ),
  'status?': DeployStatusSchema,
  'trigger?':
    "'api' | 'blueprint_sync' | 'deploy_hook' | 'deployed_by_render' | 'manual' | 'other' | 'new_commit' | 'rollback' | 'service_resumed' | 'service_updated'",
  'startedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'finishedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type Deploy = typeof DeploySchema.infer

export const DeployWithCursorSchema = type({ 'deploy?': DeploySchema, 'cursor?': CursorSchema })

export type DeployWithCursor = typeof DeployWithCursorSchema.infer

export const DeployListSchema = type(DeployWithCursorSchema).array()

export type DeployList = typeof DeployListSchema.infer

export const WorkflowVersionWithCursorSchema = type({
  workflowVersion:
    Paths1workflowversions1WorkflowVersionIdGetResponses200ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type WorkflowVersionWithCursor = typeof WorkflowVersionWithCursorSchema.infer

export const WorkflowWithCursorSchema = type({
  workflow: Paths1workflowsPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type WorkflowWithCursor = typeof WorkflowWithCursorSchema.infer

export const TaskWithCursorSchema = type({
  task: Paths1tasks1TaskIdGetResponses200ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type TaskWithCursor = typeof TaskWithCursorSchema.infer

export const ServiceAndDeploySchema = type({ 'service?': ServiceSchema, 'deployId?': 'string' })

export type ServiceAndDeploy = typeof ServiceAndDeploySchema.infer

export const DedicatedIPStatusSchema = type(
  "'UNKNOWN' | 'CREATING' | 'PENDING' | 'RUNNING' | 'FAILED' | 'DELETING' | 'DELETED'",
).describe('Current status of a dedicated IP set.')

export type DedicatedIPStatus = typeof DedicatedIPStatusSchema.infer

export const DedicatedIPSchema = type({
  id: type('string').describe('Unique identifier for this dedicated IP set.'),
  name: type('string').describe('Descriptive name for this dedicated IP set.'),
  description: type('string').describe('Free-form description for this dedicated IP set.'),
  ownerId: type('string').describe('The ID of the workspace that owns this dedicated IP set.'),
  region: RegionSchema,
  environmentIds: type('string[]').describe(
    'Environments this dedicated IP set applies to. If empty, it applies to all services in the workspace within its region.\n',
  ),
  ips: type('string[]').describe('The IPv4 addresses assigned to this dedicated IP set.\n'),
  status: DedicatedIPStatusSchema,
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time the dedicated IP set was created.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time the dedicated IP set was last updated.'),
})

export type DedicatedIP = typeof DedicatedIPSchema.infer

export const DedicatedIPPOSTSchema = type({
  name: type('string').describe('Name for the dedicated IP set.'),
  'description?': type('string').describe('Free-form description for the dedicated IP set.'),
  ownerId: type('string').describe('The ID of the workspace that will own this dedicated IP set.'),
  region: RegionSchema,
  'environmentIds?': type('string[]').describe(
    'Environments to scope the dedicated IP set to. If omitted or empty, it applies to all services in the workspace within its region.\n',
  ),
}).describe('Input for creating a dedicated IP set.')

export type DedicatedIPPOST = typeof DedicatedIPPOSTSchema.infer

export const DedicatedIPPATCHSchema = type({
  'name?': 'string',
  'description?': 'string',
  'environmentIds?': 'string[]',
}).describe(
  'Input for updating a dedicated IP set. All fields are optional. Omitted fields are left unchanged. Provide `environmentIds: []` to switch from environment-scoped to workspace-scoped.\n',
)

export type DedicatedIPPATCH = typeof DedicatedIPPATCHSchema.infer

export const ImageSchema = type({
  ownerId: type('string').describe(
    'The ID of the owner for this image. This should match the owner of the service as well as the owner of any specified registry credential.',
  ),
  'registryCredentialId?': type('string').describe(
    'Optional reference to the registry credential passed to the image repository to retrieve this image.',
  ),
  imagePath: type('string').describe(
    'Path to the image used for this server (e.g docker.io/library/nginx:latest).',
  ),
})

export type Image = typeof ImageSchema.infer

export const DockerDetailsPATCHSchema = type({
  'dockerCommand?': 'string',
  'dockerContext?': 'string',
  'dockerfilePath?': 'string',
  'registryCredentialId?': type('string').describe(
    'Optional reference to the registry credential for this build. Omit the field to leave the stored credential unchanged; send an empty string to clear it.',
  ),
})

export type DockerDetailsPATCH = typeof DockerDetailsPATCHSchema.infer

export const NativeEnvironmentDetailsPATCHSchema = type({
  'buildCommand?': 'string',
  'startCommand?': 'string',
})

export type NativeEnvironmentDetailsPATCH = typeof NativeEnvironmentDetailsPATCHSchema.infer

export const EnvSpecificDetailsPATCHSchema = type(DockerDetailsPATCHSchema).or(
  NativeEnvironmentDetailsPATCHSchema,
)

export type EnvSpecificDetailsPATCH = typeof EnvSpecificDetailsPATCHSchema.infer

export const DockerDetailsPOSTSchema = type({
  'dockerCommand?': 'string',
  'dockerContext?': 'string',
  'dockerfilePath?': type('string').describe('Defaults to "./Dockerfile"'),
  'registryCredentialId?': 'string',
})

export type DockerDetailsPOST = typeof DockerDetailsPOSTSchema.infer

export const NativeEnvironmentDetailsPOSTSchema = type({
  buildCommand: 'string',
  startCommand: 'string',
}).describe('Fields for native environment (runtime) services')

export type NativeEnvironmentDetailsPOST = typeof NativeEnvironmentDetailsPOSTSchema.infer

export const EnvSpecificDetailsPOSTSchema = type(DockerDetailsPOSTSchema).or(
  NativeEnvironmentDetailsPOSTSchema,
)

export type EnvSpecificDetailsPOST = typeof EnvSpecificDetailsPOSTSchema.infer

export const ServiceDiskSchema = type({
  name: 'string',
  mountPath: 'string',
  'sizeGB?': type('number.integer >= 1').describe('Defaults to 1'),
})

export type ServiceDisk = typeof ServiceDiskSchema.infer

export const DiskWithCursorSchema = type({
  disk: Paths1disksPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type DiskWithCursor = typeof DiskWithCursorSchema.infer

export const InstanceIdSchema = type('string').describe(
  "When a service with a disk is scaled, the instanceId is used to identify the instance that the disk is attached to. Each instance's disks get their own snapshots, and can be restored separately.",
)

export type InstanceId = typeof InstanceIdSchema.infer

export const DiskSnapshotSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'snapshotKey?': 'string',
  'instanceId?': InstanceIdSchema,
})

export type DiskSnapshot = typeof DiskSnapshotSchema.infer

export const SnapshotRestorePOSTSchema = type({
  snapshotKey: 'string',
  'instanceId?': InstanceIdSchema,
})

export type SnapshotRestorePOST = typeof SnapshotRestorePOSTSchema.infer

export const ServiceWithCursorSchema = type({ service: ServiceSchema, cursor: CursorSchema })

export type ServiceWithCursor = typeof ServiceWithCursorSchema.infer

export const ServiceListSchema = type(ServiceWithCursorSchema).array()

export type ServiceList = typeof ServiceListSchema.infer

export const HeaderInputSchema = type({
  path: type('string').describe(
    'The request path to add the header to. Wildcards will cause headers to be applied to all matching paths.',
  ),
  name: type('string').describe('Header name'),
  value: type('string').describe('Header value'),
})

export type HeaderInput = typeof HeaderInputSchema.infer

export const RouteTypeSchema = type("'redirect' | 'rewrite'")

export type RouteType = typeof RouteTypeSchema.infer

export const RoutePostSchema = type({
  type: RouteTypeSchema,
  source: 'string',
  destination: 'string',
  'priority?': type('number.integer').describe(
    'Redirect and Rewrite Rules are applied in priority order starting at 0. Defaults to last in the priority list.',
  ),
})

export type RoutePost = typeof RoutePostSchema.infer

export const StaticSiteDetailsPOSTSchema = type({
  'buildCommand?': 'string',
  'headers?': type(HeaderInputSchema).array(),
  'publishPath?': type('string').describe('Defaults to "public"'),
  'pullRequestPreviewsEnabled?': PullRequestPreviewsEnabledSchema,
  'previews?': PreviewsSchema,
  'routes?': type(RoutePostSchema).array(),
  'renderSubdomainPolicy?': RenderSubdomainPolicySchema,
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
})

export type StaticSiteDetailsPOST = typeof StaticSiteDetailsPOSTSchema.infer

export const WebServiceDetailsPOSTSchema = type({
  'buildSourceId?': Paths1buildSources1BuildSourceIdParameters0Schema.describe(
    'The ID of the Build Source to build and deploy from. Provides all source and build configuration: omit `repo`, `branch`, `image`, `buildFilter`, `runtime`, and build-related `envSpecificDetails` fields when set. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
  ),
  'autoscaling?': Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
  'disk?': ServiceDiskSchema,
  'env?': ServiceEnvSchema,
  'runtime?': ServiceRuntimeSchema.describe(
    'Required unless `buildSourceId` is set, since the build source provides its own runtime.',
  ),
  'envSpecificDetails?': EnvSpecificDetailsPOSTSchema,
  'healthCheckPath?': 'string',
  'maintenanceMode?': MaintenanceModeSchema,
  'numInstances?': type('number.integer >= 1').describe('Defaults to 1'),
  'plan?': PlanSchema.describe(
    'The compute plan to use. If omitted, defaults to `0.5c-512mb` when creating a new service.',
  ),
  'preDeployCommand?': 'string',
  'pullRequestPreviewsEnabled?': PullRequestPreviewsEnabledSchema,
  'previews?': PreviewsSchema,
  'region?': RegionSchema,
  'maxShutdownDelaySeconds?': MaxShutdownDelaySecondsSchema,
  'renderSubdomainPolicy?': RenderSubdomainPolicySchema,
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
})

export type WebServiceDetailsPOST = typeof WebServiceDetailsPOSTSchema.infer

export const PaidPlanSchema = type
  .enumerated(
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
  )
  .describe('Defaults to `0.5c-512mb` when creating a new service.')

export type PaidPlan = typeof PaidPlanSchema.infer

export const PrivateServiceDetailsPOSTSchema = type({
  'buildSourceId?': Paths1buildSources1BuildSourceIdParameters0Schema.describe(
    'The ID of the Build Source to build and deploy from. Provides all source and build configuration: omit `repo`, `branch`, `image`, `buildFilter`, `runtime`, and build-related `envSpecificDetails` fields when set. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
  ),
  'autoscaling?': Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
  'disk?': ServiceDiskSchema,
  'env?': ServiceEnvSchema,
  'runtime?': ServiceRuntimeSchema.describe(
    'Required unless `buildSourceId` is set, since the build source provides its own runtime.',
  ),
  'envSpecificDetails?': EnvSpecificDetailsPOSTSchema,
  'numInstances?': type('number.integer >= 1').describe('Defaults to 1'),
  'plan?': PaidPlanSchema,
  'preDeployCommand?': 'string',
  'pullRequestPreviewsEnabled?': PullRequestPreviewsEnabledSchema,
  'previews?': PreviewsSchema,
  'region?': RegionSchema,
  'maxShutdownDelaySeconds?': MaxShutdownDelaySecondsSchema,
})

export type PrivateServiceDetailsPOST = typeof PrivateServiceDetailsPOSTSchema.infer

export const BackgroundWorkerDetailsPOSTSchema = type({
  'buildSourceId?': Paths1buildSources1BuildSourceIdParameters0Schema.describe(
    'The ID of the Build Source to build and deploy from. Provides all source and build configuration: omit `repo`, `branch`, `image`, `buildFilter`, `runtime`, and build-related `envSpecificDetails` fields when set. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
  ),
  'autoscaling?': Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
  'disk?': ServiceDiskSchema,
  'env?': ServiceEnvSchema,
  'runtime?': ServiceRuntimeSchema.describe(
    'Required unless `buildSourceId` is set, since the build source provides its own runtime.',
  ),
  'envSpecificDetails?': EnvSpecificDetailsPOSTSchema,
  'numInstances?': type('number.integer >= 1').describe('Defaults to 1'),
  'plan?': PaidPlanSchema,
  'preDeployCommand?': 'string',
  'pullRequestPreviewsEnabled?': PullRequestPreviewsEnabledSchema,
  'previews?': PreviewsSchema,
  'region?': RegionSchema,
  'maxShutdownDelaySeconds?': MaxShutdownDelaySecondsSchema,
})

export type BackgroundWorkerDetailsPOST = typeof BackgroundWorkerDetailsPOSTSchema.infer

export const CronJobDetailsPOSTSchema = type({
  'buildSourceId?': Paths1buildSources1BuildSourceIdParameters0Schema.describe(
    'The ID of the Build Source to build and deploy from. Provides all source and build configuration: omit `repo`, `branch`, `image`, `buildFilter`, `runtime`, and build-related `envSpecificDetails` fields when set. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
  ),
  'env?': ServiceEnvSchema,
  'runtime?': ServiceRuntimeSchema.describe(
    'Required unless `buildSourceId` is set, since the build source provides its own runtime.',
  ),
  'envSpecificDetails?': EnvSpecificDetailsSchema,
  'plan?': PaidPlanSchema,
  'region?': RegionSchema,
  schedule: 'string',
})

export type CronJobDetailsPOST = typeof CronJobDetailsPOSTSchema.infer

export const ServicePOSTSchema = type({
  type: ServiceTypeSchema,
  name: type('string').describe("The service's name. Must be unique within the workspace."),
  ownerId: type('string').describe(
    "The ID of the workspace the service belongs to. Obtain your workspace's ID from its Settings page in the Render Dashboard.",
  ),
  'repo?': type('string').describe(
    "The service's repository URL. Do not specify a branch in this string (use the `branch` parameter instead).",
  ),
  'autoDeploy?': AutoDeploySchema,
  'autoDeployTrigger?': type("'commit' | 'off' | 'checksPass'").describe(
    "Controls autodeploy behavior.\n\n- `commit`: Deploy each time a commit is pushed to the service's linked branch.\n- `checksPass`: Deploy each time a commit is pushed to the linked branch, but only after the commit's CI checks pass.\n- `off`: Disable autodeploys.\n",
  ),
  'branch?': type('string').describe(
    "The repo branch to pull, build, and deploy. If omitted, uses the repository's default branch.",
  ),
  'image?': ImageSchema,
  'buildFilter?': BuildFilterSchema,
  'rootDir?': 'string',
  'envVars?': Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
  'secretFiles?': type(
    Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
  ).array(),
  'environmentId?': type('string').describe(
    "The ID of the environment the service belongs to, if any. Obtain an environment's ID from its Settings page in the Render Dashboard.",
  ),
  'serviceDetails?': type(
    type(
      type(type(StaticSiteDetailsPOSTSchema).or(WebServiceDetailsPOSTSchema)).or(
        PrivateServiceDetailsPOSTSchema,
      ),
    ).or(BackgroundWorkerDetailsPOSTSchema),
  ).or(CronJobDetailsPOSTSchema),
})

export type ServicePOST = typeof ServicePOSTSchema.infer

export const StaticSiteDetailsPATCHSchema = type({
  'buildCommand?': 'string',
  'publishPath?': 'string',
  'pullRequestPreviewsEnabled?': PullRequestPreviewsEnabledSchema,
  'previews?': PreviewsSchema,
  'renderSubdomainPolicy?': RenderSubdomainPolicySchema,
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
})

export type StaticSiteDetailsPATCH = typeof StaticSiteDetailsPATCHSchema.infer

export const WebServiceDetailsPATCHSchema = type({
  'envSpecificDetails?': EnvSpecificDetailsPATCHSchema,
  'healthCheckPath?': 'string',
  'maintenanceMode?': MaintenanceModeSchema,
  'plan?': PlanSchema,
  'preDeployCommand?': 'string',
  'pullRequestPreviewsEnabled?': PullRequestPreviewsEnabledSchema,
  'previews?': PreviewsSchema,
  'runtime?': ServiceRuntimeSchema,
  'maxShutdownDelaySeconds?': MaxShutdownDelaySecondsSchema,
  'renderSubdomainPolicy?': RenderSubdomainPolicySchema,
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
  'cache?': CacheSchema,
})

export type WebServiceDetailsPATCH = typeof WebServiceDetailsPATCHSchema.infer

export const PrivateServiceDetailsPATCHSchema = type({
  'envSpecificDetails?': EnvSpecificDetailsPATCHSchema,
  'plan?': PaidPlanSchema,
  'preDeployCommand?': 'string',
  'pullRequestPreviewsEnabled?': PullRequestPreviewsEnabledSchema,
  'previews?': PreviewsSchema,
  'runtime?': ServiceRuntimeSchema,
  'maxShutdownDelaySeconds?': MaxShutdownDelaySecondsSchema,
})

export type PrivateServiceDetailsPATCH = typeof PrivateServiceDetailsPATCHSchema.infer

export const BackgroundWorkerDetailsPATCHSchema = type({
  'envSpecificDetails?': EnvSpecificDetailsPATCHSchema,
  'plan?': PaidPlanSchema,
  'preDeployCommand?': 'string',
  'pullRequestPreviewsEnabled?': PullRequestPreviewsEnabledSchema,
  'previews?': PreviewsSchema,
  'runtime?': ServiceRuntimeSchema,
  'maxShutdownDelaySeconds?': MaxShutdownDelaySecondsSchema,
})

export type BackgroundWorkerDetailsPATCH = typeof BackgroundWorkerDetailsPATCHSchema.infer

export const CronJobDetailsPATCHSchema = type({
  'envSpecificDetails?': EnvSpecificDetailsPATCHSchema,
  'plan?': PaidPlanSchema,
  'schedule?': 'string',
  'runtime?': ServiceRuntimeSchema,
})

export type CronJobDetailsPATCH = typeof CronJobDetailsPATCHSchema.infer

export const ServicePATCHSchema = type({
  'buildSourceId?': Paths1buildSources1BuildSourceIdParameters0Schema.describe(
    'The ID of the Build Source to link this service to. Cannot be combined with build-configuration changes or other `serviceDetails` fields, except `startCommand`. Linking to a Build Source with a native runtime requires a start command, either in this request or already set on the service. Linking to a Build Source with a Docker or image runtime rejects a start command. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
  ),
  'autoDeploy?': AutoDeploySchema,
  'autoDeployTrigger?': 'unknown',
  'repo?': 'string',
  'branch?': 'string',
  'image?': ImageSchema,
  'name?': 'string',
  'buildFilter?': BuildFilterSchema,
  'rootDir?': 'string',
  'serviceDetails?': type(
    type(
      type(type(StaticSiteDetailsPATCHSchema).or(WebServiceDetailsPATCHSchema)).or(
        PrivateServiceDetailsPATCHSchema,
      ),
    ).or(BackgroundWorkerDetailsPATCHSchema),
  ).or(CronJobDetailsPATCHSchema),
})

export type ServicePATCH = typeof ServicePATCHSchema.infer

export const EnvVarValueSchema = type({ value: 'string' })

export type EnvVarValue = typeof EnvVarValueSchema.infer

export const EnvVarGenerateValueSchema = type({ generateValue: 'boolean' })

export type EnvVarGenerateValue = typeof EnvVarGenerateValueSchema.infer

export const AddUpdateEnvVarInputSchema = type(EnvVarValueSchema).or(EnvVarGenerateValueSchema)

export type AddUpdateEnvVarInput = typeof AddUpdateEnvVarInputSchema.infer

export const PreviewInputSchema = type({
  imagePath: type('string').describe(
    "Must be either a full URL or the relative path to an image. If a relative path, Render uses the base service's image URL as its root. For example, if the base service's image URL is `docker.io/library/nginx:latest`, then valid values are: `docker.io/library/nginx:<any tag or SHA>`, `library/nginx:<any tag or SHA>`, or `nginx:<any tag or SHA>`. Note that the path must match (only the tag or SHA can vary).",
  ),
  'name?': type('string').describe(
    "A name for the service preview instance. If not specified, Render generates the name using the base service's name and the specified tag or SHA.",
  ),
  'plan?': PlanSchema,
})

export type PreviewInput = typeof PreviewInputSchema.infer

export const HeaderSchema = type({ id: 'string', path: 'string', name: 'string', value: 'string' })

export type Header = typeof HeaderSchema.infer

export const NotificationOverrideWithCursorSchema = type({
  override: type({
    serviceId: 'string',
    previewNotificationsEnabled:
      Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPreviewNotificationsEnabled,
    notificationsToSend:
      Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
  }),
  cursor: CursorSchema,
})

export type NotificationOverrideWithCursor = typeof NotificationOverrideWithCursorSchema.infer

export const OwnerSchema = type({
  id: 'string',
  name: 'string',
  email: 'string',
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
  'twoFactorAuthEnabled?': type('boolean').describe(
    'Whether two-factor authentication is enabled for the owner. Only present if `type` is `user`.',
  ),
  type: "'user' | 'team'",
})

export type Owner = typeof OwnerSchema.infer

export const TeamMemberRoleSchema = type(
  "'ADMIN' | 'DEVELOPER' | 'WORKSPACE_CONTRIBUTOR' | 'WORKSPACE_BILLING' | 'WORKSPACE_VIEWER'",
).describe("The member's workspace role. Values are always returned in uppercase.")

export type TeamMemberRole = typeof TeamMemberRoleSchema.infer

export const TeamMemberSchema = type({
  userId: 'string',
  name: 'string',
  email: 'string',
  status: "'active' | 'inactive'",
  role: TeamMemberRoleSchema,
  mfaEnabled: 'boolean',
})

export type TeamMember = typeof TeamMemberSchema.infer

export const TeamMembersSchema = type(TeamMemberSchema).array()

export type TeamMembers = typeof TeamMembersSchema.infer

export const OwnerWithCursorSchema = type({ 'owner?': OwnerSchema, 'cursor?': CursorSchema })

export type OwnerWithCursor = typeof OwnerWithCursorSchema.infer

export const RouteSchema = type({
  id: 'string',
  type: RouteTypeSchema,
  source: 'string',
  destination: 'string',
  priority: type('number.integer').describe(
    'Redirect and Rewrite Rules are applied in priority order starting at 0',
  ),
})

export type Route = typeof RouteSchema.infer

export const HeaderWithCursorSchema = type({ header: HeaderSchema, cursor: 'string' })

export type HeaderWithCursor = typeof HeaderWithCursorSchema.infer

export const RouteWithCursorSchema = type({ route: RouteSchema, cursor: 'string' })

export type RouteWithCursor = typeof RouteWithCursorSchema.infer

export const RoutePatchSchema = type({
  priority: type('number.integer').describe(
    'Redirect and Rewrite Rules are applied in priority order starting at 0. Moves this route to the specified priority and adjusts other route priorities accordingly.',
  ),
})

export type RoutePatch = typeof RoutePatchSchema.infer

export const RoutePutSchema = type({
  type: RouteTypeSchema,
  source: 'string',
  destination: 'string',
})

export type RoutePut = typeof RoutePutSchema.infer

export const ServiceTypeShortSchema = type("'static' | 'web' | 'pserv' | 'worker' | 'cron'")

export type ServiceTypeShort = typeof ServiceTypeShortSchema.infer

export const EnvVarSchema = type({ key: 'string', value: 'string' })

export type EnvVar = typeof EnvVarSchema.infer

export const EnvVarWithCursorSchema = type({ envVar: EnvVarSchema, cursor: CursorSchema })

export type EnvVarWithCursor = typeof EnvVarWithCursorSchema.infer

export const CustomDomainSchema = type({
  id: 'string',
  name: 'string',
  domainType: "'apex' | 'subdomain'",
  publicSuffix: 'string',
  redirectForName: 'string',
  verificationStatus: "'verified' | 'unverified'",
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'server?': type({ 'id?': 'string', 'name?': 'string' }),
})

export type CustomDomain = typeof CustomDomainSchema.infer

export const CustomDomainWithCursorSchema = type({
  customDomain: CustomDomainSchema,
  cursor: CursorSchema,
})

export type CustomDomainWithCursor = typeof CustomDomainWithCursorSchema.infer

export const ErrorSchema = type({
  'id?': 'string',
  'message?': 'string',
  'code?': type('string').describe(
    'A stable, machine-readable identifier present on specific errors that clients can handle specially. Each endpoint documents the codes it can return. The errorCode schema lists the full vocabulary of codes.',
  ),
})

export type Error = typeof ErrorSchema.infer

export const ErrorCodeSchema = type
  .enumerated(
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
  )
  .describe(
    'The machine-readable codes that can appear in the error object\'s "code" field. The field is a plain string so new codes are not breaking changes; this vocabulary exists so generated clients get typed constants. OpenAPI cannot deprecate individual enum values, so deprecation notes live in x-enum-descriptions.',
  )

export type ErrorCode = typeof ErrorCodeSchema.infer

export const KeyValuePlanSchema = type(
  "'free' | 'starter' | 'standard' | 'pro' | 'pro_plus' | 'custom' | '256mb' | '1g' | '5g' | '10g' | '20g' | '40g'",
)

export type KeyValuePlan = typeof KeyValuePlanSchema.infer

export const MaxmemoryPolicySchema = type(
  "'noeviction' | 'allkeys_lfu' | 'allkeys_lru' | 'allkeys_random' | 'volatile_lfu' | 'volatile_lru' | 'volatile_random' | 'volatile_ttl'",
).describe('The eviction policy for the Key Value instance')

export type MaxmemoryPolicy = typeof MaxmemoryPolicySchema.infer

export const PersistenceModeSchema = type("'journal_snapshot' | 'snapshot' | 'off'").describe(
  "The persistence mode for the Key Value instance. The default for paid instances is journal_snapshot (both journaling and snapshots). Only turn off persistence if you're using this Key Value instance as a cache and are okay with losing data. Free instances do not have persistence.",
)

export type PersistenceMode = typeof PersistenceModeSchema.infer

export const KeyValuePOSTInputSchema = type({
  name: type('string').describe('The name of the Key Value instance'),
  ownerId: type('string').describe('The ID of the owner of the Key Value instance'),
  plan: KeyValuePlanSchema,
  'region?': RegionSchema,
  'environmentId?': 'string',
  'maxmemoryPolicy?': MaxmemoryPolicySchema,
  'persistenceMode?': PersistenceModeSchema,
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
}).describe('Input type for creating a Key Value instance')

export type KeyValuePOSTInput = typeof KeyValuePOSTInputSchema.infer

export const KeyValuePATCHInputSchema = type({
  'name?': type('string').describe('The name of the Key Value instance'),
  'plan?': KeyValuePlanSchema,
  'maxmemoryPolicy?': MaxmemoryPolicySchema,
  'persistenceMode?': PersistenceModeSchema,
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
}).describe('Input type for updating a Key Value instance')

export type KeyValuePATCHInput = typeof KeyValuePATCHInputSchema.infer

export const DatabaseStatusSchema = type(
  "'creating' | 'available' | 'unavailable' | 'config_restart' | 'suspended' | 'maintenance_scheduled' | 'maintenance_in_progress' | 'recovery_failed' | 'recovery_in_progress' | 'unknown' | 'updating_instance'",
)

export type DatabaseStatus = typeof DatabaseStatusSchema.infer

export const KeyValueOptionsSchema = type({
  'maxmemoryPolicy?': 'string',
  'persistenceMode?': PersistenceModeSchema,
}).describe('Options for a Key Value instance')

export type KeyValueOptions = typeof KeyValueOptionsSchema.infer

export const KeyValueSchema = type({
  id: type('string').describe('The ID of the Key Value instance'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation time of the Key Value instance'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last updated time of the Key Value instance'),
  status: DatabaseStatusSchema,
  region: RegionSchema,
  plan: KeyValuePlanSchema,
  name: type('string').describe('The name of the Key Value instance'),
  owner: OwnerSchema,
  options: KeyValueOptionsSchema,
  ipAllowList: type(CidrBlockAndDescriptionSchema)
    .array()
    .describe('The IP allow list for the Key Value instance'),
  'environmentId?': type('string').describe(
    'The ID of the environment the Key Value instance is associated with',
  ),
  version: type('string').describe('The version of Key Value'),
  dashboardUrl: type('string').describe(
    'The URL to view the Key Value instance in the Render Dashboard',
  ),
}).describe('A Key Value instance')

export type KeyValue = typeof KeyValueSchema.infer

export const KeyValueWithCursorSchema = type({ keyValue: KeyValueSchema, cursor: CursorSchema })

export type KeyValueWithCursor = typeof KeyValueWithCursorSchema.infer

export const KeyValueDetailSchema = type({
  id: type('string').describe('The ID of the Key Value instance'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation time of the Key Value instance'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last updated time of the Key Value instance'),
  status: DatabaseStatusSchema,
  region: RegionSchema,
  plan: KeyValuePlanSchema,
  name: type('string').describe('The name of the Key Value instance'),
  owner: OwnerSchema,
  options: KeyValueOptionsSchema,
  ipAllowList: type(CidrBlockAndDescriptionSchema)
    .array()
    .describe('The IP allow list for the Key Value instance'),
  'environmentId?': type('string').describe(
    'The ID of the environment the Key Value instance is associated with',
  ),
  version: type('string').describe('The version of Key Value'),
  'maintenance?': 'unknown',
}).describe('A Key Value instance')

export type KeyValueDetail = typeof KeyValueDetailSchema.infer

export const KeyValueConnectionInfoSchema = type({
  internalConnectionString: type('string').describe(
    'The connection string to use from within Render',
  ),
  externalConnectionString: type('string').describe(
    'The connection string to use from outside Render',
  ),
  cliCommand: type('string').describe(
    'The CLI (redis-cli or valkey-cli) command to connect to the Key Value instance',
  ),
}).describe('A Key Value instance')

export type KeyValueConnectionInfo = typeof KeyValueConnectionInfoSchema.infer

export const RedisPlanSchema = type(
  "'free' | 'starter' | 'standard' | 'pro' | 'pro_plus' | 'custom' | '256mb' | '1g' | '5g' | '10g' | '20g' | '40g'",
)

export type RedisPlan = typeof RedisPlanSchema.infer

export const RedisPOSTInputSchema = type({
  name: type('string').describe('The name of the Redis instance'),
  ownerId: type('string').describe('The ID of the owner of the Redis instance'),
  plan: RedisPlanSchema,
  'region?': RegionSchema,
  'environmentId?': 'string',
  'maxmemoryPolicy?': MaxmemoryPolicySchema,
  'persistenceMode?': PersistenceModeSchema,
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
}).describe('Input type for creating a Redis instance')

export type RedisPOSTInput = typeof RedisPOSTInputSchema.infer

export const RedisPATCHInputSchema = type({
  'name?': type('string').describe('The name of the Redis instance'),
  'plan?': RedisPlanSchema,
  'maxmemoryPolicy?': MaxmemoryPolicySchema,
  'persistenceMode?': PersistenceModeSchema,
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
}).describe('Input type for updating a Redis instance')

export type RedisPATCHInput = typeof RedisPATCHInputSchema.infer

export const RedisOptionsSchema = type({
  'maxmemoryPolicy?': 'string',
  'persistenceMode?': PersistenceModeSchema,
}).describe('Options for a Redis instance')

export type RedisOptions = typeof RedisOptionsSchema.infer

export const RedisSchema = type({
  id: type('string').describe('The ID of the Redis instance'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation time of the Redis instance'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last updated time of the Redis instance'),
  status: DatabaseStatusSchema,
  region: RegionSchema,
  plan: RedisPlanSchema,
  name: type('string').describe('The name of the Redis instance'),
  owner: OwnerSchema,
  options: RedisOptionsSchema,
  ipAllowList: type(CidrBlockAndDescriptionSchema)
    .array()
    .describe('The IP allow list for the Redis instance'),
  'environmentId?': type('string').describe(
    'The ID of the environment the Redis instance is associated with',
  ),
  version: type('string').describe('The version of Redis'),
  dashboardUrl: type('string').describe(
    'The URL to view the Redis instance in the Render Dashboard',
  ),
}).describe('A Redis instance')

export type Redis = typeof RedisSchema.infer

export const RedisWithCursorSchema = type({ redis: RedisSchema, cursor: CursorSchema })

export type RedisWithCursor = typeof RedisWithCursorSchema.infer

export const RedisDetailSchema = type({
  id: type('string').describe('The ID of the Redis instance'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation time of the Redis instance'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last updated time of the Redis instance'),
  status: DatabaseStatusSchema,
  region: RegionSchema,
  plan: RedisPlanSchema,
  name: type('string').describe('The name of the Redis instance'),
  owner: OwnerSchema,
  options: RedisOptionsSchema,
  ipAllowList: type(CidrBlockAndDescriptionSchema)
    .array()
    .describe('The IP allow list for the Redis instance'),
  'environmentId?': type('string').describe(
    'The ID of the environment the Redis instance is associated with',
  ),
  version: type('string').describe('The version of Redis'),
  'maintenance?': type({
    id: Paths1maintenance1MaintenanceRunIDGetParameters0Schema,
    type: 'string',
    scheduledAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'pendingMaintenanceBy?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'If present, the maintenance run cannot be scheduled for later than this date-time.',
    ),
    state: Paths1maintenanceGetParameters2SchemaItems,
  }),
}).describe('A Redis instance')

export type RedisDetail = typeof RedisDetailSchema.infer

export const RedisConnectionInfoSchema = type({
  internalConnectionString: type('string').describe(
    'The connection string to use from within Render',
  ),
  externalConnectionString: type('string').describe(
    'The connection string to use from outside Render',
  ),
  redisCLICommand: type('string').describe(
    'The Redis CLI command to connect to the Redis instance',
  ),
}).describe('A Redis instance')

export type RedisConnectionInfo = typeof RedisConnectionInfoSchema.infer

export const DeployModeSchema = type("'deploy_only' | 'build_and_deploy'").describe(
  'Controls deployment behavior when triggering a deploy.\n\n- `deploy_only`: Deploy the last successful build without rebuilding (minimizes downtime)\n- `build_and_deploy`: Build new code and deploy it (default behavior when not specified)\n\n**Note:** `deployMode` cannot be combined with `buildId`. `deploy_only` cannot be combined with\n`commitId`, `imageUrl`, or `clearCache`, as those are build related fields.\n',
)

export type DeployMode = typeof DeployModeSchema.infer

export const ProjectSchema = type({
  id: type('string').describe('The ID of the project'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: type('string').describe('The name of the project'),
  owner: OwnerSchema,
  environmentIds: type(type('string').describe('The ID of the environment'))
    .array()
    .describe('The environments associated with the project'),
}).describe('A project is a collection of environments')

export type Project = typeof ProjectSchema.infer

export const ProjectWithCursorSchema = type({ project: ProjectSchema, cursor: CursorSchema })

export type ProjectWithCursor = typeof ProjectWithCursorSchema.infer

export const ProtectedStatusSchema = type("'unprotected' | 'protected'").describe(
  'Indicates whether an environment is `unprotected` or `protected`. Only admin users can perform destructive actions in `protected` environments.',
)

export type ProtectedStatus = typeof ProtectedStatusSchema.infer

export const NetworkIsolationEnabledSchema = type('boolean').describe(
  'Indicates whether network connections across environments are allowed.',
)

export type NetworkIsolationEnabled = typeof NetworkIsolationEnabledSchema.infer

export const ProjectPOSTEnvironmentInputSchema = type({
  name: 'string',
  'protectedStatus?': ProtectedStatusSchema,
  'networkIsolationEnabled?': NetworkIsolationEnabledSchema,
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
})

export type ProjectPOSTEnvironmentInput = typeof ProjectPOSTEnvironmentInputSchema.infer

export const ProjectPOSTInputSchema = type({
  name: type('string').describe('The name of the project'),
  ownerId: type('string').describe('The ID of the owner that the project belongs to'),
  environments: type(ProjectPOSTEnvironmentInputSchema)
    .array()
    .describe('The environments to create when creating the project'),
})

export type ProjectPOSTInput = typeof ProjectPOSTInputSchema.infer

export const ProjectPATCHInputSchema = type({ 'name?': 'string' }).describe(
  'Input type for updating a project',
)

export type ProjectPATCHInput = typeof ProjectPATCHInputSchema.infer

export const EnvironmentPOSTInputSchema = type({
  name: 'string',
  projectId: 'string',
  'protectedStatus?': ProtectedStatusSchema,
  'networkIsolationEnabled?': NetworkIsolationEnabledSchema,
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
})

export type EnvironmentPOSTInput = typeof EnvironmentPOSTInputSchema.infer

export const EnvironmentResourcesPOSTInputSchema = type({
  resourceIds: type(
    type('string').describe(
      'The ID of an env group, a service, a Postgres database, or a Redis instance',
    ),
  ).array(),
})

export type EnvironmentResourcesPOSTInput = typeof EnvironmentResourcesPOSTInputSchema.infer

export const EnvironmentPATCHInputSchema = type({
  'name?': 'string',
  'networkIsolationEnabled?': NetworkIsolationEnabledSchema,
  'protectedStatus?': ProtectedStatusSchema,
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
})

export type EnvironmentPATCHInput = typeof EnvironmentPATCHInputSchema.infer

export const EnvironmentSchema = type({
  id: 'string',
  name: 'string',
  projectId: 'string',
  databasesIds: 'string[]',
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
  redisIds: 'string[]',
  serviceIds: 'string[]',
  envGroupIds: 'string[]',
  protectedStatus: ProtectedStatusSchema,
  networkIsolationEnabled: NetworkIsolationEnabledSchema,
})

export type Environment = typeof EnvironmentSchema.infer

export const EnvironmentWithCursorSchema = type({
  environment: EnvironmentSchema,
  cursor: CursorSchema,
}).describe('An environment with a cursor')

export type EnvironmentWithCursor = typeof EnvironmentWithCursorSchema.infer

export const EnvGroupPOSTInputSchema = type({
  name: 'string',
  ownerId: 'string',
  envVars: Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
  'secretFiles?': type(
    Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
  ).array(),
  'serviceIds?': type(
    type('string').describe('List of serviceIds to link the envGroup to'),
  ).array(),
  'environmentId?': 'string',
})

export type EnvGroupPOSTInput = typeof EnvGroupPOSTInputSchema.infer

export const EnvGroupPATCHInputSchema = type({ name: 'string' })

export type EnvGroupPATCHInput = typeof EnvGroupPATCHInputSchema.infer

export const EnvGroupLinkSchema = type({
  id: 'string',
  name: 'string',
  type: ServiceTypeShortSchema,
})

export type EnvGroupLink = typeof EnvGroupLinkSchema.infer

export const EnvGroupMetaSchema = type({
  id: 'string',
  name: 'string',
  ownerId: 'string',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  serviceLinks: type(EnvGroupLinkSchema)
    .array()
    .describe('List of serviceIds linked to the envGroup'),
  'environmentId?': 'string',
})

export type EnvGroupMeta = typeof EnvGroupMetaSchema.infer

export const SecretFileSchema = type({ name: 'string', content: 'string' })

export type SecretFile = typeof SecretFileSchema.infer

export const EnvGroupSchema = type(EnvGroupMetaSchema).and(
  type({
    'envVars?': type(EnvVarSchema)
      .array()
      .describe(
        "Omitted if the caller doesn't have the permission to read the environment group's secret values.",
      ),
    'secretFiles?': type(SecretFileSchema)
      .array()
      .describe(
        "Omitted if the caller doesn't have the permission to read the environment group's secret values.",
      ),
  }),
)

export type EnvGroup = typeof EnvGroupSchema.infer

export const SecretFileWithCursorSchema = type({
  secretFile: SecretFileSchema,
  cursor: CursorSchema,
})

export type SecretFileWithCursor = typeof SecretFileWithCursorSchema.infer

export const ReadReplicaInputSchema = type({
  name: type('string').describe('The display name of the replica instance.'),
})

export type ReadReplicaInput = typeof ReadReplicaInputSchema.infer

export const ReadReplicasInputSchema = type(ReadReplicaInputSchema).array()

export type ReadReplicasInput = typeof ReadReplicasInputSchema.infer

export const PostgresVersionSchema = type(
  "'11' | '12' | '13' | '14' | '15' | '16' | '17' | '18'",
).describe('The PostgreSQL version')

export type PostgresVersion = typeof PostgresVersionSchema.infer

export const PostgresPOSTInputSchema = type({
  'databaseName?': 'string',
  'databaseUser?': 'string',
  'datadogAPIKey?': type('string').describe(
    'The Datadog API key for the Datadog agent to monitor the new database.',
  ),
  'datadogSite?': type('string').describe(
    "Datadog region to use for monitoring the new database. Defaults to 'US1'.",
  ),
  name: type('string').describe(
    'The name of the database as it will appear in the Render Dashboard',
  ),
  'enableHighAvailability?': 'boolean',
  'environmentId?': 'string',
  ownerId: type('string').describe('The ID of the workspace to create the database for'),
  plan: type.enumerated(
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
  ),
  'diskSizeGB?': type('number.integer').describe(
    'The number of gigabytes of disk space to allocate for the database',
  ),
  'enableDiskAutoscaling?': 'boolean',
  'connectionPool?': type('string').describe(
    "What connection pool to use (if any) out of 'pgbouncer' and 'none'",
  ),
  'region?': RegionSchema,
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
  'readReplicas?': ReadReplicasInputSchema,
  version: PostgresVersionSchema,
}).describe('Input for creating a database')

export type PostgresPOSTInput = typeof PostgresPOSTInputSchema.infer

export const PostgresPATCHInputSchema = type({
  'name?': 'string',
  'plan?': 'unknown',
  'diskSizeGB?': type('number.integer').describe(
    'The number of gigabytes of disk space to allocate for the database',
  ),
  'enableDiskAutoscaling?': 'boolean',
  'connectionPool?': type('string').describe(
    "What connection pool to use (if any) out of 'pgbouncer' and 'none'",
  ),
  'enableHighAvailability?': 'boolean',
  'datadogAPIKey?': type('string').describe(
    'The Datadog API key for the Datadog agent to monitor the database. Pass empty string to remove. Restarts Postgres on change.',
  ),
  'datadogSite?': type('string').describe(
    "Datadog region to use for monitoring the new database. Defaults to 'US1'.",
  ),
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
  'readReplicas?': ReadReplicasInputSchema,
})

export type PostgresPATCHInput = typeof PostgresPATCHInputSchema.infer

export const ReadReplicaSchema = type({
  id: type('string').describe('The replica instance identifier.'),
  name: type('string').describe('The display name of the replica instance.'),
})

export type ReadReplica = typeof ReadReplicaSchema.infer

export const ReadReplicasSchema = type(ReadReplicaSchema).array()

export type ReadReplicas = typeof ReadReplicasSchema.infer

export const PostgresConnectionInfoSchema = type({
  password: 'string',
  internalConnectionString: 'string',
  externalConnectionString: 'string',
  'internalConnectionPoolString?': 'string',
  'externalConnectionPoolString?': 'string',
  psqlCommand: 'string',
})

export type PostgresConnectionInfo = typeof PostgresConnectionInfoSchema.infer

export const DatabaseRoleSchema = type("'primary' | 'replica'")

export type DatabaseRole = typeof DatabaseRoleSchema.infer

export const PostgresSchema = type({
  id: 'string',
  ipAllowList: type(CidrBlockAndDescriptionSchema).array(),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time at which the database will be expire. Applies to free tier databases only.'),
  databaseName: 'string',
  databaseUser: 'string',
  'environmentId?': 'string',
  highAvailabilityEnabled: 'boolean',
  name: 'string',
  owner: OwnerSchema,
  plan: 'unknown',
  'diskSizeGB?': 'number.integer',
  'primaryPostgresID?': 'string',
  region: RegionSchema,
  readReplicas: ReadReplicasSchema,
  role: DatabaseRoleSchema,
  status: DatabaseStatusSchema,
  version: PostgresVersionSchema,
  suspended: "'suspended' | 'not_suspended'",
  suspenders: type(SuspenderTypeSchema).array(),
  dashboardUrl: type('string').describe(
    'The URL to view the Postgres instance in the Render Dashboard',
  ),
  diskAutoscalingEnabled: 'boolean',
  connectionPool: type('string').describe(
    "What connection pool to use (if any) out of 'pgbouncer' and 'none'",
  ),
})

export type Postgres = typeof PostgresSchema.infer

export const PostgresWithCursorSchema = type({ postgres: PostgresSchema, cursor: CursorSchema })

export type PostgresWithCursor = typeof PostgresWithCursorSchema.infer

export const PostgresDetailSchema = type({
  id: 'string',
  ipAllowList: type(CidrBlockAndDescriptionSchema).array(),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time at which the database will be expire. Applies to free tier databases only.'),
  dashboardUrl: type('string').describe(
    'The URL to view the Postgres instance in the Render Dashboard',
  ),
  databaseName: 'string',
  databaseUser: 'string',
  'environmentId?': 'string',
  highAvailabilityEnabled: 'boolean',
  'maintenance?': 'unknown',
  name: 'string',
  owner: OwnerSchema,
  plan: 'unknown',
  'diskSizeGB?': 'number.integer',
  'primaryPostgresID?': 'string',
  region: RegionSchema,
  readReplicas: ReadReplicasSchema,
  role: DatabaseRoleSchema,
  status: DatabaseStatusSchema,
  version: PostgresVersionSchema,
  suspended: "'suspended' | 'not_suspended'",
  suspenders: type(SuspenderTypeSchema).array(),
  diskAutoscalingEnabled: 'boolean',
  connectionPool: type('string').describe(
    "What connection pool to use (if any) out of 'pgbouncer' and 'none'",
  ),
})

export type PostgresDetail = typeof PostgresDetailSchema.infer

export const CronJobRunSchema = type({
  id: type('string').describe('The ID of the run'),
  status: "'pending' | 'successful' | 'unsuccessful' | 'canceled'",
  'startedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'finishedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'triggeredBy?': type('string').describe('user who triggered the cron job run'),
  'canceledBy?': type('string').describe('user who canceled the cron job run'),
}).describe('A run of a cron job')

export type CronJobRun = typeof CronJobRunSchema.infer

export const SandboxWithCursorSchema = type({
  sandbox: Paths1sandboxesPostResponses201ContentApplication1jsonSchemaAllOf0,
  cursor: CursorSchema,
}).describe('A sandbox with a cursor for fetching the next page of results.')

export type SandboxWithCursor = typeof SandboxWithCursorSchema.infer

export const ExecutionWithCursorSchema = type({
  execution: Paths1sandboxes1SandboxId1execs1ExecIdGetResponses200ContentApplication1jsonSchema,
  cursor: CursorSchema,
}).describe('A sandbox execution with a cursor for fetching the next page of results.')

export type ExecutionWithCursor = typeof ExecutionWithCursorSchema.infer

export const SandboxSnapshotWithCursorSchema = type({
  snapshot: Paths1sandboxes1SandboxId1snapshotsPostResponses202ContentApplication1jsonSchema,
  cursor: CursorSchema,
}).describe('A sandbox snapshot with a cursor for fetching the next page of results.')

export type SandboxSnapshotWithCursor = typeof SandboxSnapshotWithCursorSchema.infer

export const SandboxBuildWithCursorSchema = type({
  build: Paths1sandboxGroups1SandboxGroupId1buildsPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
}).describe('A sandbox build with a cursor for fetching the next page of results.')

export type SandboxBuildWithCursor = typeof SandboxBuildWithCursorSchema.infer

export const SandboxGroupWithCursorSchema = type({
  sandboxGroup: Paths1sandboxGroupsPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
}).describe('A sandbox group with a cursor for fetching the next page of results.')

export type SandboxGroupWithCursor = typeof SandboxGroupWithCursorSchema.infer

export const BlueprintWithCursorSchema = type({
  blueprint: Paths1blueprints1BlueprintIdPatchResponses200ContentApplication1jsonSchema,
  cursor: CursorSchema,
}).describe('A Blueprint with a cursor')

export type BlueprintWithCursor = typeof BlueprintWithCursorSchema.infer

export const SyncWithCursorSchema = type({
  sync: type({
    id: type('string').and(/^exe-[0-9a-z]{20}$/),
    commit: type({ id: 'string' }),
    'startedAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'completedAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    state: "'created' | 'pending' | 'running' | 'error' | 'success'",
  }),
  cursor: CursorSchema,
}).describe('A Blueprint sync with a cursor')

export type SyncWithCursor = typeof SyncWithCursorSchema.infer

export const ServiceEventWithCursorSchema = type({
  event: type({
    id: Paths1events1EventIdParameters0Schema,
    timestamp: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    serviceId: 'string',
    type: EventTypeParamSchemaAnyOf0ParamsSchema,
    details:
      Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0,
  }),
  cursor: CursorSchema,
}).describe('A service event with a cursor')

export type ServiceEventWithCursor = typeof ServiceEventWithCursorSchema.infer

export const JobWithCursorSchema = type({
  job: Paths1services1ServiceId1jobsPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type JobWithCursor = typeof JobWithCursorSchema.infer

export const UserSchema = type({
  id: type('string').describe("The authenticated user's ID."),
  email: 'string',
  name: 'string',
})

export type User = typeof UserSchema.infer

export const WebhookWithCursorSchema = type({
  webhook: Paths1webhooksPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type WebhookWithCursor = typeof WebhookWithCursorSchema.infer

export const WebhookEventWithCursorSchema = type({
  webhookEvent: type({
    id: type('string').describe('the id of the webhook event'),
    eventId: type('string').describe('the id of the event that triggered the webhook'),
    eventType: Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesType,
    sentAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'statusCode?': 'number.integer',
    'responseBody?': 'string',
    'error?': type('string').describe(
      'error is populated when an error occurs without a response such as a timeout',
    ),
  }),
  cursor: CursorSchema,
})

export type WebhookEventWithCursor = typeof WebhookEventWithCursorSchema.infer

export const ServiceInstanceSchema = type({
  id: 'string',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type ServiceInstance = typeof ServiceInstanceSchema.infer

export const OutboundIpsSchema = type({
  type: type("'shared' | 'dedicated'").describe(
    '`dedicated` if a dedicated IP set applies to the resource, `shared` if its traffic originates from the shared Render IPs for its region.\n',
  ),
  'dedicatedIpId?': type('string').describe(
    'The dedicated IP set the traffic originates from. Only present when `type` is `dedicated`.',
  ),
  ips: type('string[]').describe(
    "The IP addresses the resource's outbound traffic originates from.",
  ),
})

export type OutboundIps = typeof OutboundIpsSchema.infer

export const TaskRunWithCursorSchema = type({
  taskRun: Paths1taskRunsPostResponses202ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type TaskRunWithCursor = typeof TaskRunWithCursorSchema.infer

export const FlowWithCursorSchema = type({
  flow: Paths1flows1FlowIdGetResponses200ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type FlowWithCursor = typeof FlowWithCursorSchema.infer

export const FlowRunWithCursorSchema = type({
  flowRun: Paths1flowRunsPostResponses202ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type FlowRunWithCursor = typeof FlowRunWithCursorSchema.infer

export const CursorParamParamsSchema = type('string')
export const CustomDomainIdOrNameParamParamsSchema = type('string')
export const DeployIdParamParamsSchema = type('string')
export const LimitParamParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 100')
  .describe('Defaults to 20')
export const AuditLogLimitParamParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 1000')
  .describe('Defaults to 20')
export const OwnerIdPathParamParamsSchema = type('string')
export const RegionPathParamParamsSchema = RegionSchema
export const UserIdPathParamParamsSchema = type('string').and(/^usr-[0-9a-v]{20}$/)
export const OwnerIdParamParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const WorkflowIdParamParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const WorkflowVersionIdParamParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const ResourceIdParamParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const ServiceIdParamParamsSchema = type('string')
export const CronJobIdParamParamsSchema = type('string')
export const ServiceIdsParamParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const StartTimeParamParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const EndTimeParamParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const NameParamParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const ServiceTypeParamParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(ServiceTypeSchema).array(),
  ),
)
export const EnvParamParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(ServiceRuntimeSchema).array(),
  ),
)
export const RuntimeParamParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(ServiceRuntimeSchema).array(),
  ),
)
export const RegionParamParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(RegionSchema).array(),
  ),
)
export const SuspendedParamParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type("'suspended' | 'not_suspended'").array(),
  ),
)
export const CreatedBeforeParamParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const CreatedAfterParamParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const UpdatedBeforeParamParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const UpdatedAfterParamParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const ProjectIdParamParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const EnvironmentIdParamParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const IncludePreviewsParamParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const IncludeReplicasParamParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const EnvGroupIdParamParamsSchema = type('string')
export const EnvVarKeyParamParamsSchema = type('string')
export const SecretFileNameParamParamsSchema = type('string')
export const EventTypeParamParamsSchema = type.enumerated(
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
)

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
      schema: type('number.integer'),
    },
    'RateLimit-Limit': {
      description: 'Maximum number of requests allowed in the current window.',
      schema: type('number.integer'),
    },
    'RateLimit-Remaining': {
      description:
        'Number of requests remaining in the current window. `0` when the request rate limit is exceeded; may be nonzero for capacity limits or temporary conflicts.',
      schema: type('number.integer'),
    },
    'RateLimit-Reset': {
      description: 'Seconds until the current rate limit window resets.',
      schema: type('number.integer'),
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
      schema: type('number.integer'),
    },
    'RateLimit-Limit': {
      description: 'Maximum number of requests allowed in the current window.',
      schema: type('number.integer'),
    },
    'RateLimit-Remaining': {
      description:
        'Number of requests remaining in the current window. `0` when the request rate limit is exceeded; may be nonzero for capacity limits or temporary conflicts.',
      schema: type('number.integer'),
    },
    'RateLimit-Reset': {
      description: 'Seconds until the current rate limit window resets.',
      schema: type('number.integer'),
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
      schema: type({
        hasMore: type('boolean').describe('True if there are more logs to fetch'),
        nextStartTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The start time to use in the next query to fetch the next set of logs'),
        nextEndTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The end time to use in the next query to fetch the next set of logs'),
        logs: type(Paths1logs1subscribeGetResponses101ContentApplication1jsonSchema).array(),
      }).describe('A run of a cron job'),
    },
  },
}
export const LogsValues200ResponseResponse = {
  description: 'An array of possible values for a log label',
  content: { 'application/json': { schema: type('string[]') } },
}

export const getBlueprintsHandler = defineHandler({
  query: {
    '~standard': type({
      'ownerId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: { '~standard': type(BlueprintWithCursorSchema).array()['~standard'] },
})

export const postBlueprintsValidateHandler = defineHandler({
  form: {
    '~standard': type({
      ownerId: type('string').describe(
        'The ID of the workspace to validate against. Obtain your workspace ID from its Settings page in the Render Dashboard.',
      ),
      file: type('File').describe('The render.yaml file to validate, as a binary file.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      valid: type('boolean').describe(
        'If `true`, the Blueprint validated successfully. If `false`, at least one validation error occurred.',
      ),
      'errors?': type(
        type({
          'path?': type('string').describe(
            'The path to the field with the error (e.g., `services[0].plan`)',
          ),
          error: type('string').describe('The error message'),
          'line?': type('number.integer').describe('The line number in the YAML file (1-indexed)'),
          'column?': type('number.integer').describe(
            'The column number in the YAML file (1-indexed)',
          ),
        }),
      )
        .array()
        .describe('A list of validation errors. Only present if `valid` is `false`.'),
      'plan?': type({
        'services?': type('string[]').describe(
          'The names of services that would be created as part of the Blueprint.',
        ),
        'databases?': type('string[]').describe(
          'The names of Render Postgres databases that would be created as part of the Blueprint.',
        ),
        'keyValue?': type('string[]').describe(
          'The names of Render Key Value instances that would be created as part of the Blueprint.',
        ),
        'envGroups?': type('string[]').describe(
          'The names of environment groups that would be created as part of the Blueprint.',
        ),
        'workflows?': type('string[]').describe(
          'The names of workflows that would be created as part of the Blueprint.',
        ),
        'totalActions?': type('number.integer').describe(
          'The total number of actions that would be performed by the Blueprint. In addition to created resources, this includes modifications to individual configuration fields.',
        ),
      }).describe(
        'A summary of the resources that would be created as part of the Blueprint. Only present if `valid` is `true`.',
      ),
    })['~standard'],
  },
})

export const getBlueprintsBlueprintIdHandler = defineHandler({
  param: {
    '~standard': type({ blueprintId: type('string').and(/^exs-[0-9a-z]{20}$/) })['~standard'],
  },
  response: {
    '~standard': type({
      id: Paths1blueprints1BlueprintIdParameters0Schema,
      ownerId: type('string').describe('ID of the workspace that owns this Blueprint.'),
      name: 'string',
      status: type("'created' | 'paused' | 'in_sync' | 'syncing' | 'error'").describe(
        'A Blueprint has status `created` until its first Sync is approved.',
      ),
      autoSync:
        Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesAutoSync,
      repo: 'string',
      branch: 'string',
      path: Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPath,
      'lastSync?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      resources: type(
        type({
          id: 'string',
          name: 'string',
          type: type(
            "'static_site' | 'web_service' | 'private_service' | 'background_worker' | 'cron_job' | 'redis' | 'key_value' | 'postgres' | 'environment_group' | 'build_source' | 'workflow'",
          ).describe('type of the resource (ex. web_service or postgres)'),
        }),
      ).array(),
    })['~standard'],
  },
})

export const deleteBlueprintsBlueprintIdHandler = defineHandler({
  param: {
    '~standard': type({ blueprintId: type('string').and(/^exs-[0-9a-z]{20}$/) })['~standard'],
  },
})

export const patchBlueprintsBlueprintIdHandler = defineHandler({
  param: {
    '~standard': type({ blueprintId: type('string').and(/^exs-[0-9a-z]{20}$/) })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': 'string',
      'autoSync?': type('boolean').describe(
        'Configuration value that controls whether or not this blueprint will be re-synced on each git push to the configured branch.\nEven when true, autoSync will not apply when the blueprint has the Created status, which indicates its first sync has not yet been approved.\nOther conditions, such as a locked workspace, can also prevent automatic syncing even when this is true.\n',
      ),
      'path?': type('string').describe('Path to the Blueprint file in the repository'),
      'branch?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'The Git branch to read the Blueprint file from. Requires Blueprint onboarding early access.\nThe branch must contain a Blueprint file at the configured path.\nUpdating this field does not plan a sync.\n',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: Paths1blueprints1BlueprintIdParameters0Schema,
      ownerId: type('string').describe('ID of the workspace that owns this Blueprint.'),
      name: 'string',
      status:
        Paths1blueprints1BlueprintIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
      autoSync:
        Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesAutoSync,
      repo: 'string',
      branch: 'string',
      path: Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPath,
      'lastSync?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
})

export const getBlueprintsBlueprintIdSyncsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: { '~standard': type(SyncWithCursorSchema).array()['~standard'] },
})

export const deleteOwnersOwnerIdMembersUserIdHandler = defineHandler({
  param: {
    '~standard': type({ ownerId: 'string', userId: type('string').and(/^usr-[0-9a-v]{20}$/) })[
      '~standard'
    ],
  },
})

export const patchOwnersOwnerIdMembersUserIdHandler = defineHandler({
  param: {
    '~standard': type({ ownerId: 'string', userId: type('string').and(/^usr-[0-9a-v]{20}$/) })[
      '~standard'
    ],
  },
  json: { '~standard': type({ role: TeamMemberRoleSchema })['~standard'] },
  response: { '~standard': TeamMemberSchema['~standard'] },
})

export const getOwnersHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'email?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: { '~standard': type(OwnerWithCursorSchema).array()['~standard'] },
})

export const getOwnersOwnerIdHandler = defineHandler({
  param: { '~standard': type({ ownerId: 'string' })['~standard'] },
  response: { '~standard': OwnerSchema['~standard'] },
})

export const getOwnersOwnerIdMembersHandler = defineHandler({
  param: { '~standard': type({ ownerId: 'string' })['~standard'] },
  response: { '~standard': TeamMembersSchema['~standard'] },
})

export const getOwnersOwnerIdAuditLogsHandler = defineHandler({
  param: { '~standard': type({ ownerId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: { '~standard': type(AuditLogWithCursorSchema).array()['~standard'] },
})

export const getDedicatedIpsHandler = defineHandler({
  query: { '~standard': type({ ownerId: 'string', 'environmentId?': 'string' })['~standard'] },
  response: { '~standard': type(DedicatedIPSchema).array()['~standard'] },
})

export const postDedicatedIpsHandler = defineHandler({
  json: { '~standard': DedicatedIPPOSTSchema['~standard'] },
  response: { '~standard': DedicatedIPSchema['~standard'] },
})

export const getDedicatedIpsDedicatedIpIdHandler = defineHandler({
  param: { '~standard': type({ dedicatedIpId: 'string' })['~standard'] },
  response: { '~standard': DedicatedIPSchema['~standard'] },
})

export const deleteDedicatedIpsDedicatedIpIdHandler = defineHandler({
  param: { '~standard': type({ dedicatedIpId: 'string' })['~standard'] },
})

export const patchDedicatedIpsDedicatedIpIdHandler = defineHandler({
  param: { '~standard': type({ dedicatedIpId: 'string' })['~standard'] },
  json: { '~standard': DedicatedIPPATCHSchema['~standard'] },
  response: { '~standard': DedicatedIPSchema['~standard'] },
})

export const getDisksHandler = defineHandler({
  query: {
    '~standard': type({
      'ownerId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'diskId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(Paths1disks1DiskIdParameters0Schema).array(),
      ),
      'name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'serviceId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: { '~standard': type(DiskWithCursorSchema).array()['~standard'] },
})

export const postDisksHandler = defineHandler({
  json: {
    '~standard': type({
      name: 'string',
      sizeGB: 'number.integer',
      mountPath: 'string',
      serviceId: 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: Paths1disks1DiskIdParameters0Schema,
      name: 'string',
      sizeGB: 'number.integer',
      mountPath: 'string',
      'serviceId?': 'string',
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      updatedAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
})

export const getDisksDiskIdHandler = defineHandler({
  param: { '~standard': type({ diskId: type('string').and(/^dsk-[0-9a-z]{20}$/) })['~standard'] },
  response: { '~standard': Paths1disksPostResponses201ContentApplication1jsonSchema['~standard'] },
})

export const deleteDisksDiskIdHandler = defineHandler({
  param: { '~standard': type({ diskId: type('string').and(/^dsk-[0-9a-z]{20}$/) })['~standard'] },
})

export const patchDisksDiskIdHandler = defineHandler({
  param: { '~standard': type({ diskId: type('string').and(/^dsk-[0-9a-z]{20}$/) })['~standard'] },
  json: {
    '~standard': type({ 'name?': 'string', 'sizeGB?': 'number.integer', 'mountPath?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': Paths1disksPostResponses201ContentApplication1jsonSchema['~standard'] },
})

export const getDisksDiskIdSnapshotsHandler = defineHandler({
  param: { '~standard': type({ diskId: 'string' })['~standard'] },
  response: { '~standard': type(DiskSnapshotSchema).array()['~standard'] },
})

export const postDisksDiskIdSnapshotsRestoreHandler = defineHandler({
  param: { '~standard': type({ diskId: 'string' })['~standard'] },
  json: { '~standard': SnapshotRestorePOSTSchema['~standard'] },
  response: { '~standard': Paths1disksPostResponses201ContentApplication1jsonSchema['~standard'] },
})

export const getUsersHandler = defineHandler({ response: { '~standard': UserSchema['~standard'] } })

export const getOrganizationsOrgIdAuditLogsHandler = defineHandler({
  param: { '~standard': type({ orgId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: { '~standard': type(AuditLogWithCursorSchema).array()['~standard'] },
})

export const getNotificationSettingsOwnersOwnerIdHandler = defineHandler({
  param: { '~standard': type({ ownerId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      ownerId: 'string',
      slackEnabled: 'boolean',
      emailEnabled: 'boolean',
      previewNotificationsEnabled: 'boolean',
      notificationsToSend:
        Paths1notificationSettings1owners1OwnerIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
    })['~standard'],
  },
})

export const patchNotificationSettingsOwnersOwnerIdHandler = defineHandler({
  param: { '~standard': type({ ownerId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'emailEnabled?': 'boolean',
      'previewNotificationsEnabled?': 'boolean',
      'notificationsToSend?': "'none' | 'failure' | 'all'",
    })['~standard'],
  },
  response: {
    '~standard':
      Paths1notificationSettings1owners1OwnerIdGetResponses200ContentApplication1jsonSchema[
        '~standard'
      ],
  },
})

export const getNotificationSettingsOverridesHandler = defineHandler({
  query: {
    '~standard': type({
      'ownerId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'serviceId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: { '~standard': type(NotificationOverrideWithCursorSchema).array()['~standard'] },
})

export const getNotificationSettingsOverridesServicesServiceIdHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      serviceId: 'string',
      previewNotificationsEnabled:
        Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPreviewNotificationsEnabled,
      notificationsToSend:
        Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
    })['~standard'],
  },
})

export const patchNotificationSettingsOverridesServicesServiceIdHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'previewNotificationsEnabled?': "'default' | 'false' | 'true'",
      'notificationsToSend?': "'default' | 'none' | 'failure' | 'all'",
    })['~standard'],
  },
  response: {
    '~standard':
      Paths1notificationSettings1overrides1services1ServiceIdGetResponses200ContentApplication1jsonSchema[
        '~standard'
      ],
  },
})

export const getRegistrycredentialsHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'username?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(RegistryCredentialRegistrySchema).array(),
      ),
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'ownerId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: { '~standard': type(RegistryCredentialSchema).array()['~standard'] },
})

export const postRegistrycredentialsHandler = defineHandler({
  json: {
    '~standard': type({
      registry: RegistryCredentialRegistrySchema,
      name: 'string',
      username: 'string',
      authToken: 'string',
      ownerId: 'string',
    })['~standard'],
  },
  response: { '~standard': RegistryCredentialSchema['~standard'] },
})

export const getRegistrycredentialsRegistryCredentialIdHandler = defineHandler({
  param: { '~standard': type({ registryCredentialId: 'string' })['~standard'] },
  response: { '~standard': RegistryCredentialSchema['~standard'] },
})

export const deleteRegistrycredentialsRegistryCredentialIdHandler = defineHandler({
  param: { '~standard': type({ registryCredentialId: 'string' })['~standard'] },
})

export const patchRegistrycredentialsRegistryCredentialIdHandler = defineHandler({
  param: { '~standard': type({ registryCredentialId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      registry: RegistryCredentialRegistrySchema,
      name: 'string',
      username: 'string',
      authToken: 'string',
    })['~standard'],
  },
  response: { '~standard': RegistryCredentialSchema['~standard'] },
})

export const getServicesHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ServiceTypeSchema).array(),
      ),
      'environmentId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'env?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ServiceRuntimeSchema).array(),
      ),
      'region?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(RegionSchema).array(),
      ),
      'suspended?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'suspended' | 'not_suspended'").array(),
      ),
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'ownerId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'includePreviews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: { '~standard': ServiceListSchema['~standard'] },
})

export const postServicesHandler = defineHandler({
  json: { '~standard': ServicePOSTSchema['~standard'] },
  response: { '~standard': ServiceAndDeploySchema['~standard'] },
})

export const getServicesServiceIdHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  response: { '~standard': ServiceSchema['~standard'] },
})

export const deleteServicesServiceIdHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
})

export const patchServicesServiceIdHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  json: { '~standard': ServicePATCHSchema['~standard'] },
  response: { '~standard': ServiceSchema['~standard'] },
})

export const postServicesServiceIdCachePurgeHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
})

export const getServicesServiceIdDeploysHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(DeployStatusSchema).array(),
      ),
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'finishedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'finishedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: { '~standard': DeployListSchema['~standard'] },
})

export const postServicesServiceIdDeploysHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'buildId?': type('string').describe(
        'The ID of the build to deploy. Cannot be combined with `commitId`, `imageUrl`, or `deployMode`.\n',
      ),
      'clearCache?': type("'clear' | 'do_not_clear'").describe(
        "If `clear`, Render clears the service's build cache before deploying. This can be useful if you're experiencing issues with your build.",
      ),
      'commitId?': type('string').describe(
        "The SHA of a specific Git commit to deploy for a service. Defaults to the latest commit on the service's connected branch. Cannot be combined with `buildId`, `imageUrl`, or `deployMode: deploy_only`.\n\nNote that deploying a specific commit with this endpoint does not disable autodeploys for the service.\n\nYou can toggle autodeploys for your service with the [Update service](https://api-docs.render.com/reference/update-service) endpoint or in the Render Dashboard.\n\nNot supported for cron jobs.\n",
      ),
      'imageUrl?': type('string').describe(
        'The URL of the image to deploy for an image-backed service. Cannot be combined with `buildId`, `commitId`, or `deployMode: deploy_only`.\n\nThe host, repository, and image name all must match the currently configured image for the service.\n',
      ),
      'deployMode?': DeployModeSchema.describe(
        'Deployment mode controlling build and deploy behavior.\n\nDefaults to `build_and_deploy` when not specified.\n\n**Validation:** `deployMode` cannot be combined with `buildId`. `deploy_only` cannot be combined with `commitId`, `imageUrl`, or `clearCache`.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': DeploySchema['~standard'] },
})

export const getServicesServiceIdDeploysDeployIdHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string', deployId: 'string' })['~standard'] },
  response: { '~standard': DeploySchema['~standard'] },
})

export const postServicesServiceIdDeploysDeployIdCancelHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string', deployId: 'string' })['~standard'] },
  response: { '~standard': DeploySchema['~standard'] },
})

export const postServicesServiceIdRollbackHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      deployId: type('string').describe('The ID of the deploy to roll back to'),
    })['~standard'],
  },
  response: { '~standard': DeploySchema['~standard'] },
})

export const getServicesServiceIdEnvVarsHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: { '~standard': type(EnvVarWithCursorSchema).array()['~standard'] },
})

export const putServicesServiceIdEnvVarsHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  json: {
    '~standard': type(
      type(type({ key: 'string', value: 'string' })).or(
        type({
          key: 'string',
          generateValue: type('boolean').describe(
            'If true, Render generates a strong random value for this environment variable on creation. Cannot be combined with `value`.',
          ),
        }),
      ),
    ).array()['~standard'],
  },
  response: { '~standard': type(EnvVarWithCursorSchema).array()['~standard'] },
})

export const getServicesServiceIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string', envVarKey: 'string' })['~standard'] },
  response: { '~standard': EnvVarSchema['~standard'] },
})

export const putServicesServiceIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string', envVarKey: 'string' })['~standard'] },
  json: { '~standard': AddUpdateEnvVarInputSchema['~standard'] },
  response: { '~standard': EnvVarSchema['~standard'] },
})

export const deleteServicesServiceIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string', envVarKey: 'string' })['~standard'] },
})

export const getServicesServiceIdSecretFilesHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: { '~standard': type(SecretFileWithCursorSchema).array()['~standard'] },
})

export const putServicesServiceIdSecretFilesHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  json: { '~standard': type(type({ name: 'string', content: 'string' })).array()['~standard'] },
  response: { '~standard': type(SecretFileWithCursorSchema).array()['~standard'] },
})

export const getServicesServiceIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string', envVarKey: 'string' })['~standard'] },
  response: { '~standard': SecretFileSchema['~standard'] },
})

export const putServicesServiceIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string', envVarKey: 'string' })['~standard'] },
  json: { '~standard': type({ 'content?': 'string' })['~standard'] },
  response: { '~standard': SecretFileSchema['~standard'] },
})

export const deleteServicesServiceIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string', envVarKey: 'string' })['~standard'] },
})

export const getServicesServiceIdEventsHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'type?': type.enumerated(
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
      ),
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: { '~standard': type(ServiceEventWithCursorSchema).array()['~standard'] },
})

export const getServicesServiceIdHeadersHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'path?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'value?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: { '~standard': type(HeaderWithCursorSchema).array()['~standard'] },
})

export const putServicesServiceIdHeadersHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  json: { '~standard': type(HeaderInputSchema).array()['~standard'] },
  response: { '~standard': type(HeaderSchema).array()['~standard'] },
})

export const postServicesServiceIdHeadersHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  json: { '~standard': HeaderInputSchema['~standard'] },
  response: { '~standard': type({ 'headers?': HeaderSchema })['~standard'] },
})

export const deleteServicesServiceIdHeadersHeaderIdHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string', headerId: 'string' })['~standard'] },
})

export const getServicesServiceIdRoutesHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'redirect' | 'rewrite'").array(),
      ),
      'source?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'destination?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: { '~standard': type(RouteWithCursorSchema).array()['~standard'] },
})

export const putServicesServiceIdRoutesHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  json: { '~standard': type(RoutePutSchema).array()['~standard'] },
  response: { '~standard': type(RouteSchema).array()['~standard'] },
})

export const postServicesServiceIdRoutesHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  json: { '~standard': RoutePostSchema['~standard'] },
  response: { '~standard': RouteSchema['~standard'] },
})

export const deleteServicesServiceIdRoutesRouteIdHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string', routeId: 'string' })['~standard'] },
})

export const patchServicesServiceIdRoutesRouteIdHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string', routeId: 'string' })['~standard'] },
  json: { '~standard': RoutePatchSchema['~standard'] },
  response: { '~standard': type({ 'headers?': RouteSchema })['~standard'] },
})

export const getServicesServiceIdCustomDomainsHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
      'name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'domainType?': "'apex' | 'subdomain'",
      'verificationStatus?': "'verified' | 'unverified'",
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': type(CustomDomainWithCursorSchema).array()['~standard'] },
})

export const postServicesServiceIdCustomDomainsHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  json: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': type(CustomDomainSchema).array()['~standard'] },
})

export const getServicesServiceIdCustomDomainsCustomDomainNameOrIDHandler = defineHandler({
  param: {
    '~standard': type({ serviceId: 'string', customDomainNameOrID: 'string' })['~standard'],
  },
  response: { '~standard': CustomDomainSchema['~standard'] },
})

export const deleteServicesServiceIdCustomDomainsCustomDomainNameOrIDHandler = defineHandler({
  param: {
    '~standard': type({ serviceId: 'string', customDomainNameOrID: 'string' })['~standard'],
  },
})

export const postServicesServiceIdCustomDomainsCustomDomainNameOrIDVerifyHandler = defineHandler({
  param: {
    '~standard': type({ serviceId: 'string', customDomainNameOrID: 'string' })['~standard'],
  },
})

export const postServicesServiceIdSuspendHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
})

export const postServicesServiceIdResumeHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
})

export const postServicesServiceIdRestartHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
})

export const postServicesServiceIdScaleHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  json: { '~standard': type({ numInstances: 'number.integer' })['~standard'] },
})

export const putServicesServiceIdAutoscalingHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      enabled: 'boolean',
      min: type('number.integer').describe('The minimum number of instances for the service'),
      max: type('number.integer').describe('The maximum number of instances for the service'),
      criteria: type({
        cpu: type({
          enabled: 'boolean',
          percentage: type('number.integer').describe(
            'Determines when your service will be scaled. If the average resource utilization is significantly above/below the target, we will increase/decrease the number of instances.\n',
          ),
        }),
        memory:
          Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchemaPropertiesCriteriaPropertiesCpu,
      }),
    })['~standard'],
  },
  response: {
    '~standard':
      Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema['~standard'],
  },
})

export const deleteServicesServiceIdAutoscalingHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
})

export const postServicesServiceIdPreviewHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  json: { '~standard': PreviewInputSchema['~standard'] },
  response: { '~standard': ServiceAndDeploySchema['~standard'] },
})

export const getServicesServiceIdJobsHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'pending' | 'running' | 'succeeded' | 'failed' | 'canceled'").array(),
      ),
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'startedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'startedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'finishedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'finishedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': type(JobWithCursorSchema).array()['~standard'] },
})

export const postServicesServiceIdJobsHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  json: { '~standard': type({ startCommand: 'string', 'planId?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      id: Paths1services1ServiceId1jobs1JobIdParameters1Schema,
      serviceId: 'string',
      startCommand: 'string',
      planId: 'string',
      'status?': Paths1services1ServiceId1jobsGetParameters2SchemaItems,
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'startedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'finishedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
})

export const getServicesServiceIdJobsJobIdHandler = defineHandler({
  param: {
    '~standard': type({ serviceId: 'string', jobId: type('string').and(/^job-[0-9a-z]{20}$/) })[
      '~standard'
    ],
  },
  response: {
    '~standard':
      Paths1services1ServiceId1jobsPostResponses201ContentApplication1jsonSchema['~standard'],
  },
})

export const postServicesServiceIdJobsJobIdCancelHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  response: {
    '~standard':
      Paths1services1ServiceId1jobsPostResponses201ContentApplication1jsonSchema['~standard'],
  },
})

export const getServicesServiceIdInstancesHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  response: { '~standard': type(ServiceInstanceSchema).array()['~standard'] },
})

export const getServicesServiceIdOutboundIpsHandler = defineHandler({
  param: { '~standard': type({ serviceId: 'string' })['~standard'] },
  response: { '~standard': OutboundIpsSchema['~standard'] },
})

export const postCronJobsCronJobIdRunsHandler = defineHandler({
  param: { '~standard': type({ cronJobId: 'string' })['~standard'] },
  response: { '~standard': CronJobRunSchema['~standard'] },
})

export const deleteCronJobsCronJobIdRunsHandler = defineHandler({
  param: { '~standard': type({ cronJobId: 'string' })['~standard'] },
})

export const getEventsEventIdHandler = defineHandler({
  param: { '~standard': type({ eventId: type('string').and(/^evt-[0-9a-z]{20}$/) })['~standard'] },
  response: {
    '~standard': type({
      id: Paths1events1EventIdParameters0Schema,
      timestamp: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      serviceId: 'string',
      type: type.enumerated(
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
      ),
      details: type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              type(
                                                                type(
                                                                  type(
                                                                    type(
                                                                      type(
                                                                        type(
                                                                          type(
                                                                            type(
                                                                              type(
                                                                                type(
                                                                                  type(
                                                                                    type(
                                                                                      type(
                                                                                        type(
                                                                                          type(
                                                                                            type(
                                                                                              type(
                                                                                                type(
                                                                                                  type(
                                                                                                    type(
                                                                                                      type(
                                                                                                        {
                                                                                                          buildId:
                                                                                                            type(
                                                                                                              'string',
                                                                                                            ).describe(
                                                                                                              'The build published by the build source that could not be fetched.',
                                                                                                            ),
                                                                                                          message:
                                                                                                            'string',
                                                                                                        },
                                                                                                      ),
                                                                                                    ).or(
                                                                                                      type(
                                                                                                        {
                                                                                                          'fromBuildSourceId?':
                                                                                                            type(
                                                                                                              'string',
                                                                                                            ).describe(
                                                                                                              'The previously linked build source. Absent when the service was newly attached.',
                                                                                                            ),
                                                                                                          'toBuildSourceId?':
                                                                                                            type(
                                                                                                              'string',
                                                                                                            ).describe(
                                                                                                              'The newly linked build source. Absent when the service was detached.',
                                                                                                            ),
                                                                                                        },
                                                                                                      ),
                                                                                                    ),
                                                                                                  ).or(
                                                                                                    type(
                                                                                                      {
                                                                                                        'fromConfig?':
                                                                                                          Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
                                                                                                        toConfig:
                                                                                                          Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
                                                                                                      },
                                                                                                    ),
                                                                                                  ),
                                                                                                ).or(
                                                                                                  type(
                                                                                                    {
                                                                                                      fromInstances:
                                                                                                        'number.integer',
                                                                                                      toInstances:
                                                                                                        'number.integer',
                                                                                                    },
                                                                                                  ),
                                                                                                ),
                                                                                              ).or(
                                                                                                type(
                                                                                                  {
                                                                                                    fromInstances:
                                                                                                      'number.integer',
                                                                                                    toInstances:
                                                                                                      'number.integer',
                                                                                                    'currentCPU?':
                                                                                                      'number.integer',
                                                                                                    'targetCPU?':
                                                                                                      'number.integer',
                                                                                                    'currentMemory?':
                                                                                                      'number.integer',
                                                                                                    'targetMemory?':
                                                                                                      'number.integer',
                                                                                                  },
                                                                                                ),
                                                                                              ),
                                                                                            ).or(
                                                                                              type({
                                                                                                deletedBranch:
                                                                                                  'string',
                                                                                                newBranch:
                                                                                                  'string',
                                                                                              }),
                                                                                            ),
                                                                                          ).or(
                                                                                            type({
                                                                                              buildId:
                                                                                                'string',
                                                                                              buildStatus:
                                                                                                "'succeeded' | 'failed' | 'canceled'",
                                                                                              reason:
                                                                                                type(
                                                                                                  {
                                                                                                    'buildFailed?':
                                                                                                      Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReasonPropertiesNewBuild,
                                                                                                    'newBuild?':
                                                                                                      type(
                                                                                                        {
                                                                                                          id: 'string',
                                                                                                        },
                                                                                                      ),
                                                                                                    'newDeploy?':
                                                                                                      Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReasonPropertiesNewBuild,
                                                                                                    'failure?':
                                                                                                      Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
                                                                                                  },
                                                                                                ),
                                                                                              status:
                                                                                                'number.integer',
                                                                                            }),
                                                                                          ),
                                                                                        ).or(
                                                                                          type({
                                                                                            buildId:
                                                                                              'string',
                                                                                            trigger:
                                                                                              type({
                                                                                                firstBuild:
                                                                                                  type(
                                                                                                    'boolean',
                                                                                                  ).describe(
                                                                                                    'Deploy was triggered by service creation',
                                                                                                  ),
                                                                                                envUpdated:
                                                                                                  type(
                                                                                                    'boolean',
                                                                                                  ).describe(
                                                                                                    'Deploy was triggered by an environment update',
                                                                                                  ),
                                                                                                manual:
                                                                                                  type(
                                                                                                    'boolean',
                                                                                                  ).describe(
                                                                                                    'Deploy was triggered manually from the dashboard',
                                                                                                  ),
                                                                                                'user?':
                                                                                                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                                                                                                'updatedProperty?':
                                                                                                  type(
                                                                                                    'string',
                                                                                                  ).describe(
                                                                                                    'Updated property that triggered the deploy',
                                                                                                  ),
                                                                                                'newCommit?':
                                                                                                  type(
                                                                                                    'string',
                                                                                                  ).describe(
                                                                                                    'Commit that triggered the deploy',
                                                                                                  ),
                                                                                                deployedByRender:
                                                                                                  type(
                                                                                                    'boolean',
                                                                                                  ).describe(
                                                                                                    'Deploy was triggered by Render',
                                                                                                  ),
                                                                                                clearCache:
                                                                                                  type(
                                                                                                    'boolean',
                                                                                                  ).describe(
                                                                                                    'Whether the cache was cleared for the deploy',
                                                                                                  ),
                                                                                                rollback:
                                                                                                  type(
                                                                                                    'boolean',
                                                                                                  ).describe(
                                                                                                    'Whether the deploy was triggered by a rollback',
                                                                                                  ),
                                                                                                'rollbackTargetDeployId?':
                                                                                                  type(
                                                                                                    'string',
                                                                                                  ).describe(
                                                                                                    'Deploy ID that was rolled back to',
                                                                                                  ),
                                                                                              }),
                                                                                          }),
                                                                                        ),
                                                                                      ).or(
                                                                                        type({
                                                                                          id: type(
                                                                                            'string',
                                                                                          ).describe(
                                                                                            'the commit id',
                                                                                          ),
                                                                                          url: type(
                                                                                            'string',
                                                                                          ).describe(
                                                                                            'the commit url',
                                                                                          ),
                                                                                        }),
                                                                                      ),
                                                                                    ).or(
                                                                                      type({
                                                                                        cronJobRunId:
                                                                                          'string',
                                                                                        status:
                                                                                          "'canceled' | 'pending' | 'successful' | 'unsuccessful'",
                                                                                        'reason?':
                                                                                          type({
                                                                                            evicted:
                                                                                              'boolean',
                                                                                            'evictionReason?':
                                                                                              type(
                                                                                                'string',
                                                                                              ).describe(
                                                                                                'Details about why the application was evicted.',
                                                                                              ),
                                                                                            'nonZeroExit?':
                                                                                              type(
                                                                                                'number.integer',
                                                                                              ).describe(
                                                                                                'If present, the application exited with the specified non-zero status.',
                                                                                              ),
                                                                                            'earlyExit?':
                                                                                              type(
                                                                                                'boolean',
                                                                                              ).describe(
                                                                                                'If true, the application exited early. Services besides cron jobs should not exit unless receiving a `SIGTERM` signal from Render.',
                                                                                              ),
                                                                                            'oomKilled?':
                                                                                              type({
                                                                                                memoryLimit:
                                                                                                  'string',
                                                                                              }),
                                                                                            'timedOutSeconds?':
                                                                                              type(
                                                                                                'bigint | number.integer',
                                                                                              )
                                                                                                .or(
                                                                                                  /^-?\d+$/,
                                                                                                )
                                                                                                .pipe(
                                                                                                  (
                                                                                                    data,
                                                                                                  ) =>
                                                                                                    BigInt(
                                                                                                      data,
                                                                                                    ),
                                                                                                )
                                                                                                .narrow(
                                                                                                  (
                                                                                                    data,
                                                                                                    ctx,
                                                                                                  ) =>
                                                                                                    (data >=
                                                                                                      -9223372036854775808n &&
                                                                                                      data <=
                                                                                                        9223372036854775807n) ||
                                                                                                    ctx.mustBe(
                                                                                                      'an int64',
                                                                                                    ),
                                                                                                ),
                                                                                            'unhealthy?':
                                                                                              'string',
                                                                                            'timedOutReason?':
                                                                                              'string',
                                                                                          }),
                                                                                        'user?':
                                                                                          type({
                                                                                            id: 'string',
                                                                                            email:
                                                                                              'string',
                                                                                          }).describe(
                                                                                            'User who triggered the action',
                                                                                          ),
                                                                                      }),
                                                                                    ),
                                                                                  ).or(
                                                                                    type({
                                                                                      cronJobRunId:
                                                                                        'string',
                                                                                    }),
                                                                                  ),
                                                                                ).or(
                                                                                  type({
                                                                                    deployId:
                                                                                      'string',
                                                                                    reason:
                                                                                      Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReason,
                                                                                    deployStatus:
                                                                                      Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesBuildStatus,
                                                                                    status:
                                                                                      'number.integer',
                                                                                    'buildId?':
                                                                                      type(
                                                                                        'string',
                                                                                      ).describe(
                                                                                        "Set when the deploy shipped a build published by the service's linked build source.",
                                                                                      ),
                                                                                  }),
                                                                                ),
                                                                              ).or(
                                                                                type({
                                                                                  deployId:
                                                                                    'string',
                                                                                  trigger:
                                                                                    Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf7PropertiesTrigger,
                                                                                  'buildId?': type(
                                                                                    'string',
                                                                                  ).describe(
                                                                                    "Set when the deploy ships a build published by the service's linked build source.",
                                                                                  ),
                                                                                }),
                                                                              ),
                                                                            ).or(
                                                                              type({
                                                                                diskId:
                                                                                  Paths1disks1DiskIdParameters0Schema,
                                                                                sizeGB:
                                                                                  'number.integer',
                                                                              }),
                                                                            ),
                                                                          ).or(
                                                                            type({
                                                                              diskId:
                                                                                Paths1disks1DiskIdParameters0Schema,
                                                                              fromSizeGB:
                                                                                'number.integer',
                                                                              toSizeGB:
                                                                                'number.integer',
                                                                            }),
                                                                          ),
                                                                        ).or(
                                                                          type({
                                                                            diskId:
                                                                              Paths1disks1DiskIdParameters0Schema,
                                                                          }),
                                                                        ),
                                                                      ).or(
                                                                        type({
                                                                          diskId:
                                                                            Paths1disks1DiskIdParameters0Schema,
                                                                          'instanceId?': type(
                                                                            'string',
                                                                          ).describe(
                                                                            'The instance whose disk was restored, when the restore named one. A service instance ID, or the service ID for an older single disk.',
                                                                          ),
                                                                          'snapshotCreatedAt?':
                                                                            type(
                                                                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                                                            ).describe(
                                                                              'When the restored snapshot was taken',
                                                                            ),
                                                                          triggeredByUser:
                                                                            'string | null',
                                                                        }),
                                                                      ),
                                                                    ).or(
                                                                      type({
                                                                        diskId:
                                                                          Paths1disks1DiskIdParameters0Schema,
                                                                        diskName: 'string',
                                                                        mountPath: 'string',
                                                                        usagePercent: 'number',
                                                                        thresholdPercent: 'number',
                                                                      }),
                                                                    ),
                                                                  ).or(
                                                                    type({
                                                                      diskId:
                                                                        Paths1disks1DiskIdParameters0Schema,
                                                                      diskName: 'string',
                                                                      mountPath: 'string',
                                                                      usagePercent: 'number',
                                                                      thresholdPercent: 'number',
                                                                    }),
                                                                  ),
                                                                ).or(
                                                                  type({
                                                                    message: 'string',
                                                                    imageURL: 'string',
                                                                  }),
                                                                ),
                                                              ).or(type({ deployId: 'string' })),
                                                            ).or(type({ deployId: 'string' })),
                                                          ).or(
                                                            type({
                                                              fromInstances: 'number.integer',
                                                              toInstances: 'number.integer',
                                                            }),
                                                          ),
                                                        ).or(
                                                          type({
                                                            jobId:
                                                              Paths1services1ServiceId1jobs1JobIdParameters1Schema,
                                                            status:
                                                              Paths1services1ServiceId1jobsGetParameters2SchemaItems,
                                                            'reason?':
                                                              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
                                                          }),
                                                        ),
                                                      ).or(type({ enabled: 'boolean' })),
                                                    ).or(
                                                      type({ fromURI: 'string', toURI: 'string' }),
                                                    ),
                                                  ).or(type({})),
                                                ).or(
                                                  type({
                                                    trigger: type({
                                                      'user?':
                                                        Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                                                      manual: type('boolean').describe(
                                                        'Maintenance was triggered manually',
                                                      ),
                                                      startedByRender: type('boolean').describe(
                                                        'Maintenance was triggered by Render',
                                                      ),
                                                    }),
                                                  }),
                                                ),
                                              ).or(
                                                type({
                                                  buildId: 'string',
                                                  trigger:
                                                    Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf7PropertiesTrigger,
                                                }),
                                              ),
                                            ).or(type({ from: 'string', to: 'string' })),
                                          ).or(
                                            type({
                                              deployCommandExecutionId: 'string',
                                              deployId: 'string',
                                              preDeployStatus:
                                                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesBuildStatus,
                                              reason:
                                                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReason,
                                              status: 'number.integer',
                                            }),
                                          ),
                                        ).or(
                                          type({
                                            deployCommandExecutionId: 'string',
                                            deployId: 'string',
                                          }),
                                        ),
                                      ).or(type({})),
                                    ).or(
                                      type({
                                        'instanceID?': type('string').and(
                                          /^srv-[0-9a-z]{20}-[0-9a-z]{5}$/,
                                        ),
                                        'reason?':
                                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
                                      }),
                                    ),
                                  ).or(type({})),
                                ).or(type({ triggeredByUser: 'string | null' })),
                              ).or(type({})),
                            ).or(type({})),
                          ).or(
                            type({
                              actor: 'string',
                              'suspendedByUser?':
                                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                            }),
                          ),
                        ).or(
                          type({
                            actor: 'string',
                            'resumedByUser?':
                              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                          }),
                        ),
                      ).or(type({})),
                    ).or(type({ trigger: 'string' })),
                  ).or(
                    type({
                      trigger: type({
                        manual: type('boolean').describe(
                          'Edge Cache change was triggered manually from the dashboard',
                        ),
                        'user?':
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                        system: type('boolean').describe(
                          'Edge Cache Change was triggered by Render',
                        ),
                      }),
                    }),
                  ),
                ).or(
                  type({
                    trigger:
                      Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf42PropertiesTrigger,
                  }),
                ),
              ).or(
                type({
                  trigger:
                    Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf42PropertiesTrigger,
                }),
              ),
            ).or(
              type({
                reason: type('string').describe(
                  'Why auto-deploy was disabled (manual_deploy, rollback, or setting_change)',
                ),
                'fromTrigger?': type('unknown').describe(
                  'The auto-deploy trigger value immediately before it was disabled',
                ),
              }),
            ),
          ).or(
            type({
              'newTrigger?': type('unknown').describe(
                'The auto-deploy trigger value after it was re-enabled',
              ),
            }),
          ),
        ).or(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(type(type(type({})).or(type({}))).or(type({}))).or(
                                            type({}),
                                          ),
                                        ).or(type({ 'leaderId?': 'string' })),
                                      ).or(
                                        type({
                                          'user?':
                                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                                          from: 'string',
                                          to: 'string',
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        'user?':
                                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                                        enabled: 'boolean',
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      'user?':
                                        Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                                    }),
                                  ),
                                ).or(
                                  type({
                                    'user?':
                                      Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                                    fromDiskSize: 'number.integer',
                                    toDiskSize: 'number.integer',
                                  }),
                                ),
                              ).or(type({ fromStatus: 'string', toStatus: 'string' })),
                            ).or(
                              type({
                                fromReplicas: 'number.integer',
                                toReplicas: 'number.integer',
                              }),
                            ),
                          ).or(
                            type({
                              'user?':
                                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                            }),
                          ),
                        ).or(type({})),
                      ).or(type({ fromVersion: 'string', toVersion: 'string' })),
                    ).or(
                      type({
                        'user?':
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                        fromVersion: 'string',
                        toVersion: 'string',
                      }),
                    ),
                  ).or(type({ fromVersion: 'string', toVersion: 'string' })),
                ).or(type({})),
              ).or(type({})),
            ).or(type({})),
          ).or(type({})),
        ),
      ).or(type(type(type({})).or(type({ reason: 'string', message: 'string' }))).or(type({}))),
    })['~standard'],
  },
})

export const getLogsHandler = defineHandler({
  query: {
    '~standard': type({
      ownerId: 'string',
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'direction?': "'forward' | 'backward'",
      'resource?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'project?': 'string',
      'environment?': 'string',
      'region?': 'string',
      'instance?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'host?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'statusCode?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'method?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'task?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'taskRun?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sandbox?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'build?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'level?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'text?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'path?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      hasMore: type('boolean').describe('True if there are more logs to fetch'),
      nextStartTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The start time to use in the next query to fetch the next set of logs'),
      nextEndTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The end time to use in the next query to fetch the next set of logs'),
      logs: type(Paths1logs1subscribeGetResponses101ContentApplication1jsonSchema).array(),
    }).describe('A run of a cron job')['~standard'],
  },
})

export const getLogsSubscribeHandler = defineHandler({
  query: {
    '~standard': type({
      ownerId: 'string',
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
})

export const getLogsValuesHandler = defineHandler({
  query: {
    '~standard': type({
      ownerId: 'string',
      label: "'instance' | 'host' | 'statusCode' | 'method' | 'level' | 'type'",
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getLogsStreamsOwnerOwnerIdHandler = defineHandler({
  param: { '~standard': type({ ownerId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'ownerId?': type('string').describe('The ID of the owner.'),
      'endpoint?': type('string').describe('The endpoint to stream logs to.'),
      'preview?':
        Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesPreview,
    }).describe('Owner log stream settings')['~standard'],
  },
})

export const putLogsStreamsOwnerOwnerIdHandler = defineHandler({
  param: { '~standard': type({ ownerId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'endpoint?': type('string').describe('The endpoint to stream logs to.'),
      'token?': type('string').describe('The optional token to authenticate the log stream.'),
      preview: type("'send' | 'drop'").describe('Whether to send logs or drop them.'),
    })['~standard'],
  },
})

export const deleteLogsStreamsOwnerOwnerIdHandler = defineHandler({
  param: { '~standard': type({ ownerId: 'string' })['~standard'] },
})

export const getLogsStreamsResourceHandler = defineHandler({
  query: {
    '~standard': type({
      'ownerId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'logStreamId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'resourceId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'setting?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'send' | 'drop'").describe('Whether to send logs or drop them.')).array(),
      ),
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: {
    '~standard': type(
      Paths1logs1streams1resource1ResourceIdGetResponses200ContentApplication1jsonSchema,
    ).array()['~standard'],
  },
})

export const getLogsStreamsResourceResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'resourceId?': type('string').describe('The ID of the resource.'),
      'endpoint?': type('string').describe(
        'The endpoint to stream logs to. Must be present if setting is send. Cannot be present if setting is drop.',
      ),
      'setting?': Paths1logs1streams1resourceGetParameters3SchemaItems,
    }).describe('Resource log stream overrides')['~standard'],
  },
})

export const putLogsStreamsResourceResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'endpoint?':
        Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesEndpoint,
      'token?':
        Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesToken,
      setting: Paths1logs1streams1resourceGetParameters3SchemaItems,
    })['~standard'],
  },
})

export const deleteLogsStreamsResourceResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
})

export const getMetricsStreamOwnerIdHandler = defineHandler({
  param: { '~standard': type({ ownerId: 'string' })['~standard'] },
  response: {
    '~standard':
      Paths1metricsStream1OwnerIdPutResponses200ContentApplication1jsonSchema['~standard'],
  },
})

export const putMetricsStreamOwnerIdHandler = defineHandler({
  param: { '~standard': type({ ownerId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'provider?': type(
        "'BETTER_STACK' | 'GRAFANA' | 'DATADOG' | 'NEW_RELIC' | 'HONEYCOMB' | 'SIGNOZ' | 'GROUNDCOVER' | 'LOGFIRE' | 'CUSTOM'",
      ).describe('Provider to send metrics to'),
      'url?': type('string').describe('The endpoint URL to stream metrics to'),
      'token?': type('string').describe('Authentication token for the metrics stream'),
    }).describe('Input for creating or updating a metrics stream')['~standard'],
  },
  response: {
    '~standard': type({
      ownerId: type('string').describe('The ID of the owner'),
      provider:
        Paths1metricsStream1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesProvider,
      url: type('string').describe('The endpoint URL to stream metrics to'),
    })['~standard'],
  },
})

export const deleteMetricsStreamOwnerIdHandler = defineHandler({
  param: { '~standard': type({ ownerId: 'string' })['~standard'] },
})

export const getMetricsCpuHandler = defineHandler({
  query: {
    '~standard': type({
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'resolutionSeconds?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 30'),
      'resource?': 'string',
      'service?': 'string',
      'project?': 'string',
      'environment?': 'string',
      'instance?': 'string',
      'aggregationMethod?': "'AVG' | 'MAX' | 'MIN'",
      'region?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        labels: type(
          type({ field: 'string', value: 'string' }).describe('A time series datapoint label'),
        )
          .array()
          .describe('List of labels describing the time series'),
        values: type(
          type({
            timestamp: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            value: 'number',
          }).describe('A time series datapoint value'),
        )
          .array()
          .describe('The values of the time series'),
        unit: 'string',
      }).describe('A time series data point'),
    )
      .array()
      .describe('A collection of time series')['~standard'],
  },
})

export const getMetricsCpuLimitHandler = defineHandler({
  query: {
    '~standard': type({
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
})

export const getMetricsCpuTargetHandler = defineHandler({
  query: {
    '~standard': type({
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
})

export const getMetricsMemoryHandler = defineHandler({
  query: {
    '~standard': type({
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
})

export const getMetricsMemoryLimitHandler = defineHandler({
  query: {
    '~standard': type({
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
})

export const getMetricsMemoryTargetHandler = defineHandler({
  query: {
    '~standard': type({
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
})

export const getMetricsHttpRequestsHandler = defineHandler({
  query: {
    '~standard': type({
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'aggregateBy?': "'statusCode' | 'host'",
    })['~standard'],
  },
})

export const getMetricsHttpLatencyHandler = defineHandler({
  query: {
    '~standard': type({
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'host?': 'string',
      'path?': 'string',
      'quantile?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
    })['~standard'],
  },
})

export const getMetricsBandwidthHandler = defineHandler({
  query: {
    '~standard': type({
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'resource?': 'string',
    })['~standard'],
  },
})

export const getMetricsBandwidthSourcesHandler = defineHandler({
  query: {
    '~standard': type({
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(
        type({
          'labels?': type({
            'resource?': 'string',
            'trafficSource?': "'total' | 'http' | 'websocket' | 'nat' | 'privatelink'",
          }),
          'values?': type(type({ 'timestamp?': 'number.integer', 'value?': 'number' })).array(),
        }),
      ).array(),
    })['~standard'],
  },
})

export const getMetricsDiskUsageHandler = defineHandler({
  query: {
    '~standard': type({
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
})

export const getMetricsDiskCapacityHandler = defineHandler({
  query: {
    '~standard': type({
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
})

export const getMetricsInstanceCountHandler = defineHandler({
  query: {
    '~standard': type({
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
})

export const getMetricsActiveConnectionsHandler = defineHandler({
  query: {
    '~standard': type({
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'resource?': 'string',
    })['~standard'],
  },
})

export const getMetricsReplicationLagHandler = defineHandler({
  query: {
    '~standard': type({
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'resource?': 'string',
    })['~standard'],
  },
})

export const getMetricsFiltersApplicationHandler = defineHandler({
  query: {
    '~standard': type({
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(type({ 'filter?': "'instance'", 'values?': 'string[]' }))
      .array()
      .describe('A collection of filter values for application metrics')['~standard'],
  },
})

export const getMetricsFiltersHttpHandler = defineHandler({
  query: {
    '~standard': type({
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'statusCode?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(type({ 'filter?': "'host' | 'statusCode'", 'values?': 'string[]' }))
      .array()
      .describe('A collection of filter values for HTTP metrics')['~standard'],
  },
})

export const getMetricsFiltersPathHandler = defineHandler({
  query: {
    '~standard': type({
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('string[]').describe('A collection of suggested paths to filter by')[
      '~standard'
    ],
  },
})

export const getMetricsTaskRunsQueuedHandler = defineHandler({
  query: {
    '~standard': type({
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'resource?': 'string',
    })['~standard'],
  },
})

export const getMetricsTaskRunsCompletedHandler = defineHandler({
  query: {
    '~standard': type({
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'state?': "'succeeded' | 'failed'",
      'aggregateBy?': "'state'",
    })['~standard'],
  },
})

export const getKeyValueHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'region?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(RegionSchema).array(),
      ),
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'ownerId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'environmentId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: { '~standard': type(KeyValueWithCursorSchema).array()['~standard'] },
})

export const postKeyValueHandler = defineHandler({
  json: { '~standard': KeyValuePOSTInputSchema['~standard'] },
  response: { '~standard': KeyValueDetailSchema['~standard'] },
})

export const getKeyValueRedisIdHandler = defineHandler({
  param: { '~standard': type({ redisId: 'string' })['~standard'] },
  response: { '~standard': KeyValueDetailSchema['~standard'] },
})

export const deleteKeyValueRedisIdHandler = defineHandler({
  param: { '~standard': type({ redisId: 'string' })['~standard'] },
})

export const patchKeyValueRedisIdHandler = defineHandler({
  param: { '~standard': type({ redisId: 'string' })['~standard'] },
  json: { '~standard': KeyValuePATCHInputSchema['~standard'] },
  response: { '~standard': KeyValueDetailSchema['~standard'] },
})

export const getKeyValueRedisIdConnectionInfoHandler = defineHandler({
  param: { '~standard': type({ redisId: 'string' })['~standard'] },
  response: { '~standard': KeyValueConnectionInfoSchema['~standard'] },
})

export const postKeyValueRedisIdSuspendHandler = defineHandler({
  param: { '~standard': type({ redisId: 'string' })['~standard'] },
})

export const postKeyValueRedisIdResumeHandler = defineHandler({
  param: { '~standard': type({ redisId: 'string' })['~standard'] },
})

export const getRedisHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'region?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(RegionSchema).array(),
      ),
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'ownerId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'environmentId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: { '~standard': type(RedisWithCursorSchema).array()['~standard'] },
})

export const postRedisHandler = defineHandler({
  json: { '~standard': RedisPOSTInputSchema['~standard'] },
  response: { '~standard': RedisDetailSchema['~standard'] },
})

export const getRedisRedisIdHandler = defineHandler({
  param: { '~standard': type({ redisId: 'string' })['~standard'] },
  response: { '~standard': RedisDetailSchema['~standard'] },
})

export const deleteRedisRedisIdHandler = defineHandler({
  param: { '~standard': type({ redisId: 'string' })['~standard'] },
})

export const patchRedisRedisIdHandler = defineHandler({
  param: { '~standard': type({ redisId: 'string' })['~standard'] },
  json: { '~standard': RedisPATCHInputSchema['~standard'] },
  response: { '~standard': RedisDetailSchema['~standard'] },
})

export const getRedisRedisIdConnectionInfoHandler = defineHandler({
  param: { '~standard': type({ redisId: 'string' })['~standard'] },
  response: { '~standard': RedisConnectionInfoSchema['~standard'] },
})

export const postRedisRedisIdSuspendHandler = defineHandler({
  param: { '~standard': type({ redisId: 'string' })['~standard'] },
})

export const postRedisRedisIdResumeHandler = defineHandler({
  param: { '~standard': type({ redisId: 'string' })['~standard'] },
})

export const getPostgresHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'region?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(RegionSchema).array(),
      ),
      'suspended?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'suspended' | 'not_suspended'").array(),
      ),
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'ownerId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'environmentId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'includeReplicas?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: { '~standard': type(PostgresWithCursorSchema).array()['~standard'] },
})

export const postPostgresHandler = defineHandler({
  json: { '~standard': PostgresPOSTInputSchema['~standard'] },
  response: { '~standard': PostgresDetailSchema['~standard'] },
})

export const getPostgresPostgresIdHandler = defineHandler({
  param: { '~standard': type({ postgresId: 'string' })['~standard'] },
  response: { '~standard': PostgresDetailSchema['~standard'] },
})

export const deletePostgresPostgresIdHandler = defineHandler({
  param: { '~standard': type({ postgresId: 'string' })['~standard'] },
})

export const patchPostgresPostgresIdHandler = defineHandler({
  param: { '~standard': type({ postgresId: 'string' })['~standard'] },
  json: { '~standard': PostgresPATCHInputSchema['~standard'] },
  response: { '~standard': PostgresDetailSchema['~standard'] },
})

export const getPostgresPostgresIdConnectionInfoHandler = defineHandler({
  param: { '~standard': type({ postgresId: 'string' })['~standard'] },
  response: { '~standard': PostgresConnectionInfoSchema['~standard'] },
})

export const getPostgresPostgresIdRecoveryHandler = defineHandler({
  param: { '~standard': type({ postgresId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      recoveryStatus: type("'AVAILABLE' | 'BACKUP_NOT_READY' | 'NOT_AVAILABLE'").describe(
        'Availability of point-in-time recovery.',
      ),
      'startsAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
})

export const postPostgresPostgresIdRecoveryHandler = defineHandler({
  param: { '~standard': type({ postgresId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'restoreName?': type('string').describe('Name of the new database.'),
      'restoreTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The point in time to restore the database to. See `/recovery-info` for restore availability',
      ),
      'datadogApiKey?': type('string').describe(
        'Datadog API key to use for monitoring the new database. Defaults to the API key of the original database. Use an empty string to prevent copying of the API key to the new database.',
      ),
      'datadogSite?': type('string').describe(
        'Datadog region code to use for monitoring the new database. Defaults to the region code of the original database. Use an empty string to prevent copying of the region code to the new database.',
      ),
      'plan?': type('string').describe(
        'The plan to use for the new database. Defaults to the same plan as the original database. Cannot be a lower tier plan than the original database.',
      ),
      'environmentId?': type('string').describe(
        'The environment to create the new database in. Defaults to the environment of the original database.',
      ),
    })['~standard'],
  },
  response: { '~standard': PostgresDetailSchema['~standard'] },
})

export const postPostgresPostgresIdSuspendHandler = defineHandler({
  param: { '~standard': type({ postgresId: 'string' })['~standard'] },
})

export const postPostgresPostgresIdResumeHandler = defineHandler({
  param: { '~standard': type({ postgresId: 'string' })['~standard'] },
})

export const postPostgresPostgresIdRestartHandler = defineHandler({
  param: { '~standard': type({ postgresId: 'string' })['~standard'] },
})

export const postPostgresPostgresIdFailoverHandler = defineHandler({
  param: { '~standard': type({ postgresId: 'string' })['~standard'] },
})

export const getPostgresPostgresIdExportHandler = defineHandler({
  param: { '~standard': type({ postgresId: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        id: 'string',
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'url?': type('string').describe('URL to download the Postgres export'),
      }),
    ).array()['~standard'],
  },
})

export const postPostgresPostgresIdExportHandler = defineHandler({
  param: { '~standard': type({ postgresId: 'string' })['~standard'] },
})

export const getPostgresPostgresIdCredentialsHandler = defineHandler({
  param: { '~standard': type({ postgresId: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'username?': 'string',
        'default?': 'boolean',
        'createdAt?': 'string',
        'openConnections?': 'number.integer',
      }),
    ).array()['~standard'],
  },
})

export const postPostgresPostgresIdCredentialsHandler = defineHandler({
  param: { '~standard': type({ postgresId: 'string' })['~standard'] },
  json: {
    '~standard': type({ username: type('string').describe('Name of the new user.') })['~standard'],
  },
})

export const deletePostgresPostgresIdCredentialsUsernameHandler = defineHandler({
  param: { '~standard': type({ postgresId: 'string', username: 'string' })['~standard'] },
})

export const getPostgresPostgresIdQueryProcessesHandler = defineHandler({
  param: { '~standard': type({ postgresId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      processes: type(
        type({
          'pid?': 'number.integer',
          'databaseName?': 'string',
          'username?': 'string',
          'applicationName?': 'string',
          'clientAddr?': 'string',
          'backendStart?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'queryStart?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'state?': 'string',
          'waitEvent?': 'string',
          'waitEventType?': 'string',
          'query?': 'string',
          'duration?': type('number').describe('Duration of the query, in seconds.'),
          'isLeader?': type('boolean').describe(
            'Whether this process is running against the primary instance of a highly available database.',
          ),
        }).describe('A single live process from pg_stat_activity.'),
      ).array(),
    })['~standard'],
  },
})

export const getPostgresPostgresIdQueryTopQueriesHandler = defineHandler({
  param: { '~standard': type({ postgresId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      topQueries: type(
        type({
          'queryId?': 'string',
          'query?': 'string',
          'calls?': 'number.integer',
          'totalTimeMs?': 'number',
          'minTimeMs?': 'number',
          'maxTimeMs?': 'number',
          'meanTimeMs?': 'number',
          'stddevTimeMs?': 'number',
          'rows?': 'number.integer',
          'sharedBlocksHit?': 'number.integer',
          'sharedBlocksRead?': 'number.integer',
          'sharedBlocksDirtied?': 'number.integer',
          'sharedBlocksWritten?': 'number.integer',
          'localBlocksHit?': 'number.integer',
          'localBlocksRead?': 'number.integer',
          'localBlocksDirtied?': 'number.integer',
          'localBlocksWritten?': 'number.integer',
          'tempBlocksRead?': 'number.integer',
          'tempBlocksWritten?': 'number.integer',
        }).describe('A single query from pg_stat_statements.'),
      ).array(),
    })['~standard'],
  },
})

export const getPostgresPostgresIdQuerySizesHandler = defineHandler({
  param: { '~standard': type({ postgresId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      sizes: type(
        type({
          'Database?': 'string',
          'Schema?': 'string',
          'Table?': 'string',
          'Index?': 'string',
          'Bytes?': 'number.integer',
        }).describe('The size of an index, table, or database.'),
      ).array(),
    })['~standard'],
  },
})

export const getPostgresPostgresIdQueryTableScansHandler = defineHandler({
  param: { '~standard': type({ postgresId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      tableScans: type(
        type({
          'Database?': 'string',
          'Schema?': 'string',
          'Table?': 'string',
          'Scans?': 'number.integer',
        }).describe('The number of sequential scans performed against a table.'),
      ).array(),
    })['~standard'],
  },
})

export const getProjectsHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'ownerId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: { '~standard': type(ProjectWithCursorSchema).array()['~standard'] },
})

export const postProjectsHandler = defineHandler({
  json: { '~standard': ProjectPOSTInputSchema['~standard'] },
  response: { '~standard': ProjectSchema['~standard'] },
})

export const getProjectsProjectIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  response: { '~standard': ProjectSchema['~standard'] },
})

export const deleteProjectsProjectIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
})

export const patchProjectsProjectIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  json: { '~standard': ProjectPATCHInputSchema['~standard'] },
  response: { '~standard': ProjectSchema['~standard'] },
})

export const getEnvironmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      projectId: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'ownerId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'environmentId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: { '~standard': type(EnvironmentWithCursorSchema).array()['~standard'] },
})

export const postEnvironmentsHandler = defineHandler({
  json: { '~standard': EnvironmentPOSTInputSchema['~standard'] },
  response: { '~standard': EnvironmentSchema['~standard'] },
})

export const getEnvironmentsEnvironmentIdHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string' })['~standard'] },
  response: { '~standard': EnvironmentSchema['~standard'] },
})

export const deleteEnvironmentsEnvironmentIdHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string' })['~standard'] },
})

export const patchEnvironmentsEnvironmentIdHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string' })['~standard'] },
  json: { '~standard': EnvironmentPATCHInputSchema['~standard'] },
  response: { '~standard': EnvironmentSchema['~standard'] },
})

export const postEnvironmentsEnvironmentIdResourcesHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string' })['~standard'] },
  json: { '~standard': EnvironmentResourcesPOSTInputSchema['~standard'] },
  response: { '~standard': EnvironmentSchema['~standard'] },
})

export const deleteEnvironmentsEnvironmentIdResourcesHandler = defineHandler({
  param: { '~standard': type({ environmentId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      resourceIds: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').describe(
            'The ID of an env group, a service, a Postgres database, or a Redis instance',
          ),
        ).array(),
      ),
    })['~standard'],
  },
})

export const getEnvGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'ownerId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'environmentId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: { '~standard': type(EnvGroupMetaSchema).array()['~standard'] },
})

export const postEnvGroupsHandler = defineHandler({
  json: { '~standard': EnvGroupPOSTInputSchema['~standard'] },
  response: { '~standard': EnvGroupSchema['~standard'] },
})

export const getEnvGroupsEnvGroupIdHandler = defineHandler({
  param: { '~standard': type({ envGroupId: 'string' })['~standard'] },
  response: { '~standard': EnvGroupSchema['~standard'] },
})

export const deleteEnvGroupsEnvGroupIdHandler = defineHandler({
  param: { '~standard': type({ envGroupId: 'string' })['~standard'] },
})

export const patchEnvGroupsEnvGroupIdHandler = defineHandler({
  param: { '~standard': type({ envGroupId: 'string' })['~standard'] },
  json: { '~standard': EnvGroupPATCHInputSchema['~standard'] },
  response: { '~standard': EnvGroupSchema['~standard'] },
})

export const postEnvGroupsEnvGroupIdServicesServiceIdHandler = defineHandler({
  param: { '~standard': type({ envGroupId: 'string', serviceId: 'string' })['~standard'] },
  response: { '~standard': EnvGroupSchema['~standard'] },
})

export const deleteEnvGroupsEnvGroupIdServicesServiceIdHandler = defineHandler({
  param: { '~standard': type({ envGroupId: 'string', serviceId: 'string' })['~standard'] },
})

export const getEnvGroupsEnvGroupIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: { '~standard': type({ envGroupId: 'string', envVarKey: 'string' })['~standard'] },
  response: { '~standard': EnvVarSchema['~standard'] },
})

export const putEnvGroupsEnvGroupIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: { '~standard': type({ envGroupId: 'string', envVarKey: 'string' })['~standard'] },
  json: { '~standard': AddUpdateEnvVarInputSchema['~standard'] },
  response: { '~standard': EnvGroupSchema['~standard'] },
})

export const deleteEnvGroupsEnvGroupIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: { '~standard': type({ envGroupId: 'string', envVarKey: 'string' })['~standard'] },
})

export const getEnvGroupsEnvGroupIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: { '~standard': type({ envGroupId: 'string', envVarKey: 'string' })['~standard'] },
  response: { '~standard': SecretFileSchema['~standard'] },
})

export const putEnvGroupsEnvGroupIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: { '~standard': type({ envGroupId: 'string', envVarKey: 'string' })['~standard'] },
  json: { '~standard': type({ 'content?': 'string' })['~standard'] },
  response: { '~standard': EnvGroupSchema['~standard'] },
})

export const deleteEnvGroupsEnvGroupIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: { '~standard': type({ envGroupId: 'string', envVarKey: 'string' })['~standard'] },
})

export const getMaintenanceHandler = defineHandler({
  query: {
    '~standard': type({
      'resourceId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').describe(
            'The Id of a resource that can undergo maintenance (Id of a service, a Postgres instance, or a Redis instance)',
          ),
        ).array(),
      ),
      'ownerId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'state?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'scheduled' | 'in_progress' | 'user_fix_required' | 'cancelled' | 'succeeded' | 'failed'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      Paths1maintenance1MaintenanceRunIDGetResponses200ContentApplication1jsonSchema,
    ).array()['~standard'],
  },
})

export const getMaintenanceMaintenanceRunIDHandler = defineHandler({
  param: {
    '~standard': type({ maintenanceRunID: type('string').and(/^mrn-[0-9a-z]{20}$/) })['~standard'],
  },
  response: {
    '~standard': type({
      id: Paths1maintenance1MaintenanceRunIDGetParameters0Schema,
      type: 'string',
      scheduledAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'pendingMaintenanceBy?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'If present, the maintenance run cannot be scheduled for later than this date-time.',
      ),
      state: Paths1maintenanceGetParameters2SchemaItems,
      resourceId: Paths1maintenanceGetParameters0SchemaItems,
    })['~standard'],
  },
})

export const patchMaintenanceMaintenanceRunIDHandler = defineHandler({
  json: {
    '~standard': type({
      'scheduledAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The date-time at which the maintenance is scheduled to start. This must be before the pendingMaintenanceBy date-time.',
      ),
    })['~standard'],
  },
})

export const postMaintenanceMaintenanceRunIDTriggerHandler = defineHandler({})

export const getBuildSourcesHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ownerId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'projectId?': 'string',
      'includePreviews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        buildSource: Paths1buildSourcesPostResponses201ContentApplication1jsonSchema,
        cursor: 'string',
      }),
    ).array()['~standard'],
  },
})

export const postBuildSourcesHandler = defineHandler({
  json: {
    '~standard': type({
      ownerId: 'string',
      name: 'string',
      'projectId?': 'string',
      'git?': type({
        'branch?': 'string',
        'buildCommand?': 'string',
        'buildFilter?':
          Paths1buildSources1BuildSourceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesGitPropertiesBuildFilter,
        'dockerContext?': type('string').describe(
          'Directory passed to `docker build` as the build context, relative to the repository root. Only valid for the `docker` runtime. Defaults to ".".\n',
        ),
        'dockerfilePath?': 'string',
        runtime: type("'docker' | 'elixir' | 'go' | 'node' | 'python' | 'ruby' | 'rust'").describe(
          'Build runtime for the build source. Static sites are not supported for build sources.\n',
        ),
        'registryCredentialId?': 'string',
        'region?': type("'frankfurt' | 'oregon' | 'ohio' | 'singapore' | 'virginia'").describe(
          'Defaults to "oregon"',
        ),
        'repoUrl?': 'string',
        'rootDir?': 'string',
      }),
      'image?': type({ ownerId: 'string', 'registryCredentialId?': 'string', imageUrl: 'string' }),
      'serviceIds?': 'string[]',
      'envVars?': Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
      'secretFiles?': type(
        Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
      )
        .array()
        .describe("Secret files for the build source's build. Only valid for `git` sources.\n"),
      'envGroupIds?': type('string[]').describe(
        'IDs of env groups to link to the build source. Only valid for `git` sources; env groups must belong to the same workspace and must not be scoped to an environment.\n',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: Paths1buildSources1BuildSourceIdParameters0Schema,
      name: 'string',
      ownerId: type('string').describe('ID of the workspace this build source belongs to.'),
      'projectId?': type('string').describe(
        'ID of the project this build source is scoped to, if any.',
      ),
      'git?': Paths1buildSourcesPostRequestBodyContentApplication1jsonSchemaPropertiesGit.describe(
        'Present when the build source is currently build-based. Mutually exclusive with `image`.\n',
      ),
      'image?':
        Paths1buildSourcesPostRequestBodyContentApplication1jsonSchemaPropertiesImage.describe(
          'Present when the build source is currently image-based. Mutually exclusive with `git`.\n',
        ),
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      updatedAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      serviceLinks: type(type({ id: 'string', name: 'string' }))
        .array()
        .describe('Services currently linked to this build source.'),
    })['~standard'],
  },
})

export const getBuildSourcesBuildSourceIdHandler = defineHandler({
  param: { '~standard': type({ buildSourceId: 'string' })['~standard'] },
  response: {
    '~standard': Paths1buildSourcesPostResponses201ContentApplication1jsonSchema['~standard'],
  },
})

export const deleteBuildSourcesBuildSourceIdHandler = defineHandler({
  param: { '~standard': type({ buildSourceId: 'string' })['~standard'] },
})

export const patchBuildSourcesBuildSourceIdHandler = defineHandler({
  param: { '~standard': type({ buildSourceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'name?': 'string',
      'git?': type({
        'branch?': 'string',
        'buildCommand?': 'string',
        'buildFilter?': type({ paths: 'string[]', ignoredPaths: 'string[]' }).describe(
          'Glob patterns matched against files changed by a commit. When set, a commit only triggers a build when at least one changed file matches `paths` and none match `ignoredPaths`. Useful for monorepos where a single repo backs many services.\n',
        ),
        'dockerContext?': type('string').describe(
          'Directory passed to `docker build` as the build context, relative to the repository root. Only valid for the `docker` runtime.\n',
        ),
        'dockerfilePath?': 'string',
        'runtime?': type(
          "'docker' | 'elixir' | 'go' | 'node' | 'python' | 'ruby' | 'rust'",
        ).describe(
          'Build runtime for the build source. Static sites are not supported for build sources.\n',
        ),
        'registryCredentialId?': type('string').describe(
          'Optional reference to the registry credential for this build. Omit the field to leave the stored credential unchanged; send an empty string to clear it.\n',
        ),
        'region?': type("'frankfurt' | 'oregon' | 'ohio' | 'singapore' | 'virginia'").describe(
          'Region for the build. Honored only when this PATCH performs an image→build transition; rejected on a pure build patch (the cluster is pinned for an existing build), and must match the prior build region when switching back to build after time as an external image. Defaults to "oregon" for first-time builds.\n',
        ),
        'repoUrl?': 'string',
        'rootDir?': 'string',
      }),
      'image?': type({
        'imageUrl?': 'string',
        'registryCredentialId?': type('string').describe(
          'Optional reference to the registry credential passed to the image repository to retrieve this image. Omit the field to leave the stored credential unchanged; send an empty string to clear it.\n',
        ),
      }).describe(
        "Patch shape for a build source's image identity. Unset fields are left unchanged on the underlying image reference. ownerId is intentionally omitted — a build source's owner is fixed at creation, and changing the image's owner would amount to a different identity.\n",
      ),
    })['~standard'],
  },
  response: {
    '~standard': Paths1buildSourcesPostResponses201ContentApplication1jsonSchema['~standard'],
  },
})

export const getBuildSourcesBuildSourceIdBuildsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        build:
          Paths1buildSources1BuildSourceId1builds1BuildIdGetResponses200ContentApplication1jsonSchema,
        cursor: 'string',
      }),
    ).array()['~standard'],
  },
})

export const postBuildSourcesBuildSourceIdBuildsHandler = defineHandler({
  json: {
    '~standard': type({
      'clearCache?': type("'clear' | 'do_not_clear'").describe(
        "If `clear`, Render clears the build source's build cache before building. This can be useful if you're experiencing issues with your build.",
      ),
      'deploy?': type({
        serviceScope: type("'autodeploy_only' | 'none' | 'custom'").describe(
          'Which linked services the build deploys to:\n\n- `autodeploy_only`: every linked service with autodeploy on, including services set to deploy after CI checks pass. Services with autodeploy off do not get a deploy.\n- `none`: no services. The build runs and deploys nothing.\n- `custom`: the linked services in `serviceIds`, regardless of their autodeploy setting.\n',
        ),
        'serviceIds?': type('string[]').describe(
          'IDs of the linked services to deploy to. Required when `serviceScope` is `custom`, and not allowed with the other scopes. You must be authorized to trigger a deploy for each service that you include in this list.\n',
        ),
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(
      Paths1buildSources1BuildSourceId1builds1BuildIdGetResponses200ContentApplication1jsonSchema,
    ).and(
      type({
        deploys: type(type({ serviceId: 'string', deployId: 'string' }))
          .array()
          .describe('The deploys that the build started, one for each service.'),
        skippedServices: type(
          type({
            serviceId: 'string',
            reason: type("'suspended' | 'deploys_shut_off'").describe(
              "Why the service did not get a deploy:\n\n- `suspended`: the service is suspended.\n- `deploys_shut_off`: Render has temporarily paused deploys for the service's plan tier.\n",
            ),
          }),
        )
          .array()
          .describe(
            'Services in `deploy.serviceScope` that did not get a deploy, with the reason for each. The build still runs for the other services. For `autodeploy_only`, suspended services are not listed.\n',
          ),
      }),
    )['~standard'],
  },
})

export const getBuildSourcesBuildSourceIdBuildsBuildIdHandler = defineHandler({
  param: { '~standard': type({ buildId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      id: Paths1buildSources1BuildSourceId1builds1BuildIdParameters1Schema,
      buildSourceId: Paths1buildSources1BuildSourceIdParameters0Schema,
      'buildRun?': type({
        id: 'string',
        'status?': "'created' | 'inProgress' | 'succeeded' | 'failed' | 'canceled' | 'unknown'",
        'buildStartedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'buildFinishedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'runtime?': "'docker' | 'elixir' | 'go' | 'node' | 'python' | 'ruby' | 'rust'",
        'commitId?': 'string',
        'commitUrl?': 'string',
      }).describe(
        'The Render build run that produced this build. Present when the build source is currently build-based. Mutually exclusive with `image`.\n',
      ),
      'image?': type({
        'imageVersionId?': 'string',
        'SHA?': 'string',
        'ref?': 'string',
        'imageUrl?': 'string',
        'registryCredentialId?': 'string',
      }).describe(
        'Present when the build source is currently image-based. Mutually exclusive with `buildRun`.\n',
      ),
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      updatedAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'assetsDeletedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
})

export const getBuildSourcesBuildSourceIdEnvVarsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: { '~standard': type(EnvVarWithCursorSchema).array()['~standard'] },
})

export const putBuildSourcesBuildSourceIdEnvVarsHandler = defineHandler({
  json: {
    '~standard':
      Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema['~standard'],
  },
  response: { '~standard': type(EnvVarWithCursorSchema).array()['~standard'] },
})

export const getBuildSourcesBuildSourceIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: { '~standard': type({ envVarKey: 'string' })['~standard'] },
  response: { '~standard': EnvVarSchema['~standard'] },
})

export const putBuildSourcesBuildSourceIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: { '~standard': type({ envVarKey: 'string' })['~standard'] },
  json: { '~standard': AddUpdateEnvVarInputSchema['~standard'] },
  response: { '~standard': EnvVarSchema['~standard'] },
})

export const deleteBuildSourcesBuildSourceIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: { '~standard': type({ envVarKey: 'string' })['~standard'] },
})

export const getBuildSourcesBuildSourceIdSecretFilesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: { '~standard': type(SecretFileWithCursorSchema).array()['~standard'] },
})

export const putBuildSourcesBuildSourceIdSecretFilesHandler = defineHandler({
  json: {
    '~standard': type(
      Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
    ).array()['~standard'],
  },
  response: { '~standard': type(SecretFileWithCursorSchema).array()['~standard'] },
})

export const getBuildSourcesBuildSourceIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: { '~standard': type({ envVarKey: 'string' })['~standard'] },
  response: { '~standard': SecretFileSchema['~standard'] },
})

export const putBuildSourcesBuildSourceIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: { '~standard': type({ envVarKey: 'string' })['~standard'] },
  json: { '~standard': type({ 'content?': 'string' })['~standard'] },
  response: { '~standard': SecretFileSchema['~standard'] },
})

export const deleteBuildSourcesBuildSourceIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: { '~standard': type({ envVarKey: 'string' })['~standard'] },
})

export const postBuildSourcesBuildSourceIdEnvGroupsEnvGroupIdHandler = defineHandler({
  param: { '~standard': type({ envGroupId: 'string' })['~standard'] },
  response: { '~standard': EnvGroupSchema['~standard'] },
})

export const deleteBuildSourcesBuildSourceIdEnvGroupsEnvGroupIdHandler = defineHandler({
  param: { '~standard': type({ envGroupId: 'string' })['~standard'] },
})

export const getWebhooksHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
      'ownerId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type(WebhookWithCursorSchema).array()['~standard'] },
})

export const postWebhooksHandler = defineHandler({
  json: {
    '~standard': type({
      ownerId: type('string').describe(
        'The ID of the owner (team or personal user) whose resources should be returned',
      ),
      url: 'string',
      name: 'string',
      enabled: 'boolean',
      eventFilter: type(
        Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesType,
      )
        .array()
        .describe(
          'The event types that will trigger the webhook. An empty list means all event types will trigger the webhook.',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: Paths1webhooks1WebhookIdParameters0Schema,
      url: 'string',
      name: 'string',
      secret: 'string',
      enabled: 'boolean',
      eventFilter: Paths1webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventFilter,
    })['~standard'],
  },
})

export const getWebhooksWebhookIdHandler = defineHandler({
  param: {
    '~standard': type({ webhookId: type('string').and(/^whk-[0-9a-z]{20}$/) })['~standard'],
  },
  response: {
    '~standard': Paths1webhooksPostResponses201ContentApplication1jsonSchema['~standard'],
  },
})

export const deleteWebhooksWebhookIdHandler = defineHandler({
  param: {
    '~standard': type({ webhookId: type('string').and(/^whk-[0-9a-z]{20}$/) })['~standard'],
  },
})

export const patchWebhooksWebhookIdHandler = defineHandler({
  param: {
    '~standard': type({ webhookId: type('string').and(/^whk-[0-9a-z]{20}$/) })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': 'string',
      'url?': 'string',
      'enabled?': 'boolean',
      'eventFilter?':
        Paths1webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventFilter,
    })['~standard'],
  },
  response: {
    '~standard': Paths1webhooksPostResponses201ContentApplication1jsonSchema['~standard'],
  },
})

export const getWebhooksWebhookIdEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'sentBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'sentAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
      'cursor?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(WebhookEventWithCursorSchema).array()['~standard'] },
})

export const getWorkflowsHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ownerId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'workflowID?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'environmentId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: { '~standard': type(WorkflowWithCursorSchema).array()['~standard'] },
})

export const postWorkflowsHandler = defineHandler({
  json: {
    '~standard': type({
      name: 'string',
      ownerId: 'string',
      buildConfig: type({
        'branch?': type('string').describe('The branch to use for the build, if applicable.'),
        buildCommand: type('string').describe(
          'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
        ),
        repo: type('string')
          .and(/\S/)
          .describe('The repository URL to use for the build. Cannot be blank.'),
        'rootDir?': type('string').describe(
          'The root directory of the repository to use for the build, if applicable.',
        ),
        runtime:
          Paths1workflows1WorkflowIdPatchRequestBodyContentApplication1jsonSchemaPropertiesBuildConfigPropertiesRuntime,
      }),
      runCommand: type('string')
        .and(/\S/)
        .describe('The command to run the workflow. Cannot be blank.'),
      region: type("'frankfurt' | 'oregon' | 'ohio' | 'singapore' | 'virginia'").describe(
        'Defaults to "oregon"',
      ),
      'autoDeployTrigger?': type("'commit' | 'off' | 'checksPass'").describe(
        'Controls autodeploy behavior. "commit" deploys when a commit is pushed to the branch. "checksPass" waits for CI checks to pass before deploying. "off" disables autodeploy.',
      ),
      'envVars?': Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: 'string',
      name: 'string',
      ownerId: 'string',
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      updatedAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      buildConfig: Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesBuildConfig,
      runCommand: type('string').describe('Command to run the workflow.'),
      region: Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesRegion,
      'environmentId?': 'string',
      'slug?': 'string',
      'autoDeployTrigger?':
        Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
      'defaultVersionId?': type('string').describe(
        'ID of the workflow version that new task runs use by default. Omitted until a version has been registered.',
      ),
    })['~standard'],
  },
})

export const getWorkflowsWorkflowIdHandler = defineHandler({
  param: { '~standard': type({ workflowId: 'string' })['~standard'] },
  response: {
    '~standard': Paths1workflowsPostResponses201ContentApplication1jsonSchema['~standard'],
  },
})

export const deleteWorkflowsWorkflowIdHandler = defineHandler({
  param: { '~standard': type({ workflowId: 'string' })['~standard'] },
})

export const patchWorkflowsWorkflowIdHandler = defineHandler({
  param: { '~standard': type({ workflowId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'name?': 'string',
      'buildConfig?': type({
        'branch?': type('string').describe('The branch to use for the build, if applicable.'),
        'buildCommand?': type('string').describe(
          'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
        ),
        'repo?': type('string')
          .and(/\S/)
          .describe('The repository URL to use for the build. Cannot be blank.'),
        'rootDir?': type('string').describe(
          'The root directory of the repository to use for the build, if applicable.',
        ),
        'runtime?': type("'elixir' | 'go' | 'node' | 'python' | 'ruby'").describe(
          'The runtime environment for the workflow (e.g., node, python, etc.).',
        ),
      }).describe(
        "A partial update to a workflow's build config. Every field is optional; omitted fields are left unchanged.",
      ),
      'runCommand?': type('string')
        .and(/\S/)
        .describe('The command to run the workflow. Cannot be blank.'),
      'autoDeployTrigger?':
        Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
    })['~standard'],
  },
  response: {
    '~standard': Paths1workflowsPostResponses201ContentApplication1jsonSchema['~standard'],
  },
})

export const getWorkflowversionsHandler = defineHandler({
  query: {
    '~standard': type({
      'ownerId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'workflowID?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'workflowVersionId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: { '~standard': type(WorkflowVersionWithCursorSchema).array()['~standard'] },
})

export const postWorkflowversionsHandler = defineHandler({
  json: { '~standard': type({ workflowId: 'string', 'commit?': 'string' })['~standard'] },
})

export const getWorkflowversionsWorkflowVersionIdHandler = defineHandler({
  param: { '~standard': type({ workflowVersionId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      id: 'string',
      workflowId: 'string',
      name: 'string',
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      status:
        "'created' | 'building' | 'registering' | 'build_failed' | 'registration_failed' | 'ready'",
    })['~standard'],
  },
})

export const getTasksHandler = defineHandler({
  query: {
    '~standard': type({
      'ownerId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'taskSlug?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'workflowVersionId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'workflowId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: { '~standard': type(TaskWithCursorSchema).array()['~standard'] },
})

export const getTasksTaskIdHandler = defineHandler({
  param: { '~standard': type({ taskId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      id: 'string',
      name: 'string',
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'workflowId?': 'string',
      'workflowVersionId?': 'string',
    })['~standard'],
  },
})

export const getTaskRunsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
      'rootTaskRunId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ownerId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type(TaskRunWithCursorSchema).array()['~standard'] },
})

export const postTaskRunsHandler = defineHandler({
  json: {
    '~standard': type({
      task: type('string')
        .and(/\S/)
        .describe(
          'A task slug in the format workflow-slug/task-name. An optional version can be appended (workflow-slug/task-name:version). If no version is provided, the latest version is used. Cannot be blank.',
        ),
      input: type(type('unknown[]').describe('Positional arguments passed to the task function'))
        .or(
          type({ '[string]': 'unknown' }).describe(
            'Named parameters passed to the task function as keyword arguments',
          ),
        )
        .describe(
          'Input data for a task. Can be either an array (for positional arguments) or an object (for named parameters).',
        ),
      'idempotencyKey?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          "A client-generated key that makes starting a task run safe to retry. Repeating a request with the same key within 24 hours returns the task run that the first request started instead of starting another one; the repeated request's input is ignored. Keys are scoped to a workflow. Omit the key to always start a new run.",
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: 'string',
      taskId: 'string',
      status: Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
      'startedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'completedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      parentTaskRunId: 'string',
      'parentTaskAttempt?': type('number.integer').describe(
        'The 0-indexed attempt of the parent task run that spawned this task run. Omitted for root task runs and for task runs created before this field was introduced.',
      ),
      rootTaskRunId: 'string',
      retries: 'number.integer',
      attempts: type(
        type({
          'taskRunId?': type('string').describe('The ID of the task run this attempt belongs to.'),
          attempt: type('number.integer').describe('The 0-indexed attempt number.'),
          status:
            Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
          'enqueuedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          startedAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'completedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      ).array(),
    })['~standard'],
  },
})

export const getTaskRunsEventsHandler = defineHandler({
  query: {
    '~standard': type({
      taskRunIds: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'accept?': "'text/event-stream'" })['~standard'] },
})

export const getTaskRunsTaskRunIdHandler = defineHandler({
  param: { '~standard': type({ taskRunId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      id: 'string',
      taskId: 'string',
      status:
        "'pending' | 'running' | 'completed' | 'succeeded' | 'failed' | 'canceled' | 'paused' | 'suspended' | 'sleeping'",
      results: 'unknown[]',
      'error?': type('string').describe('Error message if the task run failed.'),
      'startedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'completedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      input: Paths1taskRunsPostRequestBodyContentApplication1jsonSchemaPropertiesInput,
      parentTaskRunId: 'string',
      'parentTaskAttempt?': type('number.integer').describe(
        'The 0-indexed attempt of the parent task run that spawned this task run. Omitted for root task runs and for task runs created before this field was introduced.',
      ),
      rootTaskRunId: 'string',
      retries: 'number.integer',
      attempts: type(
        type({
          'taskRunId?': type('string').describe('The ID of the task run this attempt belongs to.'),
          attempt: type('number.integer').describe('The 0-indexed attempt number.'),
          status:
            Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
          'enqueuedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          startedAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'completedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'error?': type('string').describe('Error message if the task attempt failed.'),
          'results?':
            Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesResults,
        }),
      ).array(),
    })['~standard'],
  },
})

export const deleteTaskRunsTaskRunIdHandler = defineHandler({
  param: { '~standard': type({ taskRunId: 'string' })['~standard'] },
})

export const getFlowsHandler = defineHandler({
  query: {
    '~standard': type({
      'ownerId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'flowSlug?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: { '~standard': type(FlowWithCursorSchema).array()['~standard'] },
})

export const getFlowsFlowIdHandler = defineHandler({
  param: { '~standard': type({ flowId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      id: 'string',
      name: 'string',
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'workflowId?': 'string',
      'workflowVersionId?': 'string',
    })['~standard'],
  },
})

export const getFlowRunsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
      'flowId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'pending' | 'running' | 'succeeded' | 'failed' | 'canceled' | 'paused' | 'suspended' | 'sleeping'",
          ).describe('The status of a flow run.'),
        ).array(),
      ),
      'ownerId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type(FlowRunWithCursorSchema).array()['~standard'] },
})

export const postFlowRunsHandler = defineHandler({
  json: {
    '~standard': type({
      flow: type('string')
        .and(/\S/)
        .describe(
          'A flow slug in the format workflow-slug/flow-name. An optional version can be appended (workflow-slug/flow-name:version). If no version is provided, the latest version is used. Cannot be blank.',
        ),
      input: type(type('unknown[]').describe('Positional arguments passed to the flow function'))
        .or(
          type({ '[string]': 'unknown' }).describe(
            'Named parameters passed to the flow function as keyword arguments',
          ),
        )
        .describe(
          'Input data for a flow. Can be either an array (for positional arguments) or an object (for named parameters).',
        ),
      'idempotencyKey?':
        Paths1taskRunsPostRequestBodyContentApplication1jsonSchemaPropertiesIdempotencyKey,
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: 'string',
      flowId: 'string',
      status: Paths1flowRunsGetParameters4SchemaItems,
      'startedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'completedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
})

export const getFlowRunsFlowRunIdHandler = defineHandler({
  param: { '~standard': type({ flowRunId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      id: 'string',
      flowId: 'string',
      status: Paths1flowRunsGetParameters4SchemaItems,
      'startedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'completedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      input: Paths1flowRunsPostRequestBodyContentApplication1jsonSchemaPropertiesInput,
      results: 'unknown[]',
      'error?': type('string').describe('Error message if the flow run failed.'),
      'errorDetails?': type({
        code: "'flow_determinism_error' | 'flow_step_limit_exceeded' | 'flow_payload_too_large' | 'flow_history_too_large'",
        message: 'string',
        'seq?': 'number.integer',
        'subKey?': 'string',
        'flowAttempt?': 'number.integer',
        'kind?': "'input_hash' | 'type' | 'unknown_type'",
        'expected?': 'string',
        'actual?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'value?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
      attempts: type(
        type({
          attempt: type('number.integer').describe('The 0-indexed attempt number.'),
          status: Paths1flowRunsGetParameters4SchemaItems,
          'startedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'completedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'error?': type('string').describe('Error message if the attempt failed.'),
        }),
      )
        .array()
        .describe(
          "The flow run's attempts. A flow run gets a new attempt when it resumes after its process is interrupted; it replays completed steps instead of rerunning them.",
        ),
    })['~standard'],
  },
})

export const deleteFlowRunsFlowRunIdHandler = defineHandler({
  param: { '~standard': type({ flowRunId: 'string' })['~standard'] },
})

export const postFlowRunsFlowRunIdSignalsChannelNameHandler = defineHandler({
  param: {
    '~standard': type({
      channelName: type('string')
        .and(/^[A-Za-z0-9 ._-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'payload?': type('unknown | null').describe(
        'The JSON value the flow receives with the signal, up to 250 KB once whitespace is removed. Omit it, or send null, to deliver a signal with no value.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      flowRunId: 'string',
      channelName: 'string',
      id: type('string').describe('The ID of the delivered signal.'),
    })['~standard'],
  },
})

export const getFlowRunsFlowRunIdStepsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      steps: type(
        type({
          seq: type('number.integer >= 0').describe(
            "The step's position in the flow run. Steps are numbered densely in the order the flow started them.",
          ),
          stepKey: type('string').describe("The SDK's key for the step."),
          'name?': type('string').describe(
            "For inline steps, the function's name. For detached steps, the task's registered name. Omitted for sleep steps.",
          ),
          type: Paths1flowRuns1FlowRunId1steps1StepSeqGetResponses200ContentApplication1jsonSchemaPropertiesType,
          status:
            Paths1flowRuns1FlowRunId1steps1StepSeqGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
          startedAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'completedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'wakeAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('For sleep steps, when the sleep ends.'),
          'childTaskRunId?': type('string').describe(
            'For detached steps, the ID of the task run the step started.',
          ),
        }),
      ).array(),
      'cursor?': type('string').describe(
        'Pass as the `cursor` query parameter to fetch the next page. Absent on the last page.',
      ),
      hasMore: type('boolean').describe('Whether another page of steps follows this one.'),
    })['~standard'],
  },
})

export const getFlowRunsFlowRunIdStepsStepSeqHandler = defineHandler({
  param: {
    '~standard': type({
      stepSeq: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'stepKey?': 'string',
      'includeAttempts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'failedAttempts?': type(
        Paths1flowRuns1FlowRunId1steps1StepSeq1attempts1AttemptGetResponses200ContentApplication1jsonSchemaAllOf0,
      ).array(),
      seq: type('number.integer >= 0').describe(
        "The step's position in the flow run. Steps are numbered densely in the order the flow started them.",
      ),
      stepKey: type('string').describe("The SDK's key for the step."),
      'name?': type('string').describe(
        "For inline steps, the function's name. For detached steps, the task's registered name. Omitted for sleep steps.",
      ),
      type: type("'inline' | 'detached' | 'sleep'").describe(
        "The kind of step. `inline` runs a function inside the flow's process and retries in place. `detached` runs a registered task as its own task run. `sleep` is a durable sleep.",
      ),
      status: type("'running' | 'succeeded' | 'failed'").describe(
        '`running` until the step records an outcome, then `succeeded` or `failed`.',
      ),
      startedAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'completedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'wakeAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('For sleep steps, when the sleep ends.'),
      'childTaskRunId?': type('string').describe(
        'For detached steps, the ID of the task run the step started.',
      ),
      'input?': type('unknown').describe(
        "The step's input. For detached steps, the input of the child task run.",
      ),
      'result?': type('unknown | null').describe(
        "The step's result. Present only when the step succeeded; null when the step returned no value.",
      ),
      'error?': type('string').describe('Error message if the step failed.'),
    })['~standard'],
  },
})

export const getFlowRunsFlowRunIdStepsStepSeqAttemptsAttemptHandler = defineHandler({
  param: {
    '~standard': type({
      attempt: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 4294967295n || ctx.mustBe('at most 4294967295')),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        attempt: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 4294967295n || ctx.mustBe('at most 4294967295')),
        flowAttempt: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 4294967295n || ctx.mustBe('at most 4294967295')),
        startedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        completedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'retryAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ).and(type({ error: 'string' }))['~standard'],
  },
})

export const getSandboxesHandler = defineHandler({
  query: {
    '~standard': type({
      ownerId: 'string',
      'sandboxGroupId?': type('string')
        .and(/^sbg-[0-9a-v]{20}$/)
        .describe('The ID of the sandbox group.'),
      'name?': 'string',
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'creating' | 'running' | 'suspending' | 'suspended' | 'resuming' | 'errored' | 'terminated'",
          ).describe("The sandbox's current status."),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type(SandboxWithCursorSchema).array()['~standard'] },
})

export const postSandboxesHandler = defineHandler({
  json: {
    '~standard': type({
      ownerId: type('string').describe('The ID of the workspace the sandbox belongs to.'),
      'sandboxGroupId?': Paths1sandboxesGetParameters1Schema.describe(
        "The ID of the sandbox group to create the sandbox in. Defaults to the workspace's default group.",
      ),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'A label for the sandbox, such as `my-agent`, up to 64 characters. Names do not have to be unique; use the sandbox ID to identify a specific sandbox. Must not start with `sbx-`.\n',
        ),
      'networkPolicy?': type({
        'type?': type("'allow-all' | 'deny-all' | 'allow-list'")
          .describe(
            'How Render handles outbound traffic from the sandbox. The `allow-list` policy requires `rules`.',
          )
          .describe(
            "How Render handles outbound traffic from the sandbox. The `allow-list` policy requires `rules`. Required unless `default` is provided. If `networkPolicy` is omitted, defaults to `allow-all`, or to the source sandbox's policy when creating a sandbox from a snapshot.\n",
          ),
        'default?':
          Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesTypeAllOf0.describe(
            'A deprecated alias for `type`. Use `type` instead.',
          ),
        'rules?': type(
          type(
            type({
              domain: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'),
                )
                .describe(
                  'The hostname this rule allows, up to 253 characters. Matching is exact: `foo.local` does not match `api.foo.local`. Use a separate rule or `*.foo.local` for subdomains. A wildcard is allowed only as the leftmost label.\n',
                ),
              'protocol?': type("'https'").describe(
                'The protocol allowed for this destination. Defaults to `https`. The `allow-list` policy blocks outbound traffic that uses other protocols.',
              ),
            }).describe(
              'A destination that sandboxes can access when the network policy is `allow-list`.',
            ),
          ).array(),
        )
          .and(type('unknown[] <= 100'))
          .describe(
            'Destinations the sandbox may reach, required when the policy is `allow-list` and rejected otherwise. Each domain may be listed once.\n',
          ),
      }).describe(
        'The outbound traffic policy to apply to the sandbox. Provide `type` or its deprecated alias `default`. If both are provided, they must match.\n',
      ),
      'plan?': type(
        type("'starter' | 'standard' | 'pro' | '1c-2g' | '2c-4g' | '4c-8g' | '8c-16g'").describe(
          'The compute plan for the sandbox. The `starter`, `standard`, and `pro` plans are deprecated.',
        ),
      )
        .or('string')
        .describe('The compute plan for the sandbox. See `sandboxPlan` for known values.'),
      'timeoutSeconds?': type('number.integer').describe(
        "The maximum time the sandbox can run continuously, in seconds. The sandbox terminates when this time elapses. If the sandbox is suspended and later resumed, this timeout restarts.\n\nUse 0 to disable the runtime timeout. Positive values must be between 60 and 2592000 (30 days). Defaults to 86400, or to the source sandbox's runtime timeout when creating a sandbox from a snapshot.\n",
      ),
      'idleTimeoutSeconds?': type('number.integer >= 0 & number.integer <= 86400').describe(
        "The number of seconds of inactivity before Render suspends the sandbox. Use 0 to disable automatic idle suspension. Positive values must be between 60 and 86400. Defaults to 900, or to the source sandbox's idle timeout when creating a sandbox from a snapshot.\n",
      ),
      'env?': type({ '[string]': 'string' }).describe(
        'The environment variables to set when creating the sandbox.',
      ),
      'snapshotId?':
        Paths1sandboxGroups1SandboxGroupId1snapshots1SnapshotIdParameters1Schema.describe(
          "The ID of the snapshot to create the sandbox from instead of the base image. The snapshot must be `available` and belong to the same sandbox group. For a `runtime` snapshot, `plan` must match the snapshot's plan. The new sandbox inherits the source sandbox's network policy, timeout, and idle timeout. Provide `networkPolicy`, `timeoutSeconds`, or `idleTimeoutSeconds` to override these settings.\n",
        ),
      'snapshotName?':
        Paths1sandboxes1SandboxId1snapshotsPostRequestBodyContentApplication1jsonSchemaPropertiesName.describe(
          'The name of the snapshot to create the sandbox from. Uses the most recently created snapshot with this name in the sandbox group that is `available` and unexpired. Cannot be combined with `snapshotId`. The same restore requirements as `snapshotId` apply.\n',
        ),
      'buildId?': Paths1sandboxGroups1SandboxGroupId1builds1BuildIdParameters1Schema.describe(
        'The ID of the build to create the sandbox from instead of the base image. The build must have succeeded and belong to the same sandbox group. Cannot be combined with `buildName`, `snapshotId`, or `snapshotName`.\n',
      ),
      'buildName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The name of the build to create the sandbox from instead of the base image. Uses the newest successful build with this name in the sandbox group. Cannot be combined with `buildId`, `snapshotId`, or `snapshotName`.\n',
        ),
    }).describe(
      'The sandbox to create, including its compute plan, network policy, and optional source build or snapshot.',
    )['~standard'],
  },
  response: {
    '~standard': type(
      type({
        id: Paths1sandboxes1SandboxIdParameters0Schema,
        'name?': type('string | null').describe('The label set when the sandbox was created.'),
        'sandboxGroupId?': Paths1sandboxesGetParameters1Schema.describe(
          'The ID of the sandbox group this sandbox belongs to.',
        ),
        status: Paths1sandboxesGetParameters5SchemaItems,
        plan: type(Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesPlanAnyOf0)
          .or('string')
          .describe("The sandbox's compute plan. See `sandboxPlan` for known values."),
        networkPolicy: type({
          type: Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesTypeAllOf0.describe(
            'How Render handles outbound traffic from the sandbox. The `allow-list` policy requires `rules`.',
          ),
          'default?':
            Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesTypeAllOf0.describe(
              'A deprecated alias for `type`, returned with the same value. Read `type` instead.',
            ),
          'rules?': type(
            type(
              Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesRulesItems,
            ).array(),
          )
            .and(type('unknown[] <= 100'))
            .describe(
              'Destinations the sandbox may reach, present when `type` is `allow-list` and absent otherwise. Each domain may be listed once.\n',
            ),
        }).describe('The policy that controls outbound traffic from the sandbox.'),
        region: type('string').describe('The Render region where the sandbox runs.'),
        timeoutSeconds: type('number.integer').describe(
          'The maximum time the sandbox can run continuously, in seconds. The sandbox terminates when this time elapses. If the sandbox is suspended and later resumed, this timeout restarts. A value of 0 disables the runtime timeout.\n',
        ),
        idleTimeoutSeconds: type('number.integer').describe(
          'The number of seconds of inactivity before Render suspends the sandbox. A value of 0 disables automatic idle suspension.',
        ),
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The timestamp when the sandbox was created, in ISO 8601 format.'),
        'terminatedAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'The timestamp when the sandbox was terminated, in ISO 8601 format. Null if the sandbox has not been terminated.',
          ),
      }).describe(
        'An isolated compute environment for running code, executing commands, and transferring files.',
      ),
    ).and(type({}))['~standard'],
  },
})

export const getSandboxesSandboxIdHandler = defineHandler({
  param: {
    '~standard': type({
      sandboxId: type('string')
        .and(/^sbx-[0-9a-v]{25}$/)
        .describe('The ID of the sandbox.'),
    })['~standard'],
  },
  query: { '~standard': type({ 'ownerId?': 'string' })['~standard'] },
  response: {
    '~standard': Paths1sandboxesPostResponses201ContentApplication1jsonSchema['~standard'],
  },
})

export const getSandboxesSandboxIdExecsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    })['~standard'],
  },
  response: { '~standard': type(ExecutionWithCursorSchema).array()['~standard'] },
})

export const getSandboxesSandboxIdExecsExecIdHandler = defineHandler({
  param: {
    '~standard': type({
      execId: type('string')
        .and(/^exe-[0-9a-v]{20}$/)
        .describe('The ID of the sandbox execution.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: Paths1sandboxes1SandboxId1execs1ExecIdParameters1Schema,
      sandboxId: Paths1sandboxes1SandboxIdParameters0Schema,
      type: type("'runs' | 'files'").describe(
        'Whether the execution is a command run or a file transfer.',
      ),
      operation: type("'sync' | 'stream' | 'upload' | 'download'").describe(
        'The command run or file transfer operation authorized by the connect token.',
      ),
      'command?': type('string').describe(
        'The command run in the sandbox, or the target path for a file transfer. Command text may be redacted or truncated. Omitted if you do not have permission to view execution commands.\n',
      ),
      userId: type('string').describe('The ID of the user the execution token was created for.'),
      startedAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the execution token was created, in ISO 8601 format.'),
      'stoppedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The timestamp when the execution stopped, in ISO 8601 format. Omitted until a result is available.',
      ),
      'exitCode?': type('number.integer').describe(
        'The execution exit code. Omitted until a result is available.',
      ),
    }).describe(
      'A record of a command run or file transfer in a sandbox. `startedAt` records when the connect token was created. The command can appear while the execution is running. `stoppedAt` and `exitCode` are omitted until Render receives the result or finalizes the execution when the sandbox stops.\n',
    )['~standard'],
  },
})

export const postSandboxesSandboxIdTerminateHandler = defineHandler({})

export const postSandboxesSandboxIdSuspendHandler = defineHandler({})

export const postSandboxesSandboxIdSnapshotsHandler = defineHandler({
  json: {
    '~standard': type({
      'kind?':
        Paths1sandboxes1SandboxId1snapshotsPostResponses202ContentApplication1jsonSchemaPropertiesKind.describe(
          'The state to capture in the snapshot. Defaults to `runtime`.',
        ),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'A case-sensitive name for snapshots in a sandbox group, up to 64 characters. Must not start with `snp-`. Multiple snapshots can share a name. When creating a sandbox by snapshot name, Render uses the most recently created snapshot with that name that is `available` and unexpired.\n',
        ),
      'ttlSeconds?': type('number.integer >= 0').describe(
        "The snapshot's lifetime after its last use, in seconds. Creating a sandbox from this snapshot resets its remaining lifetime to this duration. Use 0 to keep the snapshot until you delete it. Defaults to Render's snapshot lifetime. Cannot be combined with `expiresAt`.\n",
      ),
      'expiresAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The expiration timestamp, in ISO 8601 format. Deprecated; use `ttlSeconds` instead. Must be in the future. Render sets the snapshot lifetime to the duration between the request and this timestamp.\n',
      ),
    }).describe('The settings for the sandbox snapshot to capture.')['~standard'],
  },
  response: {
    '~standard': type({
      id: Paths1sandboxGroups1SandboxGroupId1snapshots1SnapshotIdParameters1Schema,
      sandboxGroupId: Paths1sandboxesGetParameters1Schema,
      sourceSandboxId: Paths1sandboxes1SandboxIdParameters0Schema.describe(
        'The ID of the sandbox this snapshot was captured from, recorded for reference.',
      ),
      'name?': type(
        Paths1sandboxes1SandboxId1snapshotsPostRequestBodyContentApplication1jsonSchemaPropertiesName,
      )
        .or('null')
        .describe(
          'The name assigned when the snapshot was created. Cannot be changed. Null if no name was provided.',
        ),
      kind: type("'filesystem' | 'runtime'").describe(
        'The state to capture. A `filesystem` snapshot captures the writable filesystem and can be restored to any plan. A `runtime` snapshot also captures memory and CPU state and must be restored to the source sandbox plan.\n',
      ),
      status: Paths1sandboxGroups1SandboxGroupId1snapshotsGetParameters4SchemaItems,
      plan: type(Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesPlanAnyOf0)
        .or('string')
        .describe(
          "The source sandbox's compute plan when the snapshot was captured. See `sandboxPlan` for known values.",
        ),
      requestedAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the snapshot was requested, in ISO 8601 format.'),
      'capturedAt?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'The timestamp when capture completed, in ISO 8601 format. Null until the snapshot is `available`.',
        ),
      expiresAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The timestamp after which the snapshot can no longer be retrieved or restored, in ISO 8601 format. Each time you create a sandbox from this snapshot, Render resets its expiration to `ttlSeconds` seconds after that use. For snapshots with no expiration (`ttlSeconds: 0`), this is `9999-12-31T23:59:59Z`.\n',
      ),
      'ttlSeconds?': type('number.integer >= 0').describe(
        "The snapshot's lifetime after its last use, in seconds. A value of 0 means the snapshot does not expire. If omitted, Render's default snapshot lifetime applies.\n",
      ),
      'sizeBytes?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .or('null')
        .describe('The size of the snapshot, in bytes. Null until the snapshot is `available`.'),
      'error?': type('string | null').describe(
        'The reason the snapshot failed. Null unless its status is `failed`.',
      ),
    }).describe('A saved filesystem or runtime state that can be used to create another sandbox.')[
      '~standard'
    ],
  },
})

export const postSandboxesSandboxIdRunsOperationTokenHandler = defineHandler({
  param: { '~standard': type({ operation: "'sync' | 'stream'" })['~standard'] },
  response: {
    '~standard': type({
      executionId: type('string').describe('The ID of the sandbox execution.'),
      token: type('string').describe(
        'A short-lived bearer token that authorizes only the requested operation on this sandbox.',
      ),
      uri: type('string.url').describe(
        'The URL to send the authorized command run or file transfer request to.',
      ),
      method: type('string').describe('The HTTP method to use when sending the request to `uri`.'),
      expiresAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The timestamp when the token expires, in ISO 8601 format. Start the authorized operation before this time.',
      ),
    }).describe(
      'A short-lived connect token and the URL to use it with. Send the request to `uri` using `method`, with `token` as the bearer token. Include a request body if the operation requires one.\n',
    )['~standard'],
  },
})

export const postSandboxesSandboxIdFilesOperationTokenHandler = defineHandler({
  param: { '~standard': type({ operation: "'upload' | 'download'" })['~standard'] },
  query: { '~standard': type({ path: 'string' })['~standard'] },
  response: {
    '~standard':
      Paths1sandboxes1SandboxId1runs1Operation1tokenPostResponses201ContentApplication1jsonSchema[
        '~standard'
      ],
  },
})

export const getSandboxGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      ownerId: 'string',
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    })['~standard'],
  },
  response: { '~standard': type(SandboxGroupWithCursorSchema).array()['~standard'] },
})

export const postSandboxGroupsHandler = defineHandler({
  json: {
    '~standard': type({
      ownerId: type('string').describe('The ID of the workspace to create the sandbox group in.'),
      name: type('string').describe(
        "The sandbox group's name. Must be unique within the workspace.",
      ),
      'region?': type('string').describe(
        "The Render region where the group's sandboxes run. Defaults to `oregon`.",
      ),
      'environmentId?': type('string').describe(
        "The ID of an environment in the workspace to create the group in. If you omit it, the group isn't in a project. Creating a group in a protected environment requires an admin.",
      ),
    }).describe('The sandbox group to create.')['~standard'],
  },
  response: {
    '~standard': type({
      id: Paths1sandboxesGetParameters1Schema,
      ownerId: type('string').describe('The ID of the workspace this group belongs to.'),
      name: type('string').describe("The sandbox group's name."),
      region: type('string').describe("The Render region where the group's sandboxes run."),
      isDefault: type('boolean').describe(
        "Whether this is the workspace's default sandbox group. Create requests that omit `sandboxGroupId` use this group.",
      ),
      'environmentId?': type('string | null').describe(
        "The ID of the environment that contains this group. Null if the group isn't in a project. To move a group, add it to or remove it from an environment with `/environments/{environmentId}/resources`.",
      ),
      concurrencyLimit: type('number.integer >= 1').describe(
        "The maximum number of active sandboxes allowed in this group, capped by Render's limit for the workspace.",
      ),
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the sandbox group was created, in ISO 8601 format.'),
      updatedAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the sandbox group was last updated, in ISO 8601 format.'),
    }).describe(
      'A group of sandboxes in a workspace that share a region, concurrency limit, and credentials.',
    )['~standard'],
  },
})

export const getSandboxGroupsSandboxGroupIdHandler = defineHandler({
  param: {
    '~standard': type({ sandboxGroupId: Paths1sandboxesGetParameters1Schema })['~standard'],
  },
  response: {
    '~standard': Paths1sandboxGroupsPostResponses201ContentApplication1jsonSchema['~standard'],
  },
})

export const patchSandboxGroupsSandboxGroupIdHandler = defineHandler({
  param: {
    '~standard': type({ sandboxGroupId: Paths1sandboxesGetParameters1Schema })['~standard'],
  },
  json: {
    '~standard': type({
      concurrencyLimit: type('number.integer >= 1').describe(
        "The maximum number of active sandboxes allowed in this group. Must be at least 1. Render caps this value at the workspace's limit and returns the effective limit. Lowering the limit does not stop existing sandboxes.\n",
      ),
    }).describe("The sandbox group's concurrency settings to update.")['~standard'],
  },
  response: {
    '~standard': Paths1sandboxGroupsPostResponses201ContentApplication1jsonSchema['~standard'],
  },
})

export const getSandboxGroupsSandboxGroupIdCredentialsHandler = defineHandler({
  response: {
    '~standard': type(
      type(
        Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
      ).array(),
    ).and(type('unknown[] <= 25'))['~standard'],
  },
})

export const postSandboxGroupsSandboxGroupIdCredentialsHandler = defineHandler({
  json: {
    '~standard': type({
      id: Paths1sandboxGroups1SandboxGroupId1credentials1CredentialIdParameters1Schema,
      domain: type('string').describe(
        'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported.\n',
      ),
      value: type('string')
        .narrow((data, ctx) => [...data].length <= 5120 || ctx.mustBe('at most 5120 characters'))
        .describe('The secret value to store, up to 5 KiB (5120 UTF-8 bytes).'),
      'enabled?': type('boolean').describe(
        'Whether this credential is enabled for injection. Defaults to `true`.',
      ),
      'methods?': type('string[]').describe(
        'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. Omit or provide an empty list to match any method.\n',
      ),
      'paths?': type('string[]').describe(
        'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. Omit or provide an empty list to match any path.\n',
      ),
      injection: type({
        type: type("'header' | 'basic' | 'cookie' | 'query'").describe(
          'How Render adds the credential to a matching request. For `basic`, the value after applying `template` must have the form `username:password`. Do not provide `name`.\n',
        ),
        'name?': type('string').describe(
          'The header, cookie, or query parameter to set. Required for `header`, `cookie`, and `query`. Headers that control routing or connection behavior cannot be used.\n',
        ),
        'template?': type('string').describe(
          'A template containing 1–5 occurrences of `${SECRET}`, such as `Bearer ${SECRET}`. Render replaces each occurrence with the secret value. Omit to use the secret value without a template.\n',
        ),
      }).describe('Settings for injecting the secret value into matching outbound HTTPS requests.'),
    }).describe(
      'The credential configuration to create, including request matching and injection settings.',
    )['~standard'],
  },
  response: {
    '~standard': type({
      id: Paths1sandboxGroups1SandboxGroupId1credentials1CredentialIdParameters1Schema,
      domain: type('string').describe(
        'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported.\n',
      ),
      'version?':
        Paths1sandboxGroups1SandboxGroupId1credentials1CredentialId1versionsGetResponses200ContentApplication1jsonSchemaItems,
      enabled: type('boolean').describe('Whether this credential is enabled for injection.'),
      methods: type('string[]').describe(
        'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. An empty list matches any method.\n',
      ),
      paths: type('string[]').describe(
        'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. An empty list matches any path.\n',
      ),
      injection:
        Paths1sandboxGroups1SandboxGroupId1credentialsPostRequestBodyContentApplication1jsonSchemaPropertiesInjection,
    }).describe(
      'A credential configured for injection into matching outbound HTTPS requests from sandboxes in one sandbox group. Each credential stores its own secret value. These endpoints do not return secret values, including to admins.\n\nCredential injection supports HTTPS requests on port 443. Avoid overlapping credential configurations for the same hostname. Multiple matching credentials are not combined.\n',
    )['~standard'],
  },
})

export const getSandboxGroupsSandboxGroupIdCredentialsCredentialIdHandler = defineHandler({
  param: {
    '~standard': type({
      credentialId: type('string')
        .and(/^[A-Za-z0-9._~-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
        ),
    })['~standard'],
  },
  response: {
    '~standard':
      Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema[
        '~standard'
      ],
  },
})

export const deleteSandboxGroupsSandboxGroupIdCredentialsCredentialIdHandler = defineHandler({
  param: {
    '~standard': type({
      credentialId: type('string')
        .and(/^[A-Za-z0-9._~-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
        ),
    })['~standard'],
  },
})

export const patchSandboxGroupsSandboxGroupIdCredentialsCredentialIdHandler = defineHandler({
  param: {
    '~standard': type({
      credentialId: type('string')
        .and(/^[A-Za-z0-9._~-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
        ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'value?': type('string')
        .narrow((data, ctx) => [...data].length <= 5120 || ctx.mustBe('at most 5120 characters'))
        .describe(
          'The replacement secret value, up to 5 KiB (5120 UTF-8 bytes). Requires an admin. Omit to preserve the current value.',
        ),
      'domain?': type('string').describe(
        'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported. Omit to preserve the current hostname.\n',
      ),
      'enabled?': type('boolean').describe(
        'Whether this credential is enabled for injection. Omit to preserve the current setting.',
      ),
      'methods?': type('string[]').describe(
        'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. An empty list matches any method. Omit to preserve the current filter.\n',
      ),
      'paths?': type('string[]').describe(
        'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. An empty list matches any path. Omit to preserve the current filter.\n',
      ),
      'injection?':
        Paths1sandboxGroups1SandboxGroupId1credentialsPostRequestBodyContentApplication1jsonSchemaPropertiesInjection,
    }).describe(
      'The credential settings to update. Omitted top-level fields keep their current values. Providing `injection` replaces the entire object. Its `template` defaults to `${SECRET}` when omitted. Empty `methods` or `paths` lists remove those filters. Developers can update `injection`, `methods`, `paths`, and `enabled`. Changing `domain` or `value` requires an admin.\n\nChanges to routing, injection, or enabled state create a new version. Setting `value` creates a new version even if the secret value is unchanged. The credential ID cannot be changed.\n',
    )['~standard'],
  },
  response: {
    '~standard':
      Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema[
        '~standard'
      ],
  },
})

export const getSandboxGroupsSandboxGroupIdCredentialsCredentialIdVersionsHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            'The ID of the credential version. Each new version receives a higher ID, including versions created by a restore.',
          ),
        updatedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The timestamp when this credential version was created, in ISO 8601 format.'),
        updatedBy: type('string').describe(
          'The ID of the authenticated identity that created this credential version.',
        ),
        fingerprint: type('string')
          .and(/^[0-9a-f]{64}$/)
          .describe(
            'A fingerprint of the routing settings, injection settings, and secret value. Matching fingerprints identify equivalent credential configurations within the same sandbox group. Fingerprints cannot be compared across groups.\n',
          ),
        'restoredFromVersionId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            'The ID of the credential version restored to create this version. Omitted for versions created by a create or update request.',
          ),
      }).describe(
        'Metadata for a credential version. These endpoints do not return secret values.',
      ),
    ).array()['~standard'],
  },
})

export const postSandboxGroupsSandboxGroupIdCredentialsCredentialIdRestoreHandler = defineHandler({
  json: {
    '~standard': type({
      versionId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .describe('The ID of a retained credential version to restore as a new current version.'),
    }).describe('The retained credential version to restore.')['~standard'],
  },
  response: {
    '~standard':
      Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema[
        '~standard'
      ],
  },
})

export const getSandboxGroupsSandboxGroupIdBuildsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
      'name?': 'string',
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type("'pending' | 'running' | 'succeeded' | 'failed'").describe(
            "The sandbox build's current status.",
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type(SandboxBuildWithCursorSchema).array()['~standard'] },
})

export const postSandboxGroupsSandboxGroupIdBuildsHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          "The name used to select this image when creating a sandbox, between 1 and 255 characters. Can't start with `sbb-`, the prefix reserved for build IDs. Multiple builds can share a name.",
        ),
      sourceImage: type('string').describe(
        'The container image to convert, specified by tag or digest.',
      ),
      'registryCredential?': type({
        username: type('string').describe(
          'The username used to authenticate with the image registry.',
        ),
        password: type('string').describe(
          'The password used to authenticate with the image registry.',
        ),
      }).describe('Credentials used to pull `sourceImage` from a private registry for this build.'),
    }).describe('The source container image and settings for the sandbox build.')['~standard'],
  },
  response: {
    '~standard': type({
      id: Paths1sandboxGroups1SandboxGroupId1builds1BuildIdParameters1Schema,
      sandboxGroupId: Paths1sandboxesGetParameters1Schema,
      name: type('string').describe(
        'The name used to select this image when creating a sandbox. Multiple builds can share a name.',
      ),
      source: type({
        repository: type('string').describe(
          'The registry and repository path containing the source image.',
        ),
        image: type('string').describe('The name of the source image.'),
        reference: type('string').describe(
          'The tag or digest identifying the source image version.',
        ),
      }).describe('The source container image used for this build.'),
      sourceDigest: type('string').describe(
        'The digest of the source image converted by this build.',
      ),
      status: Paths1sandboxGroups1SandboxGroupId1buildsGetParameters3SchemaItems,
      'failureReason?': type('string | null').describe(
        'A description of why the build failed. Null unless the status is `failed`. May include error text from the image registry. When displaying errors, use `failureCode` to select the main message and show this value as additional detail.\n',
      ),
      'failureCode?': type('string | null').describe(
        'A machine-readable reason the build failed. Null unless the status is `failed`. See `sandboxBuildFailureCode` for known codes. Treat unrecognized codes as `internal_error`.\n',
      ),
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the sandbox build was created, in ISO 8601 format.'),
      'finishedAt?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'The timestamp when the build succeeded or failed, in ISO 8601 format. Null while the build is pending or running.',
        ),
    }).describe('A build that converts a container image into an image that sandboxes can use.')[
      '~standard'
    ],
  },
})

export const getSandboxGroupsSandboxGroupIdBuildsBuildIdHandler = defineHandler({
  param: {
    '~standard': type({
      buildId: type('string')
        .and(/^sbb-[0-9a-v]{20}$/)
        .describe('The ID of the sandbox build.'),
    })['~standard'],
  },
  response: {
    '~standard':
      Paths1sandboxGroups1SandboxGroupId1buildsPostResponses201ContentApplication1jsonSchema[
        '~standard'
      ],
  },
})

export const deleteSandboxGroupsSandboxGroupIdBuildsBuildIdHandler = defineHandler({
  param: {
    '~standard': type({
      buildId: type('string')
        .and(/^sbb-[0-9a-v]{20}$/)
        .describe('The ID of the sandbox build.'),
    })['~standard'],
  },
})

export const getSandboxGroupsSandboxGroupIdSnapshotsHandler = defineHandler({
  query: {
    '~standard': type({
      ownerId: 'string',
      'name?': 'string',
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type("'creating' | 'available' | 'failed'").describe("The snapshot's current status."),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type(SandboxSnapshotWithCursorSchema).array()['~standard'] },
})

export const getSandboxGroupsSandboxGroupIdSnapshotsSnapshotIdHandler = defineHandler({
  param: {
    '~standard': type({
      snapshotId: type('string')
        .and(/^snp-[0-9a-v]{20}$/)
        .describe('The ID of the sandbox snapshot.'),
    })['~standard'],
  },
  query: { '~standard': type({ 'ownerId?': 'string' })['~standard'] },
  response: {
    '~standard':
      Paths1sandboxes1SandboxId1snapshotsPostResponses202ContentApplication1jsonSchema['~standard'],
  },
})

export const deleteSandboxGroupsSandboxGroupIdSnapshotsSnapshotIdHandler = defineHandler({
  param: {
    '~standard': type({
      snapshotId: type('string')
        .and(/^snp-[0-9a-v]{20}$/)
        .describe('The ID of the sandbox snapshot.'),
    })['~standard'],
  },
})
